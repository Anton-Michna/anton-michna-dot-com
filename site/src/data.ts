export const links = {
  github: "https://github.com/Anton-Michna",
  linkedin: "https://www.linkedin.com/in/anton-michna-50168b240/",
  email: "antonmichna@gmail.com",
};

export const about =
  "I'm a software engineer with three years of experience as a full-stack developer, designing APIs, modeling data, and building straightforward interfaces. I enjoy problem solving and creating solutions that are both functional and user-friendly. My goal is to craft software that not only meets requirements but also provides a seamless experience for users.";

export const skills = [
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
];

export type Project = {
  name: string;
  /** Short line under the name on the front of the card. */
  kicker: string;
  description: string;
  tech: string[];
  href: string;
  code?: string;
  /** Screenshot shown on the front of the card. */
  image?: string;
  /** Two label/value pairs shown in the stats box on the back. */
  stats: [string, string][];
};

export const projects: Project[] = [
  {
    name: "4score",
    kicker: "Daily game · guess the score",
    description:
      "A daily sports guessing game. Each round names a championship and a year; guess the final score and name who played.",
    tech: ["Next.js", "TS", "Postgres", "Vercel"],
    href: "https://4score.io",
    image: "/cards/4score.jpg",
    stats: [
      ["Rounds a day", "4"],
      ["Launched", "12/2026"],
    ],
  },
  {
    name: "TFRRS Stats Tool",
    kicker: "Full-stack · XC & track data",
    description:
      "Search athletes and teams, compare fastest averages, and dig into race results.",
    tech: ["React", "TS", "NestJS", "Postgres"],
    href: "https://tfrrs.anton-michna.com",
    code: "https://github.com/Anton-Michna/tfrrs-stats",
    image: "/cards/tfrrs.jpg",
    stats: [
      ["Data since", "9/2005"],
      ["Data through", "10/2026"],
    ],
  },
];

/** Empty sleeves shown after the real cards, so the binder page looks full. */
export const emptySleeves = 1;
