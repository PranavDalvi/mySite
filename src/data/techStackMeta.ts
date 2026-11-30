import type { ComponentType } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFlask,
  SiTensorflow,
  SiMongodb,
  SiAmazonwebservices,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNumpy,
  SiOpencv,
  SiNginx,
  SiNgrok,
  SiGithubactions,
  SiPandas,
  SiScikitlearn,
} from "react-icons/si";

type TechIcon = ComponentType<{ width?: number; height?: number }>;

/**
 * Maps tech stack names used in `projects[].techStack` to `react-icons/si` icons and colors.
 */
export const techStackIcons: Record<string, { icon: TechIcon; color: string }> = {
  // Frontend
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs, color: "#000000" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS3: { icon: SiCss3, color: "#1572B6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38B2AC" },

  // Backend & Databases
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  Express: { icon: SiExpress, color: "#000000" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },

  // Python & ML
  Python: { icon: SiPython, color: "#306998" },
  Flask: { icon: SiFlask, color: "#000000" },
  NumPy: { icon: SiNumpy, color: "#013243" },
  OpenCV: { icon: SiOpencv, color: "#5C9BD1" },
  "Tesseract OCR": { icon: SiPython, color: "#3B3B3B" },
  "Beautiful Soup 4": { icon: SiPython, color: "#4B8BBE" },
  TensorFlow: { icon: SiTensorflow, color: "#FF6F00" },
  Pandas: { icon: SiPandas, color: "#4B8BBE" },
  "scikit-learn": { icon: SiScikitlearn, color: "#3B3B3B" },

  // Infra & CI
  AWS: { icon: SiAmazonwebservices, color: "#FF9900" },
  NGINX: { icon: SiNginx, color: "#009639" },
  NGROK: { icon: SiNgrok, color: "#0A84FF" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
};
