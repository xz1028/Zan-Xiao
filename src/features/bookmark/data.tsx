import { BookmarkCategory, type Bookmark } from "./types"

export const BOOKMARKS: Bookmark[] = [
  {
    title: "LangGraph",
    url: "https://langchain-ai.github.io/langgraph/",
    category: BookmarkCategory.SOFTWARE,
    why: "The orchestration layer behind my resume–job matching workbench.",
  },
  {
    title: "FastAPI",
    url: "https://fastapi.tiangolo.com",
    category: BookmarkCategory.SOFTWARE,
    why: "The backend framework I reach for when a model needs a clean API.",
  },
  {
    title: "Vue 3",
    url: "https://vuejs.org",
    category: BookmarkCategory.SOFTWARE,
    why: "Frontend framework used in the matching workbench.",
  },
  {
    title: "PyTorch",
    url: "https://pytorch.org",
    category: BookmarkCategory.SOFTWARE,
    why: "Main toolkit for time-series modelling and comparative experiments.",
  },
  {
    title: "Function Calling guide",
    url: "https://platform.openai.com/docs/guides/function-calling",
    category: BookmarkCategory.REFERENCE,
    why: "A useful reference when turning language models into tool users.",
  },
  {
    title: "MATLAB documentation",
    url: "https://www.mathworks.com/help/matlab/",
    category: BookmarkCategory.REFERENCE,
    why: "Simulation and modelling reference for power-system research.",
  },
  {
    title: "ACPEE 2026 paper",
    url: "https://doi.org/10.1109/ACPEE69242.2026.11524425",
    category: BookmarkCategory.ARTICLE,
    why: "My first-author paper on JSD-guided wind power interval prediction.",
  },
  {
    title: "GitHub profile",
    url: "https://github.com/xz1028",
    category: BookmarkCategory.REFERENCE,
    why: "Source code for recent projects and experiments.",
  },
]
