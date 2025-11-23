import { BookOpen, Palette, Edit3 } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Unlimited Pages",
    description:
      "Create books as long as your imagination takes you. No limits on page count or content length.",
  },
  {
    icon: Palette,
    title: "Custom Covers",
    description:
      "Design beautiful book covers with our intuitive cover creator. Choose colors, fonts, and layouts.",
  },
  {
    icon: Edit3,
    title: "Rich Editing Tools",
    description:
      "Format your text with headings, lists, and styles. Create professional-looking pages effortlessly.",
  },
];

export function Features() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12">
          Everything You Need to Create
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 text-center space-y-4" data-testid={`card-feature-${index}`}>
              <div className="flex justify-center">
                <div className="p-4 rounded-lg bg-primary/10">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
