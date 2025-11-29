import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { MarkdownContent } from "./MarkdownContent";
import "katex/dist/katex.min.css";

interface SolutionDisplayProps {
  problem: string;
  solution: string;
  onBack: () => void;
}

export function SolutionDisplay({ problem, solution, onBack }: SolutionDisplayProps) {
  // Parse the solution - it could be JSON or plain markdown
  let parsedSteps;
  try {
    const jsonMatch = solution.match(/\{[\s\S]*"steps"[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      parsedSteps = parsed.steps;
    }
  } catch (e) {
    console.log('Could not parse as JSON, using markdown format');
  }

  // If we couldn't parse JSON, split by step numbers
  if (!parsedSteps) {
    const sections = solution.split(/(?=\d+\.\s+\*\*)/);
    parsedSteps = sections.filter(s => s.trim()).map(section => {
      const titleMatch = section.match(/\d+\.\s+\*\*([^*]+)\*\*/);
      const title = titleMatch ? titleMatch[1].trim() : 'Step';
      const content = section.replace(/\d+\.\s+\*\*[^*]+\*\*\n*/, '').trim();
      return { title, content };
    });
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Button
        onClick={onBack}
        variant="outline"
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        New Problem
      </Button>

      <Card className="p-6 mb-6 bg-primary text-primary-foreground">
        <h2 className="text-lg font-semibold mb-2">Problem Statement:</h2>
        <p className="text-sm opacity-90">{problem}</p>
      </Card>

      <div className="space-y-6">
        {parsedSteps.map((step: any, index: number) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-primary flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <div className="text-foreground">
                <MarkdownContent content={step.content} />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
