import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calculator, Sparkles, Loader2, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ProblemInputProps {
  onSolve: (problem: string, solution: string) => void;
}

const MAX_CHARS = 2000;

const EXAMPLES: Record<string, { label: string; problems: string[] }> = {
  mechanics: {
    label: "Mechanics",
    problems: [
      `A simply supported beam of length 2 m carries a uniformly distributed load of 5 kN/m. Calculate the maximum bending moment and draw the shear force and bending moment diagrams.`,
      `A block of mass 10 kg rests on a rough inclined plane at 30°. The coefficient of static friction is 0.4. Determine whether the block slides and find the friction force acting on it.`,
    ],
  },
  thermodynamics: {
    label: "Thermodynamics",
    problems: [
      `An ideal gas undergoes an adiabatic expansion from 200 kPa, 400 K to 100 kPa. Assuming γ = 1.4, find the final temperature and the work done per kg of gas.`,
      `Steam enters a turbine at 4 MPa and 400°C and exits at 10 kPa with a quality of 0.9. Calculate the specific work output and the isentropic efficiency.`,
    ],
  },
  electrical: {
    label: "Electrical",
    problems: [
      `A series RLC circuit has R = 10 Ω, L = 0.1 H and C = 100 μF. It is connected to a 120 V, 60 Hz supply. Find the impedance, current, and power factor.`,
      `Design a first-order low-pass RC filter with a cut-off frequency of 1 kHz. Calculate the required component values and the output voltage at 5 kHz for a 10 V input.`,
    ],
  },
  mathematics: {
    label: "Mathematics",
    problems: [
      `Solve the second-order ODE y'' - 3y' + 2y = e^(2x) with initial conditions y(0) = 1 and y'(0) = 0.`,
      `Find the eigenvalues and eigenvectors of the matrix A = [[4, 1], [2, 3]] and verify the characteristic equation.`,
    ],
  },
};

export function ProblemInput({ onSolve }: ProblemInputProps) {
  const [problem, setProblem] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("mechanics");
  const { toast } = useToast();

  const charCount = problem.length;
  const isOverLimit = charCount > MAX_CHARS;

  const handleSolve = async () => {
    if (!problem.trim() || isOverLimit) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('solve-problem', {
        body: { problem: problem.trim() }
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      if (data?.solution) {
        onSolve(problem, data.solution);
      }
    } catch (error) {
      console.error('Error solving problem:', error);
      toast({
        title: "Error",
        description: "Failed to solve the problem. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadExample = (text: string) => {
    setProblem(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="mb-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-primary to-accent"
        >
          <Calculator className="w-8 h-8 text-primary-foreground" />
        </motion.div>
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Engineering Problem Solver
        </h1>
        <p className="text-muted-foreground text-lg">
          Advanced solution methodology for engineering, mathematics & physics
        </p>
      </div>

      <Card className="p-6 backdrop-blur-sm bg-card/50 border-2">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-foreground">
              Enter Your Problem
            </label>
            <Textarea
              placeholder="Paste your engineering, mathematics, or physics problem here..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="min-h-[200px] font-mono text-sm resize-none"
            />
            <div className={`text-xs mt-1 text-right ${isOverLimit ? "text-destructive font-semibold" : "text-muted-foreground"}`}>
              {charCount} / {MAX_CHARS}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleSolve}
              disabled={!problem.trim() || isLoading || isOverLimit}
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Solving...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Solve Problem
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Example Problems */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Example Problems</span>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {Object.entries(EXAMPLES).map(([key, { label }]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EXAMPLES[activeCategory].problems.map((ex, i) => (
            <button
              key={i}
              onClick={() => loadExample(ex)}
              className="text-left p-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/60 hover:border-primary/40 transition-colors text-xs text-foreground/80 leading-relaxed"
            >
              {ex}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-6 text-center text-sm text-muted-foreground"
      >
        <p className="mb-2 font-medium">Solution includes:</p>
        <div className="flex flex-wrap justify-center gap-3 text-xs">
          {[
            "Problem Restatement",
            "Assumptions & Data",
            "Approach Outline",
            "Step-by-Step Solution",
            "Diagrams",
            "Final Answer",
            "Code Verification",
            "Sanity Checks",
          ].map((item, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full bg-muted text-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

