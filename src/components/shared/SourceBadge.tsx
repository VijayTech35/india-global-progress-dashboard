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
        className={cn(
          "inline-block rounded-full bg-horizon/60 px-2.5 py-0.5 text-[10px] font-medium text-paper-muted",
          "transition-colors hover:bg-horizon hover:text-paper",
          className
        )}
      >
        {organization}
      </a>
    );
  }

  return (
    <span
      className={cn(
        "inline-block rounded-full bg-horizon/60 px-2.5 py-0.5 text-[10px] font-medium text-paper-muted",
        className
      )}
    >
      {organization}
    </span>
  );
}
