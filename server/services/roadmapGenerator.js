
const learningResources = {
  javascript: {
    duration: "2 weeks",
    topics: ["JavaScript fundamentals", "ES6+", "DOM and APIs"],
    resource: "MDN JavaScript Guide",
  },
  react: {
    duration: "2 weeks",
    topics: ["Components", "Hooks", "React Router"],
    resource: "React Official Documentation",
  },
  "node.js": {
    duration: "2 weeks",
    topics: ["Node.js basics", "Express", "REST APIs"],
    resource: "Node.js Official Documentation",
  },
  mongodb: {
    duration: "1 week",
    topics: ["CRUD operations", "Schemas", "Aggregation"],
    resource: "MongoDB University",
  },
  python: {
    duration: "2 weeks",
    topics: ["Python basics", "Functions", "OOP"],
    resource: "Python Official Tutorial",
  },
  aws: {
    duration: "2 weeks",
    topics: ["Cloud basics", "EC2", "S3"],
    resource: "AWS Skill Builder",
  },
  docker: {
    duration: "1 week",
    topics: ["Containers", "Images", "Docker Compose"],
    resource: "Docker Official Documentation",
  },
  "express.js": {
    duration: "1 week",
    topics: ["Routing", "Middleware", "API development"],
    resource: "Express Official Documentation",
  },
};

export const generateRoadmap = (missingSkills) => {
  return missingSkills.map((skill) => {
    const normalizedSkill = skill.toLowerCase();

    return {
      skill,
      ...(learningResources[normalizedSkill] || {
        duration: "1 week",
        topics: [`Learn ${skill} basics`, `Practice ${skill}`, `Build a mini project`],
        resource: `Search for ${skill} tutorials`,
      }),
    };
  });
};
