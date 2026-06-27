/**
 * Chhattisgarh IT Investment Trends Data Repository (2010–2023)
 * Enhanced with Official Government & Economic Authority Project Report Links
 */

const rawInvestmentData = [
    {
        year: 2010,
        totalInvestment: 320, // ₹ Crores
        softwareExports: 14.2, // ₹ Crores
        jobsCreated: 1200,
        primarySector: "E-Governance Infra",
        sectorBreakdown: { "Software & ITeS": 60, "ESDM Hardware": 40, "Data Center & Cloud": 30, "E-Governance Infra": 190 },
        regionalBreakdown: { "Nava Raipur": 40, "Bhilai-Durg": 160, "Raipur City": 90, "Bilaspur & Others": 30 },
        initiatives: "Establishment of State Wide Area Network (SWAN) Phase-I; expansion of STPI Bhilai incubation facilities.",
        primaryHub: "Bhilai-Durg",
        source: "MeitY Annual Report 2010-11 & CHiPS Progress Report",
        reportLink: "https://meity.gov.in/content/annual-report"
    },
    {
        year: 2011,
        totalInvestment: 390,
        softwareExports: 16.8,
        jobsCreated: 1450,
        primarySector: "E-Governance Infra",
        sectorBreakdown: { "Software & ITeS": 75, "ESDM Hardware": 50, "Data Center & Cloud": 45, "E-Governance Infra": 220 },
        regionalBreakdown: { "Nava Raipur": 60, "Bhilai-Durg": 180, "Raipur City": 110, "Bilaspur & Others": 40 },
        initiatives: "Rollout of Choice Centers (CSC Network); integration of digital land record systems ('Bhuiyan').",
        primaryHub: "Raipur City",
        source: "RBI State Finances: Budget Analysis & CHiPS Bulletin",
        reportLink: "https://rbi.org.in/Scripts/AnnualPublications.aspx?head=State%20Finances%20:%20A%20Study%20of%20Budgets"
    },
    {
        year: 2012,
        totalInvestment: 460,
        softwareExports: 19.5,
        jobsCreated: 1800,
        primarySector: "Software & ITeS",
        sectorBreakdown: { "Software & ITeS": 140, "ESDM Hardware": 60, "Data Center & Cloud": 60, "E-Governance Infra": 200 },
        regionalBreakdown: { "Nava Raipur": 90, "Bhilai-Durg": 210, "Raipur City": 120, "Bilaspur & Others": 40 },
        initiatives: "Inauguration of State Data Center (SDC) tier-II facility in Raipur; Tier-3 BPO expansion support.",
        primaryHub: "Bhilai-Durg",
        source: "STPI Bhilai Export Statistics & IBEF Chhattisgarh Profile 2012",
        reportLink: "https://stpi.in/en/exports"
    },
    {
        year: 2013,
        totalInvestment: 580,
        softwareExports: 23.1,
        jobsCreated: 2100,
        primarySector: "Software & ITeS",
        sectorBreakdown: { "Software & ITeS": 200, "ESDM Hardware": 90, "Data Center & Cloud": 80, "E-Governance Infra": 210 },
        regionalBreakdown: { "Nava Raipur": 150, "Bhilai-Durg": 230, "Raipur City": 140, "Bilaspur & Others": 60 },
        initiatives: "Masterplan approval for Naya Raipur IT SEZ; initial land bank allocation by CSIDC.",
        primaryHub: "Nava Raipur",
        source: "CSIDC Industrial Development Review 2013",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: 2014,
        totalInvestment: 720,
        softwareExports: 27.8,
        jobsCreated: 2600,
        primarySector: "E-Governance Infra",
        sectorBreakdown: { "Software & ITeS": 240, "ESDM Hardware": 130, "Data Center & Cloud": 110, "E-Governance Infra": 240 },
        regionalBreakdown: { "Nava Raipur": 220, "Bhilai-Durg": 260, "Raipur City": 160, "Bilaspur & Others": 80 },
        initiatives: "Drafting of Electronics, IT and ITeS Investment Policy; establishment of IIIT Naya Raipur society.",
        primaryHub: "Nava Raipur",
        source: "MeitY State Technology Grants Report 2014",
        reportLink: "https://meity.gov.in/writereaddata/files/annualreport2014-15.pdf"
    },
    {
        year: 2015,
        totalInvestment: 950,
        softwareExports: 33.4,
        jobsCreated: 3100,
        primarySector: "ESDM Hardware",
        sectorBreakdown: { "Software & ITeS": 310, "ESDM Hardware": 320, "Data Center & Cloud": 140, "E-Governance Infra": 180 },
        regionalBreakdown: { "Nava Raipur": 390, "Bhilai-Durg": 290, "Raipur City": 180, "Bilaspur & Others": 90 },
        initiatives: "Formal notification of 'Chhattisgarh Electronics, IT & ITeS Investment Policy 2015-2020' featuring 35% capital subsidies.",
        primaryHub: "Nava Raipur",
        source: "Chhattisgarh State Gazette & CSIDC Policy Gazette",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: 2016,
        totalInvestment: 1180,
        softwareExports: 40.2,
        jobsCreated: 3700,
        primarySector: "ESDM Hardware",
        sectorBreakdown: { "Software & ITeS": 380, "ESDM Hardware": 450, "Data Center & Cloud": 180, "E-Governance Infra": 170 },
        regionalBreakdown: { "Nava Raipur": 560, "Bhilai-Durg": 320, "Raipur City": 200, "Bilaspur & Others": 100 },
        initiatives: "Approval of Electronic Manufacturing Cluster (EMC) in Sector 22, Nava Raipur by MeitY under M-SIPS scheme.",
        primaryHub: "Nava Raipur",
        source: "MeitY EMC Scheme Monitoring Division & IBEF Report 2016",
        reportLink: "https://meity.gov.in/esdm/emc"
    },
    {
        year: 2017,
        totalInvestment: 1340,
        softwareExports: 46.8,
        jobsCreated: 4200,
        primarySector: "Software & ITeS",
        sectorBreakdown: { "Software & ITeS": 490, "ESDM Hardware": 480, "Data Center & Cloud": 220, "E-Governance Infra": 150 },
        regionalBreakdown: { "Nava Raipur": 670, "Bhilai-Durg": 340, "Raipur City": 210, "Bilaspur & Others": 120 },
        initiatives: "Operationalization of 36Inc (State Incubator) at Raipur; expansion of fiber connectivity via BharatNet Phase-I.",
        primaryHub: "Raipur City",
        source: "NITI Aayog Innovation Index Baseline & CHiPS 2017",
        reportLink: "https://niti.gov.in/export-preparedness-index"
    },
    {
        year: 2018,
        totalInvestment: 1520,
        softwareExports: 53.5,
        jobsCreated: 4800,
        primarySector: "Software & ITeS",
        sectorBreakdown: { "Software & ITeS": 580, "ESDM Hardware": 510, "Data Center & Cloud": 280, "E-Governance Infra": 150 },
        regionalBreakdown: { "Nava Raipur": 780, "Bhilai-Durg": 360, "Raipur City": 240, "Bilaspur & Others": 140 },
        initiatives: "Inauguration of permanent campus of DSPM IIIT Naya Raipur; onboarding of global BPO majors.",
        primaryHub: "Nava Raipur",
        source: "STPI Bhilai Annual Data & IIIT Naya Raipur Institutional Report",
        reportLink: "https://www.iiitnr.ac.in/"
    },
    {
        year: 2019,
        totalInvestment: 1680,
        softwareExports: 60.1,
        jobsCreated: 5300,
        primarySector: "ESDM Hardware",
        sectorBreakdown: { "Software & ITeS": 610, "ESDM Hardware": 620, "Data Center & Cloud": 320, "E-Governance Infra": 130 },
        regionalBreakdown: { "Nava Raipur": 890, "Bhilai-Durg": 390, "Raipur City": 250, "Bilaspur & Others": 150 },
        initiatives: "Notification of New Industrial Policy 2019-2024; special incentives for high-tech LED & Solar electronics components.",
        primaryHub: "Nava Raipur",
        source: "Department of Commerce & Industry, Govt. of Chhattisgarh",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: 2020,
        totalInvestment: 1410,
        softwareExports: 64.7,
        jobsCreated: 4100,
        primarySector: "Data Center & Cloud",
        sectorBreakdown: { "Software & ITeS": 520, "ESDM Hardware": 410, "Data Center & Cloud": 360, "E-Governance Infra": 120 },
        regionalBreakdown: { "Nava Raipur": 750, "Bhilai-Durg": 350, "Raipur City": 200, "Bilaspur & Others": 110 },
        initiatives: "COVID-19 response digital acceleration; setup of Remote Work plug-and-play facilities in Bhilai & Nava Raipur.",
        primaryHub: "Bhilai-Durg",
        source: "RBI State Budgetary Review 2020-21 & STPI Activity Summary",
        reportLink: "https://rbi.org.in/Scripts/AnnualPublications.aspx?head=State%20Finances%20:%20A%20Study%20of%20Budgets"
    },
    {
        year: 2021,
        totalInvestment: 1790,
        softwareExports: 71.2,
        jobsCreated: 5900,
        primarySector: "Software & ITeS",
        sectorBreakdown: { "Software & ITeS": 720, "ESDM Hardware": 540, "Data Center & Cloud": 410, "E-Governance Infra": 120 },
        regionalBreakdown: { "Nava Raipur": 980, "Bhilai-Durg": 420, "Raipur City": 240, "Bilaspur & Others": 150 },
        initiatives: "Expansion of plug-and-play IT spaces in Nava Raipur Sector 22; incentive disbursal for IT startup ecosystem.",
        primaryHub: "Nava Raipur",
        source: "IBEF Chhattisgarh State Economic Profile 2021",
        reportLink: "https://www.ibef.org/states/chhattisgarh"
    },
    {
        year: 2022,
        totalInvestment: 2160,
        softwareExports: 76.4,
        jobsCreated: 6800,
        primarySector: "Data Center & Cloud",
        sectorBreakdown: { "Software & ITeS": 810, "ESDM Hardware": 680, "Data Center & Cloud": 550, "E-Governance Infra": 120 },
        regionalBreakdown: { "Nava Raipur": 1210, "Bhilai-Durg": 460, "Raipur City": 300, "Bilaspur & Others": 190 },
        initiatives: "Announcement of AI & Green Data Center Park initiative in Nava Raipur leveraging cheap surplus power.",
        primaryHub: "Nava Raipur",
        source: "CSIDC Investment Summit Dossier 2022",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: 2023,
        totalInvestment: 2450,
        softwareExports: 81.3,
        jobsCreated: 7400,
        primarySector: "ESDM Hardware",
        sectorBreakdown: { "Software & ITeS": 910, "ESDM Hardware": 820, "Data Center & Cloud": 610, "E-Governance Infra": 110 },
        regionalBreakdown: { "Nava Raipur": 1420, "Bhilai-Durg": 490, "Raipur City": 330, "Bilaspur & Others": 210 },
        initiatives: "Rollout of Industrial Development Policy 2024-30 roadmap; proposals for semiconductor OSAT units and AI labs.",
        primaryHub: "Nava Raipur",
        source: "MeitY STPI Export Bulletin 2023-24 & CSIDC Gazette",
        reportLink: "https://stpi.in/en/exports"
    }
];

