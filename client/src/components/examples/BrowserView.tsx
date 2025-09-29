import BrowserView from "../BrowserView";

export default function BrowserViewExample() {
  return (
    <div className="h-screen flex flex-col">
      <BrowserView url="https://example.com" isBlocked={false} />
    </div>
  );
}
