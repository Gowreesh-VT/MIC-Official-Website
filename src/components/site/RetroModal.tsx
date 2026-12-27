"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseButton } from "./CloseControl";

interface RetroModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Tailwind max-width class. */
  maxWidth?: string;
}

/**
 * Peach/rust window used for every detail popup. Built on <dialog>, so Escape,
 * focus trapping, focus restore and background inertness come from the browser.
 */
export default function RetroModal({ open, onClose, title, children, maxWidth = "max-w-[720px]" }: RetroModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className={`retro-modal m-auto w-[calc(100%-2rem)] ${maxWidth} bg-transparent p-0`}
    >
      {open && (
        <div className="flex max-h-[85dvh] flex-col rounded-[12px] border-4 border-black bg-[#FFB59F] p-[6px]">
          <div className="flex min-h-[48px] shrink-0 items-center gap-3 rounded-b-[12px] rounded-t-[6px] border-b-4 border-black bg-[#A93710] py-2 pl-4 pr-3">
            <h2 className="min-w-0 flex-1 font-press-start text-[11px] uppercase leading-relaxed text-white md:text-sm">
              {title}
            </h2>
            <CloseButton onClick={onClose} />
          </div>
          <div className="mt-[6px] min-h-0 overflow-y-auto rounded-b-[6px] rounded-t-[12px] bg-[#FFDED6] p-3 retro-scroll md:p-4">
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
}
