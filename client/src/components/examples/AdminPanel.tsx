import AdminPanel from "../AdminPanel";

export default function AdminPanelExample() {
  //todo: remove mock functionality
  const mockUsers = [
    { id: "1", username: "Alice" },
    { id: "2", username: "Bob" },
    { id: "3", username: "Charlie" },
  ];

  const mockHistory = [
    { id: "1", url: "https://google.com", username: "Alice", timestamp: new Date() },
    { id: "2", url: "https://github.com", username: "Bob", timestamp: new Date(Date.now() - 60000) },
    { id: "3", url: "https://stackoverflow.com", username: "Charlie", timestamp: new Date(Date.now() - 120000) },
  ];

  const mockGroups = [
    { id: "1", name: "Work", color: "#3b82f6", tabIds: ["1", "2"] },
    { id: "2", name: "Research", color: "#10b981", tabIds: ["3"] },
  ];

  return (
    <AdminPanel
      isOpen={true}
      onClose={() => console.log("Close admin panel")}
      users={mockUsers}
      history={mockHistory}
      blockedSites={["facebook.com", "twitter.com"]}
      onBlockSite={(site) => console.log("Block:", site)}
      onUnblockSite={(site) => console.log("Unblock:", site)}
      tabGroups={mockGroups}
      onCreateGroup={(name, color) => console.log("Create group:", name, color)}
      onDeleteGroup={(id) => console.log("Delete group:", id)}
    />
  );
}
