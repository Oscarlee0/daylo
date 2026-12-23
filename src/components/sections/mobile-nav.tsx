"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { header, nav } from "@/content/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border md:hidden"
      >
        <MenuIcon className="size-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] p-0 sm:max-w-[300px]">
        <SheetHeader className="border-b border-border p-5">
          <SheetTitle className="font-heading text-base">Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col p-3">
          {nav.map((item) => (
            <SheetClose key={item.href} asChild>
              <a
                href={item.href}
                className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium"
              >
                {item.label}
              </a>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <a
              href="#signup"
              data-signup-trigger="header"
              className="mt-3 flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 text-sm font-semibold text-white"
            >
              {header.cta}
            </a>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}