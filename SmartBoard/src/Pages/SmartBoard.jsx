import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  Play,
  Square,
} from "lucide-react";
import { useToast } from "../hooks/use-toast";

const MAX_LINES = 356;

function SmartBoard() {
  const navigate = useNavigate();
  const { folderId, topicId } = useParams();
  const { toast } = useToast();

  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [session] = useState(() => {
    const s = localStorage.getItem("tst_session");
    return s ? JSON.parse(s) : null;
  });

  const [dataState, setDataState] = useState({
    topicName: "",
    lines: [],
    revealedCount: 0,
  });

  const [isDrawing, setIsDrawing] = useState(false);
  const [lineStarted, setLineStarted] = useState(false);

  const [currentPath, setCurrentPath] = useState([]);

  const isViewOnly = session?.mode === "view";

  useEffect(() => {
    if (!session) {
      navigate("/");
    }
  }, [navigate, session]);

  useEffect(() => {
    const saved = localStorage.getItem("tst_folders");
    let newTopicName = "";

    if (saved) {
      const folders = JSON.parse(saved);

      const folder = folders.find(
        (f) => f.id === folderId
      );

      if (folder) {
        const topic = folder.topics.find(
          (t) => t.id === topicId
        );

        if (topic) {
          newTopicName = topic.name;
        }
      }
    }

    const savedLines = localStorage.getItem(
      `tst_paths_${topicId}`
    );

    let newLines = [];
    let newRevealedCount = 0;

    if (savedLines) {
      const parsed = JSON.parse(savedLines);
      newLines = parsed;
      newRevealedCount = parsed.length;
    }

    // Single setState call with all data updates
    // This batches all data changes from localStorage into one setState call
    setDataState({
      topicName: newTopicName,
      lines: newLines,
      revealedCount: newRevealedCount,
    });
  }, [folderId, topicId]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "hsl(220, 13%, 87%)";
    ctx.lineWidth = 0.5;

    const lineH = 40;

    for (let i = 1; i <= MAX_LINES; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * lineH);
      ctx.lineTo(canvas.width, i * lineH);
      ctx.stroke();
    }

    ctx.strokeStyle = "hsl(217, 91%, 50%)";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const visible = dataState.lines.slice(0, dataState.revealedCount);

    visible.forEach((path) => {
      if (path.length < 2) return;

      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);

      path.forEach((p) => {
        ctx.lineTo(p.x, p.y);
      });

      ctx.stroke();
    });

    if (currentPath.length > 1) {
      ctx.beginPath();
      ctx.moveTo(currentPath[0].x, currentPath[0].y);

      currentPath.forEach((p) => {
        ctx.lineTo(p.x, p.y);
      });

      ctx.stroke();
    }
  }, [dataState.lines, currentPath, dataState.revealedCount]);

  const getPos = (e) => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return { x: 0, y: 0 };
    }

    const rect = canvas.getBoundingClientRect();

    if ("touches" in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleStart = (e) => {
    if (isViewOnly || !lineStarted) return;

    setIsDrawing(true);
    setCurrentPath([getPos(e)]);
  };

  const handleMove = (e) => {
    if (!isDrawing) return;

    setCurrentPath((prev) => [
      ...prev,
      getPos(e),
    ]);
  };

  const handleEnd = () => {
    if (!isDrawing) return;

    setIsDrawing(false);

    if (currentPath.length > 1) {
      if (dataState.lines.length >= MAX_LINES) {
        toast({
          title: `Maximum ${MAX_LINES} lines reached`,
          variant: "destructive",
        });

        setCurrentPath([]);
        return;
      }

      const newLines = [...dataState.lines, currentPath];

      setDataState(prev => ({
        ...prev,
        lines: newLines,
        revealedCount: newLines.length
      }));

      localStorage.setItem(
        `tst_paths_${topicId}`,
        JSON.stringify(newLines)
      );
    }

    setCurrentPath([]);
  };

  const startLine = () => {
    if (dataState.lines.length >= MAX_LINES) {
      toast({
        title: `Maximum ${MAX_LINES} lines reached`,
        variant: "destructive",
      });

      return;
    }

    setLineStarted(true);

    toast({
      title: "Draw on the board",
    });
  };

  const stopLine = () => {
    setLineStarted(false);

    toast({
      title: "Line stopped",
    });
  };

  const revealNext = () => {
    if (dataState.revealedCount < dataState.lines.length) {
      setDataState(prev => ({
        ...prev,
        revealedCount: prev.revealedCount + 1
      }));
    }
  };

  const revealPrev = () => {
    if (dataState.revealedCount > 0) {
      setDataState(prev => ({
        ...prev,
        revealedCount: prev.revealedCount - 1
      }));
    }
  };

  const revealAll = () => {
    setDataState(prev => ({
      ...prev,
      revealedCount: dataState.lines.length
    }));
  };

  const closeAll = () => {
    setDataState(prev => ({
      ...prev,
      revealedCount: 0
    }));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-4 py-2 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/explorer")}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>

          <span className="font-display font-semibold text-foreground">
            {dataState.topicName}
          </span>

          {isViewOnly && (
            <span className="flex items-center gap-1 text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full">
              <Eye className="h-3 w-3" />
              View Only
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {!isViewOnly && (
            <>
              {!lineStarted ? (
                <Button
                  size="sm"
                  onClick={startLine}
                  className="gradient-primary border-0 text-primary-foreground"
                >
                  <Play className="h-3 w-3 mr-1" />
                  Start Line
                </Button>
              ) : (
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={stopLine}
                >
                  <Square className="h-3 w-3 mr-1" />
                  Stop Line
                </Button>
              )}
            </>
          )}

          <Button
            size="sm"
            variant="outline"
            onClick={revealPrev}
            disabled={dataState.revealedCount === 0}
          >
            <ChevronUp className="h-4 w-4 mr-1" />
            Reveal Back
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={revealNext}
            disabled={dataState.revealedCount >= dataState.lines.length}
          >
            <ChevronDown className="h-4 w-4 mr-1" />
            Reveal Next
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={closeAll}
          >
            <EyeOff className="h-4 w-4 mr-1" />
            Close All
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={revealAll}
          >
            <Layers className="h-4 w-4 mr-1" />
            Reveal All
          </Button>
        </div>
      </header>

      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4"
      >
        <div className="mx-auto max-w-5xl bg-card rounded-xl border border-border shadow-glow overflow-hidden">
          <canvas
            ref={canvasRef}
            className="w-full touch-none"
            style={{
              height: `${MAX_LINES * 40}px`,
              cursor: lineStarted
                ? "crosshair"
                : "default",
            }}
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          />
        </div>
      </div>

      <footer className="bg-card border-t border-border px-4 py-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Lines: {dataState.lines.length} / {MAX_LINES}
        </span>

        <span>
          Revealed: {dataState.revealedCount} / {dataState.lines.length}
        </span>

        <span>
          {lineStarted
            ? "✏️ Drawing active"
            : "Click Start Line to draw"}
        </span>
      </footer>
    </div>
  );
}

export default SmartBoard;