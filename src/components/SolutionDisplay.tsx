import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

interface SolutionDisplayProps {
  problem: string;
  onBack: () => void;
}

export function SolutionDisplay({ problem, onBack }: SolutionDisplayProps) {
  const solutionSteps = [
    {
      title: "1. Problem Restatement",
      content: (
        <>
          <p className="mb-3">
            We have a simply supported beam subjected to a uniformly distributed load (UDL).
          </p>
          <div className="pl-4 border-l-2 border-accent space-y-1 text-sm">
            <p><strong>Given:</strong></p>
            <p>• Beam length: L = 2 m</p>
            <p>• Uniformly distributed load: w = 5 kN/m</p>
            <p>• Support conditions: Simply supported at both ends</p>
          </div>
          <p className="mt-3">
            <strong>Required:</strong> Maximum bending moment and shear force & bending moment diagrams.
          </p>
        </>
      ),
    },
    {
      title: "2. Assumptions & Known Data",
      content: (
        <div className="space-y-3">
          <div className="bg-equation-bg p-4 rounded-lg">
            <p className="font-semibold mb-2">Assumptions:</p>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>The beam is prismatic (constant cross-section)</li>
              <li>Material is homogeneous and isotropic</li>
              <li>Deflections are small (linear elastic behavior)</li>
              <li>Beam theory (Euler-Bernoulli) applies</li>
              <li>Self-weight is negligible compared to applied load</li>
            </ul>
          </div>
          <div className="bg-equation-bg p-4 rounded-lg">
            <p className="font-semibold mb-2">Known Parameters:</p>
            <ul className="space-y-1 text-sm">
              <li>L = 2.0 m</li>
              <li>w = 5.0 kN/m</li>
              <li>Total load W = w × L = 10 kN</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "3. Approach & Theory",
      content: (
        <>
          <p className="mb-3">
            We'll use <strong>classical beam theory</strong> for a simply supported beam with UDL:
          </p>
          <div className="space-y-3">
            <div>
              <p className="font-semibold text-sm mb-2">Governing Equations:</p>
              <BlockMath math="V(x) = \frac{dM}{dx}" />
              <BlockMath math="M(x) = \int V(x) \, dx" />
            </div>
            <div>
              <p className="font-semibold text-sm mb-2">Boundary Conditions:</p>
              <ul className="list-disc list-inside space-y-1 text-sm pl-4">
                <li>At x = 0: M(0) = 0 (simply supported)</li>
                <li>At x = L: M(L) = 0 (simply supported)</li>
              </ul>
            </div>
            <div className="bg-muted p-3 rounded text-sm">
              <p className="font-semibold mb-1">Solution Strategy:</p>
              <p>1. Calculate support reactions using equilibrium</p>
              <p>2. Derive shear force equation V(x)</p>
              <p>3. Derive bending moment equation M(x)</p>
              <p>4. Find maximum values and plot diagrams</p>
            </div>
          </div>
        </>
      ),
    },
    {
      title: "4. Step-by-Step Solution",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">A</span>
              Calculate Support Reactions
            </h4>
            <p className="text-sm mb-2">For a symmetrically loaded simply supported beam:</p>
            <BlockMath math="R_A = R_B = \frac{wL}{2} = \frac{5 \times 2}{2} = 5 \text{ kN}" />
          </div>

          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">B</span>
              Shear Force at distance x from left support
            </h4>
            <BlockMath math="V(x) = R_A - wx = 5 - 5x \text{ kN}" />
            <p className="text-sm mt-2">At x = 0: V(0) = 5 kN</p>
            <p className="text-sm">At x = 1 m (midspan): V(1) = 0 kN</p>
            <p className="text-sm">At x = 2 m: V(2) = -5 kN</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">C</span>
              Bending Moment at distance x
            </h4>
            <BlockMath math="M(x) = R_A \cdot x - w \cdot x \cdot \frac{x}{2} = 5x - \frac{5x^2}{2}" />
            <BlockMath math="M(x) = 5x - 2.5x^2 \text{ kN·m}" />
          </div>

          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs">D</span>
              Maximum Bending Moment
            </h4>
            <p className="text-sm mb-2">Maximum occurs where V(x) = 0, at x = L/2 = 1 m:</p>
            <BlockMath math="M_{\max} = M(1) = 5(1) - 2.5(1)^2 = 2.5 \text{ kN·m}" />
            <div className="bg-accent/10 border-l-4 border-accent p-3 rounded text-sm mt-2">
              <p className="font-semibold">Alternative formula for UDL on simply supported beam:</p>
              <BlockMath math="M_{\max} = \frac{wL^2}{8} = \frac{5 \times 2^2}{8} = 2.5 \text{ kN·m} \quad \checkmark" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "5. Diagrams",
      content: (
        <div className="space-y-4">
          <div className="bg-card p-4 rounded-lg border">
            <h4 className="font-semibold mb-3">Shear Force Diagram (SFD)</h4>
            <div className="bg-muted p-4 rounded h-32 flex items-center justify-center">
              <svg viewBox="0 0 400 120" className="w-full max-w-md">
                <line x1="20" y1="100" x2="380" y2="100" stroke="currentColor" strokeWidth="1" />
                <line x1="20" y1="20" x2="20" y2="100" stroke="currentColor" strokeWidth="1" />
                <line x1="20" y1="30" x2="200" y2="100" stroke="hsl(var(--accent))" strokeWidth="2" />
                <line x1="200" y1="100" x2="380" y2="30" stroke="hsl(var(--accent))" strokeWidth="2" />
                <text x="10" y="35" fontSize="12" fill="currentColor">+5</text>
                <text x="10" y="110" fontSize="12" fill="currentColor">0</text>
                <text x="370" y="35" fontSize="12" fill="currentColor">-5</text>
                <text x="180" y="115" fontSize="12" fill="currentColor">kN</text>
              </svg>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Linear variation from +5 kN to -5 kN, crossing zero at midspan</p>
          </div>

          <div className="bg-card p-4 rounded-lg border">
            <h4 className="font-semibold mb-3">Bending Moment Diagram (BMD)</h4>
            <div className="bg-muted p-4 rounded h-32 flex items-center justify-center">
              <svg viewBox="0 0 400 120" className="w-full max-w-md">
                <line x1="20" y1="100" x2="380" y2="100" stroke="currentColor" strokeWidth="1" />
                <line x1="20" y1="20" x2="20" y2="100" stroke="currentColor" strokeWidth="1" />
                <path d="M 20 100 Q 200 20 380 100" stroke="hsl(var(--accent))" strokeWidth="2" fill="none" />
                <circle cx="200" cy="20" r="3" fill="hsl(var(--accent))" />
                <text x="205" y="18" fontSize="12" fill="currentColor">2.5 kN·m</text>
                <text x="15" y="110" fontSize="12" fill="currentColor">0</text>
                <text x="370" y="110" fontSize="12" fill="currentColor">0</text>
              </svg>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Parabolic shape with maximum 2.5 kN·m at center, zero at supports</p>
          </div>
        </div>
      ),
    },
    {
      title: "6. Final Answer",
      content: (
        <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-6 rounded-lg border-2 border-accent">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-lg mb-3">Solution Summary</h4>
              <div className="space-y-2">
                <p className="text-sm"><strong>Maximum Bending Moment:</strong></p>
                <BlockMath math="M_{\max} = 2.5 \text{ kN·m (at midspan)}" />
                <p className="text-sm mt-3"><strong>Support Reactions:</strong></p>
                <BlockMath math="R_A = R_B = 5.0 \text{ kN}" />
                <p className="text-sm mt-3"><strong>Maximum Shear Force:</strong></p>
                <BlockMath math="V_{\max} = \pm 5.0 \text{ kN (at supports)}" />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "7. Code Verification",
      content: (
        <div>
          <p className="text-sm mb-3">Python code to verify calculations and plot diagrams:</p>
          <pre className="bg-code-bg text-code-text p-4 rounded-lg overflow-x-auto text-xs font-mono">
{`import numpy as np
import matplotlib.pyplot as plt

# Parameters
L = 2.0  # beam length (m)
w = 5.0  # UDL (kN/m)

# Position array
x = np.linspace(0, L, 100)

# Support reactions
R_A = R_B = w * L / 2
print(f"Support reactions: R_A = R_B = {R_A} kN")

# Shear force
V = R_A - w * x
print(f"Shear at midspan: {R_A - w * (L/2)} kN")

# Bending moment
M = R_A * x - w * x**2 / 2
M_max = np.max(M)
x_max = x[np.argmax(M)]
print(f"Maximum moment: {M_max:.2f} kN·m at x = {x_max:.2f} m")

# Verify using formula
M_max_formula = w * L**2 / 8
print(f"Verification: M_max = wL²/8 = {M_max_formula:.2f} kN·m")

# Plot
fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(10, 8))
ax1.plot(x, V, 'b-', linewidth=2)
ax1.axhline(0, color='k', linestyle='--', alpha=0.3)
ax1.set_ylabel('Shear Force (kN)')
ax1.set_title('Shear Force Diagram')
ax1.grid(True, alpha=0.3)

ax2.plot(x, M, 'r-', linewidth=2)
ax2.axhline(0, color='k', linestyle='--', alpha=0.3)
ax2.plot(x_max, M_max, 'ro', markersize=8)
ax2.set_xlabel('Distance along beam (m)')
ax2.set_ylabel('Bending Moment (kN·m)')
ax2.set_title('Bending Moment Diagram')
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()`}
          </pre>
        </div>
      ),
    },
    {
      title: "8. Sanity Check & Discussion",
      content: (
        <div className="space-y-4">
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">✓ Reasonableness Check</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <strong>Units:</strong> Moment is in kN·m ✓ (force × distance)
              </li>
              <li>
                <strong>Magnitude:</strong> For a 10 kN total load on 2 m span, M = 2.5 kN·m seems reasonable
              </li>
              <li>
                <strong>Location:</strong> Maximum moment at center is expected for symmetric loading ✓
              </li>
              <li>
                <strong>Equilibrium:</strong> R_A + R_B = 10 kN = total load ✓
              </li>
              <li>
                <strong>Boundary:</strong> M = 0 at both supports (simply supported condition) ✓
              </li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">📊 Key Observations</h4>
            <ul className="space-y-2 text-sm">
              <li>• SFD shows linear variation (typical for UDL)</li>
              <li>• BMD shows parabolic shape (integration of linear shear)</li>
              <li>• Shear changes sign at midspan where moment is maximum</li>
              <li>• Symmetric loading produces symmetric diagrams</li>
            </ul>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">⚠️ Assumptions & Limitations</h4>
            <ul className="space-y-2 text-sm">
              <li>• Analysis assumes elastic behavior (no yielding)</li>
              <li>• Deflection check should be performed for serviceability</li>
              <li>• Cross-section must be designed to resist M_max and V_max</li>
              <li>• Real beams may have self-weight (typically adds ~10-20%)</li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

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
        {solutionSteps.map((step, index) => (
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
              <div className="text-foreground">{step.content}</div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
