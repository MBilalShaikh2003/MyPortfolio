export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "C++"],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "MUI",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "OpenAI API"],
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    category: "DevOps & Cloud",
    items: [
      "Docker",
      "AWS",
      "Linux / VPS (Contabo)",
      "Vercel",
      "CI/CD (GitHub Actions)",
    ],
  },
  {
    category: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Android Studio",
      "Claude",
      "ChatGPT",
      "GitHub Copilot",
    ],
  },
];
