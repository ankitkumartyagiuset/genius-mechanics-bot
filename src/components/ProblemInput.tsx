import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calculator, Sparkles, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ProblemInputProps {
  onSolve: (problem: string, solution: string) => void;
}

const EXAMPLE_PROBLEM = `A simply supported beam of length 2 m carries a uniformly distributed load of 5 kN/m. Calculate the maximum bending moment and draw the shear force and bending moment diagrams.`;

export function ProblemInput({ onSolve }: ProblemInputProps) {
  const [problem, setProblem] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSolve = async () => {
    if (!problem.trim()) return;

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

  const loadExample = () => {
    setProblem(EXAMPLE_PROBLEM);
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
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleSolve}
              disabled={!problem.trim() || isLoading}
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
            <Button
              onClick={loadExample}
              variant="outline"
              size="lg"
              disabled={isLoading}
            >
              Load Example
            </Button>
          </div>
        </div>
      </Card>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-6 text-center text-sm text-muted-foreground"
      >
        <p className="mb-2 font-medium">Solution includes:</p>
        <div className="flex flex-wrap justify-center gap-3 text-xs">
          {[
            "Problem Restatement",
            "Assumptions & Data",
            "Approach Outline",
            "Step-by-Step Solution",
            "Alternative Methods",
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
