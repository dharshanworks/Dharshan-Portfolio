type Profile = {
  name: string;
  role: string;
  location: string;
  degree: string;
  school: string;
  batch: number;
  github: string;
  linkedin: string;
  email?: string;
  pdf?: string;
  bio: string;
};
export const profile: Profile = {
  name: "Dharshan R",
  role: "Aspiring Cloud & DevOps Engineer",
  location: "Udumalpet, Tamil Nadu, India",
  degree: "B.Tech Information Technology",
  school: "Sri Shakthi Institute of Engineering and Technology, Coimbatore",
  batch: 2027,
  github: "https://github.com/dharshanworks",
  linkedin: "https://www.linkedin.com/in/iamdharshanrt/",
  bio: "I’m a final-year Information Technology student interested in what happens between a commit and a running service. I build cloud infrastructure, automate deployments, and study how systems behave when something goes wrong.",
};
export const achievements: {
  title: string;
  result: string;
  description: string;
  link?: string;
}[] = [
  {
    title: "Visionet Talent Quest 2026",
    result: "Grand finale finalist",
    description:
      "Selected among the top 30 teams for the Techthon Grand Finale.",
  },
  {
    title: "Pixel to Page",
    result: "Second place",
    description:
      "Built a responsive Samsung Fold and Flip landing page in a 24-hour challenge.",
    link: "https://samsungfolds.netlify.app/",
  },
  {
    title: "National Hackathon",
    result: "Fifth place",
    description:
      "Developed a weather application in a field of over 300 teams.",
    link: "https://weatherproapp2.netlify.app/",
  },
];
export const sections = [
  "About",
  "Projects",
  "Skills",
  "Achievements",
  "Contact",
];
