import {
  Injectable,
  NotFoundException,
  NotImplementedException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { PrismaService } from 'src/common/database/prisma.service';
import type { UserId } from 'src/common/types/ids';
import type { CreateSessionDto } from './dto/create-session.dto';
import type { CreateTaskDto } from './dto/create-task.dto';
import type { UpdateSessionDto } from './dto/update-session.dto';
import type { UpdateTaskDto } from './dto/update-task.dto';
import { sessionSelect, taskSelect } from './session.select';
import { buildTasksFromWorkout } from './sessions.mapper';
import { WorkoutService } from '../workout/workout.service';
import { Prisma } from '@prisma/client';
import { find } from 'remeda';

@Injectable()
export class SessionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly workoutService: WorkoutService,
  ) {}

  async findAll(userId: UserId) {
    return await this.prisma.session.findMany({
      where: { userId },
      select: sessionSelect,
    });
  }

  async findOne(userId: UserId, id: string) {
    return await this.prisma.session.findFirst({
      where: { id, userId },
      select: sessionSelect,
    });
  }

  async create(userId: UserId, dto: CreateSessionDto) {
    return this.createFromWorkout(userId, dto);
  }

  async createFromWorkout(userId: UserId, dto: CreateSessionDto) {
    const workout = await this.workoutService.findOne(userId, dto.workoutId);
    if (!workout) {
      throw new NotFoundException();
    }

    const tasks = buildTasksFromWorkout(workout.steps);

    return await this.prisma.session.create({
      data: {
        userId,
        workoutId: workout.id,
        name: workout.name,
        description: workout.description,
        tasks: { create: tasks },
      },
      select: sessionSelect,
    });
  }

  async update(userId: UserId, id: string, dto: UpdateSessionDto) {
    throw new NotImplementedException('SessionsService.update');
  }

  async remove(userId: UserId, id: string) {
    throw new NotImplementedException('SessionsService.remove');
  }

  async addTask(userId: UserId, sessionId: string, dto: CreateTaskDto) {
    throw new NotImplementedException('SessionsService.addTask');
  }

  async updateTask(
    userId: UserId,
    sessionId: string,
    taskId: string,
    dto: UpdateTaskDto,
  ) {
    try {
      return await this.prisma.task.update({
        where: {
          id: taskId,

          session: {
            id: sessionId,
            userId: userId,
          },
          status: {
            in: ['PENDING', 'IN_PROGRESS'],
          },
        },
        data: {
          notes: dto.notes,
          actualDurationSeconds: dto.actualDurationSeconds,
          status: dto.status,
        },
        select: taskSelect,
      });
    } catch (e) {
      if (!(e instanceof Prisma.PrismaClientKnownRequestError)) {
        throw e;
      }

      if (e.code !== 'P2025') {
        throw e;
      }

      const data = await this.prisma.task.findFirst({
        where: {
          id: taskId,
          session: {
            id: sessionId,
            userId: userId,
          },
        },
      });

      if (!data) {
        throw new NotFoundException();
      }

      throw new UnprocessableEntityException();
    }
  }

  async startSession(userId: UserId, sessionId: string) {
    try {
      return await this.prisma.session.update({
        where: {
          userId,
          id: sessionId,
          status: 'INITIATED',
        },
        data: {
          status: 'IN_PROGRESS',
        },
        select: sessionSelect,
      });
    } catch (e) {
      if (!(e instanceof Prisma.PrismaClientKnownRequestError)) {
        throw e;
      }

      if (e.code !== 'P2025') {
        throw e;
      }

      const data = await this.prisma.session.findFirst({
        where: {
          userId,
          id: sessionId,
        },
      });

      if (!data) {
        throw new NotFoundException();
      }

      throw new UnprocessableEntityException();
    }
  }

  async completeSession(userId: UserId, sessionId: string) {
    try {
      return await this.prisma.session.update({
        where: {
          userId,
          id: sessionId,
          status: 'IN_PROGRESS',
          tasks: {
            every: {
              status: { in: ['DONE', 'SKIPPED'] },
            },
          },
        },
        data: {
          status: 'DONE',
        },
        select: sessionSelect,
      });
    } catch (e) {
      if (!(e instanceof Prisma.PrismaClientKnownRequestError)) {
        throw e;
      }

      if (e.code !== 'P2025') {
        throw e;
      }

      const data = await this.prisma.session.findFirst({
        where: {
          userId,
          id: sessionId,
        },
        select: sessionSelect,
      });

      if (!data) {
        throw new NotFoundException();
      }

      if (
        find(
          data.tasks,
          (t) => t.status === 'PENDING' || t.status === 'IN_PROGRESS',
        )
      ) {
        throw new UnprocessableEntityException('Not all tasks are finished !');
      }

      throw new UnprocessableEntityException();
    }
  }

  async startTask(userId: UserId, sessionId: string, taskId: string) {
    return await this.prisma.task.update({
      where: {
        id: taskId,
        session: { id: sessionId, userId: userId },
        status: 'PENDING',
      },
      data: { status: 'IN_PROGRESS', startedAt: new Date() },
    });
  }

  async stopTask(userId: UserId, sessionId: string, taskId: string) {
    const data = await this.prisma.task.findFirst({
      where: {
        id: taskId,
        session: { id: sessionId, userId: userId },
        status: 'IN_PROGRESS',
      },
      select: taskSelect,
    });

    if (!data) {
      throw new NotFoundException();
    }

    const now = new Date();
    const actualDurationSeconds = Math.max(
      0,
      Math.floor((now.getTime() - data.startedAt!.getTime()) / 1000),
    );

    return await this.prisma.task.update({
      where: {
        id: taskId,
      },
      data: { status: 'DONE', stoppedAt: now, actualDurationSeconds },
    });
  }
}
