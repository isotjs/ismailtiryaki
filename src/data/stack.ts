export type StackItem = {
  name: string;
  label: string;
  darkInvert?: boolean;
};

export const stack: StackItem[] = [
  { name: "android", label: "Android" },
  { name: "androidstudio", label: "Android Studio" },
  { name: "dart", label: "Dart" },
  { name: "eslint", label: "ESLint" },
  { name: "express", label: "Express", darkInvert: true },
  { name: "flutter", label: "Flutter" },
  { name: "go", label: "Go" },
  { name: "git", label: "Git" },
  { name: "gradle", label: "Gradle" },
  { name: "java", label: "Java" },
  { name: "javascript", label: "JavaScript" },
  { name: "jetpackcompose", label: "Jetpack Compose" },
  { name: "kotlin", label: "Kotlin" },
  { name: "linux", label: "Linux" },
  { name: "materialui", label: "Material UI" },
  { name: "nextjs", label: "Next.js" },
  { name: "nginx", label: "Nginx" },
  { name: "nodejs", label: "Node.js" },
  { name: "postgresql", label: "PostgreSQL" },
  { name: "react", label: "React" },
  { name: "typescript", label: "TypeScript" },
];
