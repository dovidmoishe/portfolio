import { AboutViewModel } from "./types";

export function createAboutViewModel(): AboutViewModel {
  return {
    heading: "About",
    paragraphs: [
      "I'm David Baiye, a software engineer in Lokoja, Nigeria, with 5+ years of professional experience building mobile apps, web interfaces, and backend services.",
      "I’m the co-founder and CTO of Oren, a trading terminal for tokenized stocks.",
      "At NectarFi I build payment and wallet flows in React Native and Expo. I also founded EduLearn.fun, where 1,600+ users learn with AI tutors, quizzes, and personalized roadmaps.",
      "I’m building Enact, an AI video editor that turns structured commands into timeline edits and supports transcripts and exports. I’ve also contributed Rust and GPUI fixes to Cap’s desktop editor and worked on Solana Pay tooling and a Privy authentication template.",
      "I’m studying computer science at Federal University Lafia.",
    ],
    photos: [
      {
        src: "/hero/IMG000.jpg",
        alt: "David Baiye standing outdoors by a colorful mural.",
        caption: "@itsdavetech",
        rotationClassName: "-rotate-11",
        zIndexClassName: "z-10",
      },
      {
        src: "/about-dovidmoishe.jpeg",
        alt: "David Baiye speaking into a microphone at an event.",
        caption: "@dovidmoishe",
        rotationClassName: "rotate-9",
        zIndexClassName: "z-20",
      },
    ],
  };
}
