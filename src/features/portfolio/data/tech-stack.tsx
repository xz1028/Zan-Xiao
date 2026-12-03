import { Braces, Cpu, Database, Network, Wrench } from "lucide-react"

import {
  FastapiIcon,
  GitHubIcon,
  PythonIcon,
  PytorchIcon,
  ReactIcon,
  SqliteIcon,
  TsIcon,
} from "@/components/icons"

import type { TechStack } from "../types/tech-stack"

export const TECH_STACK: TechStack[] = [
  {
    key: "python",
    title: "Python",
    href: "https://www.python.org",
    icon: <PythonIcon />,
    categories: ["Programming and data"],
  },
  {
    key: "pytorch",
    title: "PyTorch",
    href: "https://pytorch.org",
    icon: <PytorchIcon />,
    categories: ["Programming and data"],
  },
  {
    key: "sql",
    title: "SQL",
    href: "https://en.wikipedia.org/wiki/SQL",
    icon: <Database />,
    categories: ["Programming and data"],
  },
  {
    key: "cpp",
    title: "C++",
    href: "https://isocpp.org",
    icon: <Braces />,
    categories: ["Programming and data"],
  },
  {
    key: "langgraph",
    title: "LLM applications",
    href: "https://langchain-ai.github.io/langgraph/",
    icon: <Network />,
    categories: ["LLM applications"],
  },
  {
    key: "function-calling",
    title: "Function Calling",
    href: "https://platform.openai.com/docs/guides/function-calling",
    icon: <Cpu />,
    categories: ["LLM applications"],
  },
  {
    key: "typescript",
    title: "TypeScript",
    href: "https://www.typescriptlang.org",
    icon: <TsIcon />,
    categories: ["Web development"],
  },
  {
    key: "vue",
    title: "Vue 3",
    href: "https://vuejs.org",
    icon: <Braces />,
    categories: ["Web development"],
  },
  {
    key: "react",
    title: "React",
    href: "https://react.dev",
    icon: <ReactIcon />,
    categories: ["Web development"],
  },
  {
    key: "fastapi",
    title: "FastAPI",
    href: "https://fastapi.tiangolo.com",
    icon: <FastapiIcon />,
    categories: ["Web development"],
  },
  {
    key: "express",
    title: "Express",
    href: "https://expressjs.com",
    icon: <Network />,
    categories: ["Web development"],
  },
  {
    key: "sqlite",
    title: "SQLite",
    href: "https://sqlite.org",
    icon: <SqliteIcon />,
    categories: ["Web development"],
  },
  {
    key: "engineering",
    title: "MATLAB / PSASP / AutoCAD",
    href: "https://www.mathworks.com/products/matlab.html",
    icon: <Wrench />,
    categories: ["Engineering tools"],
  },
  {
    key: "git",
    title: "Git",
    href: "https://git-scm.com",
    icon: <GitHubIcon />,
    categories: ["Engineering tools"],
  },
]
