import { useState } from "react";
import { ProblemInput } from "@/components/ProblemInput";
import { SolutionDisplay } from "@/components/SolutionDisplay";
import { HistoryPanel } from "@/components/HistoryPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useHistory, HistoryEntry } from "@/hooks/use-history";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

const Index = () => {
  const [currentProblem, setCurrentProblem] = useState<string | null>(null);
  const [currentSolution, setCurrentSolution] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const { history, addEntry, removeEntry, clearHistory } = useHistory();

  const handleSolve = (problem: string, solution: string) => {
    setCurrentProblem(problem);
    setCurrentSolution(solution);
    addEntry(problem, solution);
  };

  const handleBack = () => {
    setCurrentProblem(null);
    setCurrentSolution(null);
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    setCurrentProblem(entry.problem);
    setCurrentSolution(entry.solution);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div
        className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--grid-pattern)) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--grid-pattern)) 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-30 flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="View history"
          onClick={() => setHistoryOpen(true)}
          className="relative"
        >
          <Clock className="w-4 h-4" />
          {history.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
              {history.length > 9 ? "9+" : history.length}
            </span>
          )}
        </Button>
        <ThemeToggle />
      </div>

      <div className="relative z-10 py-12">
        {!currentProblem ? (
          <ProblemInput onSolve={handleSolve} />
        ) : (
          <SolutionDisplay
            problem={currentProblem}
            solution={currentSolution || ""}
            onBack={handleBack}
          />
        )}
      </div>

      <HistoryPanel
        history={history}
        onSelect={handleSelectHistory}
        onRemove={removeEntry}
        onClear={clearHistory}
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
      />
    </div>
  );
};

export default Index;

