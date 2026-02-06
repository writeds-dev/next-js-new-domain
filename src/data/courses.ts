export interface Course {
  id: string;
  title: string;
  provider: string;
  image: string;
  rating: number;
  students: string;
  duration: string;
  category: string;
  price: string;
  description: string;
  learningPoints: string[];
}

export const courses: Course[] = [
  {
    id: "data-analytics",
    title: "Google Data Analytics Professional Certificate",
    provider: "Google",
    image: "/Home/4.png",
    rating: 4.8,
    students: "1.2M",
    duration: "6 Months",
    category: "Data Science",
    price: "$49.00",
    description: "Gain an immersive understanding of the practices and processes used by a junior or associate data analyst in their day-to-day job.",
    learningPoints: ["Data Cleaning", "Python for Data", "SQL Basics", "Visualizing with Tableau"]
  },
  {
    id: "full-stack",
    title: "IBM Full Stack Software Developer",
    provider: "IBM",
    image: "/Home/3.png",
    rating: 4.7,
    students: "800K",
    duration: "10 Months",
    category: "Software Engineering",
    price: "$59.00",
    description: "Master the cloud-native full stack development with Java, Python, and AI tools. Build your portfolio with hands-on projects.",
    learningPoints: ["Cloud Native Dev", "React & Node.js", "Docker & Kubernetes", "CI/CD Pipelines"]
  }
];