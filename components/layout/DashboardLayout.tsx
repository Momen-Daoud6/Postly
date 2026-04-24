"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { Menu, Sparkles } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/Sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const mobileLinks = [
  { href: "/dashboard", label: "Content Generator" },
  { href: "/dashboard/history", label: "History" },
  { href: "/dashboard/settings", label: "Settings" },
  { href: "/dashboard/profile", label: "Profile" },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-full flex-1 bg-gradient-to-b from-background via-background to-muted/25">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((c) => !c)}
      />
      <div className="flex min-h-full min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 sm:px-6 lg:hidden">
          <div className="flex items-center gap-2">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                type="button"
                aria-label="Open menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-sm" }),
                  "rounded-xl",
                )}
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100%,280px)]">
                <SheetHeader>
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  {mobileLinks.map(({ href, label }) => {
                    const active =
                      href === "/dashboard"
                        ? pathname === "/dashboard"
                        : pathname.startsWith(href);
                    return (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                          active
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                        )}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-semibold tracking-tight"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="size-4" aria-hidden />
              </span>
              <span className="hidden sm:inline">Postly</span>
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "size-9 rounded-xl ring-1 ring-border/60",
                },
              }}
            />
          </div>
        </header>

        <header className="sticky top-0 z-20 hidden h-14 items-center justify-end gap-2 border-b border-border/40 bg-background/70 px-6 backdrop-blur lg:flex">
          <ThemeToggle />
          <UserButton
            appearance={{
              elements: {
                avatarBox: "size-9 rounded-xl ring-1 ring-border/60",
              },
            }}
          />
        </header>

        <main className="flex flex-1 flex-col">{children}</main>
      </div>
    </div>
  );
}
