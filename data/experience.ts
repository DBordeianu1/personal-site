export type Experience = {
  title: string;
  org: string;
  location?: string;
  period: string;
  date: string; // YYYY-MM for sorting
  description: string[];
  category: "work" | "community";
  skills: string[];
  links?: { label: string; url: string }[];
};

export const experiences: Experience[] = [
  {
    title: "Software Developer Co-op, Mission Control",
    org: "Solace",
    location: "Kanata, ON",
    period: "Incoming",
    date: "2027-01",
    description:
      [],
    category: "work",skills: [],
    
  },
  {
    title: "Undergraduate Teaching Assistant",
    org: "University of Ottawa",
    location: "Ottawa, ON",
    period: "Incoming",
    date: "2027-01",
    description:
      [],
    category: "work",skills: [],
    
  },
  {
    title: "Full Stack Developer",
    org: "Centre for Entrepreneurship and Engineering Design (CEED)",
    location: "Ottawa, ON",
    period: "September 2026 – Present",
    date: "2026-09",
    description:
      ["Added two-day support for uOttawa's Design Day event across the public site, database, and API, with schedules loaded from Google Sheets.", "Eliminated manual payments for cash sales, such as locker rentals, by integrating a Shopify webhook into MakerRepo." ],
    category: "work",skills: ["Ruby on Rails", "React", "TypeScript", "AWS S3", "Shopify"],
    links: [
      { label: "MakerRepo", url: "https://makerepo.com" },
      { label: "Design Day", url: "https://designday.makerepo.com" },
    ],

  },
  {
    title: "Software Developer Co-op, Observability",
    org: "Solace",
    location: "Kanata, ON",
    period: "May 2026 – August 2026",
    date: "2026-08",
    description: 
      ["Led a Spring Boot 4 migration across 2 Java microservices, refactoring 125 files to resolve breaking changes in exception handling.","Developed in 2 weeks a full-stack feature that lets the Support team (30+ people) manage Datadog users themselves, replacing ticket filing.", "Built 5 internal Claude Code skills, including a statusline script adopted org-wide."],
    category: "work",skills: ["Spring Boot", "Datadog", "Kubernetes", "Claude Code"],
    
  },
  {
    title: "Government Financial Aid and Awards Clerk",
    org: "University of Ottawa",
    location: "Ottawa, ON",
    period: "May 2025 – April 2026",
    date: "2026-04",
    description:
      ["Managed 1,600+ complex student inquiries, performed scholarship data entry, and analyzed government financial aid applications."],
    category: "work",
    skills: ["Problem Solving", "Student Affairs", "Time Management", "Customer Service"],
  },
  {
    title: "Teaching Assistant and Tutor",
    org: "Kumon",
    location: "Gatineau, QC",
    period: "September 2022 – June 2024",
    date: "2024-06",
    description:
      ["Supported 100+ students in mathematics and English, creating individualized learning strategies based on their goals."],
    category: "work",
    skills: ["Leadership", "Patience", "Communication", "Customer Service"],
  },
  {
    title: "Vice President of External Affairs",
    org: "Computer Science Student Association (CSSA)",
    location: "University of Ottawa",
    period: "May 2026 – Present",
    date: "2026-05",
    description:
      ["Elected with 81% of the vote, secured 3 tech partnerships ($1,700 in funding), and partnered with 2 local restaurants, serving as the primary liaison between the CSSA and external entities."],
    category: "community",
    skills: ["Leadership", "Partnerships", "Collaboration", "Adaptability"],
  },
  {
    title: "Orientation Guide-Mentor",
    org: "CSSA",
    location: "University of Ottawa",
    period: "August 2025 – September 2025",
    date: "2025-09",
    description:
      ["Supported incoming students in integrating the university, shared resources, and cooperated with the guide and executive team of the CSSA."],
    category: "community",
    skills: ["Mentorship", "Collaboration", "Adaptability"],
  },
  {
    title: "Student Cafe Organizer and Fundraising Volunteer",
    org: "Collège Saint-Alexandre de la Gatineau",
    period: "September 2022 – June 2023",
    date: "2023-06",
    description:
      ["Raised $13.5k through daily cafe operations at the Collège Saint-Alexandre student cafe."],
    category: "community",
    skills: ["Fundraising", "Teamwork", "Outreach"],
  },
];
