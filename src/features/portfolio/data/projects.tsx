import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "resume-mass-apply",
    repo: "xz1028/resume-mass-apply",
    title: "Resume–job matching workbench",
    summary:
      "A FastAPI and Vue 3 workbench that scores resumes against job descriptions with LangGraph.",
    period: { start: "11.2026", end: "11.2026" },
    link: "https://github.com/xz1028/resume-mass-apply",
    skills: ["FastAPI", "Vue 3", "LangGraph", "SQL", "LLM API"],
    isExpanded: true,
    titleEffect: "shimmer",
    description: `Built a matching workbench around an OpenAI-compatible API. LangGraph orchestrates context preparation, scoring, validation and storage, with JSON checks, dual-fingerprint caching and bounded format repair.

Used SQL aggregation, joins and window functions for matching analytics, created 12 synthetic evaluation cases and a reusable analysis skill. The project passed 203 automated tests, including Windows CI.

[Source](https://github.com/xz1028/resume-mass-apply)`,
  },
  {
    id: "todo-agent-xiaoming",
    repo: "xz1028/todo-agent-xiaoming",
    title: "Xiaoming task agent",
    summary:
      "An open-source challenge extension turning natural language into task operations.",
    period: { start: "11.2026", end: "11.2026" },
    link: "https://github.com/xz1028/todo-agent-xiaoming",
    skills: ["React", "TypeScript", "Express", "DeepSeek", "Function Calling"],
    isExpanded: true,
    description: `Extended an open-source task-management challenge with React, TypeScript and Express. Integrated DeepSeek through Function Calling for task queries, creation, updates and completion.

Implemented server-side parameter validation, JSON persistence and parent-child status updates, with confirmation for bulk deletion and handling for model timeouts and tool-execution errors.

[Source](https://github.com/xz1028/todo-agent-xiaoming)`,
  },
  {
    id: "wind-power-forecasting",
    title: "Wind power smart measurement",
    summary:
      "A CNN-BiGRU-Attention method and system for wind power forecasting.",
    period: { start: "11.2024", end: "06.2025" },
    skills: ["PyTorch", "CNN-BiGRU-Attention", "BiLSTM-GAN", "Time series"],
    description: `Team leader for a research competition project. Coordinated execution, collaboration, applications and technical documentation.

Used BiLSTM-GAN for data restoration, assisted with CNN-BiGRU-Attention model construction and theoretical calculations, and led simulation validation and performance analysis. The work led to a first-author paper at ACPEE 2026.`,
  },
  {
    id: "urban-integrated-energy",
    title: "Urban integrated energy system configuration",
    summary:
      "Multi-objective optimisation and evaluation for an electricity-gas-heat coupled system.",
    period: { start: "06.2024", end: "05.2025" },
    skills: ["MATLAB/Simulink", "NSGA-II", "FAHP-EWM-TOPSIS", "Origin"],
    description: `Contributed to modelling electricity-gas-heat coupled systems and applied NSGA-II to derive Pareto-optimal solutions balancing economic cost, environmental emissions and grid reliability.

Developed a dynamic FAHP-EWM-TOPSIS multi-criteria evaluation framework, validated it across six candidate park schemes via simulation, and assisted in manuscript drafting.`,
  },
  {
    id: "safety-guard",
    title: "Safety Guard",
    summary:
      "A big-data-based safety protector for high-altitude and confined-space operations.",
    period: { start: "04.2024", end: "03.2025" },
    skills: ["YOLOv8", "Edge computing", "Computer vision"],
    description: `Led technical scheme design, product development, proposal preparation and roadshows. Deployed YOLOv8 for PPE detection and pose estimation, and integrated an edge-cloud-terminal pipeline for streaming-data processing.

The project received the 3rd prize at the 3rd Xiangxinli Cup Electric Power Innovation Design Contest in August 2024.`,
  },
  {
    id: "smart-charging",
    title: "Smart charging: an EV with a smart brain",
    summary:
      "DDQN-based charging dispatch and charging-controller hardware development.",
    period: { start: "07.2024", end: "08.2025" },
    skills: ["DDQN", "Reinforcement learning", "Hardware prototyping"],
    description: `Participated in DDQN-based charging dispatch development, including state-action spaces, reward functions and target-value updates.

Developed and debugged charging-controller and charging-pile hardware; verified active, measurement-feedback and electrical protection through system integration.`,
  },
  {
    id: "grid-planning-course-design",
    title: "Power grid planning course design",
    summary:
      "Newton-Raphson power flow, short-circuit analysis and N-1 expansion planning.",
    period: { start: "12.2025", end: "12.2025" },
    skills: ["PSASP", "Power flow", "N-1 contingency"],
    description: `Performed Newton-Raphson power-flow analysis and separate short-circuit calculations; evaluated reactive-power compensation and transformer tap adjustments for voltage improvement.

Used PSASP to validate grid-planning alternatives and proposed an expansion scheme meeting N-1 contingency requirements.`,
  },
  {
    id: "intelligent-cleaning-robot",
    title: "Intelligent cleaning robot",
    summary:
      "Voice interaction, a magnetic sweeping device and hardware-software integration.",
    period: { start: "01.2025", end: "08.2025" },
    skills: [
      "Voice interaction",
      "Magnetic sweeping",
      "System integration",
      "Technical documentation",
    ],
    description: `As a core member, programmed the voice interaction module, manufactured a magnetic sweeping device, and supported hardware-software system integration and testing.

Managed project material archiving and documentation for full process traceability. The project received the 2nd prize at the 8th China University Intelligent Robot Creative Competition in 2025.`,
  },
]
