import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface BrowserViewProps {
  url: string;
  isBlocked: boolean;
}

export default function BrowserView({ url, isBlocked }: BrowserViewProps) {
  if (isBlocked) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            This website has been blocked by the administrator.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!url || url === "about:blank") {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Enter a URL to start browsing</p>
      </div>
    );
  }

  // Use proxy for all external URLs
  const proxyUrl = `/api/proxy?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex-1 relative">
      <iframe
        src={proxyUrl}
        className="w-full h-full border-0"
        title="Browser view"
        sandbox="allow-scripts allow-forms allow-popups"
        data-testid="iframe-browser"
      />
    </div>
  );
}