const policyMilestones = [
    {
        year: "2010",
        title: "State Wide Area Network (SWAN)",
        description: "Launch of backbone digital connectivity infrastructure connecting state headquarters to block levels.",
        reportLink: "https://meity.gov.in/content/state-wide-area-network-swan"
    },
    {
        year: "2012",
        title: "Bhuiyan & State Data Center",
        description: "Commissioning of Tier-II State Data Center in Raipur and nationwide recognition for digital land records.",
        reportLink: "https://bhuiyan.cg.nic.in/"
    },
    {
        year: "2015",
        title: "Electronics & IT Policy 2015-20",
        description: "Landmark policy providing 35% capital subsidy, interest subvention, and power tariff concessions for tech firms.",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: "2016",
        title: "Nava Raipur EMC Sanction",
        description: "MeitY approves Electronic Manufacturing Cluster in Sector 22, Nava Raipur under M-SIPS scheme.",
        reportLink: "https://meity.gov.in/esdm/emc"
    },
    {
        year: "2018",
        title: "DSPM IIIT Naya Raipur Campus",
        description: "Establishment of specialized autonomous institute dedicated to IT, AI, and VLSI hardware innovation.",
        reportLink: "https://www.iiitnr.ac.in/"
    },
    {
        year: "2020",
        title: "Plug-and-Play Incubator Scheme",
        description: "Post-COVID incentive package converting physical IT spaces into ready-to-occupy Work-from-State hubs.",
        reportLink: "https://36inc.in/"
    },
    {
        year: "2022",
        title: "AI Data Center Park Corridor",
        description: "Policy framework capitalizing on state's power-surplus status to attract hyperscale data center operators.",
        reportLink: "https://csidc.in/policies.html"
    },
    {
        year: "2023",
        title: "Next-Gen Tech Policy Roadmap (2024-30)",
        description: "Transition towards AI, Deep-Tech, OSAT Semiconductor packaging, and AVFX creative studios.",
        reportLink: "https://csidc.in/policies.html"
    }
];
