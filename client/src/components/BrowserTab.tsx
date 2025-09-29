import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BrowserTabProps {
  id: string;
  title: string;
  url: string;
  isActive: boolean;
  groupColor?: string;
  onSelect: () => void;
  onClose: () => void;
}

export default function BrowserTab({
  title,
  url,
  isActive,
  groupColor,
  onSelect,
  onClose,
}: BrowserTabProps) {
  const displayTitle = title || new URL(url || "about:blank").hostname || "New Tab";

  return (
    <div
      className={cn(
        "group flex items-center gap-2 px-3 min-h-9 border-r hover-elevate cursor-pointer relative",
        isActive ? "bg-background" : "bg-muted/50"
      )}
      onClick={onSelect}
      data-testid={`tab-${displayTitle}`}
    >
      {groupColor && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ backgroundColor: groupColor }}
        />
      )}
      <span className="text-sm truncate max-w-[150px]" title={displayTitle}>
        {displayTitle}
      </span>
      <Button
        size="icon"
        variant="ghost"
        className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        data-testid={`button-close-tab-${displayTitle}`}
      >
        <X className="h-3 w-3" />
      </Button>
    </div>
  );
}
