// Transfer credit info, shown at the top of the Undergraduate page

import type { ProgramLink } from "./undergraduate";

export const transferCredits: { description: string; form: ProgramLink } = {
  description:
    "If computer science credits from another accredited college show as CSC BKT credits in your CUNYfirst course history, you may request an evaluation. Complete the form and include your transcript and the course description or syllabus, then submit them to 1N-215 or contact the department Chair.",
  form: {
    label: "Credit Evaluation Form",
    href: "https://www.cs.csi.cuny.edu/content/TransferOnlineFormV2.pdf",
  },
};
