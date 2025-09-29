import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface URLBarProps {
  url: string;
  onNavigate: (url: string) => void;
  onBack?: () => void;
  onForward?: () => void;
  onRefresh?: () => void;
  onHome?: () => void;
}

export default function URLBar({
  url,
  onNavigate,
  onBack,
  onForward,
  onRefresh,
  onHome,
}: URLBarProps) {
  const [inputUrl, setInputUrl] = useState(url);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let finalUrl = inputUrl.trim();
    
    if (!finalUrl.startsWith("http://") && !finalUrl.startsWith("https://")) {
      if (finalUrl.includes(".")) {
        finalUrl = "https://" + finalUrl;
      } else {
        finalUrl = "https://www.google.com/search?q=" + encodeURIComponent(finalUrl);
      }
    }
    
    onNavigate(finalUrl);
  };

  return (
    <div className="flex items-center gap-2 p-2 border-b bg-background">
      <div className="flex gap-1">
        <Button
          size="icon"
          variant="ghost"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onForward}
          data-testid="button-forward"
        >
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onRefresh}
          data-testid="button-refresh"
        >
          <RotateCw className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onHome}
          data-testid="button-home"
        >
          <Home className="h-4 w-4" />
        </Button>
      </div>
      <form onSubmit={handleSubmit} className="flex-1">
        <Input
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          placeholder="Enter URL or search..."
          className="font-mono text-sm"
          data-testid="input-url"
        />
      </form>
    </div>
  );
}
