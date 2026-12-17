// Graduate Program Data (text follows https://www.cs.csi.cuny.edu/graduate.html)

import type { SpecializationCourse } from "./specializations";
import type { ProgramLink } from "./undergraduate";

export interface GraduateSpecialization {
  id: string; // Also the card's anchor on /graduate, which site search links to
  title: string;
  image: string; // Decorative photo in the card header
  courses: SpecializationCourse[];
}

export interface CoreCourse {
  code: string;
  title: string;
  alternative?: SpecializationCourse;
}

export interface AdmissionRequirement {
  text: string;
  details?: string[];
}

export const graduateCatalogHref = "https://csi-graduate.catalog.cuny.edu/";

// Contact details come from data/people/faculty.ts
export const graduateAdvisorId = "xiaowen-zhang";

export const msProgram = {
  image: "/programs/ms-graduates.jpg", // Decorative photo on the program card
  description: [
    "The program is designed to provide advanced education in this rapidly evolving and challenging discipline. It serves those students who wish to increase their professional competence for business, industry, and research and development laboratories, as well as those students who wish to enter careers in research and teaching. Students may continue in doctoral programs in computer science including the City University program in which CSI participates.",
    "All students are required to take 10 graduate courses (30 credits). These include three foundation courses, and seven additional Computer Science graduate courses. The three foundation courses cover theoretical computer science, advanced operating systems, computer architecture/parallel programming. Courses to meet the remaining requirements are chosen in consultation with a graduate program adviser to create a program that meets the needs of the individual student.",
    "Any other registered CSI graduate course in computer science shall be counted as an elective for the purposes of fulfilling the MS in Computer Science degree requirements, with the following exceptions: those courses specifically identified as computing for teachers or other computer science teacher education courses or those courses identified as graduate proficiency courses.",
  ],
  links: [
    { label: "Degree Requirements", href: "https://csi-graduate.catalog.cuny.edu/programs/CSC-MS" },
    { label: "Tuition", href: "https://csi-graduate.catalog.cuny.edu/financial-aid-and-tuition/tuition-and-fees" },
    { label: "Apply to MS Online", href: "https://www.csi.cuny.edu/admissions/graduate-admissions/graduate-applications" },
    {
      label: "International Applicants",
      href: "https://www.csi.cuny.edu/admissions/graduate-admissions/international-applicants",
    },
  ] satisfies ProgramLink[],
  admissionRequirements: [
    {
      text: "A Bachelor of Science degree in Computer Science or related area with a B average (3.0 out of 4.0) overall and in the major.",
    },
    { text: "Resume or CV" },
    {
      text: "Demonstrable knowledge of:",
      details: [
        "High-Level Programming Language(s), Data Structures, Software Design, Operating Systems",
        "Digital Design, Computer Architecture",
        "Discrete Mathematics, Calculus",
        "Probability or Linear Algebra",
      ],
    },
  ] satisfies AdmissionRequirement[],
  admissionNotes: [
    "Students who satisfy the requirements listed below will be admitted as matriculated graduate students.",
    "Students transferring from other related majors will be permitted to remedy undergraduate course deficiencies as follows: students missing any of the listed subject(s) must take the corresponding undergraduate courses or take a challenge exam. No more than nine graduate credits may be completed before deficiencies have been remedied. Undergraduate courses taken to remove deficiencies must be in addition to the regular coursework for the MS degree.",
  ],
  degreeRequirements: {
    summary: "A program of 10 courses (30 credits) with at least a 3.0 (B) average.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2670&auto=format&fit=crop", // Core courses card header
    coreCourses: [
      { code: "CSC 716", title: "Advanced Operating Systems" },
      { code: "CSC 727", title: "Algorithms and Information Structures" },
      {
        code: "CSC 740",
        title: "Computer Systems Design",
        alternative: { code: "CSC 770", title: "Parallel Computing" },
      },
      {
        code: "CSC 759",
        title: "Graduate Research Laboratory",
        alternative: { code: "CSC 799", title: "Thesis Research" },
      },
    ] satisfies CoreCourse[],
    // The original page lists CSC 702 twice; it's listed once here
    excludedCourses: ["CSC 602", "CSC 702", "CSC 704"],
    thesisNote:
      "Exceptional students may be permitted to satisfy six credits of the total credit requirement with a master's thesis.",
    // Shown with the specializations
    specializationRule: "For specialization one must take two courses from one area and complete a master's thesis or project.",
  },
};

