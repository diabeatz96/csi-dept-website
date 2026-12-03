// Programs data exports

// Undergraduate programs
export {
  undergraduatePrograms,
  bsCsCareerMapHref,
  type UndergraduateProgram,
  type ProgramLink,
} from "./undergraduate";

// Undergraduate specializations (BS CS tracks)
export {
  undergradSpecializations,
  specializationsFlyerUrl,
  type UndergradSpecialization,
  type SpecializationCourse,
} from "./specializations";

// Minor programs
export { minorPrograms, type MinorProgram } from "./minors";

// Transfer credit evaluation (top of the Undergraduate page)
export { transferCredits } from "./transfer";

// Honors, BS/MS double-counting, ABET
export { honorsPolicy, doubleCountingPolicy, abetAccreditation } from "./policies";

// Graduate programs
export {
  graduateCatalogHref,
  graduateAdvisorId,
  msProgram,
  graduateSpecializationsIntro,
  graduateSpecializations,
  phdProgram,
  type GraduateSpecialization,
  type CoreCourse,
  type AdmissionRequirement,
} from "./graduate";
