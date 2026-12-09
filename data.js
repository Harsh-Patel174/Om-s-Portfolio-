export const PROFILE = {
  name: "JANI OM SAUDIPBHAI",
  role: "AERONAUTICAL ENGINEER",
  email: "omjani0729g@gmail.com",
  phone: "+91 73838 20599",
  linkedinUrl: "https://www.linkedin.com/in/om-jani7/",
  education: {
    degree: "B.Tech, Aeronautical Engineering",
    university: "Parul University",
    expectedGraduation: "2027",
    cgpa: "8.5 / 10",
  },
  summary:
    "Final-year B.Tech Aerospace Engineering student at Parul University with a strong interest in aerodynamics, Computational Fluid Dynamics (CFD), and motorsport aerodynamics. Aspiring Aerodynamics Engineer with hands-on experience in aerodynamic design, 3D modelling, and numerical simulation using ANSYS Fluent, SolidWorks, and ANSYS SpaceClaim. Experienced in academic projects involving bio-inspired morphing wing aerodynamics and chevron nozzle design, with exposure to aerodynamic performance evaluation, flow analysis, geometry development, and design optimization. Motivated to strengthen expertise in CFD, external aerodynamics, flow control, and aerodynamic optimization.",
};

export const PROJECTS = [
  {
    id: "aam-missile",
    code: "PRJ-01",
    wheelLabel: "AAM MISSILE",
    title: "AAM Missile",
    category: "Missile Aerodynamics & CFD",
    tools: ["ANSYS Fluent", "SOLIDWORKS", "CFD-Post"],
    summary:
      "CAD modeling and external aerodynamic CFD analysis of an Air-to-Air Missile (AAM) airframe evaluating pressure distribution, drag, and fin-body flow characteristics.",
    bullets: [
      "Modeled the 3D AAM airframe, nose ogive, and control/stabilizing fin surfaces in SOLIDWORKS for aerodynamic evaluation.",
      "Conducted external flow CFD simulations in ANSYS Fluent and CFD-Post to analyze surface pressure, shock/wake behavior, and aerodynamic drag.",
    ],
    metrics: [
      { label: "Configuration", value: "Air-to-Air Missile" },
      { label: "CAD / Solver", value: "SOLIDWORKS & Fluent" },
      { label: "Focus", value: "Pressure, Drag & Stability" },
    ],
  },
  {
    id: "aerospike-engine",
    code: "PRJ-02",
    wheelLabel: "AEROSPIKE ENGINE",
    title: "Aerospike Engine",
    category: "Rocket Propulsion & Nozzle CFD",
    tools: ["ANSYS Fluent", "SOLIDWORKS", "CFD-Post"],
    summary:
      "Design and CFD flow analysis of an altitude-compensating Aerospike rocket propulsion nozzle evaluating exhaust expansion, pressure distribution, and plume behavior.",
    bullets: [
      "Developed the Aerospike spike contour and nozzle assembly in SOLIDWORKS as part of propulsion system engineering analysis.",
      "Simulated exhaust gas expansion and plume flow characteristics in ANSYS Fluent to examine pressure distribution along the spike surface.",
    ],
    metrics: [
      { label: "System", value: "Aerospike Nozzle" },
      { label: "Toolchain", value: "SOLIDWORKS & Fluent" },
      { label: "Focus", value: "Plume & Expansion Flow" },
    ],
  },
  {
    id: "chevron-nozzle",
    code: "PRJ-03",
    wheelLabel: "CHEVRON NOZZLE",
    title: "Chevron Nozzle",
    category: "Propulsion & Exhaust Aerodynamics",
    tools: ["ANSYS Fluent", "ANSYS Design Modeler", "CFD-Post"],
    summary:
      "Performed CFD analysis of a 3D chevron nozzle using ANSYS Fluent to evaluate pressure, velocity, turbulence, and jet-mixing characteristics.",
    bullets: [
      "Built 3D chevron nozzle geometry and computational domain tailored for high-speed exhaust shear-layer resolution.",
      "Evaluated static pressure distribution, axial velocity decay, turbulence kinetic energy, and enhanced jet-mixing characteristics.",
    ],
    metrics: [
      { label: "Solver", value: "ANSYS Fluent" },
      { label: "Focus", value: "Jet Mixing & Turbulence" },
      { label: "Domain", value: "3D Nozzle Plume" },
    ],
  },
  {
    id: "morphing-wing",
    code: "PRJ-04",
    wheelLabel: "MORPHING WING",
    title: "Seamless Morphing Wing",
    category: "Bio-Inspired Aerodynamics & Optimization",
    tools: ["ANSYS Fluent", "Parametric CAD", "CFD-Post"],
    summary:
      "Investigated a seamless morphing trailing-edge wing using ANSYS Fluent to compare its aerodynamic performance with a conventional hinged flap.",
    bullets: [
      "Investigated a seamless morphing trailing-edge wing inspired by biological kinematics using ANSYS Fluent against a conventional hinged flap baseline.",
      "Evaluated lift, drag, and lift-to-drag ratio (L/D) across different morphing deflections and identified the configuration providing improved aerodynamic efficiency.",
    ],
    metrics: [
      { label: "Baseline", value: "Conventional Hinged Flap" },
      { label: "Objective", value: "Maximize L/D Ratio" },
      { label: "Inspiration", value: "Elephant Trunk" },
    ],
  },
];

