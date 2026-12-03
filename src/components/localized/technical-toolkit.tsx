import type { Locale } from "@/i18n/config"
import { getContent } from "@/i18n/content"
import { getDictionary } from "@/i18n/dictionaries"
import { groupToolkit, type ToolkitToolId } from "@/i18n/toolkit"
import {
  ChartScatter,
  CircuitBoard,
  Code2,
  Cpu,
  Database,
  DraftingCompass,
  FileSpreadsheet,
  Globe2,
  Languages,
  Network,
} from "lucide-react"

import {
  FastapiIcon,
  PythonIcon,
  PytorchIcon,
  ReactIcon,
  SqliteIcon,
  TsIcon,
} from "@/components/icons"

import {
  CppBrandIcon,
  GitBrandIcon,
  MatlabBrandIcon,
  NumpyBrandIcon,
  PandasBrandIcon,
  VueBrandIcon,
} from "./toolkit-brand-icons"

const icons = {
  python: PythonIcon,
  pytorch: PytorchIcon,
  numpy: NumpyBrandIcon,
  pandas: PandasBrandIcon,
  sql: Database,
  cpp: CppBrandIcon,
  langgraph: Network,
  "llm-api": Cpu,
  "function-calling": Code2,
  matlab: MatlabBrandIcon,
  psasp: CircuitBoard,
  autocad: DraftingCompass,
  origin: ChartScatter,
  office: FileSpreadsheet,
  react: ReactIcon,
  vue: VueBrandIcon,
  typescript: TsIcon,
  fastapi: FastapiIcon,
  express: Code2,
  sqlite: SqliteIcon,
  git: GitBrandIcon,
  mandarin: Languages,
  english: Globe2,
} satisfies Record<
  ToolkitToolId,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
>

export function TechnicalToolkit({ locale }: { locale: Locale }) {
  const d = getDictionary(locale)
  const groups = groupToolkit(getContent(locale).skills)
  return (
    <div className="zx-stack">
      {groups.map((group, index) => (
        <section
          className="zx-stack-group"
          key={group.id}
          aria-labelledby={`stack-${group.id}`}
        >
          <header className="zx-stack-group-heading">
            <span className="zx-index" aria-hidden>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 id={`stack-${group.id}`}>{d.toolkit.groups[group.id]}</h3>
          </header>
          <div className="zx-stack-group-body">
            <ul className="zx-stack-tools">
              {group.tools.map((skill) => {
                const Icon = icons[skill.id as ToolkitToolId]
                return (
                  <li key={skill.id} className="zx-stack-tool">
                    <span
                      className="zx-stack-icon"
                      data-icon={skill.id}
                      aria-hidden
                    >
                      <Icon />
                    </span>
                    <span>{skill.label}</span>
                  </li>
                )
              })}
            </ul>
            {group.practices.length > 0 && (
              <p className="zx-stack-practices">
                <span>{d.toolkit.practices}</span>
                {group.practices.map((skill) => skill.label).join(" · ")}
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
