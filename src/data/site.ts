import {
  Boxes,
  Activity,
  TriangleAlert,
  ClipboardList,
  LineChart,
  FileBarChart,
  Network,
  Database,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import connectedDevice from "@/assets/connected device mang.png";
import operationalIntel from "@/assets/operational intel.png";
import industry2 from "@/assets/industries (2).png";
import industry4 from "@/assets/industries (4).png";
import industry6 from "@/assets/industries (6).png";
import industry8 from "@/assets/industries (8).png";
import industry10 from "@/assets/industries (10).png";
import industry12 from "@/assets/industries (12).png";
import workflow1 from "@/assets/operational workflow.png";
import workflow2 from "@/assets/operational workflow (2).png";
import workflow3 from "@/assets/operational workflow (3).png";
import workflow4 from "@/assets/operational workflow (4).png";

export type NavItem = { label: string; hash: string };

export const navItems: NavItem[] = [
  { label: "Home", hash: "home" },
  { label: "Features", hash: "features" },
  { label: "Pricing", hash: "pricing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

export type Feature = {
  no: string;
  title: string;
  text: string;
  icon: LucideIcon;
  /** photo for image cards; abstract cards render an animated technical visual instead */
  image?: string;
  visual?: "signal" | "anomaly" | "workflow" | "bars";
};

export const features: Feature[] = [
  {
    no: "01",
    title: "Connected Device Management",
    text: "Register, organize and manage IoT devices, sensors, gateways and connected infrastructure assets.",
    icon: Boxes,
    image: connectedDevice,
  },
  {
    no: "02",
    title: "Sensor Data Management",
    text: "Maintain recorded sensor readings with timestamps, measurement units and device references.",
    icon: Activity,
    visual: "signal",
  },
  {
    no: "03",
    title: "Anomaly Management",
    text: "Create and organize anomaly reports with severity classifications, affected devices and investigation priorities.",
    icon: TriangleAlert,
    visual: "anomaly",
  },
  {
    no: "04",
    title: "Investigation Workflows",
    text: "Assign anomalies, maintain investigation notes, record response actions and track resolution progress.",
    icon: ClipboardList,
    visual: "workflow",
  },
  {
    no: "05",
    title: "Operational Intelligence",
    text: "Review device statistics, historical sensor trends, operational events and anomaly summaries.",
    icon: LineChart,
    image: operationalIntel,
  },
  {
    no: "06",
    title: "Infrastructure Reporting",
    text: "Generate structured reports covering device activity, anomaly classifications, investigation progress and recorded outcomes.",
    icon: FileBarChart,
    visual: "bars",
  },
];

export const workflow = [
  {
    no: "01",
    title: "Register Devices",
    text: "Organize devices, sensors, gateways and infrastructure assets.",
    image: workflow1,
    tag: "DEV-REGISTRY",
  },
  {
    no: "02",
    title: "Record Data",
    text: "Maintain sensor readings, operational observations and device events.",
    image: workflow2,
    tag: "SENSOR-LOG",
  },
  {
    no: "03",
    title: "Investigate Anomalies",
    text: "Document unusual activity, classify severity and coordinate investigations.",
    image: workflow3,
    tag: "ANOMALY-CASE",
  },
  {
    no: "04",
    title: "Review Insights",
    text: "Explore historical records, reports and operational trends.",
    image: workflow4,
    tag: "INSIGHT-RPT",
  },
];

export const industries = [
  {
    title: "Industrial Manufacturing",
    text: "Keep machine sensors, production assets and maintenance events in one structured record.",
    image: industry2,
  },
  {
    title: "Smart Infrastructure",
    text: "Organize structural sensors across bridges, tunnels and public assets.",
    image: industry4,
  },
  {
    title: "Utilities and Energy",
    text: "Catalogue substations, meters and grid equipment with traceable histories.",
    image: industry6,
  },
  {
    title: "Logistics and Transportation",
    text: "Track tagged assets, fleet devices and depot equipment across locations.",
    image: industry8,
  },
  {
    title: "Smart Facilities",
    text: "Manage environmental, HVAC and access sensors throughout your buildings.",
    image: industry10,
  },
  {
    title: "Connected Technology Environments",
    text: "Structure edge hardware, gateways and compute assets in technical estates.",
    image: industry12,
  },
];

export const benefits = [
  {
    title: "Centralized asset information",
    text: "Every device, sensor and gateway in one organized registry.",
  },
  {
    title: "Better operational visibility",
    text: "See device status records and recent events at a glance.",
  },
  {
    title: "Organized sensor histories",
    text: "Readings stored with timestamps, units and device references.",
  },
  {
    title: "Structured anomaly investigation",
    text: "Severity, ownership and notes captured for every case.",
  },
  { title: "Improved accountability", text: "Clear assignments and recorded response actions." },
  {
    title: "Historical operational insights",
    text: "Review trends and outcomes across your connected estate.",
  },
];

export type Technology = {
  name: string;
  short: string;
  category: string;
  text: string;
  context: string;
};

export const technologies: Technology[] = [
  {
    name: "NVIDIA Jetson",
    short: "Jetson",
    category: "Edge Computing",
    text: "Embedded computing and edge AI platforms for running intelligent workloads close to sensors and machines.",
    context: "Relevant to on-site processing at gateways and industrial edge nodes.",
  },
  {
    name: "NVIDIA DeepStream",
    short: "DeepStream",
    category: "Streaming Analytics",
    text: "An SDK for AI-based streaming analytics across video, audio and sensor streams.",
    context: "Relevant to analysing continuous data from cameras and connected sensors.",
  },
  {
    name: "NVIDIA Metropolis",
    short: "Metropolis",
    category: "Physical AI",
    text: "An ecosystem for intelligent video analytics and physical AI in cities, factories and facilities.",
    context: "Relevant to smart infrastructure and large connected environments.",
  },
  {
    name: "NVIDIA RAPIDS",
    short: "RAPIDS",
    category: "Data Science",
    text: "GPU-accelerated libraries for data science and large-scale analytics pipelines.",
    context: "Relevant to exploring large historical sensor and event datasets.",
  },
  {
    name: "NVIDIA CUDA",
    short: "CUDA",
    category: "Parallel Computing",
    text: "A parallel computing platform and programming model for general-purpose GPU computing.",
    context: "The foundation underneath most GPU-accelerated AI and analytics tools.",
  },
  {
    name: "NVIDIA Triton Inference Server",
    short: "Triton",
    category: "Model Serving",
    text: "Open-source software for deploying and serving AI models in production at scale.",
    context: "Relevant to how trained models are delivered to applications and devices.",
  },
];

export type Plan = {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  features: string[];
  footerNote: string;
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For small teams organizing connected assets.",
    price: "$29",
    priceNote: "/ month",
    features: [
      "Device registration",
      "Sensor and gateway management",
      "Operational record management",
      "Essential dashboards",
      "Device status tracking",
    ],
    footerNote: "Billed per workspace",
    cta: "Start with Starter",
  },
  {
    name: "Professional",
    tagline: "For growing operations managing larger device networks.",
    price: "$99",
    priceNote: "/ month",
    features: [
      "Expanded device management",
      "Sensor and event records",
      "Anomaly investigation workflows",
      "Advanced operational reporting",
      "Team collaboration",
      "Enhanced workspace management",
    ],
    footerNote: "Billed per workspace",
    cta: "Choose Professional",
    featured: true,
  },
  {
    name: "Enterprise",
    tagline: "For organizations managing multiple sites and facilities.",
    price: "Custom Pricing",
    priceNote: "",
    features: [
      "Advanced device administration",
      "Multi-site management",
      "Role-based permissions",
      "Extended reporting",
      "Configurable workspace requirements",
      "Enterprise support",
    ],
    footerNote: "Tailored agreement",
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "What is Zensvora?",
    a: "Zensvora is a centralized IoT device management and anomaly investigation platform that helps organizations organize connected devices, maintain sensor records, review operational events, and coordinate investigations through one workspace.",
  },
  {
    q: "How does Zensvora simplify device management?",
    a: "Zensvora provides a centralized device registry where organizations can register, categorize, and manage device information, including identifiers, manufacturers, installation locations, ownership details, and operational status.",
  },
  {
    q: "Can I manage multiple sensors and gateways?",
    a: "Yes. Zensvora allows teams to maintain individual sensor and gateway profiles, document their specifications, organize device relationships, and associate them with relevant infrastructure locations.",
  },
  {
    q: "How does anomaly management work?",
    a: "Teams can create anomaly records, classify incidents by severity, assign investigation responsibilities, document observations, and track response actions through to resolution.",
  },
  {
    q: "Can I maintain historical sensor data?",
    a: "Yes. Zensvora supports recorded sensor readings with timestamps, measurement units, and associated device references. Teams can review available historical records through organized tables, charts, and date-based filters.",
  },
  {
    q: "Can multiple team members access the platform?",
    a: "Yes. Zensvora is designed to support multiple users with role-based access, allowing administrators, infrastructure managers, engineers, investigators, and read-only users to access relevant information according to their assigned permissions.",
  },
  {
    q: "Does Zensvora currently support live IoT device connectivity?",
    a: "The initial platform focuses on managing manually entered, uploaded, or otherwise recorded device information. Direct hardware connectivity, continuous sensor ingestion, and automated real-time detection are not part of the initial platform.",
  },
  {
    q: "Which technologies are featured on the Product page?",
    a: "The Product page showcases NVIDIA Jetson, DeepStream, Metropolis, RAPIDS, CUDA, and Triton Inference Server as part of Zensvora's technical positioning.",
  },
];

export const governance = [
  {
    title: "Device and data governance",
    text: "Consistent records and ownership for every connected asset.",
    icon: Database,
  },
  {
    title: "Role-based access control",
    text: "Permissions that match how your teams actually work.",
    icon: ShieldCheck,
  },
  {
    title: "Operational security",
    text: "Structured access to sensitive infrastructure information.",
    icon: ShieldCheck,
  },
  {
    title: "Multi-site organization",
    text: "Group devices and teams across facilities and regions.",
    icon: Network,
  },
  {
    title: "Audit and activity history",
    text: "A clear trail of who changed what, and when.",
    icon: ClipboardList,
  },
  {
    title: "Investigation traceability",
    text: "Every anomaly linked to notes, actions and outcomes.",
    icon: TriangleAlert,
  },
];

export type Testimonial = {
  category: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    category: "Device Visibility",
    quote:
      "Managing devices across multiple facilities became much more organized. We can easily review asset details, check associated sensors, and keep track of operational records without switching between different systems.",
    name: "MR. RAHMAN",
    role: "Operations manager",
    initials: "MR",
  },
  {
    category: "Anomaly Management",
    quote:
      "Having a structured way to record unusual device activity has made a real difference to our investigation process. Our team can assign responsibilities, document findings, and refer to previous cases whenever needed.",
    name: "S. PATEL",
    role: "Infrastructure systems manager",
    initials: "SP",
    featured: true,
  },
  {
    category: "Operational Organization",
    quote:
      "The ability to organize devices by site, category, and operational status gives us a much clearer picture of our infrastructure. It also makes it easier for our team to maintain consistent records as our device network grows.",
    name: "L. CHEN",
    role: "Platform administrator",
    initials: "LC",
  },
];
