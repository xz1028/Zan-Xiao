import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "csust-research",
    companyName: "Changsha University of Science and Technology",
    companyWebsite: "https://www.csust.edu.cn",
    location: "Changsha, China",
    locationType: "On-site",
    isCurrentEmployer: true,
    positions: [
      {
        id: "integrated-energy-reliability",
        title: "Research Assistant — integrated energy system reliability",
        employmentPeriod: { start: "01.2026" },
        employmentType: "Research",
        description: `Research on operational reliability assessment of integrated energy systems under low-temperature freezing, funded by the Natural Science Foundation of Hunan Province (2026JJ80510).

Assisted in modelling electricity-gas-heat coupled systems in MATLAB/Simulink and processed meteorological and operational data with Python for reliability analysis under freezing conditions. Participated in Monte Carlo simulations across freezing scenarios, prepared visualizations and compiled analytical reports.`,
        skills: ["MATLAB/Simulink", "Python", "Monte Carlo", "Reliability"],
        isExpanded: true,
      },
      {
        id: "green-power-forecasting",
        title: "Research Assistant — load forecasting for green power parks",
        employmentPeriod: { start: "11.2025" },
        employmentType: "Research",
        description: `Research on source-load characteristics and load forecasting for green power parks, funded by State Grid Ningxia Electric Power Co., Ltd., Economic and Technological Research Institute (2025ZKH X456).

Preprocessed source-load operational data using anomaly detection and missing-value imputation; used Python to analyse seasonal and weather-related load characteristics. Prepared forecasting datasets, supported hyperparameter tuning and comparative experiments, and compiled research documents and experimental reports.`,
        skills: ["Python", "Time series", "Data preprocessing", "Forecasting"],
      },
    ],
  },
  {
    id: "csepdi",
    companyName: "Central Southern China Electric Power Design Institute",
    location: "Wuhan, China",
    locationType: "On-site",
    positions: [
      {
        id: "power-planning-intern",
        title: "Power System Planning and Design Intern",
        employmentPeriod: { start: "07.2026", end: "09.2026" },
        employmentType: "Internship",
        description: `Supported regional grid planning and transmission-project pre-feasibility studies; assisted with preliminary wind-solar grid-connection analyses covering accommodation capacity, power flows and power-quality impacts.

Compiled simulation datasets and supported engineers in model validation using PSASP.`,
        skills: ["PSASP", "Grid planning", "Power flow"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "cdepdi",
    companyName: "Changsha Electric Power Design Institute",
    location: "Changsha, China",
    locationType: "On-site",
    positions: [
      {
        id: "power-design-assistant",
        title: "Power Design Assistant",
        employmentPeriod: { start: "07.2025", end: "08.2025" },
        employmentType: "Internship",
        description: `Participated in electrical survey and design for substations up to 220 kV, including the Langli busbar-protection upgrade and Caojiaping automation reconstruction.

Drew and revised CAD drawings and assisted with substation project documentation.`,
        skills: ["AutoCAD", "Substation design", "Protection"],
      },
    ],
  },
]
