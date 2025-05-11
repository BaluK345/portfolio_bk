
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
    image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1000&auto=format&fit=crop",
    tags: ["Figma", "UI/UX", "Product Design"],
    links: {
      demo: "https://www.figma.com/proto/example-agri-genesis",
      code: "https://github.com/baluk/agri-genesis"
    }
  },
  {
    title: "Sparks - Frontend Website",
    description: "A responsive frontend website built with HTML, CSS, JavaScript, and Bootstrap, showcasing interactive elements and modern design.",
    image: "https://images.unsplash.com/photo-1481887328591-3e277f9473dc?q=80&w=1000&auto=format&fit=crop",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: {
      demo: "https://sparks-frontend.vercel.app",
      code: "https://github.com/baluk/sparks-frontend"
    }
  },
  {
    title: "Food Waste Monitor",
    description: "A website that tracks available food stock, identifies expired items, and presents data using trend analysis with an interactive design.",
    image: "https://images.unsplash.com/photo-1488376739361-ed24c9beb6d0?q=80&w=1000&auto=format&fit=crop",
    tags: ["React.js", "Django", "Machine Learning"],
    links: {
      demo: "https://food-waste-monitor.vercel.app",
      code: "https://github.com/baluk/food-waste-monitor"
    }
  },
  // {
  //   title: "Smart Home Control System",
  //   description: "IoT-based application for controlling home appliances with voice commands, temperature sensors, and automated scheduling.",
  //   image: "https://images.unsplash.com/photo-1585063395940-2a8496276b61?q=80&w=1000&auto=format&fit=crop",
  //   tags: ["IoT", "React Native", "Node.js", "MongoDB"],
  //   links: {
  //     demo: "https://smart-home-demo.vercel.app",
  //     code: "https://github.com/baluk/smart-home-control"
  //   }
  // },
  // {
  //   title: "E-Commerce Analytics Dashboard",
  //   description: "Interactive dashboard for e-commerce business owners to analyze sales trends, customer behavior, and inventory management.",
  //   image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000&auto=format&fit=crop",
  //   tags: ["React.js", "Chart.js", "Firebase", "Redux"],
  //   links: {
  //     demo: "https://ecommerce-analytics-dashboard.vercel.app",
  //     code: "https://github.com/baluk/ecommerce-analytics"
  //   }
  // },
  // {
  //   title: "Health Tracker App",
  //   description: "Mobile application for tracking fitness goals, nutrition intake, and sleep patterns with personalized recommendations.",
  //   image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1000&auto=format&fit=crop",
  //   tags: ["React Native", "GraphQL", "AWS", "TypeScript"],
  //   links: {
  //     demo: "https://health-tracker-demo.vercel.app",
  //     code: "https://github.com/baluk/health-tracker-app"
  //   }
  // }
];
