import URLBar from "../URLBar";

export default function URLBarExample() {
  return (
    <URLBar
      url="https://google.com"
      onNavigate={(url) => console.log("Navigate to:", url)}
      onBack={() => console.log("Back")}
      onForward={() => console.log("Forward")}
      onRefresh={() => console.log("Refresh")}
      onHome={() => console.log("Home")}
    />
  );
}
