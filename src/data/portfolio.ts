export type ArtworkKey =
  | 'residential'
  | 'takeoff'
  | 'earthwork'
  | 'grading'
  | 'drainage'
  | 'hydraulic';

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  tags: string[];
  tools: string[];
  summary: string;
  scope: string;
  deliverables: string[];
  artwork: ArtworkKey;
  accent: 'dark' | 'red' | 'cream';
}

export interface Service {
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  tools: string;
  accent: string;
}

export type ToolKey =
  | 'autocad'
  | 'revit'
  | 'sketchup'
  | 'civil3d'
  | 'rhino'
  | 'arcgis'
  | 'qgis'
  | 'hecras'
  | 'hechms'
  | 'etabs'
  | 'sap'
  | 'word'
  | 'excel'
  | 'python'
  | 'latex'
  | 'javascript'
  | 'react'
  | 'nextjs'
  | 'php'
  | 'laravel'
  | 'flutter'
  | 'planswift'
  | 'bluebeam';

export interface ToolItem {
  key: ToolKey;
  name: string;
}

export interface ToolGroup {
  title: string;
  items: ToolItem[];
}

export const profile = {
  name: 'Anurag Magar',
  shortName: 'Anurag',
  initials: 'AM',
  role: 'Civil Engineering Student & Freelance Designer',
  location: 'Nepal',
  timezone: 'Asia/Kathmandu',
  timezoneLabel: 'NPT',
  email: 'eanush.magar@gmail.com',
  availability: 'Available for freelance projects',
  availabilityShort: 'Open for freelance work',
  heroIntro:
    "I'm Anurag Magar — a civil engineering student at Tribhuvan University, Thapathali Campus, and a freelance designer on Upwork. I turn briefs into clear drawings, measurable 3D models and quantity reports you can check line by line.",
  aboutBio: [
    "I'm Anurag Magar, a civil engineering student at Tribhuvan University, Thapathali Campus. I take on freelance design work through Upwork.",
    "I turn rough sketches and site data into clear drawings, 3D models and quantity reports. I focus on site grading, stormwater drainage, hydraulic analysis and quantity takeoff.",
  ],
  aboutFacts: [
    { label: 'Study', value: 'Civil engineering · Tribhuvan University, Thapathali Campus' },
    { label: 'Work', value: 'Freelance designer on Upwork' },
    { label: 'Focus', value: 'Site grading, stormwater drainage, hydraulic analysis, quantity takeoff' },
    { label: 'Output', value: 'Drawings, BIM models and quantity reports' },
  ],
  socials: [
    { label: 'Upwork', url: 'https://www.upwork.com/', handle: 'Freelance profile' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/', handle: '/in/anuragmagar' },
    { label: 'GitHub', url: 'https://github.com/', handle: '@anuragmagar' },
  ],
};

export const navigation = [
  { label: 'Home', href: '#top', index: '00' },
  { label: 'Work', href: '#work', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Services', href: '#services', index: '03' },
  { label: 'Contact', href: '#contact', index: '04' },
];

export const marqueeItems = [
  '2D drafting',
  '3D modeling & BIM',
  'Quantity takeoff',
  'Site grading',
  'Stormwater drainage',
  'Hydraulic analysis',
];

export const toolGroups: ToolGroup[] = [
  {
    title: 'Design & drafting',
    items: [
      { key: 'autocad', name: 'AutoCAD' },
      { key: 'revit', name: 'Revit / BIM' },
      { key: 'sketchup', name: 'SketchUp' },
      { key: 'civil3d', name: 'Civil 3D' },
      { key: 'rhino', name: 'Rhino' },
    ],
  },
  {
    title: 'Analysis & GIS',
    items: [
      { key: 'arcgis', name: 'ArcGIS' },
      { key: 'qgis', name: 'QGIS' },
      { key: 'hecras', name: 'HEC-RAS' },
      { key: 'hechms', name: 'HEC-HMS' },
      { key: 'etabs', name: 'ETABS' },
      { key: 'sap', name: 'SAP2000' },
    ],
  },
  {
    title: 'Estimating & automation',
    items: [
      { key: 'excel', name: 'Excel' },
      { key: 'python', name: 'Python' },
      { key: 'planswift', name: 'PlanSwift' },
      { key: 'bluebeam', name: 'Bluebeam' },
    ],
  },
  {
    title: 'Documentation',
    items: [
      { key: 'word', name: 'Word' },
      { key: 'latex', name: 'LaTeX' },
    ],
  },
  {
    title: 'Web & app development',
    items: [
      { key: 'javascript', name: 'JavaScript' },
      { key: 'react', name: 'React' },
      { key: 'nextjs', name: 'Next.js' },
      { key: 'php', name: 'PHP' },
      { key: 'laravel', name: 'Laravel' },
      { key: 'flutter', name: 'Flutter' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Building',
    subtitle: '2D drawings to 3D model, BIM and estimation',
    year: '2026',
    category: 'Drafting · BIM · Estimation',
    tags: ['2D drafting', '3D modeling', 'BIM'],
    tools: ['AutoCAD', 'SketchUp', 'Revit / BIM', 'Excel'],
    summary:
      'A complete residential building workflow, from floor plans and sections to a 3D model, BIM schedules and a linked cost estimate.',
    scope:
      'Floor plans, sections and elevations are drawn from scratch, then turned into a 3D model and BIM schedules. Quantities and a cost estimate are linked to the model, so the drawing, the model and the numbers stay in step.',
    deliverables: [
      'Floor plans, sections and elevations drawn from scratch',
      '3D model and BIM schedules generated from the drawings',
      'Quantities and cost estimate linked to the model',
    ],
    artwork: 'residential',
    accent: 'dark',
  },
  {
    id: 'takeoff',
    number: '02',
    title: 'Building Quantity Takeoff',
    subtitle: 'Itemised quantities and cost estimate',
    year: '2026',
    category: 'Estimation · Excel',
    tags: ['Quantity takeoff', 'Cost estimate', 'Excel'],
    tools: ['Excel', 'AutoCAD'],
    summary:
      'An itemised takeoff and cost estimate for a building, with clear calculation sheets and a summary by work item.',
    scope:
      'Excavation, concrete, reinforcement, masonry and finishes are measured in clear calculation sheets that a client can check. A summary cost table rolls the items up by work item.',
    deliverables: [
      'Excavation, concrete, reinforcement, masonry and finishes',
      'Clear calculation sheets that a client can check',
      'Summary cost table by work item',
    ],
    artwork: 'takeoff',
    accent: 'cream',
  },
  {
    id: 'earthwork',
    number: '03',
    title: 'Road / Earthwork Takeoff',
    subtitle: 'Cross-sections, cut and fill, road quantities',
    year: '2026',
    category: 'Roads · Earthwork · Quantities',
    tags: ['Road cross-sections', 'Cut & fill', 'Quantities'],
    tools: ['Civil 3D', 'Excel'],
    summary:
      'Cross-sections, cut and fill volumes and road quantities worked out from alignment and profile data.',
    scope:
      'Alignment, profile and cross-sections are set out, then used to calculate cut and fill volumes by chainage, along with pavement layer and drainage quantities.',
    deliverables: [
      'Alignment, profile and cross-sections',
      'Cut and fill volumes by chainage',
      'Pavement layer and drainage quantities',
    ],
    artwork: 'earthwork',
    accent: 'red',
  },
  {
    id: 'grading',
    number: '04',
    title: 'Site Grading Plan',
    subtitle: 'Proposed surface, grading and earthwork volumes',
    year: '2026',
    category: 'Site design · Grading',
    tags: ['Site grading', 'Surfaces', 'Earthwork'],
    tools: ['Civil 3D', 'AutoCAD'],
    summary:
      'A proposed surface and grading plan showing spot levels, slopes and the earthwork balance for a site.',
    scope:
      'Existing and proposed surfaces are compared to create a grading plan with spot levels and slopes. Earthwork volumes are balanced and summarised.',
    deliverables: [
      'Existing and proposed surfaces',
      'Grading plan with spot levels and slopes',
      'Earthwork balance',
    ],
    artwork: 'grading',
    accent: 'cream',
  },
  {
    id: 'drainage',
    number: '05',
    title: 'Stormwater Drainage Layout',
    subtitle: 'Catchments, flows and pipe or channel sizing',
    year: '2026',
    category: 'Drainage · Stormwater',
    tags: ['Drainage layout', 'Catchments', 'Pipe sizing'],
    tools: ['Civil 3D', 'StormCAD-type tools', 'Excel'],
    summary:
      'A drainage layout built from catchments, runoff calculations and pipe or channel sizing.',
    scope:
      'Catchments are delineated and runoff calculated, then used to lay out and size pipes or channels. Profiles and a summary table complete the layout.',
    deliverables: [
      'Catchment delineation and runoff calculation',
      'Pipe or channel layout and sizing',
      'Profiles and summary table',
    ],
    artwork: 'drainage',
    accent: 'dark',
  },
  {
    id: 'hydraulic',
    number: '06',
    title: 'HEC-RAS Hydraulic Model',
    subtitle: 'Channel or river analysis with result figures',
    year: '2026',
    category: 'Hydraulics · River analysis',
    tags: ['HEC-RAS', 'Hydraulics', 'Reporting'],
    tools: ['HEC-RAS', 'Civil 3D'],
    summary:
      'A channel or river model in HEC-RAS, with water surface profiles, cross-section results and a short report.',
    scope:
      'Geometry and boundary conditions are set up, then the model is run to produce water surface profiles and cross-section results. The work closes with a short report and clear result figures.',
    deliverables: [
      'Geometry and boundary conditions set up',
      'Water surface profiles and cross-section results',
      'Short report with figures',
    ],
    artwork: 'hydraulic',
    accent: 'cream',
  },
];

export const services: Service[] = [
  {
    number: '01',
    title: '2D Drafting',
    short: 'Plans, sections and details in AutoCAD.',
    description:
      'Architectural and structural drawings, plans, sections, elevations and details in AutoCAD — drawn to be clear, coordinated and ready to use.',
    deliverables: ['Architectural drawings', 'Structural drawings', 'Plans & sections', 'Elevations & details'],
    tools: 'AutoCAD',
    accent: '#E0222D',
  },
  {
    number: '02',
    title: '3D Modeling & BIM',
    short: 'From 2D drawings to measurable models.',
    description:
      'SketchUp and Revit models built from 2D drawings, with schedules and clean views for presentation.',
    deliverables: ['SketchUp models', 'Revit / BIM models', 'Schedules', 'Presentation views'],
    tools: 'SketchUp · Revit / BIM',
    accent: '#F5F2EC',
  },
  {
    number: '03',
    title: 'Quantity Takeoff & Estimating',
    short: 'Transparent quantities and cost estimates.',
    description:
      'Excel-based quantities and cost estimates for buildings, roads and earthwork, with transparent calculations you can check line by line.',
    deliverables: ['Building quantities', 'Road & earthwork quantities', 'Calculation sheets', 'Cost estimates'],
    tools: 'Excel · AutoCAD',
    accent: '#7F1D1D',
  },
  {
    number: '04',
    title: 'Site Grading Design',
    short: 'Grading plans and earthwork volumes.',
    description:
      'Surface grading plans and cut and fill volumes in Civil 3D, with existing and proposed surfaces, spot levels and slopes.',
    deliverables: ['Grading plans', 'Existing & proposed surfaces', 'Spot levels & slopes', 'Cut and fill volumes'],
    tools: 'Civil 3D · AutoCAD',
    accent: '#FF6B5E',
  },
  {
    number: '05',
    title: 'Stormwater Drainage',
    short: 'Catchments, flows and pipe or channel sizing.',
    description:
      'Drainage layouts, catchments and pipe or channel sizing with StormCAD-type tools, plus profiles and clear summary tables.',
    deliverables: ['Drainage layouts', 'Catchment delineation', 'Pipe & channel sizing', 'Profiles & summary tables'],
    tools: 'Civil 3D · StormCAD-type tools · Excel',
    accent: '#E0222D',
  },
  {
    number: '06',
    title: 'Hydraulic Analysis',
    short: 'River and channel modeling in HEC-RAS.',
    description:
      'River and channel modeling in HEC-RAS with clear result figures and short reports — from geometry and boundary conditions to water surface profiles.',
    deliverables: [
      'Geometry & boundary conditions',
      'Water surface profiles',
      'Cross-section results',
      'Result figures & short reports',
    ],
    tools: 'HEC-RAS · Civil 3D',
    accent: '#F5F2EC',
  },
  {
    number: '07',
    title: 'Automation',
    short: 'Python and Excel tools for repeated calculations.',
    description:
      'Python and Excel tools that remove repeated manual calculation, so routine takeoffs and checks become faster and more consistent.',
    deliverables: ['Python scripts', 'Excel calculation tools', 'Automated checks', 'Reusable workflows'],
    tools: 'Python · Excel',
    accent: '#7F1D1D',
  },
  {
    number: '08',
    title: 'Technical Reports',
    short: 'Formatted reports with tables, figures and references.',
    description:
      'Formatted reports in LaTeX with tables, figures and references — clean documents that are easy to read and review.',
    deliverables: ['LaTeX reports', 'Tables & figures', 'References & appendix', 'Project summaries'],
    tools: 'LaTeX',
    accent: '#FF6B5E',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Scope',
    text: 'We agree on the deliverable: drawings, a model, quantities or an analysis — and what done looks like.',
  },
  {
    number: '02',
    title: 'Draft',
    text: 'I work from your brief and source data, sharing clear, reviewable stages as the drawing or model develops.',
  },
  {
    number: '03',
    title: 'Check',
    text: 'Calculations stay linked and traceable. You can check quantities, assumptions and results line by line.',
  },
  {
    number: '04',
    title: 'Deliver',
    text: 'You receive clean files, schedules and a short summary of what was produced and how to use it.',
  },
];

export const serviceOptions = [
  '2D drafting',
  '3D modeling & BIM',
  'Quantity takeoff',
  'Site grading',
  'Drainage design',
  'Hydraulic analysis',
  'Automation',
  'Technical reports',
];
