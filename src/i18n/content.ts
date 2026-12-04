import type { Locale } from "./config"
import type { PublicationStatus } from "./publications"
import type { ToolkitSkill } from "./toolkit"

export type { Locale } from "./config"

export interface PortfolioContent {
  summary: string
  about: string[]
  directions: { title: string; detail: string; tags: string[] }[]
  projects: {
    id: string
    title: string
    role: string
    summary: string
    description: string
    period: string
    skills: string[]
    link?: string
  }[]
  publications: {
    status: PublicationStatus
    title: string
    authors: string
    venue: string
    date: string
    note?: string
    url?: string
  }[]
  experience: {
    kind: "research" | "internship"
    company: string
    role: string
    period: string
    description: string
    skills: string[]
  }[]
  education: {
    school: string
    degree: string
    period: string
    detail: string
  }[]
  skills: ToolkitSkill[]
  activities: {
    id: string
    role: string
    organization: string
    period: string
  }[]
  awards: { title: string; date: string; detail?: string; kind?: "copyright" }[]
}

const content: Record<Locale, PortfolioContent> = {
  zh: {
    summary:
      "电气工程及其自动化专业本科毕业年级学生，关注广义 AI 研究与 AI–电气工程交叉研究。",
    about: [
      "我是肖赞，目前就读于长沙理工大学电气工程及其自动化专业，处于本科毕业年级。我的主要兴趣是广义的人工智能，既包括 AI 本身的研究方向（例如递归自我改进 RSI，但不限于此），也包括 AI 与电气工程的交叉研究。",
      "我的研究聚焦于深度学习驱动的短期风电功率区间预测，以及极端天气下综合能源系统的可靠性评估。在风电预测中，我结合 JSD 引导的 DIQR 与 CNN-BiGRU。我已在 ACPEE 2026 发表一篇第一作者论文，并在 *Electric Power Systems Research* 发表题为 *Research on Short-Term Power Interval Prediction for Wind Power Based on JSD-Guided DIQR and CNN-BiGRU* 的论文。目前，我在长沙理工大学参与两项有经费支持的科研项目。",
      "科研之外，我也开发 AI 辅助工程软件，构建可复现、便于交接的工作流，包括 [LangGraph 简历—岗位匹配工作台](https://github.com/xz1028/resume-mass-apply)、[Function Calling 任务智能体](https://github.com/xz1028/todo-agent-xiaoming)，以及 Python、SQL、MATLAB/Simulink 分析流程。",
      "我重视清晰的文档、严谨的实验、可复现的评估，以及他人能够继续扩展的工具。[英文简历](/ZX-CV.pdf)记录了完整背景，这个网站则提供更精简、便于浏览的呈现。",
      "我计划于 2027 年秋季（2027 Fall）赴香港攻读电气工程（EE）、电气与电子工程（EEE）或相关专业的硕士学位。欢迎就科研、项目合作或相关机会[与我联系](/zh/contact)。",
    ],
    directions: [
      {
        title: "风电功率区间预测",
        detail:
          "结合 JSD 引导的 DIQR、CNN-BiGRU-Attention 与 BiLSTM-GAN 数据修复，对短期预测进行不确定性量化，目标是兼顾区间的紧致性与可靠性。",
        tags: ["时间序列", "PyTorch", "区间预测"],
      },
      {
        title: "综合能源系统可靠性",
        detail:
          "围绕极端低温冰冻天气下的电—气—热耦合建模与 Monte Carlo 评估，关注故障在不同能源网络间的传播。",
        tags: ["MATLAB/Simulink", "Monte Carlo", "能源系统"],
      },
      {
        title: "绿电园区源荷分析",
        detail:
          "通过异常检测、缺失值填补，以及季节和气象相关负荷特征分析，为预测与运行规划提供支持。",
        tags: ["Python", "数据预处理", "预测"],
      },
      {
        title: "AI 辅助工程工作流",
        detail:
          "使用 LangGraph 编排、结构化输出校验、Function Calling 与评估设计，构建支持工程和科研任务的工具。",
        tags: ["LangGraph", "LLM API", "评估"],
      },
    ],
    projects: [
      {
        id: "resume-mass-apply",
        title: "简历—岗位匹配工作台",
        role: "个人项目",
        summary:
          "基于 FastAPI 和 Vue 3 构建，通过 LangGraph 对简历与岗位描述进行匹配评分。",
        description:
          "围绕兼容 OpenAI 的 API 构建匹配工作台。使用 LangGraph 编排上下文准备、评分、校验与存储，并实现 JSON 校验、双指纹缓存和有次数上限的格式修复。\n\n使用 SQL 聚合、连接与窗口函数分析匹配结果，构建了 12 个合成评估案例和可复用的分析技能。项目通过 203 项自动化测试，涵盖 Windows CI。\n\n[源码](https://github.com/xz1028/resume-mass-apply)",
        period: "11.2026",
        skills: ["FastAPI", "Vue 3", "LangGraph", "SQL", "LLM API"],
        link: "https://github.com/xz1028/resume-mass-apply",
      },
      {
        id: "todo-agent-xiaoming",
        title: "小明任务智能体",
        role: "开源挑战项目扩展",
        summary: "在开源挑战项目基础上扩展，将自然语言转换为任务操作。",
        description:
          "基于 React、TypeScript 和 Express 扩展开源任务管理挑战项目，通过 Function Calling 接入 DeepSeek，支持任务查询、创建、更新与完成。\n\n实现服务端参数校验、JSON 持久化及父子任务状态联动，为批量删除加入确认，并处理模型超时与工具执行错误。\n\n[源码](https://github.com/xz1028/todo-agent-xiaoming)",
        period: "11.2026",
        skills: [
          "React",
          "TypeScript",
          "Express",
          "DeepSeek",
          "Function Calling",
        ],
        link: "https://github.com/xz1028/todo-agent-xiaoming",
      },
      {
        id: "wind-power-forecasting",
        title: "风电智测：基于 CNN-BiGRU-Attention 的风电功率预测方法与系统",
        role: "团队负责人",
        summary: "基于 CNN-BiGRU-Attention 的风电功率预测方法与系统。",
        description:
          "担任科研竞赛项目负责人，统筹项目实施、团队协作、申报与技术文档。\n\n使用 BiLSTM-GAN 进行数据修复，协助搭建 CNN-BiGRU-Attention 模型并开展理论计算，主导仿真验证与性能分析。相关工作形成了一篇发表于 ACPEE 2026 的第一作者论文。",
        period: "11.2024 – 06.2025",
        skills: ["PyTorch", "CNN-BiGRU-Attention", "BiLSTM-GAN", "时间序列"],
      },
      {
        id: "urban-integrated-energy",
        title: "城市综合能源系统优化配置与后评价研究",
        role: "核心成员",
        summary: "面向电—气—热耦合系统的多目标优化与评价。",
        description:
          "参与电—气—热耦合系统建模，应用 NSGA-II 求解兼顾经济成本、环境排放与电网可靠性的 Pareto 最优方案。\n\n构建动态 FAHP-EWM-TOPSIS 多准则评价框架，对六种候选园区方案开展仿真验证，并协助撰写论文。",
        period: "06.2024 – 05.2025",
        skills: ["MATLAB/Simulink", "NSGA-II", "FAHP-EWM-TOPSIS", "Origin"],
      },
      {
        id: "safety-guard",
        title: "安全卫士",
        role: "团队负责人",
        summary: "基于大数据的高空与有限空间作业安全防护装置。",
        description:
          "负责技术方案设计、产品开发、申报材料与路演。部署 YOLOv8 实现个人防护装备检测和姿态估计，并集成边—云—端链路处理流式数据。\n\n项目获得第三届“湘新力杯”电力创新设计竞赛三等奖（2024 年 8 月）。",
        period: "04.2024 – 03.2025",
        skills: ["YOLOv8", "边缘计算", "计算机视觉"],
      },
      {
        id: "smart-charging",
        title: "智能充电：让电动汽车拥有智慧大脑",
        role: "核心成员",
        summary: "基于 DDQN 的充电调度与充电控制器硬件开发。",
        description:
          "参与基于 DDQN 的充电调度开发，工作涉及状态与动作空间、奖励函数以及目标值更新。\n\n开发并调试充电控制器和充电桩硬件，通过系统联调开展主动功能、测量反馈与电气保护验证。",
        period: "07.2024 – 08.2025",
        skills: ["DDQN", "强化学习", "硬件原型开发"],
      },
      {
        id: "grid-planning-course-design",
        title: "电网规划课程设计",
        role: "个人课程设计",
        summary: "Newton-Raphson 潮流计算、短路分析与满足 N-1 要求的扩建规划。",
        description:
          "开展 Newton-Raphson 潮流分析与独立的短路计算，评估无功补偿和变压器分接头调整对电压的改善效果。\n\n使用 PSASP 验证电网规划备选方案，提出满足 N-1 故障校验要求的扩建方案。",
        period: "12.2025",
        skills: ["PSASP", "潮流计算", "N-1 故障校验"],
      },
      {
        id: "intelligent-cleaning-robot",
        title: "智能清扫机器人",
        role: "核心成员",
        summary: "语音交互、磁力清扫装置与软硬件系统集成。",
        description:
          "作为核心成员，编写语音交互模块程序，制作磁力清扫装置，并协助软硬件系统集成与测试。\n\n负责项目材料归档与文档管理，保障全过程可追溯。项目获得 2025 年第八届中国高校智能机器人创意大赛二等奖。",
        period: "01.2025 – 08.2025",
        skills: ["语音交互", "磁力清扫", "系统集成", "技术文档"],
      },
    ],
    publications: [
      {
        title:
          "Research on Short-Term Power Interval Prediction for Wind Power Based on JSD-Guided DIQR and CNN-BiGRU",
        authors: "Zan Xiao （第一作者）, et al.",
        venue: "Electric Power Systems Research",
        date: "",
        note: "ACPEE 2026 论文的扩展期刊稿。",
        status: "published",
      },
      {
        title:
          "JSD-Guided Smart Sensing and CNN-BiGRU Framework for Wind Power Interval Prediction",
        authors: "Zan Xiao （第一作者）, et al.",
        venue:
          "2026 年第十一届亚洲电力与电气工程会议（ACPEE），中国澳门，第 1008–1012 页",
        date: "2026",
        url: "https://doi.org/10.1109/ACPEE69242.2026.11524425",
        note: "Ei Compendex 与 Scopus 收录。第一作者于 2026 年 4 月作报告。",
        status: "published",
      },
      {
        title:
          "Research and Prospect of Reliability Assessment Methods of Integrated Energy Systems Under Extreme Meteorological Conditions",
        authors: "Linjun Zeng, Hongyi Ma, Zan Xiao, et al.",
        venue: "太阳能学报，47(6): 78–92",
        date: "2026",
        note: "EI Compendex 收录。",
        status: "published",
      },
      {
        title:
          "Multidimensional Evaluation Methodology for Integrated Energy Systems in Industrial Parks Considering the Impact of Extreme Freezing Weather Conditions",
        authors: "Hongyi Ma, Linjun Zeng, Guoguo Yi, Zan Xiao, et al.",
        venue:
          "EENES 2025，Lecture Notes in Electrical Engineering，第 1615 卷",
        date: "2026",
        url: "https://doi.org/10.1007/978-981-95-9287-6_55",
        note: "EI Compendex 收录。",
        status: "published",
      },
    ],
    experience: [
      {
        kind: "research",
        company: "长沙理工大学",
        role: "科研助理 — 综合能源系统可靠性",
        period: "01.2026 – 至今",
        description:
          "参与低温冰冻条件下综合能源系统运行可靠性评估研究，项目由湖南省自然科学基金资助（2026JJ80510）。\n\n协助使用 MATLAB/Simulink 建立电—气—热耦合系统模型，使用 Python 处理气象与运行数据，用于冰冻条件下的可靠性分析。参与不同冰冻场景下的 Monte Carlo 仿真，制作可视化并整理分析报告。",
        skills: ["MATLAB/Simulink", "Python", "Monte Carlo", "可靠性"],
      },
      {
        kind: "research",
        company: "长沙理工大学",
        role: "科研助理 — 绿电园区负荷预测",
        period: "11.2025 – 至今",
        description:
          "参与绿电园区源荷特性与负荷预测研究，项目由国网宁夏电力有限公司经济技术研究院资助（2025ZKH X456）。\n\n通过异常检测与缺失值填补预处理源荷运行数据，使用 Python 分析季节与气象相关的负荷特征。整理预测数据集，协助超参数调优与对比实验，并编写研究文档和实验报告。",
        skills: ["Python", "时间序列", "数据预处理", "预测"],
      },
      {
        kind: "internship",
        company: "中国电力工程顾问集团中南电力设计院",
        role: "电力系统规划设计实习生",
        period: "07.2026 – 09.2026",
        description:
          "协助区域电网规划与输电工程预可行性研究，参与风光并网初步分析，涵盖消纳能力、潮流与电能质量影响。\n\n整理仿真数据集，协助工程师使用 PSASP 验证模型。",
        skills: ["PSASP", "电网规划", "潮流计算"],
      },
      {
        kind: "internship",
        company: "长沙电力设计院",
        role: "电力设计助理",
        period: "07.2025 – 08.2025",
        description:
          "参与 220 kV 及以下变电站电气勘测与设计，包括榔梨母线保护改造和曹家坪自动化改造。\n\n绘制并修订 CAD 图纸，协助整理变电站工程文档。",
        skills: ["AutoCAD", "变电站设计", "继电保护"],
      },
    ],
    education: [
      {
        school: "长沙理工大学",
        degree: "工学学士（预计 2027 年毕业） · 电气工程及其自动化",
        period: "09.2023 – 06.2027",
        detail:
          "- 平均分：87.11/100；GPA：3.46/4.0。\n- 课程与研究关注电力系统、可再生能源及智能控制。\n- 2024 年及 2025 年获年度个人奖学金（前 5%）；2025 年获 2024–2025 学年三好学生（前 5%）。",
      },
    ],
    skills: [
      { id: "mandarin", label: "普通话（母语）" },
      { id: "english", label: "英语（IELTS 6.5）" },
      { id: "python", label: "Python" },
      { id: "pytorch", label: "PyTorch" },
      { id: "numpy", label: "NumPy" },
      { id: "pandas", label: "Pandas" },
      { id: "sql", label: "SQL" },
      { id: "cpp", label: "C++" },
      { id: "time-series", label: "时间序列建模" },
      { id: "data-preprocessing", label: "数据预处理" },
      { id: "experiments", label: "对比实验" },
      { id: "langgraph", label: "LangGraph" },
      { id: "llm-api", label: "LLM API 集成" },
      { id: "prompt-design", label: "提示词设计" },
      { id: "function-calling", label: "Function Calling" },
      { id: "structured-output", label: "结构化输出校验" },
      { id: "cache-fallback", label: "缓存与回退处理" },
      { id: "fastapi", label: "FastAPI" },
      { id: "express", label: "Express" },
      { id: "rest-api", label: "REST API" },
      { id: "vue", label: "Vue 3" },
      { id: "react", label: "React" },
      { id: "typescript", label: "TypeScript" },
      { id: "sqlite", label: "SQLite" },
      { id: "git", label: "Git" },
      { id: "ai-coding", label: "AI 编程工具" },
      { id: "agent-skills", label: "可复用 Agent Skills" },
      { id: "workflows", label: "工作流实现" },
      { id: "synthetic-evaluation", label: "合成评估" },
      { id: "autocad", label: "AutoCAD" },
      { id: "matlab", label: "MATLAB/Simulink" },
      { id: "origin", label: "Origin" },
      { id: "psasp", label: "PSASP" },
      { id: "office", label: "Microsoft Office" },
    ],
    activities: [
      {
        id: "class-monitor",
        role: "电气工程及其自动化专业 2023 级 01 班班长",
        organization: "长沙理工大学",
        period: "09.2023 – 至今",
      },
      {
        id: "renewable-energy-society",
        role: "正式会员",
        organization: "中国可再生能源学会",
        period: "06.2025 – 06.2027",
      },
      {
        id: "social-practice",
        role: "红色传承访谈社会实践团队成员",
        organization: "长沙理工大学",
        period: "01.2024 – 02.2024",
      },
      {
        id: "student-union",
        role: "学生会科技部副部长",
        organization: "长沙理工大学国际工学院",
        period: "09.2023 – 05.2025",
      },
      {
        id: "yitu-technology",
        role: "壹图科技小组成员",
        organization: "长沙理工大学国际工学院",
        period: "09.2023 – 05.2025",
      },
    ],
    awards: [
      {
        title: "第八届中国高校智能机器人创意大赛 — 二等奖",
        date: "2025-08",
        detail: "国家级。智能清扫机器人项目。",
      },
      {
        title: "大学生机械工程创新创意大赛 — 三等奖",
        date: "2025-08",
        detail: "国家级。智能充电项目。",
      },
      {
        title: "第七届“中车杯”全国大学生可再生能源科技竞赛 — 二等奖",
        date: "2025-06",
        detail: "国家级。风电功率智能测量项目。",
      },
      {
        title: "第三届“湘新力杯”电力创新设计竞赛 — 三等奖",
        date: "2024-08",
        detail: "国家级。安全卫士项目。",
      },
      {
        title: "中国国际大学生创新大赛（湖南省） — 三等奖",
        date: "2024-11",
        detail: "省级及区域级。智能充电项目。",
      },
      {
        title: "全国大学生数字媒体科技作品及创意竞赛 — 三等奖",
        date: "2024-11",
        detail: "省级及区域级。",
      },
      {
        title: "第十七届中国大学生计算机设计大赛（中南地区） — 二等奖",
        date: "2024-06",
        detail: "省级及区域级。",
      },
      {
        title: "第十届全国大学生能源经济学术创意大赛 — 三等奖",
        date: "2024-05",
        detail: "省级及区域级。",
      },
      {
        title: "2024–2025 学年三好学生（前 5%）",
        date: "2025",
        detail: "校级。",
      },
      {
        title: "2024–2025 学年一等奖学金（前 5%）",
        date: "2024",
        detail: "校级。",
      },
      {
        title: "长沙理工大学优秀共青团员",
        date: "2025 & 2026",
        detail: "校级。",
      },
      {
        title:
          "第十八届全国大学生节能减排社会实践与科技竞赛（长沙理工大学） — 三等奖",
        date: "2025-05",
        detail: "校级。",
      },
      {
        title: "长沙理工大学年度个人奖学金（前 5%）",
        date: "2024 & 2025",
        detail: "校级。",
      },
      {
        title: "长沙理工大学 2024–2025 学年优秀学生干部",
        date: "2025",
        detail: "校级。",
      },
      {
        title: "2024 年中国国际大学生创新大赛（长沙理工大学） — 三等奖",
        date: "2024-09",
        detail: "校级。",
      },
      {
        title: "软件著作权：用户数据安全管理系统 V1.0",
        kind: "copyright",
        date: "",
        detail: "登记号：2024SR0946198。",
      },
    ],
  },
  en: {
    summary:
      "Final-year electrical engineering student interested in AI research broadly and AI–electrical engineering interdisciplinary research.",
    about: [
      "I am Zan Xiao, a final-year Electrical Engineering and Automation student at Changsha University of Science and Technology. My primary interest is AI broadly—both AI-focused research directions, including but not limited to recursive self-improvement (RSI) as one example, and AI–electrical engineering interdisciplinary research.",
      "My research focuses on deep learning-driven short-term wind power interval forecasting and reliability assessment of integrated energy systems under extreme weather. In wind forecasting, I combine JSD-guided DIQR with CNN-BiGRU. I have a first-author paper at ACPEE 2026, and a paper titled *Research on Short-Term Power Interval Prediction for Wind Power Based on JSD-Guided DIQR and CNN-BiGRU* published in *Electric Power Systems Research*. I currently contribute to two funded projects at CSUST.",
      "Alongside research, I build AI-assisted engineering software for reproducible, hand-off-ready workflows, including a [LangGraph resume–job matching workbench](https://github.com/xz1028/resume-mass-apply), a [Function Calling task agent](https://github.com/xz1028/todo-agent-xiaoming), and Python/SQL/MATLAB/Simulink analysis workflows.",
      "I value clear documentation, careful experiments, reproducible evaluation, and tools others can extend. My [English CV](/ZX-CV.pdf) has the full background; this site is a shorter, navigable version.",
      "I plan to pursue a master’s degree in Electrical Engineering (EE), Electrical and Electronic Engineering (EEE), or a related field in Hong Kong starting in Fall 2027. [Get in touch](/en/contact) if you would like to discuss research, projects, or opportunities.",
    ],
    directions: [
      {
        title: "Wind power interval forecasting",
        detail:
          "Short-term uncertainty quantification with JSD-guided DIQR, CNN-BiGRU-Attention and BiLSTM-GAN data restoration. Goal: intervals that are sharp enough to be useful and reliable enough to trust.",
        tags: ["Time series", "PyTorch", "Interval prediction"],
      },
      {
        title: "Integrated energy system reliability",
        detail:
          "Electricity-gas-heat coupled modelling and Monte Carlo assessment under extreme freezing weather, with a focus on how failures propagate across energy layers.",
        tags: ["MATLAB/Simulink", "Monte Carlo", "Energy systems"],
      },
      {
        title: "Source-load analytics for green power parks",
        detail:
          "Anomaly detection, missing-value imputation and seasonal/weather-related load characterisation to support forecasting and operational planning.",
        tags: ["Python", "Data preprocessing", "Forecasting"],
      },
      {
        title: "AI-assisted engineering workflows",
        detail:
          "LangGraph orchestration, structured-output validation, Function Calling and evaluation design for tools that support engineering and research tasks.",
        tags: ["LangGraph", "LLM APIs", "Evaluation"],
      },
    ],
    projects: [
      {
        id: "resume-mass-apply",
        title: "Resume–job matching workbench",
        role: "Personal project",
        summary:
          "A FastAPI and Vue 3 workbench that scores resumes against job descriptions with LangGraph.",
        description:
          "Built a matching workbench around an OpenAI-compatible API. LangGraph orchestrates context preparation, scoring, validation and storage, with JSON checks, dual-fingerprint caching and bounded format repair.\n\nUsed SQL aggregation, joins and window functions for matching analytics, created 12 synthetic evaluation cases and a reusable analysis skill. The project passed 203 automated tests, including Windows CI.\n\n[Source](https://github.com/xz1028/resume-mass-apply)",
        period: "11.2026",
        skills: ["FastAPI", "Vue 3", "LangGraph", "SQL", "LLM API"],
        link: "https://github.com/xz1028/resume-mass-apply",
      },
      {
        id: "todo-agent-xiaoming",
        title: "Xiaoming task agent",
        role: "Open-source challenge extension",
        summary:
          "An open-source challenge extension turning natural language into task operations.",
        description:
          "Extended an open-source task-management challenge with React, TypeScript and Express. Integrated DeepSeek through Function Calling for task queries, creation, updates and completion.\n\nImplemented server-side parameter validation, JSON persistence and parent-child status updates, with confirmation for bulk deletion and handling for model timeouts and tool-execution errors.\n\n[Source](https://github.com/xz1028/todo-agent-xiaoming)",
        period: "11.2026",
        skills: [
          "React",
          "TypeScript",
          "Express",
          "DeepSeek",
          "Function Calling",
        ],
        link: "https://github.com/xz1028/todo-agent-xiaoming",
      },
      {
        id: "wind-power-forecasting",
        title:
          "Wind Power Smart Measurement: A CNN-BiGRU-Attention-Based Method and System for Wind Power Forecasting",
        role: "Team leader",
        summary:
          "A CNN-BiGRU-Attention method and system for wind power forecasting.",
        description:
          "Team leader for a research competition project. Coordinated execution, collaboration, applications and technical documentation.\n\nUsed BiLSTM-GAN for data restoration, assisted with CNN-BiGRU-Attention model construction and theoretical calculations, and led simulation validation and performance analysis. The work led to a first-author paper at ACPEE 2026.",
        period: "11.2024 – 06.2025",
        skills: ["PyTorch", "CNN-BiGRU-Attention", "BiLSTM-GAN", "Time series"],
      },
      {
        id: "urban-integrated-energy",
        title:
          "Research on Optimal Configuration and Post-Evaluation of Urban Integrated Energy Systems",
        role: "Core member",
        summary:
          "Multi-objective optimisation and evaluation for an electricity-gas-heat coupled system.",
        description:
          "Contributed to modelling electricity-gas-heat coupled systems and applied NSGA-II to derive Pareto-optimal solutions balancing economic cost, environmental emissions and grid reliability.\n\nDeveloped a dynamic FAHP-EWM-TOPSIS multi-criteria evaluation framework, validated it across six candidate park schemes via simulation, and assisted in manuscript drafting.",
        period: "06.2024 – 05.2025",
        skills: ["MATLAB/Simulink", "NSGA-II", "FAHP-EWM-TOPSIS", "Origin"],
      },
      {
        id: "safety-guard",
        title: "Safety Guard",
        role: "Team leader",
        summary:
          "A big-data-based safety protector for high-altitude and confined-space operations.",
        description:
          "Led technical scheme design, product development, proposal preparation and roadshows. Deployed YOLOv8 for PPE detection and pose estimation, and integrated an edge-cloud-terminal pipeline for streaming-data processing.\n\nThe project received the 3rd prize at the 3rd Xiangxinli Cup Electric Power Innovation Design Contest in August 2024.",
        period: "04.2024 – 03.2025",
        skills: ["YOLOv8", "Edge computing", "Computer vision"],
      },
      {
        id: "smart-charging",
        title: "Smart charging: an EV with a smart brain",
        role: "Core member",
        summary:
          "DDQN-based charging dispatch and charging-controller hardware development.",
        description:
          "Participated in DDQN-based charging dispatch development, including state-action spaces, reward functions and target-value updates.\n\nDeveloped and debugged charging-controller and charging-pile hardware; verified active, measurement-feedback and electrical protection through system integration.",
        period: "07.2024 – 08.2025",
        skills: ["DDQN", "Reinforcement learning", "Hardware prototyping"],
      },
      {
        id: "grid-planning-course-design",
        title: "Power grid planning course design",
        role: "Individual course design",
        summary:
          "Newton-Raphson power flow, short-circuit analysis and N-1 expansion planning.",
        description:
          "Performed Newton-Raphson power-flow analysis and separate short-circuit calculations; evaluated reactive-power compensation and transformer tap adjustments for voltage improvement.\n\nUsed PSASP to validate grid-planning alternatives and proposed an expansion scheme meeting N-1 contingency requirements.",
        period: "12.2025",
        skills: ["PSASP", "Power flow", "N-1 contingency"],
      },
      {
        id: "intelligent-cleaning-robot",
        title: "Intelligent cleaning robot",
        role: "Core member",
        summary:
          "Voice interaction, a magnetic sweeping device and hardware-software integration.",
        description:
          "As a core member, programmed the voice interaction module, manufactured a magnetic sweeping device, and supported hardware-software system integration and testing.\n\nManaged project material archiving and documentation for full process traceability. The project received the 2nd prize at the 8th China University Intelligent Robot Creative Competition in 2025.",
        period: "01.2025 – 08.2025",
        skills: [
          "Voice interaction",
          "Magnetic sweeping",
          "System integration",
          "Technical documentation",
        ],
      },
    ],
    publications: [
      {
        title:
          "Research on Short-Term Power Interval Prediction for Wind Power Based on JSD-Guided DIQR and CNN-BiGRU",
        authors: "Zan Xiao (1st author), et al.",
        venue: "Electric Power Systems Research",
        date: "",
        note: "Extended journal version of the ACPEE 2026 work.",
        status: "published",
      },
      {
        title:
          "JSD-Guided Smart Sensing and CNN-BiGRU Framework for Wind Power Interval Prediction",
        authors: "Zan Xiao (1st author), et al.",
        venue:
          "2026 11th Asia Conference on Power and Electrical Engineering (ACPEE), Macao, China, pp. 1008–1012",
        date: "2026",
        url: "https://doi.org/10.1109/ACPEE69242.2026.11524425",
        note: "Ei Compendex & Scopus. Presented by the first author in April 2026.",
        status: "published",
      },
      {
        title:
          "Research and Prospect of Reliability Assessment Methods of Integrated Energy Systems Under Extreme Meteorological Conditions",
        authors: "Linjun Zeng, Hongyi Ma, Zan Xiao, et al.",
        venue: "Acta Energiae Solaris Sinica, 47(6): 78–92",
        date: "2026",
        note: "EI Compendex.",
        status: "published",
      },
      {
        title:
          "Multidimensional Evaluation Methodology for Integrated Energy Systems in Industrial Parks Considering the Impact of Extreme Freezing Weather Conditions",
        authors: "Hongyi Ma, Linjun Zeng, Guoguo Yi, Zan Xiao, et al.",
        venue: "EENES 2025, Lecture Notes in Electrical Engineering, vol. 1615",
        date: "2026",
        url: "https://doi.org/10.1007/978-981-95-9287-6_55",
        note: "EI Compendex.",
        status: "published",
      },
    ],
    experience: [
      {
        kind: "research",
        company: "Changsha University of Science and Technology",
        role: "Research Assistant — integrated energy system reliability",
        period: "01.2026 – present",
        description:
          "Research on operational reliability assessment of integrated energy systems under low-temperature freezing, funded by the Natural Science Foundation of Hunan Province (2026JJ80510).\n\nAssisted in modelling electricity-gas-heat coupled systems in MATLAB/Simulink and processed meteorological and operational data with Python for reliability analysis under freezing conditions. Participated in Monte Carlo simulations across freezing scenarios, prepared visualizations and compiled analytical reports.",
        skills: ["MATLAB/Simulink", "Python", "Monte Carlo", "Reliability"],
      },
      {
        kind: "research",
        company: "Changsha University of Science and Technology",
        role: "Research Assistant — load forecasting for green power parks",
        period: "11.2025 – present",
        description:
          "Research on source-load characteristics and load forecasting for green power parks, funded by State Grid Ningxia Electric Power Co., Ltd., Economic and Technological Research Institute (2025ZKH X456).\n\nPreprocessed source-load operational data using anomaly detection and missing-value imputation; used Python to analyse seasonal and weather-related load characteristics. Prepared forecasting datasets, supported hyperparameter tuning and comparative experiments, and compiled research documents and experimental reports.",
        skills: ["Python", "Time series", "Data preprocessing", "Forecasting"],
      },
      {
        kind: "internship",
        company: "Central Southern China Electric Power Design Institute",
        role: "Power System Planning and Design Intern",
        period: "07.2026 – 09.2026",
        description:
          "Supported regional grid planning and transmission-project pre-feasibility studies; assisted with preliminary wind-solar grid-connection analyses covering accommodation capacity, power flows and power-quality impacts.\n\nCompiled simulation datasets and supported engineers in model validation using PSASP.",
        skills: ["PSASP", "Grid planning", "Power flow"],
      },
      {
        kind: "internship",
        company: "Changsha Electric Power Design Institute",
        role: "Power Design Assistant",
        period: "07.2025 – 08.2025",
        description:
          "Participated in electrical survey and design for substations up to 220 kV, including the Langli busbar-protection upgrade and Caojiaping automation reconstruction.\n\nDrew and revised CAD drawings and assisted with substation project documentation.",
        skills: ["AutoCAD", "Substation design", "Protection"],
      },
    ],
    education: [
      {
        school: "Changsha University of Science and Technology",
        degree:
          "Bachelor of Engineering (expected 2027) · Electrical Engineering and Automation",
        period: "09.2023 – 06.2027",
        detail:
          "- Average score: 87.11/100; GPA: 3.46/4.0.\n- Courses and research focus on power systems, renewable energy and intelligent control.\n- Annual Individual Scholarship (top 5%) in 2024 and 2025; Merit Student of Academic Year 2024–2025 (top 5%), awarded in 2025.",
      },
    ],
    skills: [
      { id: "mandarin", label: "Mandarin Chinese (native)" },
      { id: "english", label: "English (IELTS 6.5)" },
      { id: "python", label: "Python" },
      { id: "pytorch", label: "PyTorch" },
      { id: "numpy", label: "NumPy" },
      { id: "pandas", label: "Pandas" },
      { id: "sql", label: "SQL" },
      { id: "cpp", label: "C++" },
      { id: "time-series", label: "Time-series modelling" },
      { id: "data-preprocessing", label: "Data preprocessing" },
      { id: "experiments", label: "Comparative experiments" },
      { id: "langgraph", label: "LangGraph" },
      { id: "llm-api", label: "LLM API integration" },
      { id: "prompt-design", label: "Prompt design" },
      { id: "function-calling", label: "Function Calling" },
      { id: "structured-output", label: "Structured-output validation" },
      { id: "cache-fallback", label: "Caching and fallback handling" },
      { id: "fastapi", label: "FastAPI" },
      { id: "express", label: "Express" },
      { id: "rest-api", label: "REST APIs" },
      { id: "vue", label: "Vue 3" },
      { id: "react", label: "React" },
      { id: "typescript", label: "TypeScript" },
      { id: "sqlite", label: "SQLite" },
      { id: "git", label: "Git" },
      { id: "ai-coding", label: "AI coding tools" },
      { id: "agent-skills", label: "Reusable Agent Skills" },
      { id: "workflows", label: "Workflow implementation" },
      { id: "synthetic-evaluation", label: "Synthetic evaluation" },
      { id: "autocad", label: "AutoCAD" },
      { id: "matlab", label: "MATLAB/Simulink" },
      { id: "origin", label: "Origin" },
      { id: "psasp", label: "PSASP" },
      { id: "office", label: "Microsoft Office" },
    ],
    activities: [
      {
        id: "class-monitor",
        role: "Monitor of Class 01, Grade 2023, Electrical Engineering and Automation Major",
        organization: "Changsha University of Science and Technology",
        period: "09.2023 – present",
      },
      {
        id: "renewable-energy-society",
        role: "Formal member",
        organization: "China Renewable Energy Society",
        period: "06.2025 – 06.2027",
      },
      {
        id: "social-practice",
        role: "Member, Social Practice Team for Revolutionary Legacy Interviews",
        organization: "Changsha University of Science and Technology",
        period: "01.2024 – 02.2024",
      },
      {
        id: "student-union",
        role: "Vice Director of Tech Dept., Student Union",
        organization: "Institute of International Engineering, CSUST",
        period: "09.2023 – 05.2025",
      },
      {
        id: "yitu-technology",
        role: "Member, Yitu Technology Group",
        organization: "International Institute of Engineering, CSUST",
        period: "09.2023 – 05.2025",
      },
    ],
    awards: [
      {
        title:
          "8th China University Intelligent Robot Creative Competition — 2nd prize",
        date: "2025-08",
        detail: "National. Intelligent cleaning robot project.",
      },
      {
        title:
          "Mechanical Engineering Innovation & Creativity Competition for College Students — 3rd prize",
        date: "2025-08",
        detail: "National. Smart charging project.",
      },
      {
        title:
          "7th CRRC Cup National Competition in Science & Technology on Renewable Energy — 2nd prize",
        date: "2025-06",
        detail: "National. Wind power smart measurement project.",
      },
      {
        title:
          "3rd Xiangxinli Cup Electric Power Innovation Design Contest — 3rd prize",
        date: "2024-08",
        detail:
          "National. Safety Guard — big-data-based special operations safety protector.",
      },
      {
        title:
          "China International College Student Innovation Competition (Hunan Province) — 3rd prize",
        date: "2024-11",
        detail: "Provincial. Smart charging project.",
      },
      {
        title:
          "National College Students Digital Media Technology Works and Creativity Competition — 3rd prize",
        date: "2024-11",
        detail: "Provincial and regional",
      },
      {
        title:
          "17th Chinese Collegiate Computing Competition (Central-Southern China) — 2nd prize",
        date: "2024-06",
        detail: "Regional",
      },
      {
        title:
          "10th China National College Students Competition on Energy Economics — 3rd prize",
        date: "2024-05",
        detail: "Provincial and regional",
      },
      {
        title:
          "Merit Student of Academic Year 2024–2025 (top 5%) — Merit student",
        date: "2025",
        detail: "University",
      },
      {
        title:
          "Scholarship of Academic Year 2024–2025 (top 5%) — 1st prize scholarship",
        date: "2024",
        detail: "University.",
      },
      {
        title: "Communist Youth League of CSUST — Outstanding member",
        date: "2025 & 2026",
        detail: "University.",
      },
      {
        title:
          "18th National College Students Social Practice and Science Contest on Energy Saving and Emission Reduction (CSUST) — 3rd prize",
        date: "2025-05",
        detail: "University",
      },
      {
        title:
          "Annual Individual Scholarship, CSUST (top 5%) — Annual individual scholarship",
        date: "2024 & 2025",
        detail: "University.",
      },
      {
        title:
          "Excellent Student Cadre of Academic Year 2024–2025, CSUST — Excellent student cadre",
        date: "2025",
        detail: "University",
      },
      {
        title:
          "2024 China International College Student Innovation Competition (CSUST) — 3rd prize",
        date: "2024-09",
        detail: "University",
      },
      {
        title: "Software copyright: User Data Security Management System V1.0",
        kind: "copyright",
        date: "",
        detail: "Registration No. 2024SR0946198.",
      },
    ],
  },
}

export function getContent(locale: Locale): PortfolioContent {
  return content[locale]
}
