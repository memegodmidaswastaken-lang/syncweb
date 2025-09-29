import { useState } from "react";
import { Plus, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrowserTab from "@/components/BrowserTab";
import URLBar from "@/components/URLBar";
import BrowserView from "@/components/BrowserView";
import AdminPanel from "@/components/AdminPanel";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Tab {
  id: string;
  url: string;
  title: string;
  groupId?: string;
}

interface TabGroup {
  id: string;
  name: string;
  color: string;
  tabIds: string[];
}

interface User {
  id: string;
  username: string;
}

interface HistoryItem {
  id: string;
  url: string;
  username: string;
  timestamp: Date;
}

interface BrowserPageProps {
  username: string;
  isAdmin: boolean;
}

export default function BrowserPage({ username, isAdmin }: BrowserPageProps) {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: "1", url: "https://www.google.com", title: "Google" },
  ]);
  const [activeTabId, setActiveTabId] = useState("1");
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  
  //todo: remove mock functionality
  const [users] = useState<User[]>([
    { id: "1", username },
    { id: "2", username: "User2" },
  ]);
  
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [blockedSites, setBlockedSites] = useState<string[]>([]);
  const [tabGroups, setTabGroups] = useState<TabGroup[]>([]);

  const activeTab = tabs.find((t) => t.id === activeTabId);

  const addTab = () => {
    const newTab: Tab = {
      id: Date.now().toString(),
      url: "https://www.google.com",
      title: "Google",
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  const closeTab = (id: string) => {
    const newTabs = tabs.filter((t) => t.id !== id);
    if (newTabs.length === 0) {
      addTab();
      return;
    }
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
    setTabs(newTabs);
  };

  const navigateTab = (url: string) => {
    setTabs(
      tabs.map((t) =>
        t.id === activeTabId
          ? { ...t, url, title: new URL(url).hostname }
          : t
      )
    );
    
    // Add to history
    setHistory([
      {
        id: Date.now().toString(),
        url,
        username,
        timestamp: new Date(),
      },
      ...history,
    ]);
  };

  const isBlocked = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return blockedSites.some((blocked) => domain.includes(blocked));
    } catch {
      return false;
    }
  };

  const getTabGroup = (tabId: string) => {
    return tabGroups.find((g) => g.tabIds.includes(tabId));
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="flex items-center justify-between border-b p-2 gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-semibold text-lg">Shared Browser</h1>
          <span className="text-sm text-muted-foreground">
            {username}
          </span>
        </div>
        {isAdmin && (
          <Button
            size="sm"
            variant="outline"
            className="gap-2"
            onClick={() => setAdminPanelOpen(!adminPanelOpen)}
            data-testid="button-admin-panel"
          >
            <Shield className="h-4 w-4 text-admin" />
            Admin
          </Button>
        )}
      </div>

      <div className="flex items-center border-b bg-muted/30">
        <ScrollArea className="flex-1">
          <div className="flex">
            {tabs.map((tab) => {
              const group = getTabGroup(tab.id);
              return (
                <BrowserTab
                  key={tab.id}
                  id={tab.id}
                  title={tab.title}
                  url={tab.url}
                  isActive={tab.id === activeTabId}
                  groupColor={group?.color}
                  onSelect={() => setActiveTabId(tab.id)}
                  onClose={() => closeTab(tab.id)}
                />
              );
            })}
          </div>
        </ScrollArea>
        <Button
          size="icon"
          variant="ghost"
          className="h-9 w-9 shrink-0"
          onClick={addTab}
          data-testid="button-new-tab"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {activeTab && (
        <>
          <URLBar
            url={activeTab.url}
            onNavigate={navigateTab}
            onBack={() => console.log("Back")}
            onForward={() => console.log("Forward")}
            onRefresh={() => console.log("Refresh")}
            onHome={() => navigateTab("https://www.google.com")}
          />
          <BrowserView
            url={activeTab.url}
            isBlocked={isBlocked(activeTab.url)}
          />
        </>
      )}

      {isAdmin && (
        <AdminPanel
          isOpen={adminPanelOpen}
          onClose={() => setAdminPanelOpen(false)}
          users={users}
          history={history}
          blockedSites={blockedSites}
          onBlockSite={(site) => setBlockedSites([...blockedSites, site])}
          onUnblockSite={(site) =>
            setBlockedSites(blockedSites.filter((s) => s !== site))
          }
          tabGroups={tabGroups}
          onCreateGroup={(name, color) => {
            const newGroup: TabGroup = {
              id: Date.now().toString(),
              name,
              color,
              tabIds: [],
            };
            setTabGroups([...tabGroups, newGroup]);
          }}
          onDeleteGroup={(id) =>
            setTabGroups(tabGroups.filter((g) => g.id !== id))
          }
        />
      )}
    </div>
  );
}
