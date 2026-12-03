const toolkitGroups = [
  {
    id: "data",
    tools: ["python", "pytorch", "numpy", "pandas", "sql", "cpp"],
    practices: ["time-series", "data-preprocessing", "experiments"],
  },
  {
    id: "agents",
    tools: ["langgraph", "llm-api", "function-calling"],
    practices: [
      "prompt-design",
      "structured-output",
      "cache-fallback",
      "ai-coding",
      "agent-skills",
      "workflows",
      "synthetic-evaluation",
    ],
  },
  {
    id: "engineering",
    tools: ["matlab", "psasp", "autocad", "origin", "office"],
    practices: [],
  },
  {
    id: "web",
    tools: [
      "react",
      "vue",
      "typescript",
      "fastapi",
      "express",
      "sqlite",
      "git",
    ],
    practices: ["rest-api"],
  },
  { id: "languages", tools: ["mandarin", "english"], practices: [] },
] as const
export type ToolkitGroupId = (typeof toolkitGroups)[number]["id"]
export type ToolkitToolId = (typeof toolkitGroups)[number]["tools"][number]
export type SkillId =
  | (typeof toolkitGroups)[number]["tools"][number]
  | (typeof toolkitGroups)[number]["practices"][number]
export interface ToolkitSkill {
  id: SkillId
  label: string
}
export function groupToolkit(skills: ToolkitSkill[]) {
  const byId = new Map(skills.map((skill) => [skill.id, skill]))
  const select = (ids: readonly SkillId[]) =>
    ids.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : []))
  return toolkitGroups
    .map((group) => ({
      id: group.id,
      tools: select(group.tools),
      practices: select(group.practices),
    }))
    .filter((group) => group.tools.length || group.practices.length)
}
