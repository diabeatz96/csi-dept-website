// Minor Programs Data

export interface MinorProgram {
  id: string;
  title: string;
  href: string; // Requirements in the CUNY catalog
  note: string; // One line under the title
}

export const minorPrograms: MinorProgram[] = [
  {
    id: "cs-minor",
    title: "Computer Science Minor",
    href: "https://csi-undergraduate.catalog.cuny.edu/programs/CSC-MIN",
    note: "Computer Engineering Sequence or Computer Applications Programming Sequence",
  },
  {
    id: "cyber-sec",
    title: "Cyber Security Minor",
    href: "https://csi-undergraduate.catalog.cuny.edu/programs/CYBSEC-MIN",
    note: "Network defense and information security",
  },
  {
    id: "data-science",
    title: "Data Science Minor",
    href: "https://csi-undergraduate.catalog.cuny.edu/programs/DATASC-MIN",
    note: "Analytics and machine learning",
  },
  {
    id: "comp-ling",
    title: "Computational Linguistics Minor",
    href: "https://csi-undergraduate.catalog.cuny.edu/programs/CMPLNG-MIN",
    note: "Language processing and AI",
  },
];