export const EXPERIENCE = {
  company: "Prime Toolings",
  role: "Aerospace Engineering Intern",
  period: "June 2026 – Aug 2026",
  highlights: [
    "Worked on rocket and missile propulsion systems, studying Aerospike Engines, Convergent-Divergent (CD) Nozzles, Rotating Detonation Engines (RDEs), and UAV technologies.",
    "Performed CAD modelling in SOLIDWORKS and CFD simulations in ANSYS Fluent to support propulsion-related engineering analysis.",
  ],
  systemsStudied: [
    "Aerospike Engines",
    "Convergent-Divergent (CD) Nozzles",
    "Rotating Detonation Engines (RDEs)",
    "UAV Technologies",
  ],
  tools: ["SOLIDWORKS", "ANSYS Fluent"],
};

export const SKILLS = [
  {
    group: "CAD & 3D Modelling",
    items: ["SOLIDWORKS"],
  },
  {
    group: "CFD & Simulation",
    items: ["ANSYS Fluent", "ANSYS Design Modeler", "CFD-Post"],
  },
  {
    group: "Core Concepts",
    items: [
      "External Aerodynamics",
      "Motorsport Aerodynamics",
      "CFD",
      "Propulsion",
      "Fluid Mechanics",
      "Advanced Flow Physics",
      "Heat Transfer",
      "Flight Mechanics",
      "Product Development",
      "Research & Development",
      "Engineering Design",
    ],
  },
  {
    group: "Programming",
    items: ["Python (Basic)"],
  },
  {
    group: "UAV Operations",
    items: [
      "DGCA-Certified Remote Pilot (Small Category)",
      "UAV Operations",
      "Flight Planning",
      "Safety Procedures",
      "Regulatory Compliance",
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: "DGCA Certified Remote Pilot License — Small UAVs",
    issuer: "Directorate General of Civil Aviation (DGCA)",
    meta: "Remote Pilot (Small Category)",
    pdf: "./assets/dgca-remote-pilot-certificate.pdf",
  },
  {
    title: "CFD Application in Aerospace Sector",
    issuer: "Aerospace CFD Certification",
    meta: "Certificate ID: 227748",
    pdf: "./assets/cfd-aerospace-certificate.pdf",
  },
  {
    title: "Drone Engineering Training",
    issuer: "Corizo",
    meta: "Jun – Jul 2024",
    pdf: "./assets/drone-engineering-certificate.pdf",
  },
  {
    title: "Volunteering — Technical Events (Flybuzz & Airbuzz)",
    issuer: "Parul University",
    meta: "Aerospace Technical Events",
    pdf: "./assets/volunteering-flybuzz-airbuzz-certificate.pdf",
  },
  {
    title: "Prime Tooling Internship Certificate",
    issuer: "Prime Toolings",
    meta: "Aerospace Engineering Intern • June – Aug 2026",
    pdf: "./assets/prime-tooling-internship-certificate.pdf",
  },
];

// 8 Radial Showcase Cards matching the kinetic wheel aesthetic
export const WHEEL_CARDS = [
  {
    id: "card-me",
    label: "ME",
    theme: "portrait",
    targetType: "profile",
  },
  {
    id: "card-propulsion",
    label: "PRIME TOOLINGS",
    theme: "vermilion-emblem",
    targetType: "experience",
  },
  {
    id: "card-chevron",
    label: "CHEVRON NOZZLE",
    theme: "dark-cfd",
    targetType: "project",
    projectId: "chevron-nozzle",
  },
  {
    id: "card-aam",
    label: "AAM MISSILE",
    theme: "light-blueprint",
    targetType: "project",
    projectId: "aam-missile",
  },
  {
    id: "card-morphing",
    label: "MORPHING WING",
    theme: "cream-poster",
    targetType: "project",
    projectId: "morphing-wing",
  },
  {
    id: "card-aerospike",
    label: "AEROSPIKE ENGINE",
    theme: "dark-mono",
    targetType: "project",
    projectId: "aerospike-engine",
  },
  {
    id: "card-certs",
    label: "CERTIFICATIONS",
    theme: "accent-badge",
    targetType: "certifications",
  },
  {
    id: "card-skills",
    label: "TECH ARSENAL",
    theme: "grid-spec",
    targetType: "skills",
  },
];

// 5 Project & CFD Simulation Video Slots
export const PROJECT_VIDEOS = [
  {
    id: "vid-01",
    code: "VID-01",
    title: "Cruciform Tailsitter VTOL UAV",
    category: "SOLIDWORKS / 3D CAD",
    description:
      "Designed a full-scale 3D parametric model of a four-rotor tailsitter VTOL UAV featuring a streamlined, low-drag fuselage and a symmetric X-wing (cruciform) airframe. The assembly integrates four wingtip-mounted propulsion nacelles with 3-blade propellers, engineered for vertical takeoff and efficient horizontal cruise transition.",
    videoUrl: "./assets/videos/rocket-drone.mp4",
    poster: "",
  },
  {
    id: "vid-02",
    code: "VID-02",
    title: "C2 Detonator — 3D Rotating CAD",
    category: "PROPULSION / CAD",
    description:
      "Designed a parametric 3D model of a compact, one-way strike warhead UAV engineered for rapid boost-phase launch and direct terminal impact. The cylindrical airframe integrates a nose-mounted payload/seeker section, recessed folding main wings for compact launch packaging, cruciform tail stabilizers, and an aft booster housing—built as a clean, watertight assembly ready for aerodynamic CFD evaluation.",
    videoUrl: "./assets/videos/c2-detonator-rotating.mp4",
    poster: "",
  },
  {
    id: "vid-03",
    code: "VID-03",
    title: "Custom Dual-Length Chevron Nozzle (9 Short + 9 Long Teeth)",
    category: "Propulsion / Nozzle",
    description:
      "Designed a parametric, thin-walled converging exhaust nozzle featuring a custom 18-chevron alternating trailing-edge geometry (9 short and 9 long serrations). The airframe transitions smoothly from a wide circular inlet through a conical converging section into a straight exit duct, engineered to promote shear-layer mixing and reduce jet exhaust noise while maintaining clean, watertight geometry for CFD flow and acoustic simulation.",
    videoUrl: "./assets/videos/chevron-nozzle.mp4",
    poster: "",
  },
  {
    id: "vid-04",
    code: "VID-04",
    title: "Air-to-Air Missile (AAM)",
    category: "Aerodynamics",
    description:
      "Designed a parametric 3D model of a supersonic Air-to-Air Missile featuring a black ogive nose cone, a slender cylindrical fuselage with high-visibility banded livery, four cruciform forward canards for agile pitch and yaw control, and four swept rear stabilizing fins. The aft section integrates a stepped circular exhaust nozzle, structured as a clean, watertight solid body ready for high-speed CFD aerodynamic analysis.",
    videoUrl: "./assets/videos/missile-rotating.mp4",
    poster: "",
  },
  {
    id: "vid-05",
    code: "VID-05",
    title: "Annular Aerospike Nozzle",
    category: "CAD / Motion",
    description:
      "Designed a parametric 3D model of a full-length annular aerospike rocket nozzle featuring a stepped cylindrical combustion casing, a converging outer shroud, an annular exhaust throat, and a pointed central expansion spike. Built as a clean, axisymmetric, watertight solid geometry ready for high-speed compressible CFD analysis across varying ambient pressure (altitude) conditions.",
    videoUrl: "./assets/videos/aerospike-rotating.mp4",
    poster: "",
  },
];
