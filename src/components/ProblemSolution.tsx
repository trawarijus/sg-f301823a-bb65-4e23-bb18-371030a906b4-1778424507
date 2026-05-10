import { AlertTriangle, Sparkles } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-muted rounded-[32px] p-8 md:p-12 space-y-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-foreground/60" />
              <h3 className="font-display font-bold text-2xl text-foreground/80">The Problem</h3>
            </div>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Many children struggle with scattered attention, lack of structure, and underdeveloped core skills. 
              Traditional classrooms often miss individual learning styles, leaving natural talents unexplored.
            </p>
          </div>

          <div className="bg-primary rounded-[32px] p-8 md:p-12 space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-foreground" />
              <h3 className="font-display font-bold text-2xl text-foreground">Our Solution</h3>
            </div>
            <p className="text-lg text-foreground leading-relaxed font-semibold">
              Research-backed NTC methodology combined with Montessori principles. 
              Daily structured activities target focus, memory, logic, creativity, and emotional intelligence—with personalized feedback for every child.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}