export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "UrApp Technologies",
    period: "Mar 2026 — Present",
    current: true,
    points: [
      "Building full-stack web and mobile apps with React.js, Next.js, TypeScript and React Native.",
      "Integrating REST APIs and real-time features, plus mobile screens built with React Native and Android Studio.",
      "Working remotely with US-based clients in an async, distributed-team environment.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "360XpertSolution",
    period: "Apr 2025 — Dec 2025",
    points: [
      "Built and deployed full-stack applications for real clients using React, Next.js and TypeScript.",
      "Deployed Node.js backends on a Contabo VPS using Docker containers, plus AWS infrastructure.",
      "Set up CI/CD pipelines with GitHub Actions for automated builds and deployments.",
    ],
  },
  {
    role: "Web Development Training",
    company: "SMIT (Saylani Mass IT Training)",
    period: "2023 — 2024",
    points: [
      "Completed an intensive MERN stack training program covering MongoDB, Express, React and Node.js.",
      "Built multiple full-stack projects applying modern JavaScript and database design practices.",
    ],
  },
];
