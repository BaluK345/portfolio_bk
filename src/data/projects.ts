export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: {
    demo?: string;
    code?: string;
  };
}

export const projects: Project[] = [
  {
    title: "AgriGenesis - UI Design",
    description: "A user-friendly Figma app for farmers with crop management, weather updates, forums, and essential farming tools.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%231e1b4b'/><circle cx='400' cy='250' r='180' fill='%236366f1' opacity='0.3'/><circle cx='400' cy='250' r='100' fill='%23a855f7' opacity='0.5'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold'>AgriGenesis UI</text></svg>",
    tags: ["Figma", "UI/UX", "Product Design"],
    links: {
      demo: "https://www.figma.com/proto/example-agri-genesis",
      code: "https://github.com/baluk/agri-genesis"
    }
  },
  {
    title: "Sparks - Frontend Website",
    description: "A responsive frontend website built with HTML, CSS, JavaScript, and Bootstrap, showcasing interactive elements and modern design.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%230f172a'/><polygon points='400,100 550,380 250,380' fill='%2338bdf8' opacity='0.4'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold'>Sparks Frontend</text></svg>",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: {
      demo: "https://sparks-frontend.vercel.app",
      code: "https://github.com/baluk/sparks-frontend"
    }
  },
  {
    title: "Food Waste Monitor",
    description: "A website that tracks available food stock, identifies expired items, and presents data using trend analysis with an interactive design.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%23052e16'/><rect x='250' y='150' width='300' height='200' rx='20' fill='%2322c55e' opacity='0.4'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='32' font-weight='bold'>Food Waste Monitor</text></svg>",
    tags: ["React.js", "Django", "Machine Learning"],
    links: {
      demo: "https://food-waste-monitor.vercel.app",
      code: "https://github.com/baluk/food-waste-monitor"
    }
  }
];
