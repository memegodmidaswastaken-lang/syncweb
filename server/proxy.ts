import { request } from "undici";
import * as cheerio from "cheerio";
import { CookieJar } from "tough-cookie";

interface ProxyOptions {
  targetUrl: string;
  baseUrl: string;
  method: string;
  headers: Record<string, string>;
  body?: any;
  cookieJar: CookieJar;
}

// SSRF protection: block private/internal IPs
function isAllowedUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    
    // Only allow http and https
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return false;
    }

    const hostname = parsed.hostname.toLowerCase();
    
    // Block localhost and loopback
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
      return false;
    }
    
    // Block private IP ranges (basic check)
    if (hostname.startsWith('10.') || 
        hostname.startsWith('192.168.') || 
        hostname.startsWith('172.16.') ||
        hostname.startsWith('172.17.') ||
        hostname.startsWith('172.18.') ||
        hostname.startsWith('172.19.') ||
        hostname.startsWith('172.20.') ||
        hostname.startsWith('172.21.') ||
        hostname.startsWith('172.22.') ||
        hostname.startsWith('172.23.') ||
        hostname.startsWith('172.24.') ||
        hostname.startsWith('172.25.') ||
        hostname.startsWith('172.26.') ||
        hostname.startsWith('172.27.') ||
        hostname.startsWith('172.28.') ||
        hostname.startsWith('172.29.') ||
        hostname.startsWith('172.30.') ||
        hostname.startsWith('172.31.')) {
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
}

