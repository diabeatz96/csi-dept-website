import type { Course } from "../types";

// Re-export undergraduate courses
export {
  level100Courses,
  level200Courses,
  level300Courses,
  level400Courses,
  isiCourses,
  undergraduateCourses,
} from "./undergraduate";

// Re-export graduate courses
export {
  level700Courses,
  graduateCourses,
} from "./graduate";

// Import for combined exports
import { undergraduateCourses } from "./undergraduate";
import { graduateCourses } from "./graduate";

// All courses combined (matching the original coursesDB structure)
export const allCourses: Course[] = [
  ...undergraduateCourses,
  ...graduateCourses,
];
