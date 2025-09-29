import BrowserTab from "../BrowserTab";

export default function BrowserTabExample() {
  return (
    <div className="flex border-b">
      <BrowserTab
        id="1"
        title="Google"
        url="https://google.com"
        isActive={true}
        onSelect={() => console.log("Select tab 1")}
        onClose={() => console.log("Close tab 1")}
      />
      <BrowserTab
        id="2"
        title="GitHub"
        url="https://github.com"
        isActive={false}
        groupColor="#3b82f6"
        onSelect={() => console.log("Select tab 2")}
        onClose={() => console.log("Close tab 2")}
      />
      <BrowserTab
        id="3"
        title="Documentation"
        url="https://docs.example.com"
        isActive={false}
        groupColor="#3b82f6"
        onSelect={() => console.log("Select tab 3")}
        onClose={() => console.log("Close tab 3")}
      />
    </div>
  );
}
