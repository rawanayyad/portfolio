// ------------------------------------------------------------------
// Everything written on the site lives in this file.
// To update the portfolio, edit here. The design takes care of itself.
// ------------------------------------------------------------------

export const me = {
  name: "Rawan Ayyad",
  role: "Frontend developer", // later: "Full stack developer"
  title: "I'm Rawan Ayyad, a computer", // the last word is written on color
  titleOnColor: "engineer",
  intro: "I work with React and Next.js, and I turn designs into websites that work.",
};

// Leave a value empty ("") to hide it from the site.
export const contact = {
  title: "Let's work together",
  text: "I'm open to frontend training and junior roles.",
  email: "rawan.adel.ayyad@gmail.com",
  instagram: "", // the full link of your page
  facebook: "", // the full link of your page
  whatsapp: "970595620659", // digits only, with the country code: "97059xxxxxxx"
  cv: "", // put the file in the public folder, then write "/Rawan-Ayyad-CV.pdf"
  github: "https://github.com/rawanayyad",
  linkedin: "https://www.linkedin.com/in/rawan-ayyad-560b4a412/",
};

export type Project = {
  title: string;
  role: string;
  text: string;
  tools: string;
  image?: string; // a file in public/projects, 1440 x 900
  live?: string;
};

// The first project here is the first one on the page.
export const projects: Project[] = [
  {
    title: "Safqa",
    role: "Frontend developer in a team",
    text: "An online platform where small food businesses buy their raw materials. I built it with my team during a 3-month training at Tamkeen Camp. I made the store and connected it to the API.",
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/safqa-store.jpg",
    live: "https://safqa-store-five.vercel.app",
  },
  {
    title: "Safqa admin dashboard",
    role: "Frontend developer in a team",
    text: "The dashboard that runs the platform. I built the pages for orders, products, customers and reports. The screenshot shows sample data.",
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/safqa-admin.jpg",
  },
  {
    title: "Palestinian Crescent for Development",
    role: "Frontend trainee, Aug to Nov 2026",
    text: "A website in Arabic and English for a Palestinian organization. I redesigned the programmes pages and the project cards.",
    tools: "Next.js, TypeScript, CSS Modules",
    image: "/projects/pcsrd.jpg",
    live: "https://pcsrd.vercel.app/en",
  },
  {
    title: "LearnHub",
    role: "Personal project",
    text: "An online courses website. Search and filter the courses, enroll, and follow your progress lesson by lesson.",
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/learnhub.jpg",
    live: "https://learn-hub-seven-delta.vercel.app",
  },
  {
    title: "Taboon",
    role: "Personal project",
    text: "A restaurant website with a cart that really works. Choose a size, place an order and follow it.",
    tools: "Next.js, TypeScript, Tailwind CSS",
    image: "/projects/taboon.jpg",
    live: "https://resturant-nu-ten.vercel.app",
  },
];

export type Step = {
  date: string;
  title: string;
  text: string;
  built?: string;
  status?: "now" | "next";
};

// Oldest first. When you finish something new, add it before the "next" step.
export const journey: Step[] = [
  {
    date: "March 2026",
    title: "HTML and CSS",
    text: "Building pages that work on every screen.",
    built: "my first landing page",
  },
  {
    date: "June 2026",
    title: "JavaScript",
    text: "Making pages respond to the user.",
    built: "a todo list",
  },
  {
    date: "July 2026",
    title: "React",
    text: "Building with components and state.",
    built: "a stopwatch",
  },
  {
    date: "August 2026",
    title: "Next.js and Tailwind CSS",
    text: "Building full websites with many pages.",
    built: "Taboon",
  },
  {
    date: "Aug to Nov 2026",
    title: "Training in a team",
    text: "Working on shared code with other developers.",
    built: "a website for an organization",
  },
  {
    date: "December 2026",
    title: "Working with a real API",
    text: "Connecting a website to a real backend.",
    built: "Safqa",
    status: "now",
  },
  {
    date: "Next",
    title: "Backend",
    text: "Becoming a full stack developer.",
    status: "next",
  },
];

// When you master something, move it from "learning" to "using".
export const skills = {
  using: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git and GitHub", "Figma"],
  university: ["C++", "Java", "Python", "MATLAB"],
  learning: ["Working with APIs", "Data structures", "Backend, next"],
};
