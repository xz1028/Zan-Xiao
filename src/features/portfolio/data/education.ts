import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "csust",
    school: "Changsha University of Science and Technology",
    degree: "Bachelor of Engineering (expected 2027)",
    fieldOfStudy: "Electrical Engineering and Automation",
    period: {
      start: "09.2023",
      end: "06.2027",
    },
    description: `- Average score: 87.11/100; GPA: 3.46/4.0.
- Courses and research focus on power systems, renewable energy and intelligent control.
- Annual individual scholarships (top 5%) in 2024 and 2025; Merit Student for academic year 2024–2025 (top 5%), awarded in 2025.`,
    skills: ["Power systems", "Python", "MATLAB", "AutoCAD"],
    isExpanded: true,
  },
]
