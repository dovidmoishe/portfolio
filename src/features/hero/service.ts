import { HeroViewModel } from "./types";

export function createHeroViewModel(): HeroViewModel {
  return {
    profile: {
      name: "Dave",
      title: "Software Engineer",
      tagline:
        "I build web and mobile products, from AI tutors to trading tools on Solana.",
      imageSrc: "/hero/IMG000.jpg",
      imageAlt: "David Baiye in front of a mural holding a phone in a workspace.",
    },
  };
}
