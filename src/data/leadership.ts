export type LeadershipPosition = {
  title: string;
  period?: string;
};

export type LeadershipItem = {
  id: string;
  organization: string;
  affiliation: string;
  period: string;
  positions: LeadershipPosition[];
  logo?: string;
  logoFallback?: string;
};

export const leadership: LeadershipItem[] = [
  {
    id: "ieee-computer-society",
    organization: "IEEE Computer Society",
    affiliation: "Student Branch, University of Moratuwa",
    period: "Mar 2025 – Present",
    logo: "/images/leadership/ieee-cs.svg",
    logoFallback: "IEEE",
    positions: [
      { title: "Secretary", period: "Jan 2026 – Present" },
      {
        title: "Committee Lead – Public Relations",
        period: "Mar 2025 – Dec 2025",
      },
    ],
  },
  {
    id: "siee",
    organization:
      "Society for Innovation Engineering and Entrepreneurship (SIEE)",
    affiliation: "University of Moratuwa",
    period: "Oct 2024 – Present",
    logo: "/images/leadership/siee.svg",
    logoFallback: "SIEE",
    positions: [
      { title: "Secretary", period: "Jan 2026 – Present" },
      {
        title: "Member – Industrial Relations and Education Committee",
        period: "Oct 2024 – Dec 2025",
      },
    ],
  },
  {
    id: "sliot-competition-2025",
    organization: "SLIoT Competition 2025",
    affiliation: "Department of CSE, University of Moratuwa",
    period: "Dec 2024 – Apr 2025",
    logo: "/images/leadership/sliot.svg",
    logoFallback: "SL",
    positions: [{ title: "Publicity Committee Member & Event Compere" }],
  },
  {
    id: "code-jam-2025",
    organization: "Code Jam 2025",
    affiliation: "Department of CSE, University of Moratuwa",
    period: "Apr 2025 – May 2025",
    logo: "/images/leadership/code-jam.svg",
    logoFallback: "CJ",
    positions: [{ title: "Organizing Committee Member & Workshop Moderator" }],
  },
  {
    id: "careers-day-2025",
    organization: "Careers Day 2025",
    affiliation: "Department of CSE, University of Moratuwa",
    period: "Mar 2025",
    logo: "/images/leadership/cse.svg",
    logoFallback: "CD",
    positions: [{ title: "Company Coordinator – CodeGen International" }],
  },
];
