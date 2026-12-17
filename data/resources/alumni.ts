// Alumni card on the Resources page and the modal it opens.
// Text follows the department's "Alumni Web Page" document.

import type { NewsItem } from "../news";
import type {
  AlumniIntro,
  AlumniKeepInTouch,
  AlumniNetwork,
  AlumniPassItOn,
} from "./types";

export const alumniIntro: AlumniIntro = {
  title: "Alumni",
  tagline: "Stay connected with your alma mater.",
  description:
    "Graduated from CSI Computer Science? Read alumni news, update your contact information, and find ways to help current students.",
  ctaLabel: "View alumni information",
  highlights: [
    { title: "Keep in Touch", subtitle: "Job opportunities and event invitations", iconName: "Mail" },
    { title: "Pass it On", subtitle: "Mentor, volunteer or donate", iconName: "HeartHandshake" },
    { title: "Network", subtitle: "LinkedIn Alumni Group", iconName: "Linkedin" },
  ],
};

// "Alumni News and Notes" slideshow in the modal, in the order shown. Uses the same fields as
// homepage news: add `link` to show "Read the story", and `imagePosition` if a face gets cropped
// (e.g. "center 20%" keeps the top of the photo, "center 90%" the bottom). The section is hidden when this is empty.
export const alumniStories: NewsItem[] = [
  {
    id: "alumni-story-3",
    title: "Alum Adam Kostandy teaches CodePath's AI110 in the Tech Futures Lab",
    category: "Alumni News",
    date: "November 2026",
    image: "/news/adam-110.jpeg",
    // Keep the group's faces above the headline
    imagePosition: "center 55%",
    link: "https://lnkd.in/p/gEyYdj9F",
  },
  {
    id: "alumni-story-1",
    title: "Meet Joseph DeMario, a DevOps engineer at MetLife",
    category: "Alumni News",
    date: "Dec 2026",
    image: "/news/joseph-demario.png",
    // Show the lower part of the photo so his face sits above the headline
    imagePosition: "center 90%",
    link: "https://lnkd.in/p/g45YvvfN",
  },
  {
    id: "alumni-story-2",
    title: "Alum Chris McMahon hosts Operation Low Tide, a cybersecurity CTF",
    category: "Alumni News",
    date: "December 2026",
    image: "/news/chris-ctf.jpeg",
    imagePosition: "center 45%",
    link: "https://lnkd.in/p/gsAdpWcU",
  },
];

export const alumniKeepInTouch: AlumniKeepInTouch = {
  title: "Keep in Touch",
  description:
    "We encourage you to update your contact information so we can inform you about internship and job opportunities and invite you to special events. You can also let us know about personal or professional news, or report a life-cycle event.",
  // TODO: add the Google Form link
  formHref: "https://docs.google.com/forms/d/e/1FAIpQLSeBEnlcI3vVmPxLpmKrO8vi1fm1z9hjLlQ10JqkQbhnsx51IA/viewform?usp=dialog",
  ctaLabel: "Open the contact form",
};

export const alumniPassItOn: AlumniPassItOn = {
  title: "Pass it On",
  volunteer: {
    title: "Volunteer with students",
    description:
      "Share your experience and expertise with current students. Volunteer to mentor a student club, conduct mock interviews or host a career workshop. Your participation can be as little or as much as you feel comfortable.",
    ctaLabel: "Use the contact form to indicate your interest",
  },
  giving: {
    title: "Support student activities",
    description:
      "Please also consider donating to the Computer Science Department in support of student activities. Sponsoring a prize for a student event like Demo Day or a Hackathon can be done for a nominal amount. Commencement Prizes are also critical for recognizing student achievement.",
    href: "https://www.csi.cuny.edu/giving/college-staten-island-foundation-inc",
    ctaLabel: "Go to the Giving Page",
    giftDesignation: { option: "Other", recipient: "Computer Science Department" },
  },
};

export const alumniNetwork: AlumniNetwork = {
  title: "Network",
  description:
    "Join our LinkedIn Alumni Group to stay in touch with classmates and share career opportunities.",
  href: "https://www.linkedin.com/groups/13925290/",
  ctaLabel: "Join the group",
};
