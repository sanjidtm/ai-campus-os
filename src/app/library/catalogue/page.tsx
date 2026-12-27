import * as React from "react";
import type { Metadata } from "next";
import { Skeleton } from "@/components/ui/skeleton";
import { LibraryCatalogueView } from "@/features/library/library-catalogue-view";

export const metadata: Metadata = { title: "Library Catalogue" };

export default function Page() {
  return (
    <React.Suspense fallback={<div className="space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-48 w-full rounded-xl" /></div>}>
      <LibraryCatalogueView />
    </React.Suspense>
  );
}
