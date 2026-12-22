"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import { Play, X } from "lucide-react";
import { heroVideo } from "@/content/landing";

// A liquid-glass pill that opens the keynote film in a dark player.
// The video loads only when the dialog opens.
export function WatchVideo({ label, title }: { label: string; title: string }) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger className="liquid-glass group/watch inline-flex min-h-11 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[0.9375rem] font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal max-sm:text-[0.875rem]">
        <span aria-hidden className="grid size-8 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover/watch:scale-105">
          <Play className="ml-0.5 size-3.5 fill-current" />
        </span>
        {label}
        <span className="t-pixel text-[0.8125rem] font-normal text-muted">{heroVideo.seconds}s</span>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[rgb(13_13_16/0.82)] backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,calc(84svh*16/9),1280px)] -translate-x-1/2 -translate-y-1/2 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0"
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <video
            src={heroVideo.src}
            poster={heroVideo.poster}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="aspect-video w-full rounded-[20px] bg-black shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] max-sm:rounded-[12px]"
          />
          <DialogPrimitive.Close className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:-top-13">
            <X className="size-5" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
