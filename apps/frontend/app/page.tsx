import { CalendarDays, Clock3, Flame, PlayCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

export default function HomePage() {
  return (
    <>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current streak</CardDescription>
            <CardTitle className="text-2xl">14 days</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
            <Flame className="h-4 w-4" />
            Keep it alive with one short session today.
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Week total</CardDescription>
            <CardTitle className="text-2xl">5h 20m</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 className="h-4 w-4" />
            +32% compared to last week.
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Sessions</CardDescription>
            <CardTitle className="text-2xl">9</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            4 planned, 5 completed.
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Focus area</CardDescription>
            <CardTitle className="text-2xl">Technique</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="secondary">Most practiced this week</Badge>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <Card>
          <CardHeader>
            <CardDescription>Today</CardDescription>
            <CardTitle>Start quick session</CardTitle>
            <CardDescription>Keep friction low and ship sessions fast.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="workout-name" className="text-sm font-medium">
                Workout name
              </label>
              <Input id="workout-name" placeholder="e.g. 30m scales + improvisation" />
            </div>
            <div className="grid gap-2">
              <label htmlFor="workout-type" className="text-sm font-medium">
                Type
              </label>
              <Select>
                <SelectTrigger id="workout-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technique">Technique</SelectItem>
                  <SelectItem value="songs">Songs</SelectItem>
                  <SelectItem value="ear-training">Ear training</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <label htmlFor="notes" className="text-sm font-medium">
                Quick notes
              </label>
              <Textarea id="notes" placeholder="What do you want to improve today?" />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button className="sm:flex-1">
                <PlayCircle className="h-4 w-4" />
                Start session
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="sm:flex-1">
                    Save template
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Save workout template</DialogTitle>
                    <DialogDescription>
                      Reuse this setup in one tap on mobile.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-2">
                    <label htmlFor="template-name" className="text-sm font-medium">
                      Template name
                    </label>
                    <Input id="template-name" placeholder="Morning warm-up" />
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardDescription>System states</CardDescription>
              <CardTitle>Loading and status</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <div className="rounded-sm border border-dashed border-border p-4 text-sm text-muted-foreground">
                No sessions yet for today.
              </div>
              <div className="rounded-sm border border-danger/30 bg-danger/10 p-4 text-sm text-danger">
                Sync error: unable to save last draft.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Upcoming</CardDescription>
              <CardTitle>Next planned block</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Technique session tomorrow, 07:30.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>History</CardDescription>
              <CardTitle>Last completed session</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              42 minutes, focus: alternate picking.
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
