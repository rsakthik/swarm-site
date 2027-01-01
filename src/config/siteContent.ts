export interface NavItem {
  label: string;
  href: string;
}

export interface WorkflowStep {
  step: number;
  workflowPhase: 1 | 2;
  phase: 'Intake' | 'Policy' | 'Plan' | 'Sim Fit' | 'Connect' | 'Gates' | 'Execute' | 'Verify';
  title: string;
  summary: string;
  checkLabel: string;
  recipeSnippet: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    siteUrl: string | null;
    ogImagePath: string;
  };
  brand: {
    name: string;
    tagline: string;
    darkSurfaceLogo: string;
    lightSurfaceLogo: string;
    armIcon: string;
    logoWidth: number;
    logoHeight: number;
  };
  /**
   * EDITABLE FOUNDER, CONTACT & FUNDRAISING CONFIGURATION
   * -----------------------------------------------------
   * Fill in real details here before publishing.
   * Leave fields as `null` until finalized so the site never displays
   * invented credentials, fake forms, unverified targets, or dead links.
   */
  contactConfig: {
    founderName: string | null;
    founderRole: string;
    founderBio: string | null;
    contactEmail: string | null;
    linkedinUrl: string | null;
    portfolioUrl: string | null;
    schedulingUrl: string | null;
    schedulingLabel: string;
    pitchDeckUrl: string | null;
    pitchDeckLabel: string;
    deckRequestLabel: string;
    deckRequestSubject: string;
    fundraising: {
      stageLabel: string | null;
      targetSummary: string | null;
      useOfFundsSummary: string | null;
    };
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headline: string;
    supportingLead: string;
    supportingBody: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    visuals: {
      mvp: {
        tabLabel: string;
        tag: string;
        meta: string;
        imagePath: string;
        imageAlt: string;
        caption: string;
      };
    };
    facts: { label: string; value: string }[];
  };
  problemAndGap: {
    eyebrow: string;
    heading: string;
    intro: string;
    problems: { code: string; title: string; detail: string }[];
    marketGap: {
      heading: string;
      summary: string;
      comparisonTable: {
        columns: { key: 'swarm' | 'hardware' | 'integrators'; label: string; sub: string; highlighted?: boolean }[];
        rows: { dimension: string; swarm: string; hardware: string; integrators: string }[];
      };
    };
  };
  marketValue: {
    eyebrow: string;
    heading: string;
    intro: string;
    benchmarks: {
      value: string;
      label: string;
      projection: string;
      source: string;
    }[];
    beachheadNote: string;
  };
  commercialApplications: {
    eyebrow: string;
    heading: string;
    intro: string;
    applications: {
      tag: string;
      title: string;
      setup: string;
      outcome: string;
    }[];
  };
  workflow: {
    eyebrow: string;
    heading: string;
    phaseSummaries: {
      phaseBadge: string;
      title: string;
      subtitle: string;
      bullets: { label: string; detail: string }[];
      highlighted?: boolean;
    }[];
    boundaryNote: string;
    examplePrompt: string;
    badgeText: string;
    disclaimerText: string;
    steps: WorkflowStep[];
    rejectedCase: {
      prompt: string;
      reasonTitle: string;
      reasonDetail: string;
      blockedAtStep: string;
    };
    policyRejectedCase: {
      prompt: string;
      reasonTitle: string;
      reasonDetail: string;
      blockedAtStep: string;
    };
  };
  feasibilityAndRoadmap: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: {
      title: string;
      detail: string;
    }[];
    verifiedHeading: string;
    verifiedItems: string[];
    remainingHeading: string;
    remainingItems: string[];
    roadmapHeading: string;
    milestones: {
      stage: string;
      status: 'current' | 'upcoming';
      statusLabel: string;
      title: string;
      description: string;
    }[];
  };
  businessAndTrust: {
    eyebrow: string;
    heading: string;
    intro: string;
    modelBlocks: {
      label: string;
      title: string;
      description: string;
    }[];
    trustHeading: string;
    trustPillars: {
      title: string;
      detail: string;
    }[];
    nonClaimsHeading: string;
    nonClaims: string[];
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    unconfiguredNotice: string;
  };
  footer: {
    legalNote: string;
  };
}

