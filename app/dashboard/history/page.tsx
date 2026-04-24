import { HistoryClient } from "@/components/dashboard/HistoryClient";

export default function HistoryPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 md:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          History
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Recent generations stored locally in your browser (MVP).
        </p>
      </div>
      <HistoryClient />
    </div>
  );
}
