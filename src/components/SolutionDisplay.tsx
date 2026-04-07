import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Check, ChevronUp } from "lucide-react";
import { MarkdownContent } from "./MarkdownContent";
import { useToast } from "@/hooks/use-toast";
import "katex/dist/katex.min.css";

interface SolutionDisplayProps {
  problem: string;
  solution: string;
  onBack: () => void;
}

interface ParsedStep {
  title: string;
  content: string;
}

export function SolutionDisplay({ problem, solution, onBack }: SolutionDisplayProps) {
  const [copied, setCopied] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Parse the solution - it could be JSON or plain markdown
  let parsedSteps: ParsedStep[] = [];
  try {
    const jsonMatch = solution.match(/\{[\s\S]*"steps"[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      parsedSteps = parsed.steps as ParsedStep[];
    }
  } catch (e) {
    console.log('Could not parse as JSON, using markdown format');
  }

  // If we couldn't parse JSON, split by step numbers
  if (!parsedSteps || parsedSteps.length === 0) {
    const sections = solution.split(/(?=\d+\.\s+\*\*)/);
    parsedSteps = sections.filter(s => s.trim()).map(section => {
      const titleMatch = section.match(/\d+\.\s+\*\*([^*]+)\*\*/);
      const title = titleMatch ? titleMatch[1].trim() : 'Step';
      const content = section.replace(/\d+\.\s+\*\*[^*]+\*\*\n*/, '').trim();
      return { title, content };
    });
  }

  const handleCopy = async () => {
    try {
      const text = `Problem:\n${problem}\n\nSolution:\n${solution}`;
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({ title: "Copied!", description: "Solution copied to clipboard." });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Copy failed", description: "Could not access clipboard.", variant: "destructive" });
    }
  };

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToStep = (index: number) => {
    const el = document.getElementById(`step-${index}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full max-w-5xl mx-auto" ref={topRef}>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <Button onClick={onBack} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          New Problem
        </Button>
        <Button onClick={handleCopy} variant="outline" size="sm">
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Solution
            </>
          )}
        </Button>
      </div>

      {/* Problem card */}
      <Card className="p-6 mb-6 bg-primary text-primary-foreground">
        <h2 className="text-lg font-semibold mb-2">Problem Statement:</h2>
        <p className="text-sm opacity-90">{problem}</p>
      </Card>

      {/* Step quick-nav */}
      {parsedSteps.length > 1 && (
        <div className="flex gap-2 mb-6 flex-wrap">
          {parsedSteps.map((_: ParsedStep, index: number) => (
            <button
              key={index}
              onClick={() => scrollToStep(index)}
              className="w-8 h-8 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground text-muted-foreground text-xs font-semibold transition-colors"
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}

      {/* Steps */}
      <div className="space-y-6">
        {parsedSteps.map((step: ParsedStep, index: number) => (
          <motion.div
            id={`step-${index}`}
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

      {/* Back to top */}
      {parsedSteps.length > 2 && (
        <div className="mt-8 flex justify-center">
          <Button variant="outline" size="sm" onClick={scrollToTop}>
            <ChevronUp className="w-4 h-4 mr-2" />
            Back to top
          </Button>
        </div>
      )}
    </div>
  );
}

