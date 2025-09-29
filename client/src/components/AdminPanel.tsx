import { useState } from "react";
import { Shield, Users, History, Ban, FolderKanban, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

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

interface TabGroup {
  id: string;
  name: string;
  color: string;
  tabIds: string[];
}

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  history: HistoryItem[];
  blockedSites: string[];
  onBlockSite: (domain: string) => void;
  onUnblockSite: (domain: string) => void;
  tabGroups: TabGroup[];
  onCreateGroup: (name: string, color: string) => void;
  onDeleteGroup: (groupId: string) => void;
}

const GROUP_COLORS = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#10b981" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Orange", value: "#f97316" },
  { name: "Pink", value: "#ec4899" },
];

export default function AdminPanel({
  isOpen,
  onClose,
  users,
  history,
  blockedSites,
  onBlockSite,
  onUnblockSite,
  tabGroups,
  onCreateGroup,
  onDeleteGroup,
}: AdminPanelProps) {
  const [newSite, setNewSite] = useState("");
  const [newGroupName, setNewGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState(GROUP_COLORS[0].value);

  if (!isOpen) return null;

  const handleBlockSite = () => {
    if (newSite.trim()) {
      onBlockSite(newSite.trim());
      setNewSite("");
    }
  };

  const handleCreateGroup = () => {
    if (newGroupName.trim()) {
      onCreateGroup(newGroupName.trim(), selectedColor);
      setNewGroupName("");
      setSelectedColor(GROUP_COLORS[0].value);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-background border-l shadow-lg z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-admin" />
          <h2 className="font-semibold">Admin Panel</h2>
        </div>
        <Button size="icon" variant="ghost" onClick={onClose} data-testid="button-close-admin">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="users" className="flex-1 flex flex-col">
        <TabsList className="mx-4 mt-4">
          <TabsTrigger value="users" className="flex-1" data-testid="tab-users">
            <Users className="h-4 w-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="history" className="flex-1" data-testid="tab-history">
            <History className="h-4 w-4 mr-2" />
            History
          </TabsTrigger>
          <TabsTrigger value="blocked" className="flex-1" data-testid="tab-blocked">
            <Ban className="h-4 w-4 mr-2" />
            Blocked
          </TabsTrigger>
          <TabsTrigger value="groups" className="flex-1" data-testid="tab-groups">
            <FolderKanban className="h-4 w-4 mr-2" />
            Groups
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="flex-1 px-4 pb-4">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Active Users</CardTitle>
              <CardDescription>
                {users.length} user{users.length !== 1 ? "s" : ""} online
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-2">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-3 p-3 rounded-md border"
                      data-testid={`user-${user.username}`}
                    >
                      <div className="h-2 w-2 rounded-full bg-success" />
                      <span className="font-medium">{user.username}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="flex-1 px-4 pb-4">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Browsing History</CardTitle>
              <CardDescription>Recent activity from all users</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {history.map((item) => (
                    <div key={item.id} className="space-y-1" data-testid={`history-${item.id}`}>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {item.username}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm truncate font-mono">{item.url}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blocked" className="flex-1 px-4 pb-4">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Blocked Websites</CardTitle>
              <CardDescription>Manage restricted domains</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter domain to block"
                  value={newSite}
                  onChange={(e) => setNewSite(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleBlockSite()}
                  data-testid="input-block-site"
                />
                <Button onClick={handleBlockSite} data-testid="button-block-site">
                  Block
                </Button>
              </div>
              <ScrollArea className="h-[350px]">
                <div className="space-y-2">
                  {blockedSites.map((site) => (
                    <div
                      key={site}
                      className="flex items-center justify-between p-3 rounded-md border"
                      data-testid={`blocked-site-${site}`}
                    >
                      <span className="font-mono text-sm">{site}</span>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => onUnblockSite(site)}
                        data-testid={`button-unblock-${site}`}
                      >
                        Unblock
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="groups" className="flex-1 px-4 pb-4">
          <Card>
            <CardHeader className="space-y-1">
              <CardTitle className="text-base">Tab Groups</CardTitle>
              <CardDescription>Organize tabs into color-coded groups</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Input
                  placeholder="Group name"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  data-testid="input-group-name"
                />
                <div className="flex gap-2">
                  {GROUP_COLORS.map((color) => (
                    <button
                      key={color.value}
                      className={cn(
                        "h-8 w-8 rounded-md border-2 transition-all",
                        selectedColor === color.value ? "border-foreground scale-110" : "border-transparent"
                      )}
                      style={{ backgroundColor: color.value }}
                      onClick={() => setSelectedColor(color.value)}
                      title={color.name}
                      data-testid={`color-${color.name}`}
                    />
                  ))}
                </div>
                <Button onClick={handleCreateGroup} className="w-full" data-testid="button-create-group">
                  Create Group
                </Button>
              </div>
              <ScrollArea className="h-[280px]">
                <div className="space-y-2">
                  {tabGroups.map((group) => (
                    <div
                      key={group.id}
                      className="flex items-center justify-between p-3 rounded-md border"
                      data-testid={`group-${group.name}`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-4 w-4 rounded"
                          style={{ backgroundColor: group.color }}
                        />
                        <span className="font-medium">{group.name}</span>
                        <Badge variant="secondary">{group.tabIds.length}</Badge>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDeleteGroup(group.id)}
                        data-testid={`button-delete-group-${group.name}`}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
