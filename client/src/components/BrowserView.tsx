import { AlertCircle, ExternalLink } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface BrowserViewProps {
  url: string;
  isBlocked: boolean;
}

export default function BrowserView({ url, isBlocked }: BrowserViewProps) {
  const [iframeError, setIframeError] = useState(false);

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

  // Check if URL is likely to be blocked by X-Frame-Options
  const blockedDomains = ['google.com', 'facebook.com', 'youtube.com', 'twitter.com', 'instagram.com', 'github.com'];
  const isLikelyBlocked = blockedDomains.some(domain => {
    try {
      return new URL(url).hostname.includes(domain);
    } catch {
      return false;
    }
  });

  if (isLikelyBlocked || iframeError) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <Alert className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Cannot Display Page</AlertTitle>
          <AlertDescription className="mt-2 space-y-3">
            <p>This website cannot be displayed in the browser due to security restrictions.</p>
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => window.open(url, '_blank')}
              data-testid="button-open-external"
            >
              <ExternalLink className="h-4 w-4" />
              Open in New Window
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex-1 relative">
      <iframe
        src={url}
        className="w-full h-full border-0"
        title="Browser view"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        onError={() => setIframeError(true)}
        data-testid="iframe-browser"
      />
    </div>
  );
}
