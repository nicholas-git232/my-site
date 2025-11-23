import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/digital_book_creation_hero.png";

interface HeroProps {
  onCreateBook?: () => void;
}

export function Hero({ onCreateBook }: HeroProps) {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
          Create & Share Your Digital Stories
        </h1>
        <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
          Unlimited pages, custom covers, and powerful editing tools
        </p>
        <div className="pt-4">
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary/90 backdrop-blur-sm border border-primary-border hover:bg-primary"
            onClick={onCreateBook}
            data-testid="button-hero-create"
          >
            Create Your First Book
          </Button>
        </div>
      </div>
    </section>
  );
}
