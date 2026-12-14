import type { Locale } from "./config"

export interface LocalizedPost {
  slug: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
  content: string
}

const posts: Record<Locale, LocalizedPost[]> = {
  zh: [
    {
      slug: "hello",
      title: "你好，我是肖赞",
      description:
        "一名开发科研工具与 AI 应用的电气工程学生，以及关于这个网站用途的简短说明。",
      createdAt: "2026-12-03",
      updatedAt: "2026-12-03",
      content:
        "我是肖赞，就读于长沙理工大学电气工程及其自动化专业，预计于 2027 年本科毕业。\n\n这个网站用于集中整理原本分散在各处的内容：风电预测与综合能源系统研究笔记、软件项目、实习经历，以及开发大语言模型工具时积累的一些经验。\n\n我的专业背景是电力系统，但近期大部分工作都围绕如何让数据产生实际价值展开，无论是整理预测数据集、开展可靠性仿真，还是构建匹配简历与岗位描述的 LangGraph 工作流。\n\n如果你也关注工程与软件的交叉方向，可以从下方的项目和文章开始了解。",
    },
    {
      slug: "wind-power-interval-prediction",
      title: "结合 JSD 与 CNN-BiGRU 的短期风电功率区间预测",
      description:
        "为什么点预测还不够，以及我的 ACPEE 2026 论文如何结合分布感知损失与序列建模。",
      createdAt: "2026-11-20",
      updatedAt: "2026-12-14",
      content:
        "风电功率具有波动性，单个预测数值无法体现预测本身的不确定性。对电网运行人员而言，区间可能比点估计更有用，因为它说明了运行中需要为怎样的结果范围做好准备。\n\n## 问题\n\n我的第一作者研究关注如何生成兼顾紧致性与可靠性的短期风电功率预测区间。一个朴素的方法可以把区间放得足够宽，从而覆盖所有结果；这样虽然达到了覆盖率要求，却几乎无法为运行人员提供有用信息。\n\n## 方法\n\n模型将 CNN-BiGRU 主干与注意力机制结合，捕捉风电功率时间序列中的局部模式和较长的序列依赖。通过 JSD 引导的 DIQR 目标，使预测区间更好地反映底层分布形态，而不只是优化点预测误差。\n\n研究还探索了将 BiLSTM-GAN 数据修复作为预处理步骤，因为实际运行数据中经常存在缺失或损坏的测量值。\n\n## 研究产出\n\n这项工作的一个版本在中国澳门举行的第十一届亚洲电力与电气工程会议（ACPEE 2026）上作报告，并被 Ei Compendex 和 Scopus 收录。投至 Electric Power Systems Research 的扩展稿已修回重投。\n\n更普遍的体会是，评价需要关注区间质量，不能只看误差大小。在点预测指标上表现良好的模型，仍可能给出在实际运行中具有误导性的区间。",
    },
    {
      slug: "langgraph-matching-workbench",
      title: "使用 LangGraph 构建简历—岗位匹配工作台",
      description:
        "在 FastAPI 与 Vue 3 应用中编排上下文准备、评分、校验和存储的实践记录。",
      createdAt: "2026-11-15",
      updatedAt: "2026-11-15",
      content:
        "将简历与岗位描述进行匹配，表面上看很简单。实际操作时，需要分别控制多个步骤：准备源材料、生成结构化评估、检查输出是否可用，以及保存结果供后续分析。\n\n## 工作流\n\n工作台使用兼容 OpenAI 的 API，后端为 FastAPI，前端为 Vue 3。LangGraph 编排以下四个阶段：\n\n1. 上下文准备：收集并规范化简历与岗位输入。\n2. 评分：请求模型给出结构化评估。\n3. 校验：检查 JSON 结构与必填字段。\n4. 存储：持久化结果，供后续查询。\n\n将这些步骤明确设为图节点，比使用一段很长的提示词更容易定位失败原因。\n\n## 校验与重试\n\n一种常见错误是把结构约束校验失败当作传输失败。如果输出是合法 JSON，却不符合约定的结构，再次发送相同请求并不会提供任何新信息。工作台采用有次数上限的格式修复：最多尝试修复一次，在新请求中附上校验错误；如果仍然失败，就返回明确、稳定的失败结果。\n\n## 缓存与分析\n\n双指纹缓存避免对等价输入重复发起成本较高的调用。在分析环节，使用 SQL 聚合、连接和窗口函数，研究多批结果的匹配质量。\n\n项目通过了 203 项自动化测试，涵盖 Windows CI。对我而言，这个数字比任何单项功能都更有意义：包含模型调用和外部边界的工作流，需要大量小而确定的测试，才能持续修改和维护。\n\n源码：[github.com/xz1028/resume-mass-apply](https://github.com/xz1028/resume-mass-apply)",
    },
    {
      slug: "function-calling-task-agent",
      title: "使用 Function Calling 实现自然语言任务管理",
      description:
        "为开源任务管理器扩展基于 DeepSeek 的智能体时，我学到了什么。",
      createdAt: "2026-11-10",
      updatedAt: "2026-11-10",
      content:
        "项目起点是一个开源任务管理挑战。扩展部分增加了自然语言交互层：用户可以通过与智能体对话来查询、创建、更新和完成任务，无需逐项填写表单。\n\n## 技术栈\n\n前端使用 React 和 TypeScript，后端使用 Express，通过 Function Calling 接入 DeepSeek。任务以 JSON 格式持久化，父子任务的状态联动在服务端处理。\n\n## 需要仔细处理的部分\n\n**参数校验。** 模型可能使用看似合理、实际无效的参数调用工具。服务端校验才是可靠的边界，不能依赖界面来过滤模型输出。\n\n**破坏性操作。** 批量删除需要明确确认。智能体先提出操作，用户批准后才会删除内容。\n\n**失败处理。** 模型超时与工具执行错误在这类系统中很常见。返回清晰、可操作的提示，比静默重试或让界面停留在更新了一半的状态更好。\n\n## 体会\n\n只有底层操作定义清楚，Function Calling 才能让语言模型成为有用的交互界面。大部分工作在于准确规定每个工具的输入输出约定，并在服务端落实这些约束，提示词只是其中一部分。\n\n源码：[github.com/xz1028/todo-agent-xiaoming](https://github.com/xz1028/todo-agent-xiaoming)",
    },
    {
      slug: "integrated-energy-reliability",
      title: "冰冻条件下的可靠性评估",
      description:
        "建立电—气—热耦合系统模型，开展 Monte Carlo 仿真，用于极端天气下的可靠性分析。",
      createdAt: "2026-10-28",
      updatedAt: "2026-10-28",
      content:
        "极端低温是对综合能源系统的一次压力测试。电、气、热网络相互耦合，一层网络的故障可能传播到其他网络。我目前参与的科研助理工作，关注低温冰冻条件下的运行可靠性。\n\n## 工作内容\n\n使用 MATLAB/Simulink 将系统建模为电—气—热耦合网络。通过 Python 处理气象和运行数据，再将这些数据输入不同冰冻场景下的 Monte Carlo 仿真。\n\n输出是一组比较结果：系统性能如何随天气假设变化、哪些部件对风险影响最大，以及接下来值得测试哪些缓解策略。这些比较比单一的可靠性数值更能说明问题。\n\n## 数据处理为什么重要\n\n原始运行数据往往比较杂乱。异常检测和缺失值填补是开展有效仿真的前提，在研究对象属于罕见事件时尤其如此。在相关的绿电园区负荷预测工作中，同样的数据预处理步骤也被证明与模型选择同样重要。\n\n该研究由湖南省自然科学基金资助（2026JJ80510）。",
    },
  ],
  en: [
    {
      slug: "hello",
      title: "Hello, I'm Zan",
      description:
        "An electrical engineering student building research tools and AI applications, and a short note on what this site is for.",
      createdAt: "2026-12-03",
      updatedAt: "2026-12-03",
      content:
        "\nI'm Zan Xiao, an electrical engineering and automation undergraduate at Changsha University of Science and Technology, expected to graduate in 2027.\n\nThis site is a small place to keep things that would otherwise be scattered: research notes on wind power forecasting and integrated energy systems, software projects, internship experience, and a few lessons from building tools with large language models.\n\nMy background is in power systems, but most of my recent work has been about turning data into something useful — whether that is a forecasting dataset, a reliability simulation, or a LangGraph workflow that matches resumes with job descriptions.\n\nIf you are interested in the same intersection of engineering and software, the project pages and posts below are a good place to start.\n",
    },
    {
      slug: "wind-power-interval-prediction",
      title: "Short-term wind power interval prediction with JSD and CNN-BiGRU",
      description:
        "Why a point forecast is not enough, and how distribution-aware loss and sequence modelling were combined in my ACPEE 2026 paper.",
      createdAt: "2026-11-20",
      updatedAt: "2026-12-14",
      content:
        "\nWind power is variable, and a single predicted number hides how uncertain that prediction is. For grid operators, an interval can be more useful than a point estimate: it says something about the range of outcomes they should be ready for.\n\n## The problem\n\nMy first-author work asks how to produce short-term wind power intervals that are both sharp enough to be useful and reliable enough to trust. A naive interval can be wide enough to cover everything, which technically achieves coverage but tells the operator very little.\n\n## The approach\n\nThe model combines a CNN-BiGRU backbone with an attention mechanism to capture local patterns and longer sequential dependencies in wind power time series. A JSD-guided DIQR objective is used so the predicted intervals better reflect the shape of the underlying distribution rather than only optimising a point error.\n\nData restoration with BiLSTM-GAN was also explored as a preprocessing step, since missing or corrupted measurements are common in real operational data.\n\n## What came out of it\n\nA version of this work was presented at the 11th Asia Conference on Power and Electrical Engineering (ACPEE 2026) in Macao and indexed by Ei Compendex and Scopus. The extended manuscript has been revised and resubmitted to Electric Power Systems Research.\n\nThe broader lesson: evaluation needs to look at interval quality, not just error magnitude. A model that scores well on a point metric can still produce intervals that are misleading in operation.\n",
    },
    {
      slug: "langgraph-matching-workbench",
      title: "Building a resume–job matching workbench with LangGraph",
      description:
        "Notes on orchestrating context preparation, scoring, validation and storage in a FastAPI and Vue 3 application.",
      createdAt: "2026-11-15",
      updatedAt: "2026-11-15",
      content:
        "\nMatching a resume to a job description looks simple on the surface. In practice, there are several steps that need to be controlled separately: preparing the source material, producing a structured assessment, checking that the output is usable, and storing results for later analysis.\n\n## The workflow\n\nThe workbench uses an OpenAI-compatible API behind a FastAPI backend and a Vue 3 frontend. LangGraph orchestrates four stages:\n\n1. Context preparation — gather and normalise the resume and job inputs.\n2. Scoring — ask the model for a structured assessment.\n3. Validation — check JSON shape and required fields.\n4. Storage — persist the result for later queries.\n\nKeeping these as explicit graph nodes makes failures much easier to locate than a single long prompt.\n\n## Validation is not a retry\n\nA common mistake is to treat a schema failure as a transport failure. If the output is valid JSON but violates the schema, resending the same request does not add any new information. The workbench uses bounded format repair: at most one repair attempt with the validation error included in the new request, then a stable failure if that does not work.\n\n## Caching and analysis\n\nDual-fingerprint caching avoids repeating expensive calls for equivalent inputs. On the analysis side, SQL aggregation, joins and window functions answer questions about match quality across batches of results.\n\nThe project passed 203 automated tests, including Windows CI. That number mattered more than any single feature: a workflow with model calls and external boundaries needs a lot of small, deterministic tests to stay changeable.\n\nSource: [github.com/xz1028/resume-mass-apply](https://github.com/xz1028/resume-mass-apply)\n",
    },
    {
      slug: "function-calling-task-agent",
      title: "Natural-language task management with Function Calling",
      description:
        "What I learned extending an open-source task manager with a DeepSeek-backed agent.",
      createdAt: "2026-11-10",
      updatedAt: "2026-11-10",
      content:
        "\nThe starting point was an open-source task-management challenge. The extension adds a natural-language layer: users can query, create, update and complete tasks by talking to an agent rather than filling in forms.\n\n## Stack\n\nReact and TypeScript on the frontend, Express on the backend, and DeepSeek integrated through Function Calling. Tasks are persisted in JSON, with parent-child status updates handled on the server.\n\n## The parts that needed care\n\n**Parameter validation.** A model can call a tool with plausible-looking but invalid arguments. Server-side validation is the only reliable boundary; the UI cannot be trusted to filter model output.\n\n**Destructive actions.** Bulk deletion requires explicit confirmation. The agent proposes the action, and the user approves it before anything is removed.\n\n**Failure handling.** Model timeouts and tool execution errors are normal in this kind of system. Returning a clear, actionable message is better than silently retrying or leaving the interface in a half-updated state.\n\n## Takeaway\n\nFunction Calling turns a language model into a useful interface only when the underlying operations are well-defined. Most of the work was not in the prompt — it was in making each tool's contract precise and enforcing it on the server.\n\nSource: [github.com/xz1028/todo-agent-xiaoming](https://github.com/xz1028/todo-agent-xiaoming)\n",
    },
    {
      slug: "integrated-energy-reliability",
      title: "Reliability assessment under freezing conditions",
      description:
        "Modelling electricity-gas-heat coupled systems and running Monte Carlo simulations for extreme-weather reliability analysis.",
      createdAt: "2026-10-28",
      updatedAt: "2026-10-28",
      content:
        "\nExtreme cold is a stress test for integrated energy systems. Electricity, gas and heat networks are coupled, so a failure in one layer can propagate into the others. My current research assistant work looks at operational reliability under low-temperature freezing conditions.\n\n## What the work involves\n\nThe system is modelled in MATLAB/Simulink as an electricity-gas-heat coupled network. Meteorological and operational data are processed with Python, then fed into Monte Carlo simulations across different freezing scenarios.\n\nThe output is not a single reliability number but a set of comparisons: how performance changes under different weather assumptions, which components dominate risk, and what mitigation strategies are worth testing next.\n\n## Why the data work matters\n\nRaw operational data is messy. Anomaly detection and missing-value imputation are prerequisites for meaningful simulation, especially when the event of interest is rare. In related load-forecasting work for green power parks, the same preprocessing step turned out to be as important as the model choice.\n\nThe research is funded by the Natural Science Foundation of Hunan Province (2026JJ80510).\n",
    },
  ],
}

export function getPosts(locale: Locale): LocalizedPost[] {
  return posts[locale]
}
