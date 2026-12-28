import { ChevronLeft, ChevronRight } from "lucide-react";
import { ANNOUNCEMENT_CONTENT } from "@/lib/constants/content";

export function AnnouncementBar() {
  return (
    <div className="bg-light-primary text-light-on-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4">
        <ChevronLeft
          className="hidden sm:inline-block w-4 h-4 text-light-inverse-primary shrink-0"
          aria-hidden="true"
        />
        <p className="font-label text-[11px] sm:text-[12px] leading-4 font-semibold tracking-[0.2px] text-light-on-primary text-center mx-auto">
          {ANNOUNCEMENT_CONTENT.message}
        </p>
        <ChevronRight
          className="hidden sm:inline-block w-4 h-4 text-light-inverse-primary shrink-0"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
