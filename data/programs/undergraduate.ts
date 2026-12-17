// Undergraduate Program Data

export interface ProgramLink {
  label: string;
  href: string;
}

export interface UndergraduateProgram {
  id: string; // Also the section's anchor on /undergraduate, which site search links to
  category: string;
  title: string;
  description: string;
  links: ProgramLink[];
  image: string; // Decorative photo on the program card
  imagePosition?: string; // CSS object-position for the photo crop (default: centered)
  isAbetAccredited?: boolean;
}

// Linked from the BS CS program resources
export const bsCsCareerMapHref =
  "https://www.cs.csi.cuny.edu/content/Sample_csc_4_yr_degree-career-map.pdf";

export const undergraduatePrograms: UndergraduateProgram[] = [
  {
    id: "aas-computer-technology",
    category: "Associate Degree",
    image: "/home-hero/csi-home-1.jpg",
    imagePosition: "20% 50%", // Keeps the left-hand groups of graduates in frame
    title: "Associate in Applied Science (AAS) in Computer Technology",
    description:
      "The Computer Science department offers a Computer Technology program that focuses on general applications programming. Students can choose either the programming sequence or the information science sequence. Students seeking a Bachelor's degree in Computer Science should consult the requirements for the BS in Computer Science or the BS in Computer Science-Mathematics.",
    links: [
      {
        label: "Sample 2-year plan",
        href: "https://www.cs.csi.cuny.edu/content/Sample_cs_2_yr_plan.pdf",
      },
      {
        label: "Prerequisite Flowchart",
        href: "https://www.cs.csi.cuny.edu/content/CSC_BS_PreRequisite_Flow_Chart_AAS.pdf",
      },
      {
        label: "Degree Requirements",
        href: "https://csi-undergraduate.catalog.cuny.edu/programs/CSCTEC-AAS",
      },
      {
        label: "Degree checklist (Programming Sequence)",
        href: "https://www.cs.csi.cuny.edu/content/checklist_aascs.pdf",
      },
      {
        label: "Degree checklist (Information Science Sequence)",
        href: "https://www.cs.csi.cuny.edu/content/checklist_aasis.pdf",
      },
    ],
  },
  {
    id: "bs-computer-science",
    category: "Bachelor's Degree",
    image: "/faculty-staff.png",
    imagePosition: "37% 20%", // Keeps both people in frame in the narrow card column
    title: "Bachelor of Science (BS) in Computer Science",
    description:
      "The Computer Science program offers a full four-year curriculum in computer science that prepares students for careers as computer professionals and/or for graduate study. The major provides a broad-based background in computer science and includes courses in computer software, systems, mathematics, and computer engineering. A student, under the guidance of a computer science adviser, may also select additional courses to pursue particular interests. Students interested in transferring into the program from the two-year Computer Technology program should consult the department chairperson.",
    isAbetAccredited: true,
    links: [
      { label: "Sample 4-year Degree/Career Map", href: bsCsCareerMapHref },
      { label: "Video", href: "https://www.youtube.com/watch?v=bWYc-P4yyBs" },
      {
        label: "Prerequisite Flowchart",
        href: "https://www.cs.csi.cuny.edu/content/CSC_BS_PreRequisite_Flow_Chart_2023-24_major_catalog.pdf",
      },
      {
        label: "Degree Requirements",
        href: "https://csi-undergraduate.catalog.cuny.edu/programs/CSC-BS",
      },
      {
        label: "Degree checklist (2023-2024 major catalog)",
        href: "https://www.cs.csi.cuny.edu/content/CSC_BS_Pathways_checklist_2023-24-major-catalog.pdf",
      },
      {
        label: "Degree checklist (2021-2023 major catalog)",
        href: "https://www.cs.csi.cuny.edu/content/CSC_BS_Pathways_checklist_2021-23-major-catalog.pdf",
      },
    ],
  },
  {
    id: "bs-cs-math",
    category: "Joint Degree",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop",
    title: "Bachelor of Science (BS) in Computer Science-Mathematics",
    description:
      "The Departments of Computer Science and Mathematics offer a joint BS degree program in Computer Science and Mathematics that provides a balance between these two disciplines with an emphasis on their applied aspects and their relationship to each other. A grade of C or above in CSC 126 (Introduction to Computer Science, 4 credits) is required for admission to the program. Students may repeat the course if necessary.",
    links: [
      {
        label: "Sample 4-year Degree/Career Map",
        href: "https://www.cs.csi.cuny.edu/content/Sample_csc-mth_4_yr_degree-career-map.pdf",
      },
      {
        label: "Degree checklist",
        href: "https://www.cs.csi.cuny.edu/content/CSMTHchecklist.pdf",
      },
      {
        label: "Degree Requirements",
        href: "https://csi-undergraduate.catalog.cuny.edu/programs/CSCMTH-BS",
      },
    ],
  },
  {
    id: "bs-isi",
    category: "Interdisciplinary Degree",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    title: "Bachelor of Science (BS) in Information Systems and Informatics",
    description:
      "The program in Information Systems and Informatics (ISI), offered as an interdisciplinary collaboration between the Departments of Marketing and Computer Science, provides students with core business and technical competencies to traverse the boundary between management and computer information technology. Students learn to design, develop, and implement state-of-the-art information systems to support managerial decision making, statistical modeling, and advanced analytics. The program prepares students for careers as business and systems analysts, designers and developers; data administrators; information systems consultants; and managers in information technology. The curriculum is based upon the guidelines provided by several professional associations including AACSB, ABET, and ACM.",
    links: [
      {
        label: "Sample 4-year Degree/Career Map",
        href: "https://www.cs.csi.cuny.edu/content/Sample_isi_4_yr_degree-career-map.pdf",
      },
      {
        label: "Flowchart",
        href: "https://www.cs.csi.cuny.edu/content/ISIMap.pdf",
      },
      {
        label: "Degree Requirements",
        href: "https://csi-undergraduate.catalog.cuny.edu/programs/INFOSYS-BS",
      },
    ],
  },
];
