// Undergraduate Specializations (BS in Computer Science tracks)

export interface SpecializationCourse {
  code: string;
  title: string;
}

export interface UndergradSpecialization {
  id: string;
  title: string;
  subtitle?: string;
  image: string; // Decorative photo in the card header
  required: SpecializationCourse[]; // Taken in order
  oneOf: SpecializationCourse[]; // Then one of these
}

export const undergradSpecializations: UndergradSpecialization[] = [
  {
    id: "game-dev",
    title: "Game Development",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2670&auto=format&fit=crop",
    required: [
      { code: "CSC 227", title: "Introduction to Game Programming" },
      { code: "CSC 427", title: "Advanced Game Development" },
    ],
    oneOf: [
      { code: "CSC 480", title: "Artificial Intelligence" },
      { code: "CSC 470", title: "Computer Graphics" },
    ],
  },
  {
    id: "security",
    title: "Network and Security",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2670&auto=format&fit=crop",
    required: [
      { code: "CSC 223", title: "Cybersecurity Fundamentals" },
      { code: "CSC 421", title: "Internet Data Communications and Security" },
    ],
    oneOf: [
      { code: "CSC 435", title: "Advanced Data Communications" },
      { code: "CSC 426", title: "Applied Cryptography" },
    ],
  },
  {
    id: "hpc",
    title: "High Performance Computing (HPC)",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop",
    required: [
      { code: "CSC 229", title: "Introduction to HPC" },
      { code: "CSC 429", title: "Advanced HPC" },
    ],
    oneOf: [
      { code: "CSC 425", title: "Shared Memory Parallel Computing" },
      { code: "MTH 338", title: "Linear Algebra" },
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2670&auto=format&fit=crop",
    required: [
      { code: "CSC 245", title: "Introduction to Data Science" },
      { code: "CSC 412", title: "Machine Learning and Knowledge Discovery" },
    ],
    oneOf: [
      { code: "CSC 480", title: "Artificial Intelligence" },
      { code: "CSC 515", title: "Data Science" },
    ],
  },
];

export const specializationsFlyerUrl =
  "https://www.cs.csi.cuny.edu/content/CSC_Specializations_flyer_updated_SU18.pdf";
