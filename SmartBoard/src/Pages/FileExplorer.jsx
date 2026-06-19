import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  FolderPlus,
  Folder,
  FileText,
  Plus,
  LogOut,
  Eye,
  Trash2,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useToast } from "../hooks/use-toast";

function FileExplorer() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [session] = useState(() => {
    const s = localStorage.getItem("tst_session");
    return s ? JSON.parse(s) : null;
  });

  const [folders, setFolders] = useState(() => {
    const saved = localStorage.getItem("tst_folders");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [newFolderName, setNewFolderName] = useState("");
  const [newTopicName, setNewTopicName] = useState("");
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [showNewTopic, setShowNewTopic] = useState(false);

  const isViewOnly = session?.mode === "view";

  useEffect(() => {
    if (!session) {
      navigate("/");
    }
  }, [navigate, session]);

  const saveFolders = (f) => {
    setFolders(f);
    localStorage.setItem("tst_folders", JSON.stringify(f));
  };

  const addFolder = () => {
    if (!newFolderName.trim()) return;

    const f = {
      id: Date.now().toString(),
      name: newFolderName.trim(),
      topics: [],
    };

    saveFolders([...folders, f]);
    setNewFolderName("");
    setShowNewFolder(false);

    toast({
      title: `Folder "${f.name}" created`,
    });
  };

  const deleteFolder = (id) => {
    saveFolders(folders.filter((f) => f.id !== id));

    if (selectedFolder === id) {
      setSelectedFolder(null);
    }
  };

  const addTopic = () => {
    if (!newTopicName.trim() || !selectedFolder) return;

    const updated = folders.map((f) => {
      if (f.id === selectedFolder) {
        return {
          ...f,
          topics: [
            ...f.topics,
            {
              id: Date.now().toString(),
              name: newTopicName.trim(),
              lines: [],
            },
          ],
        };
      }

      return f;
    });

    saveFolders(updated);
    setNewTopicName("");
    setShowNewTopic(false);
  };

  const deleteTopic = (topicId) => {
    const updated = folders.map((f) => {
      if (f.id === selectedFolder) {
        return {
          ...f,
          topics: f.topics.filter((t) => t.id !== topicId),
        };
      }

      return f;
    });

    saveFolders(updated);
  };

  const currentFolder = folders.find(
    (f) => f.id === selectedFolder
  );

  const logout = () => {
    localStorage.removeItem("tst_session");
    navigate("/");
  };

  const storageUsed = new Blob([
    JSON.stringify(folders),
  ]).size;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo"
            width={32}
            height={32}
          />

          <span className="font-display font-bold text-foreground">
            File Explorer
          </span>

          {isViewOnly && (
            <span className="flex items-center gap-1 text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full">
              <Eye className="h-3 w-3" />
              View Only
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-muted-foreground hidden sm:block">
            Storage: {(storageUsed / 1024).toFixed(1)}KB / 1TB
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-57px)]">
        <aside className="w-64 bg-card border-r border-border p-4 space-y-3 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-sm text-foreground">
              Folders
            </h2>

            {!isViewOnly && (
              <button
                onClick={() =>
                  setShowNewFolder(!showNewFolder)
                }
                className="text-primary hover:text-electric-light"
              >
                <FolderPlus className="h-4 w-4" />
              </button>
            )}
          </div>

          {showNewFolder && !isViewOnly && (
            <div className="flex gap-1">
              <Input
                placeholder="Folder name"
                value={newFolderName}
                onChange={(e) =>
                  setNewFolderName(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && addFolder()
                }
                className="h-8 text-sm"
              />

              <Button
                size="sm"
                className="h-8"
                onClick={addFolder}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}

          {folders.map((folder) => (
            <button
              key={folder.id}
              onClick={() =>
                setSelectedFolder(folder.id)
              }
              className={`group w-full flex items-center justify-between gap-2 p-2 rounded-lg text-sm transition-colors ${
                selectedFolder === folder.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <Folder className="h-4 w-4 shrink-0" />
                {folder.name}
              </span>

              {!isViewOnly && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFolder(folder.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              )}
            </button>
          ))}

          {folders.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4">
              No folders yet
            </p>
          )}
        </aside>

        <main className="flex-1 p-6 overflow-y-auto">
          {currentFolder ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-xl font-bold text-foreground">
                  {currentFolder.name}
                </h1>

                {!isViewOnly && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setShowNewTopic(!showNewTopic)
                    }
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    New Topic Board
                  </Button>
                )}
              </div>

              {showNewTopic && !isViewOnly && (
                <div className="flex gap-2 max-w-sm">
                  <Input
                    placeholder="Topic name"
                    value={newTopicName}
                    onChange={(e) =>
                      setNewTopicName(e.target.value)
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" && addTopic()
                    }
                  />

                  <Button onClick={addTopic}>
                    Create
                  </Button>
                </div>
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentFolder.topics.map((topic) => (
                  <div
                    key={topic.id}
                    className="p-4 rounded-xl border border-border bg-card hover:shadow-glow transition-shadow cursor-pointer group"
                    onClick={() =>
                      navigate(
                        `/smartboard/${currentFolder.id}/${topic.id}`
                      )
                    }
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-primary" />

                        <span className="font-display font-semibold text-foreground">
                          {topic.name}
                        </span>
                      </div>

                      {!isViewOnly && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTopic(topic.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground mt-2">
                      {topic.lines.length} lines
                    </p>
                  </div>
                ))}
              </div>

              {currentFolder.topics.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No topic boards yet</p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <div className="text-center">
                <Folder className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p className="font-display text-lg">
                  Select a folder
                </p>
                <p className="text-sm">
                  or create a new one to get started
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default FileExplorer;