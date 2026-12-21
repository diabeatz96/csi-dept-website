// ============================================
// CSI Department Website - Type Definitions
// ============================================

// Navigation Types
// ============================================

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

// People Types
// ============================================

export interface FacultyMember {
  id: string;
  name: string;
  title: string;
  email: string;
  phone?: string;
  office?: string;
  image?: string;
  specializations?: string[];
  website?: string;
  bio?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  title: string;
  email: string;
  phone?: string;
  office?: string;
}

export interface EmeritusFaculty {
  name: string;
}

export interface AdjunctFaculty {
  name: string;
  email?: string;
}

// Course Types
// ============================================

export type CourseLevel = "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "ISI";
export type CourseType = "undergraduate" | "graduate";

export interface Course {
  code: string;
  title: string;
  credits?: number;
  level: CourseLevel;
  type: CourseType;
  description?: string;
  prerequisites?: string[];
  href: string;
  isStudentProject?: boolean;
  projectHref?: string;
}