export const siteContent: SiteContent = {
  meta: {
    title: 'SW.ARM - The Missing Software Bridge With Vision for SMB Robotics',
    description:
      'SW.ARM introduces a hardware-agnostic software and vision layer that connects plain-English production jobs to existing robotic arms and peripherals for SMBs.',
    siteUrl: 'https://rsakthik.github.io/swarm-site/',
    ogImagePath: '/brand/logo-dark.png',
  },
  brand: {
    name: 'SW.ARM',
    tagline: 'Intelligence in Motion',
    darkSurfaceLogo: '/brand/logo-transparent-dark.png',
    lightSurfaceLogo: '/brand/logo-transparent-light.png',
    armIcon: '/icons/icon-128.png',
    logoWidth: 1535,
    logoHeight: 427,
  },
  contactConfig: {
    founderName: 'Rangarajan Sakthikumar',
    founderRole: 'Founder, SW.ARM · Atlanta, GA',
    founderBio:
      'AI solutions architect and forward-deployed engineer with 25+ years in enterprise technology, client-facing discovery, technical pre-sales, and production delivery. Previously led AI and cloud architecture work across Cloud One Inc., Fannie Mae, HRSA, Hewlett-Packard, and Lexmark, and co-founded Qubit LLC to build enterprise security and digital platforms. At SW.ARM, he applies that systems-engineering discipline to turn ambiguous small-business workflows into validated, vision-guided robotic automation.',
    contactEmail: 'rangarajan.sakthikumar@outlook.com',
    linkedinUrl: 'https://www.linkedin.com/in/ranga21',
    portfolioUrl: 'https://rsakthik.github.io/ranga-portfolio',
    schedulingUrl: null,
    schedulingLabel: 'Schedule an investor conversation',
    pitchDeckUrl: null,
    pitchDeckLabel: 'View investor deck',
    deckRequestLabel: 'Request investor deck & demo',
    deckRequestSubject: 'SW.ARM Investor Deck & Demo Request',
    fundraising: {
      stageLabel: 'Pre-seed · Early conversations',
      targetSummary: null,
      useOfFundsSummary:
        'Simulation benchmark series and first qualified physical POC (deck & terms shared privately on request).',
    },
  },
  navigation: [
    { label: 'Gap', href: '#problem-gap' },
    { label: 'How It Works', href: '#workflow' },
    { label: 'Applications', href: '#applications' },
    { label: 'Market', href: '#market-value' },
    { label: 'Feasibility', href: '#feasibility' },
    { label: 'Business & Trust', href: '#business-trust' },
  ],
  hero: {
    eyebrow: 'Vision-First Robotics Software · Hardware-Agnostic · Built for SMBs',
    headline: 'The missing software bridge with vision - turning existing robots into SMB workers.',
    supportingLead:
      'Affordable arms already exist for SMBs - the software and vision layer to screen jobs and execute reliably does not.',
    supportingBody:
      'SW.ARM connects plain-English production jobs to existing robotic arms and peripherals - bringing repeatable kitting, tending, and packing without factory integrators.',
    primaryCtaLabel: 'Discuss the opportunity',
    secondaryCtaLabel: 'Explore the approach',
    visuals: {
      mvp: {
        tabLabel: 'MVP Concept · 1 Arm',
        tag: 'CONCEPTUAL MVP WORKCELL',
        meta: '1 ARM · VISION · 2 ITEMS · 1 BOX',
        imagePath: '/brand/hero-mvp-workcell.jpg',
        imageAlt:
          'Conceptual 3D workstation illustration showing one unbranded tabletop robotic arm, overhead verification camera, plain wrapped soap, unbranded glass perfume bottle, and open cardboard box.',
        caption:
          'Conceptual MVP illustration - generic desktop arm, overhead vision camera, wrapped soap, bottle, and open box. Not deployed commercial hardware.',
      },
    },
    facts: [
      { label: 'Core Product', value: 'Hardware-agnostic software + vision' },
      { label: 'Target Segment', value: 'SMBs, makers & co-packers' },
      { label: 'Scale Path', value: '1 arm → tool-changers → multi-arm' },
      { label: 'Verified MVP', value: '684 Python + 27 UI tests passing' },
    ],
  },
  problemAndGap: {
    eyebrow: '01 · Problem & Market Gap',
    heading: 'Why SMB production stays manual - and the layer missing today',
    intro:
      'Small manufacturers, boutique brands, and home-based sellers can buy tabletop arms, engravers, and conveyors today - but no accessible software bridges business jobs and multi-tool robotic execution.',
    problems: [
      {
        code: '01',
        title: 'Fit is guesswork before spending',
        detail:
          'SMBs cannot quickly screen item size, weight, presentation, and workspace geometry against hardware limits before buying.',
      },
      {
        code: '02',
        title: 'Setup requires scarce specialists',
        detail:
          'Turning a packing or tending job into vision checks, safe trajectories, and peripheral triggers normally requires custom engineering.',
      },
      {
        code: '03',
        title: 'SKU changes break static scripts',
        detail:
          'High-mix small batches rotate constantly, and silent failures happen when execution lacks vision and post-step verification.',
      },
    ],
    marketGap: {
      heading: 'Where SW.ARM fills the gap',
      summary:
        'Factory integrators serve rigid mass production; raw hardware gives motion without workflow intelligence. SW.ARM sits in the missing middle.',
      comparisonTable: {
        columns: [
          {
            key: 'swarm',
            label: 'SW.ARM',
            sub: 'Proposed software bridge',
            highlighted: true,
          },
          {
            key: 'hardware',
            label: 'Raw Robot Hardware / SDKs',
            sub: 'Off-the-shelf arms & tools',
          },
          {
            key: 'integrators',
            label: 'Enterprise Integrators',
            sub: 'Custom factory cells',
          },
        ],
        rows: [
          {
            dimension: 'Built for',
            swarm: 'High-mix SMB & tabletop cells',
            hardware: 'General hardware buyers',
            integrators: 'Static, high-volume factory lines',
          },
          {
            dimension: 'Startup cost',
            swarm: 'Software layer on affordable tabletop hardware (proposed)',
            hardware: 'Hardware CapEx + custom integration labor',
            integrators: 'High upfront CapEx & engineering fees',
          },
          {
            dimension: 'Job setup',
            swarm: 'Plain-English job + automated fit screen',
            hardware: 'Teach pendant or custom scripting',
            integrators: 'Multi-week custom engineering project',
          },
          {
            dimension: 'Hardware flexibility',
            swarm: 'Hardware-agnostic adapters across supported arms & tools',
            hardware: 'Locked to one vendor’s SDK ecosystem',
            integrators: 'Fixed turnkey cell hardware',
          },
          {
            dimension: 'Vision & safety checks',
            swarm: 'Built-in vision + rejects unsupported jobs pre-motion (planned)',
            hardware: 'Separate add-on; operator validates limits',
            integrators: 'Custom-tuned per dedicated line',
          },
          {
            dimension: 'Scaling path',
            swarm: '1 arm + attachments → multi-arm & peripherals (planned)',
            hardware: 'Separate scripts per arm or machine',
            integrators: 'Line redesign required for new tools',
          },
        ],
      },
    },
  },
  marketValue: {
    eyebrow: '04 · Market Value',
    heading: 'An SMB hardware and kitting ecosystem waiting on a software brain',
    intro:
      'SW.ARM deliberately targets the underserved small-business, kitting, and desktop-cell segment - not heavy factory lines.',
    benchmarks: [
      {
        value: '$1.2B–$2.9B',
        label: 'Global Collaborative Robots (2025)',
        projection:
          '~58,000 units shipped; SMEs are the primary growth driver, with low-payload (≤10 kg) light arms over 40% of demand.',
        source: 'Interact Analysis / Grand View Research / MarketsandMarkets',
      },
      {
        value: '~$3.6B',
        label: 'North American Kitting & Assembly Services',
        projection:
          'Driven by subscription boxes, promotional bundles, and multi-SKU e-commerce kitting workflows.',
        source: 'Market.us',
      },
      {
        value: '$10.5B',
        label: 'Etsy Core Marketplace GMS (2025)',
        projection:
          '5.5M–7.5M active sellers (~89% solo operators, ~97% home-based, ~30% custom/made-to-order goods).',
        source: 'Etsy financial filings / Marketplace Pulse / Seller Census',
      },
    ],
    beachheadNote:
      'Scope note: Broader industrial contract packaging and enterprise machine vision markets are larger still; SW.ARM focuses strictly on the underserved SMB, kitting, and tabletop-workcell software layer.',
  },
  commercialApplications: {
    eyebrow: '03 · Commercial Applications',
    heading: 'Practical commercial applications: from product kitting to multi-tool tending',
    intro:
      'One software architecture scales from a single arm swapping attachments (like a CNC tool changer) to multiple arms + conveyors running dedicated tools in parallel.',
    applications: [
      {
        tag: 'Initial Wedge',
        title: 'Boutique Kitting & Box Packing',
        setup: '1 Arm + Vision + Open Box (expanding to foam/tray kits)',
        outcome:
          'Repeatable packing of wrapped soaps, sealed bottles, cosmetics, and gift sets with item-in-box count verification.',
      },
      {
        tag: 'Personalization Cell',
        title: 'Laser Engraver & Labeler Tending',
        setup: 'Arm + Desktop Laser / Labeler + Vision QC + Conveyor',
        outcome:
          'Load blank tumblers, tags, or jars, trigger engraving/labeling, verify mark alignment via camera, and pack.',
      },
      {
        tag: 'Tool-Changer Mode',
        title: '3D-Print & Desktop CNC Farm Tending',
        setup: '1 Arm + Attachment Rack (plate-clamp, vacuum, air nozzle)',
        outcome:
          'Swap end-effectors like a CNC tool changer to clear build beds, inspect prints, and sort finished orders overnight.',
      },
      {
        tag: 'Multi-Arm Scale',
        title: 'Tandem Sorting, Assembly & Fulfillment',
        setup: '2+ Arms + Indexing Conveyor + Dedicated Attachments',
        outcome:
          'Dedicate each arm to picking, fastening/dispensing, or packing in parallel under one shared instruction plan and vision check.',
      },
    ],
  },
  workflow: {
    eyebrow: '02 · How SW.ARM Works',
    heading:
      'Two-Phase Approach: Software Feasibility with Policy Checks, Then Deterministic Hardware Execution',
    phaseSummaries: [
      {
        phaseBadge: 'Phase 1',
        title: 'Pre-Hardware Software & Virtual Fit',
        subtitle: 'Run on a laptop before buying or connecting any robot.',
        highlighted: true,
        bullets: [
          {
            label: 'Guided job intake',
            detail: 'Describe products, packaging, and bench size in plain English.',
          },
          {
            label: 'Skill & Responsible AI screen',
            detail: 'Validate item compatibility and block prohibited or unsafe tasks early.',
          },
          {
            label: 'Brand-agnostic instructions',
            detail: 'Compile typed, deterministic steps independent of specific robot vendors.',
          },
          {
            label: 'Hardware match & virtual preview',
            detail: 'Recommend compatible arms, grippers, and cameras with simulated reach checks.',
          },
        ],
      },
      {
        phaseBadge: 'Phase 2',
        title: 'Connected Bench Hardware & Vision',
        subtitle: 'Run on a supported arm and overhead camera at your workstation.',
        bullets: [
          {
            label: 'Adapter & camera handshake',
            detail: 'Connect supported hardware via SW.ARM’s adapter and calibrate vision bounds.',
          },
          {
            label: 'Live pre-flight gates',
            detail: 'Verify object visibility, payload, clearances, and 30s timeouts before motion.',
          },
          {
            label: 'Deterministic execution',
            detail: 'Run validated pick-and-place skills via ROS 2 and MoveIt 2.',
          },
          {
            label: 'Vision outcome verification',
            detail: 'Confirm items sit inside the box and halt explicitly on any fault.',
          },
        ],
      },
    ],
    boundaryNote:
      'Software-first onboarding: unsupported jobs are flagged in Phase 1 before any hardware purchase or robot motion - and virtual previews never replace physical workstation qualification.',
    examplePrompt: '“Put one wrapped soap and one sealed bottle in the box.”',
    badgeText: 'Illustrative workflow - not a live robot connection.',
    disclaimerText:
      'Conceptual demonstration of the planned two-phase pipeline. It does not connect to physical hardware or certify real-world safety or physical feasibility.',
    steps: [
      {
        step: 1,
        workflowPhase: 1,
        phase: 'Intake',
        title: 'Guided job intake (no hardware yet)',
        summary:
          'Customer describes the job via conversational chat; SW.ARM extracts dimensions, mass, packaging type, and bench footprint into structured specs.',
        checkLabel: 'Structured job intake captured before hardware selection',
        recipeSnippet: 'intake: ["wrapped_soap:120g", "sealed_bottle:240g"], box: "open_A", bench: "36x24in"',
      },
      {
        step: 2,
        workflowPhase: 1,
        phase: 'Policy',
        title: 'Software skill & Responsible AI screen',
        summary:
          'Deterministic gates check item skill compatibility, Responsible AI acceptable-use rules (blocking prohibited/unsafe tasks), safeguard prerequisites, and typed instruction rules.',
        checkLabel: 'Skill & Responsible AI policy checks passed',
        recipeSnippet: 'skills: SUPPORTED | acceptable_use: PASS | instruction_gate: TYPED_ONLY',
      },
      {
        step: 3,
        workflowPhase: 1,
        phase: 'Plan',
        title: 'Compile & validate instructions',
        summary:
          'Generate an immutable, brand-independent instruction sequence and verify logical feasibility without deadlocks or unverified moves.',
        checkLabel: 'Brand-agnostic instruction sequence compiled (4 logical phases)',
        recipeSnippet: 'plan_id: "pack-soap-bottle-001", hardware_agnostic: true, deterministic: true',
      },
      {
        step: 4,
        workflowPhase: 1,
        phase: 'Sim Fit',
        title: 'Hardware match & virtual cell preview',
        summary:
          'Match compatible arm, gripper, and camera adapters (or test an existing arm) and preview simulated reach and motion boundaries.',
        checkLabel: 'Virtual fit matched: 3-5kg arm + 18-80mm gripper + overhead camera',
        recipeSnippet: 'matched_adapter: "qualified_arm_adapter", aperture_mm: [18, 80], sim_preview: READY',
      },
      {
        step: 5,
        workflowPhase: 2,
        phase: 'Connect',
        title: 'Adapter & vision handshake',
        summary:
          'Connect the supported bench hardware via SW.ARM’s adapter, calibrate overhead camera alignment, and lock workspace boundaries.',
        checkLabel: 'Hardware adapter linked & verification camera calibrated',
        recipeSnippet: 'adapter_status: CONNECTED | camera_calib: LOCKED | e_stop_interlock: REQUIRED',
      },
      {
        step: 6,
        workflowPhase: 2,
        phase: 'Gates',
        title: 'Pre-flight live gate check',
        summary:
          'Before starting motion, verify live object visibility, observation freshness, payload limits, clearances, and execution timeouts.',
        checkLabel: 'Live pre-flight gates satisfied',
        recipeSnippet: 'vision_lock: PASS | payload: PASS | clearance: PASS | timeout_s: 30',
      },
      {
        step: 7,
        workflowPhase: 2,
        phase: 'Execute',
        title: 'Execute through validated skills',
        summary:
          'Drive the robot adapter deterministically: pick wrapped soap, place in box, then pick and place sealed bottle under timeout supervision.',
        checkLabel: 'Validated pick-and-place sequence executing',
        recipeSnippet: 'exec: pick_place(soap) -> OK; exec: pick_place(bottle) -> OK',
      },
      {
        step: 8,
        workflowPhase: 2,
        phase: 'Verify',
        title: 'Vision outcome verification & log',
        summary:
          'Overhead camera confirms both items sit inside box boundaries and logs the run; missing items or stalls halt explicitly.',
        checkLabel: 'Outcome verified: 2/2 items contained in box',
        recipeSnippet: 'result: "VERIFIED_COMPLETE", soap_in_box: true, bottle_in_box: true',
      },
    ],
    rejectedCase: {
      prompt: '“Put one wrapped soap, one sealed bottle, and a loose thank-you card in the box.”',
      reasonTitle: 'Stopped in Phase 1: loose thank-you card excluded',
      reasonDetail:
        'Flat paper inserts require a validated presentation fixture and thin-sheet skill. SW.ARM’s software & policy gate rejects the unsupported item at Step 2 - saving the customer from buying hardware for an unvalidated task.',
      blockedAtStep: 'Blocked at Step 2 (Phase 1 · Skill Gate)',
    },
    policyRejectedCase: {
      prompt: '“Assemble restricted firearm components on the packing bench.”',
      reasonTitle: 'Stopped in Phase 1: Responsible AI & acceptable-use policy block',
      reasonDetail:
        'SW.ARM’s pre-hardware Responsible AI screen detects prohibited or dangerous tasks (such as weapons, explosives, hazardous, or illegal assembly) at Step 2 - blocking compilation before matching hardware or generating motion.',
      blockedAtStep: 'Blocked at Step 2 (Phase 1 · Responsible AI Gate)',
    },
  },
  feasibilityAndRoadmap: {
    eyebrow: '05 · High Build Feasibility & Expansion Path',
    heading: 'Buildable now on proven robotics infrastructure - scaling in disciplined gates',
    intro:
      'SW.ARM avoids reinventing kinematics or physics engines: it composes mature ROS 2 Jazzy, MoveIt 2, and Gazebo Harmonic tooling around a decoupled software architecture.',
    pillars: [
      {
        title: 'Proven robotics baseline',
        detail: 'Built atop ROS 2 Jazzy, MoveIt 2, and Gazebo Harmonic for planning and simulation.',
      },
      {
        title: 'Decoupled AI & control',
        detail: 'Models propose structured instructions only; deterministic validation gates all motor motion.',
      },
      {
        title: 'Tractable Day-1 physics',
        detail: 'Starting with 1 arm + rigid soap/bottle into an open box de-risks core workflow logic.',
      },
      {
        title: 'Adapter-ready scaling',
        detail: 'The same contract scales to tool-changers, peripherals, and multi-arm coordination.',
      },
    ],
    verifiedHeading: 'Verified in repository today',
    verifiedItems: [
      'Canonical ROS-sourced Python suite passes 684 tests; operator dashboard passes 27 tests with strict TypeScript and production build; 42 local HTTP smoke checks passed.',
      'Integrated local simulation MVP on main: FastAPI service, durable SQLite run history, branded React operator console, Windows/WSL launcher, and calibrated camera-driven Gazebo/MoveIt packing.',
      'Ten fresh simulation worlds completed packing and containment cleanly; one earlier Windows launch required forced Gazebo teardown and remains recorded as a known native limit.',
    ],
    remainingHeading: 'Open gates before commercial deployment',
    remainingItems: [
      'Canonical observation provenance review (V2.1a), runtime stabilization, and independent in-box outcome verification.',
      'Second-arm hardware portability (same recipe across two distinct simulated arms) and a 100-trial seeded benchmark report.',
      'Generic object recognition beyond the calibrated color-coded scene and physical workstation qualification (calibration, grasps, hardware safety stops).',
    ],
    roadmapHeading: 'Expansion sequence (dependency-gated milestones)',
    milestones: [
      {
        stage: '01',
        status: 'current',
        statusLabel: 'Current Focus',
        title: 'Simulation MVP verified & V2 hardening',
        description:
          'Local camera-driven soap + bottle packing, API, SQLite history, and operator UI are integrated on main. Now advancing observation provenance, independent in-box verification, and benchmark repeatability.',
      },
      {
        stage: '02',
        status: 'upcoming',
        statusLabel: 'Next',
        title: 'First qualified physical workstation',
        description:
          'Qualify one reference arm/gripper adapter on a physical bench, pairing edge Physical AI vision inference (lighting and glass reflections) with hardware safety stops.',
      },
      {
        stage: '03',
        status: 'upcoming',
        statusLabel: 'Pilot',
        title: 'Supervised SMB pilot',
        description:
          'Run a narrow small-business packing workflow under human supervision with closed-loop edge vision verification and Responsible AI execution audit logs.',
      },
      {
        stage: '04',
        status: 'upcoming',
        statusLabel: 'Expand',
        title: 'Attachments & peripheral integration',
        description:
          'Add CNC-style tool-changers, conveyors, laser engravers, and labelers - combining visual QC inference with expanded Responsible AI safety policies for active tools.',
      },
      {
        stage: '05',
        status: 'upcoming',
        statusLabel: 'Swarm',
        title: 'Multi-arm swarm & qualified hardware ecosystem',
        description:
          'Coordinate multi-camera edge inference across multiple robot brands and peripherals under unified Responsible AI capability and policy governance.',
      },
    ],
  },
  businessAndTrust: {
    eyebrow: '06 · Business Model & Execution Trust',
    heading: 'Proposed monetization paired with strict operational boundaries',
    intro:
      'Designed as recurring software over existing hardware - grounded in explicit engineering guardrails rather than hype.',
    modelBlocks: [
      {
        label: 'Target Customer Hypothesis',
        title: 'SMBs, makers & regional co-packers',
        description:
          'High-mix fulfillment, gift/personal-care kitting, and desktop-manufacturing shops priced out of custom integrators.',
      },
      {
        label: 'Proposed Business Model',
        title: 'Software subscription + scoped setup',
        description:
          'Recurring subscription for job screening, vision, instruction validation, and execution - paired with bounded cell onboarding.',
      },
      {
        label: 'Compounding Value Thesis',
        title: 'Reusable adapters & skill libraries',
        description:
          'Each qualified arm, attachment, and SKU workflow enriches a reusable capability library (a thesis to prove, not a claimed moat).',
      },
    ],
    trustHeading: 'Responsible AI, trust & execution boundaries',
    trustPillars: [
      {
        title: 'Responsible AI & acceptable-use gate',
        detail:
          'Pre-hardware policy screening blocks prohibited or dangerous tasks (weapons, hazardous, or illegal assembly) before instructions compile.',
      },
      {
        title: 'Structured instructions only',
        detail: 'Free-form AI output never connects directly to robot motor commands.',
      },
      {
        title: 'Approved capability gates',
        detail: 'Pre-flight checks verify item limits, reachability, timeouts, and observation freshness.',
      },
      {
        title: 'Explicit outcome verification',
        detail: 'Missing objects, collisions, or stalls halt explicitly instead of reporting silent success.',
      },
      {
        title: 'Hardware safety stays primary',
        detail: 'Software checks complement - never replace - physical e-stops, enclosures, and cell interlocks.',
      },
    ],
    nonClaimsHeading: 'Explicit non-claims',
    nonClaims: [
      'No physical safety certification or regulatory compliance approval.',
      'Hardware-agnostic architecture does not claim universal plug-and-play compatibility on untested robots - each adapter and skill must be qualified.',
      'Best-effort Responsible AI policy screening reduces software misuse risk, but cannot guarantee misuse prevention across independent hardware without proper physical workstation safeguards.',
    ],
  },
  contactSection: {
    eyebrow: '07 · Founder & Investor Contact',
    heading: 'Discuss the opportunity',
    intro:
      'SW.ARM is an early-stage, simulation-first build led by a solo founder. If you invest in industrial software, applied vision, or SMB robotics infrastructure, let’s talk.',
    unconfiguredNotice:
      'Investor deck and detailed technical materials are shared privately on request.',
  },
  footer: {
    legalNote:
      'SW.ARM is a working product identity under active early-stage development. No registered corporate entity, trademark status, or commercial hardware deployment is claimed.',
  },
};
