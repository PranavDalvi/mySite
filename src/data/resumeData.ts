import { experiences } from "./experiences";

export interface Education {
  degree: string;
  institution: string;
  score: string;
  dateRange: string;
}

export interface ResumeProject {
  title: string;
  dateRange: string;
  paperLabel?: string;
  paperUrl?: string;
  githubLabel?: string;
  githubUrl?: string;
  highlights: string[];
}

export interface ResumeProfile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
  github: string;
  githubUrl: string;
  portfolio: string;
  portfolioUrl: string;
  education: Education[];
  skillsCategories: {
    category: string;
    items: string[];
  }[];
  projects: ResumeProject[];
}

export const resumeProfile: ResumeProfile = {
  name: "Pranav Dalvi",
  title: "Software Engineer",
  location: "Mumbai, India",
  email: "pranav.dalvi932@gmail.com",
  linkedin: "linkedin.com/in/pranav-dalvi-03947a207",
  linkedinUrl: "https://www.linkedin.com/in/pranav-dalvi-03947a207/",
  github: "github.com/PranavDalvi",
  githubUrl: "https://github.com/PranavDalvi",
  portfolio: "pranavdalvi.me",
  portfolioUrl: "https://pranavdalvi.me/",
  education: [
    {
      degree: "Master of Science in Computer Science",
      institution: "University of Mumbai",
      score: "CGPA: 9.73 / 10",
      dateRange: "2023 – 2025",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Mumbai",
      score: "CGPA: 9.26 / 10",
      dateRange: "2020 – 2023",
    },
  ],
  skillsCategories: [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "Python"],
    },
    {
      category: "Back-end",
      items: [
        "Node.js",
        "Express.js",
        "Flask",
        "REST API design",
        "WebSockets",
        "Event-driven architecture",
        "Celery",
      ],
    },
    {
      category: "Front-end",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "AI / ML",
      items: [
        "vLLM",
        "PyTorch",
        "CNN",
        "TensorFlow / Keras",
        "Pandas",
        "Feature Engineering",
        "OCR",
        "IndicTrans2",
        "Gemma",
      ],
    },
    {
      category: "Infrastructure & Tools",
      items: [
        "AWS EC2",
        "NGINX",
        "Linux",
        "Git & GitHub",
        "Postman",
        "Locust",
        "CI/CD basics",
      ],
    },
  ],
  projects: [
    {
      title: "Dvimaya — ML-Powered Malware Detection System",
      dateRange: "October 2024 – May 2025",
      paperLabel: "doi.org/10.53032/tvcr/2025.v7n2.45",
      paperUrl: "https://doi.org/10.53032/tvcr/2025.v7n2.45",
      githubLabel: "github.com/PranavDalvi/Dvimaya-App",
      githubUrl: "https://github.com/PranavDalvi/Dvimaya-App",
      highlights: [
        "Built an end-to-end Python-based malware detection system, converting **executable binaries into structured representations** and engineering feature extraction pipelines with **CNN models achieving ~84% classification accuracy** across benign and malicious samples.",
        "Integrated trained ML models into a Python application for **real-time inference and prediction**, with focus on reproducibility, evaluation, and failure analysis.",
        "Published research in **The Voice of Creative Research (2025)** and awarded **3rd place in an inter-college research paper presentation**.",
      ],
    },
  ],
};

export { experiences };
