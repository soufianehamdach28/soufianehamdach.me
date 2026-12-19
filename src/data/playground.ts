export interface PlaygroundItem {
  title: string;
  description: string;
  image: string;
  tags: string[];
  slug: string;
}

export const playgroundItems: PlaygroundItem[] = [
  {
    title: "Particle Effects",
    description:
      "Interactive HTML5 Canvas particle system with real-time physics-based animations and custom controls.",
    image: "/images/playground/particle-effects.png",
    tags: ["Canvas", "Animation", "Physics"],
    slug: "particle-effects",
  },
];
