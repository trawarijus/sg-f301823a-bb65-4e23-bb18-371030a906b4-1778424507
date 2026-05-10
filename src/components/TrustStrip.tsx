import { Users, Target, Calendar, MessageSquare } from "lucide-react";

export function TrustStrip() {
  const features = [
    { icon: Users, label: "Ages 3–12" },
    { icon: Target, label: "Focus Training" },
    { icon: Calendar, label: "Daily Activities" },
    { icon: MessageSquare, label: "Talent Feedback" },
  ];

  return (
    <section className="py-12 border-y border-border/40 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.label} className="flex flex-col items-center gap-3 text-center">
              <feature.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
              <p className="font-semibold text-foreground">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}