export async function proxyWebPage({ 
  targetUrl, 
  baseUrl, 
  method = "GET",
  headers = {},
  body,
  cookieJar 
}: ProxyOptions): Promise<{ 
  content: Buffer | string; 
  contentType: string;
  headers: Record<string, any>;
}> {
  // SSRF protection
  if (!isAllowedUrl(targetUrl)) {
    throw new Error("URL not allowed");
  }

  try {
    // Get cookies for this URL
    const cookies = await cookieJar.getCookies(targetUrl);
    const cookieHeader = cookies.map(c => c.cookieString()).join('; ');

    // Prepare headers
    const requestHeaders: Record<string, string> = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.5",
      ...headers,
    };

    if (cookieHeader) {
      requestHeaders['Cookie'] = cookieHeader;
    }

    const response = await request(targetUrl, {
      method: method.toUpperCase(),
      headers: requestHeaders,
      body: body || undefined,
    });

    // Store cookies from response
    const setCookieHeaders = response.headers['set-cookie'];
    if (setCookieHeaders) {
      const cookies = Array.isArray(setCookieHeaders) ? setCookieHeaders : [setCookieHeaders];
      for (const cookie of cookies) {
        await cookieJar.setCookie(cookie, targetUrl);
      }
    }

    const contentType = (response.headers["content-type"] as string) || "application/octet-stream";
    const responseHeaders: Record<string, any> = {};
    
    // Copy safe headers
    for (const [key, value] of Object.entries(response.headers)) {
      const lowerKey = key.toLowerCase();
      if (lowerKey !== 'set-cookie' && lowerKey !== 'x-frame-options' && lowerKey !== 'content-security-policy') {
        responseHeaders[key] = value;
      }
    }

    // Handle HTML content with rewriting
    if (contentType.includes("text/html")) {
      const bodyText = await response.body.text();
      const $ = cheerio.load(bodyText);
      const parsedUrl = new URL(targetUrl);
      const origin = parsedUrl.origin;

      // Helper function to rewrite URLs
      const rewriteUrl = (url: string | undefined): string | undefined => {
        if (!url) return url;
        
        try {
          // Skip special URLs
          if (url.startsWith("data:") || url.startsWith("javascript:") || 
              url.startsWith("mailto:") || url.startsWith("tel:") || 
              url.startsWith("#") || url.trim() === "") {
            return url;
          }

          // Make absolute URL
          const absoluteUrl = new URL(url, targetUrl).href;
          
          // Rewrite to go through our proxy
          return `${baseUrl}/api/proxy?url=${encodeURIComponent(absoluteUrl)}`;
        } catch {
          return url;
        }
      };

      // Rewrite all URLs in the HTML
      $("a[href]").each((_, el) => {
        const href = $(el).attr("href");
        $(el).attr("href", rewriteUrl(href) || "");
      });

      $("img[src], img[srcset]").each((_, el) => {
        const src = $(el).attr("src");
        $(el).attr("src", rewriteUrl(src) || "");
        const srcset = $(el).attr("srcset");
        if (srcset) {
          const rewritten = srcset.split(',').map(s => {
            const [url, descriptor] = s.trim().split(/\s+/);
            return `${rewriteUrl(url)} ${descriptor || ''}`.trim();
          }).join(', ');
          $(el).attr("srcset", rewritten);
        }
      });

      $("link[href]").each((_, el) => {
        const href = $(el).attr("href");
        $(el).attr("href", rewriteUrl(href) || "");
      });

      $("script[src]").each((_, el) => {
        const src = $(el).attr("src");
        $(el).attr("src", rewriteUrl(src) || "");
      });

      $("iframe[src]").each((_, el) => {
        const src = $(el).attr("src");
        $(el).attr("src", rewriteUrl(src) || "");
      });

      $("form[action]").each((_, el) => {
        const action = $(el).attr("action");
        $(el).attr("action", rewriteUrl(action) || "");
      });

      $("video[src], audio[src], source[src]").each((_, el) => {
        const src = $(el).attr("src");
        $(el).attr("src", rewriteUrl(src) || "");
      });

      // Inject script to intercept navigation and set proxy origin
      const interceptScript = `
        <script>
          (function() {
            window.__PROXY_ORIGIN = '${origin}';
            window.__PROXY_BASE = '${baseUrl}';
            
            // Helper to rewrite URLs
            function rewriteUrl(url) {
              if (!url || url.startsWith('data:') || url.startsWith('javascript:') || 
                  url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('#')) {
                return url;
              }
              try {
                const absolute = new URL(url, window.__PROXY_ORIGIN).href;
                return window.__PROXY_BASE + '/api/proxy?url=' + encodeURIComponent(absolute);
              } catch {
                return url;
              }
            }

            // Intercept fetch
            const originalFetch = window.fetch;
            window.fetch = function(url, options) {
              if (typeof url === 'string') {
                url = rewriteUrl(url);
              }
              return originalFetch(url, options);
            };

            // Intercept XMLHttpRequest
            const originalOpen = XMLHttpRequest.prototype.open;
            XMLHttpRequest.prototype.open = function(method, url, ...args) {
              if (typeof url === 'string') {
                url = rewriteUrl(url);
              }
              return originalOpen.call(this, method, url, ...args);
            };
          })();
        </script>
      `;
      $("head").prepend(interceptScript);

      return { 
        content: $.html(), 
        contentType: "text/html; charset=utf-8",
        headers: responseHeaders
      };
    }

    // Handle CSS content with URL rewriting
    if (contentType.includes("text/css")) {
      const cssText = await response.body.text();
      const rewrittenCss = cssText.replace(/url\(['"]?([^'")]+)['"]?\)/g, (match, url) => {
        try {
          const absoluteUrl = new URL(url, targetUrl).href;
          return `url('${baseUrl}/api/proxy?url=${encodeURIComponent(absoluteUrl)}')`;
        } catch {
          return match;
        }
      });
      
      return { 
        content: rewrittenCss, 
        contentType,
        headers: responseHeaders
      };
    }

    // For all other content (images, scripts, binary), stream as-is
    const buffer = await response.body.arrayBuffer();
    return { 
      content: Buffer.from(buffer), 
      contentType,
      headers: responseHeaders
    };
  } catch (error: any) {
    throw new Error(`Proxy error: ${error.message}`);
  }
}
