"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { signOut } from "next-auth/react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/sessions", label: "Sessions" },
  { href: "/workouts", label: "Workouts" },
  { href: "/goals", label: "Goals" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicRoute = pathname === "/login";

  if (isPublicRoute) {
    return <main className="page-container page-grid py-6 md:py-8">{children}</main>;
  }

  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/90 backdrop-blur">
        <div className="page-container flex h-14 items-center justify-between gap-4">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            SkillTracker
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                  pathname === item.href && "bg-muted text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button variant="ghost" onClick={() => signOut({ callbackUrl: "/login" })}>
              Logout
            </Button>
          </nav>

          <div className="md:hidden">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Navigate</DrawerTitle>
                </DrawerHeader>
                <div className="grid gap-1 p-4 pt-0">
                  {navItems.map((item) => (
                    <DrawerClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                          pathname === item.href && "bg-muted text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </DrawerClose>
                  ))}
                  <DrawerClose asChild>
                    <Button variant="ghost" className="justify-start" onClick={() => signOut({ callbackUrl: "/login" })}>
                      Logout
                    </Button>
                  </DrawerClose>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </header>

      <main className="page-container page-grid py-6 md:py-8">{children}</main>
    </div>
  );
}
