const CATEGORIES = {
  water: "Water Projects",
  electricity: "Electricity & Transformers",
  roads: "Roads & Infrastructure",
  empowerment: "Empowerment Programs",
  education: "Education & Community Support",
}

export const projectCategories = Object.entries(CATEGORIES).map(([key, label]) => ({
  key,
  label,
}))

export const projects = [
  {
    id: "water-borehole-01",
    title: "Community Water Access Upgrade",
    location: "Kabba / Bunu / Ijumu Federal Constituency",
    category: "water",
    status: "Ongoing",
    date: "2024-07-30",
    featured: true,
    description:
      "Water access and sanitation improvements structured for clear reporting: site identification, delivery phases, and maintenance handover documentation.",
    images: [
      { src: "https://www.theprojectornewsandpix.com/wp-content/uploads/2024/07/FB_IMG_1722342121605.jpg", caption: "Water & sanitation activity (field)", alt: "Water project activity in the constituency" },
      { src: "https://kogireports.com/wp-content/uploads/2024/08/Salman-Idris-and-Adebayo-Adelabu-Minister-of-Power.jpg", caption: "Stakeholder engagement relevant to delivery", alt: "Stakeholder engagement for project delivery" },
    ],
  },
  {
    id: "power-transformers-01",
    title: "Transformer Installation & Power Boost",
    location: "Kabba-Bunu-Ijumu",
    category: "electricity",
    status: "Ongoing",
    date: "2024-08-10",
    featured: true,
    description:
      "Improving electricity supply through targeted transformer installation and community coordination to reduce downtime and extend coverage.",
    images: [
      { src: "https://democracynewsline.com/electricity-in-kabba-bunu-ijumu-constituency-to-receive-a-boost-as-reps-salman-idris-begins-the-installation-of-6-new-transformers-in-the-constituency.jpg", caption: "Electricity project coverage (press photo)", alt: "Electricity project with transformer installation" },
    ],
  },
  {
    id: "roads-inspection-01",
    title: "Road Works Inspection & Oversight",
    location: "Constituency road corridors",
    category: "roads",
    status: "Ongoing",
    date: "2024-07-15",
    featured: true,
    description:
      "Routine inspection and oversight documentation for road and drainage work — with photo evidence, milestones, and status reporting.",
    images: [
      { src: "https://theexposurenews.com.ng/wp-content/uploads/2024/07/IMG-20240715-WA0030.jpg", caption: "Site inspection (road/infrastructure)", alt: "Road inspection in the constituency" },
      { src: "https://kogireports.com/wp-content/uploads/2024/07/Salman-Idris-Road-Inspection.jpg", caption: "Oversight visit and assessment", alt: "Oversight assessment during road inspection" },
    ],
  },
  {
    id: "empowerment-seasonal-01",
    title: "Seasonal Empowerment Distribution",
    location: "Constituency-wide distribution points",
    category: "empowerment",
    status: "Completed",
    date: "2023-12-25",
    featured: true,
    description:
      "Structured empowerment support and distribution events with clear beneficiary tracking, locations, and post-event reporting.",
    images: [
      { src: "https://gazettengr.com/wp-content/uploads/2023/12/IMG_20231225-WA0012.jpg", caption: "Empowerment distribution (event)", alt: "Empowerment distribution event in Kogi" },
      { src: "https://independent.ng/christmas-salman-donates-items-worth-n150m-to-constituents-in-kogi.jpg", caption: "Coverage image (press)", alt: "Press coverage for empowerment distribution in Kogi" },
    ],
  },
  {
    id: "education-support-01",
    title: "Education & Community Support (Template)",
    location: "Schools and community hubs",
    category: "education",
    status: "Planned",
    date: "2025-01-10",
    featured: false,
    description:
      "Add education-focused interventions here (classroom upgrades, learning materials, scholarships) with images, dates, and status tags once verified.",
    images: [
      { src: "https://kogireports.com/wp-content/uploads/2024/04/Idris-Salman-1.jpg", caption: "Community engagement (placeholder image)", alt: "Community engagement photo placeholder" },
    ],
  },
]
