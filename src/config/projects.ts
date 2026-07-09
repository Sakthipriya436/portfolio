export const projectsConfig = {
  title: "My Projects",
  description: "Here are some of my best works. Each project reflects my passion for building seamless, functional, and visually appealing experiences.",
  backButton: "Back to Home",
  noProjects: "No projects found.",
  items: [
    {
      title: "ToDo-List App",
      description: "A task management web application for creating, tracking, and completing daily tasks with a clean and intuitive interface.",
      href: "#!",
      imageUrl: "/assets/images/projects/todolist.png"
    },
    {
      title: "Calculator App",
      description: "A sleek and responsive digital calculator with support for standard arithmetic operations and a modern neumorphic design.",
      href: "#!",
      imageUrl: "/assets/images/projects/calculator.png"
    },
    {
      title: "Deepfake Detection System",
      description: "An AI-powered deepfake detection platform using multi-model ensemble (BlazeFace, Xception, ResNeXt) to detect AI-generated faces in images and videos.",
      href: "#!",
      imageUrl: "/assets/images/projects/deepguard.png"
    }
  ]
} as const;