export const graduateSpecializationsIntro =
  "Certain specialization areas within computer science are well represented by the department faculty research interests. Students interested in specializing in an area specified below are advised to select courses from the courses listed in that area. For additional CUNY Graduate Center courses in a specialization area, consult the graduate program coordinator.";

export const graduateSpecializations: GraduateSpecialization[] = [
  {
    id: "ai-data",
    title: "Artificial Intelligence and Data Analytics",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2670&auto=format&fit=crop",
    courses: [
      { code: "CSC 706", title: "Computer Graphics" },
      { code: "CSC 725", title: "Computer Vision" },
      { code: "CSC 731", title: "Artificial Intelligence and Knowledge Engineering" },
      { code: "CSC 732", title: "Neural Networks and Pattern Recognition" },
      { code: "CSC 733", title: "Natural Language Processing" },
      { code: "CSC 735", title: "Machine Learning and Data Mining" },
      { code: "CSC 741", title: "Digital Image Processing" },
      { code: "CSC 747", title: "Digital Signal Processing" },
      { code: "CSC 767", title: "Neural Networks and Deep Learning" },
      { code: "CSC 769", title: "Graph-Based Analysis for Big Data in Social Networks" },
    ],
  },
  {
    id: "cloud-se",
    title: "Cloud Computing and Software Engineering",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2670&auto=format&fit=crop",
    courses: [
      { code: "CSC 710", title: "Software Engineering" },
      { code: "CSC 714", title: "Software Systems Analysis and Design" },
      { code: "CSC 715", title: "Data Base Theory" },
      { code: "CSC 754", title: "Topics in System Simulation" },
      { code: "CSC 770", title: "Parallel Computing" },
    ],
  },
  {
    id: "cyber",
    title: "Cybersecurity and Networks",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2670&auto=format&fit=crop",
    courses: [
      { code: "CSC 747", title: "Digital Signal Processing" },
      { code: "CSC 756", title: "Network Security" },
      { code: "CSC 762", title: "Fundamentals of Wireless Communications" },
      { code: "CSC 768", title: "Cryptography" },
    ],
  },
];

// The original page's Graduate Center links are from its old site (and the applyyourself.com
// application no longer exists), so these point to the Graduate Center's current pages
export const phdProgram = {
  image: "/programs/csi-campus-aerial.jpg", // Decorative photo on the program card
  description:
    "The College participates in the CUNY Graduate School and University Center's Ph.D. program in Computer Science. Students wishing to specialize in the areas of artificial intelligence and data mining, multimedia and image processing, software engineering, management information systems, networks, telecommunication, or related areas may do much of their coursework and research at the College of Staten Island. Students are admitted to the program by the Graduate School and University Center 365 Fifth Avenue, New York, NY 10016, 212.817.7470; email: admissions@gc.cuny.edu; www.gc.cuny.edu, and are advised to contact the CSI Computer Science department.",
  links: [
    { label: "Apply to Ph.D. Online", href: "https://www.gc.cuny.edu/admissions-aid/how-apply" },
    { label: "Graduate Center Ph.D. Program in Computer Science", href: "https://www.gc.cuny.edu/computer-science" },
  ] satisfies ProgramLink[],
  contact: {
    address: ["The Graduate Center", "365 Fifth Avenue, Room 4319", "New York, NY 10016"],
    phone: "(212) 817-8190",
    fax: "(212) 817-1510",
    email: "compsci@gc.cuny.edu",
  },
};
