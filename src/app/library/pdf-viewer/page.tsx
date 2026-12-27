import * as React from "react";
import type { Metadata } from "next";
import { Skeleton } from "@/components/ui/skeleton";
import { LibraryPdfViewerView } from "@/features/library/library-pdf-viewer-view";

export const metadata: Metadata = { title: "Sample PDF Viewer" };

export default function Page() {
  return (
    <React.Suspense fallback={<div className="space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-96 w-full rounded-xl" /></div>}>
      <LibraryPdfViewerView />
    </React.Suspense>
  );
}
