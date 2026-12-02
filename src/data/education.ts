export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "BS Software Engineering",
    school: "University of Karachi (UBIT)",
    period: "Expected Nov 2026",
    detail: "CGPA 3.4 / 4.0",
  },
];
