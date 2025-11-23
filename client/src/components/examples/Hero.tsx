import { Hero } from "../Hero";

export default function HeroExample() {
  return <Hero onCreateBook={() => console.log("Create book clicked")} />;
}
