import { cn } from "@/lib/utils";

interface SourceBadgeProps {
  organization: string;
  url?: string;
  className?: string;
}

export function SourceBadge({ organization, url, className }: SourceBadgeProps) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={`View data source: ${organization}`}
        className={cn(
          "inline-flex items-center gap-1 rounded-full bg-horizon/60 px-2.5 py-0.5 text-[10px] font-medium text-paper-muted",
          "transition-colors hover:bg-horizon hover:text-paper",
          className
        )}
      >
        {organization}
        <svg className="h-2.5 w-2.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    );
  }

  return (
    <span
      title={`Data source: ${organization}`}
      className={cn(
        "inline-flex items-center rounded-full bg-horizon/60 px-2.5 py-0.5 text-[10px] font-medium text-paper-muted",
        className
      )}
    >
      {organization}
    </span>
  );
}
