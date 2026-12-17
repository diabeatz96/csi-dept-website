// Undergraduate policies and accreditation: honors, BS/MS double-counting, ABET

export const honorsPolicy =
  "Students may graduate with honors in Computer Science. To receive honors, the student must have at least a 3.5 grade point average in courses taken in the major. The student must also complete an honors project by taking CSC 450, where the student works closely with a faculty member to define the project, carry out the research and investigation, and write the final report. The project must be approved by the department Chairperson. Students will receive credit through CSC 450 for their work on an honors project. CSC 450 cannot substitute for an elective course.";

// Phrases in honorsPolicy shown in bold
export const honorsHighlights = ["3.5 grade point average", "CSC 450", "CSC 450 cannot substitute for an elective course."];

// Shown on both the Undergraduate and Graduate pages (components/program-page/double-counting.tsx)
export const doubleCountingPolicy = {
  title: "Computer Science Graduate Course Double-Counting Policy",
  flyerHref: "https://www.cs.csi.cuny.edu/content/BS_MS_Accelerated_Poster.pdf",
  description:
    "Undergraduate students majoring in Computer Science or CS/Mathematics and satisfying the following criteria may be granted permission to take up to three graduate courses at undergraduate tuition to be counted towards their bachelor's degree. These courses may be used only to substitute for 400 level Computer Science elective courses (CSC designation). These graduate courses will be double-counted toward their master's degree. This allows students to earn both the bachelor's and the master's degrees in five years.",
  // Phrases in the description shown in bold
  highlights: [
    "three graduate courses",
    "400 level Computer Science elective courses (CSC designation)",
    "double-counted toward their master's degree",
    "five years",
  ],
  criteria: [
    "Current enrollment in bachelor's degree in Computer Science or Computer Science / Mathematics at CSI and successful completion of three years of study with 90 or more earned credits.",
    "Cumulative GPA 3.3 or above.",
    "Two letters of recommendation, at least one from a fulltime CSI Computer Science faculty under whom the applicant has studied.",
    "Permissions from the course instructor, the coordinator of the graduate program, and the department chairperson.",
    "Application for admission and conditional acceptance to the Computer Science graduate program.",
    "All graduate elective courses can be taken as double-counting courses, except the required core courses: CSC 716, CSC 727, CSC 740 and CSC 770.",
  ],
};

export const abetAccreditation = {
  href: "https://www.abet.org",
  address: ["111 Market Place, Suite 1050", "Baltimore, Maryland 21202-4012", "Telephone: (410) 347-7700"],
  objectivesIntro: "A few years after graduation, graduates will:",
  objectives: [
    "Hold responsible positions in computing related fields and/or be pursuing an advanced computing related degree",
    "Remain current in their field through the pursuit of life-long learning",
    "Use their core computing and problem solving knowledge",
  ],
  outcomes: [
    "Analyze a complex computing problem and to apply principles of computing and other relevant disciplines to identify solutions.",
    "Design, implement, and evaluate a computing-based solution to meet a given set of computing requirements in the context of the program's discipline.",
    "Communicate effectively in a variety of professional contexts.",
    "Recognize professional responsibilities and make informed judgments in computing practice based on legal and ethical principles.",
    "Function effectively as a member or leader of a team engaged in activities appropriate to the program's discipline.",
    "Apply computer science theory and software development fundamentals to produce computing-based solutions.",
  ],
  enrollment: {
    label: "BS Program Enrollment and Degree Data",
    href: "https://www.cs.csi.cuny.edu/content/abet_table.pdf",
  },
};
