import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <EmptyState
        icon={<Compass className="h-6 w-6 text-secondary" />}
        title="Page not found"
        description="This route is not part of Milestone 1. Portal, library, and lab screens are scheduled for Milestones 2–7."
        action={
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link href="/" className={buttonClasses({ variant: "default", size: "sm" })}>
              <ArrowLeft className="h-4 w-4" />
              Back to Overview
            </Link>
            <Link
              href="/architecture"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              View 63-Screen Plan
            </Link>
          </div>
        }
        className="max-w-lg w-full bg-surface"
      />
    </div>
  );
}
