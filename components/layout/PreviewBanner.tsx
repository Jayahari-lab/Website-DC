import { Info } from "lucide-react";

export function PreviewBanner({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className="border-b border-[#DDE1D5] bg-[#ECEEE6] px-4 py-2 text-xs text-[#0D1728]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center">
        <Info className="h-3.5 w-3.5 shrink-0 text-[#0D1728]" aria-hidden="true" />
        <span>
          <strong>Local Preview Mode:</strong> Rendering checked-in seed content
          without database credentials. Real lead submissions are disabled until
          Supabase is configured.
        </span>
      </div>
    </div>
  );
}
