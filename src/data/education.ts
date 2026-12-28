export type EducationItem = {
  id: string;
  institution: string;
  qualification: string;
  period?: string;
  level: "university" | "school";
  specialization?: string;
  minor?: string;
  academicDetails?: string[];
  location?: string;
  cgpa?: string;
  description?: string;
  achievements?: string[];
  logo?: string;
  website?: string;
};

export const education: EducationItem[] = [
  {
    id: "university-of-moratuwa",
    institution: "University of Moratuwa",
    qualification: "B.Sc. Engineering (Hons) in Computer Science and Engineering",
    logo: "/images/education/uom.png",
    specialization: "Data Science and Engineering",
    minor: "Mathematics",
    period: "2023 – 2027 (Expected)",
    level: "university",
    location: "Moratuwa, Sri Lanka",
    cgpa: "3.82 / 4.00",
    achievements: ["Dean’s List - Semesters 2, 5, 6 and 7"],
  },
  {
    id: "ferguson-high-school",
    institution: "Ferguson High School, Ratnapura",
    qualification: "G.C.E. Advanced Level",
    logo: "/images/education/school.png",
    academicDetails: [
      "Physical Science Stream (Combined Mathematics, Physics, Chemistry)",
    ],
    period: "2021 (2022)",
    location: "Ratnapura, Sri Lanka",
    level: "school",
    achievements: [
      "Z-Score: 2.3164",
      "District Rank: 12",
      "Island Rank: 368",
    ],
  },
  {
    id: "ferguson-high-school-ordinary-level",
    institution: "Ferguson High School, Ratnapura",
    qualification: "G.C.E. Ordinary Level",
    logo: "/images/education/school.png",
    academicDetails: [
      "9 A passes (including Mathematics, Science and ICT)",
    ],
    period: "2018",
    level: "school",
    location: "Ratnapura, Sri Lanka",
  },
];
