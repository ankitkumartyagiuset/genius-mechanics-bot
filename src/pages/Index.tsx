import { useState } from "react";
import { ProblemInput } from "@/components/ProblemInput";
import { SolutionDisplay } from "@/components/SolutionDisplay";

const Index = () => {
  const [currentProblem, setCurrentProblem] = useState<string | null>(null);
  const [currentSolution, setCurrentSolution] = useState<string | null>(null);

  const handleSolve = (problem: string, solution: string) => {
    setCurrentProblem(problem);
    setCurrentSolution(solution);
  };

  const handleBack = () => {
    setCurrentProblem(null);
    setCurrentSolution(null);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" 
           style={{
             backgroundImage: `linear-gradient(hsl(var(--grid-pattern)) 1px, transparent 1px),
                               linear-gradient(90deg, hsl(var(--grid-pattern)) 1px, transparent 1px)`,
             backgroundSize: '20px 20px'
           }} 
      />
      
      <div className="relative z-10 py-12">
        {!currentProblem ? (
          <ProblemInput onSolve={handleSolve} />
        ) : (
          <SolutionDisplay 
            problem={currentProblem} 
            solution={currentSolution || ''}
            onBack={handleBack} 
          />
        )}
      </div>
    </div>
  );
};

export default Index;
