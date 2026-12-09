import type { SiteContent } from "./types";

// Default content. When Supabase is connected, the admin panel overrides this
// per site (table <site>_content, row id = 'main').
export const defaultContent: SiteContent = {
  name: "Prabhat Namdharani",
  shortName: "Prabhat",
  role: "Product Manager in the making",
  location: "XLRI Jamshedpur · Mumbai",
  headline: "I build products the way engineers ship and marketers listen.",
  subhead:
    "Ex-Software Engineer at Wells Fargo (21 months, fast-track promotion). MBA at XLRI Jamshedpur (2025–27). I turn messy stakeholder input into shipped features people actually adopt.",
  about: [
    "I started as the engineer in the room: two years at Wells Fargo building React interfaces, CI/CD pipelines and internal tools that touched data for 68 million customers. Somewhere between the wireframes and the 40-person stakeholder calls, I realised the part I loved most was deciding what to build and why.",
    "So I went to XLRI to learn the business side. Since then I've written AI product roadmaps in a founder's office, run research for consumer brands, interned at Pidilite and led analytics at MAXI, XLRI's marketing association.",
    "I still build. The sites for a party card game, a campus orientation quest on a 3D map and a daily quiz app that refreshes itself are all mine. I think a PM who can prototype on a Sunday ships better on Monday.",
  ],
  avatar: "/prabhat.png",
  resumeUrl: "/Prabhat_Namdharani_Resume.pdf",
  email: "prabhat.namdharani@gmail.com",
  phone: "+91 99875 40623",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prabhat-namdharani/" },
    { label: "GitHub", href: "https://github.com/Prabhat-codes" },
    { label: "Email", href: "mailto:prabhat.namdharani@gmail.com" },
  ],
  openTo: "Open to Product Management roles · 2027",
  heroStats: [
    { value: "68M", label: "customer data syncs impacted", detail: "Wells Fargo vendor platform" },
    { value: "6K+", label: "developer hours saved", detail: "Across tools and automation" },
    { value: "99.97", label: "XAT 2025 percentile", detail: "Out of 95K test takers" },
    { value: "85%", label: "adoption on journeys I designed", detail: "2 user journeys, 6 wireframes" },
  ],
  principles: [
    {
      title: "Start from the pain, not the feature",
      body: "Four user pain points became two journeys and six wireframes, and 85% of users adopted them. The feature list came last.",
    },
    {
      title: "Translate, don't relay",
      body: "My job between 40+ US and India stakeholders and a vendor was turning their input into 10 shippable features, not forwarding emails.",
    },
    {
      title: "Automate the boring, measure the rest",
      body: "If a team does it every week, it should be a button. That habit saved 800 dev-hours a month on codebase analysis alone.",
    },
    {
      title: "Prototype to persuade",
      body: "A clickable thing beats a 20-slide deck. I build the first version myself whenever I can.",
    },
  ],
  experience: [
    {
      company: "Pidilite Industries",
      title: "Summer Intern",
      period: "Summer 2026",
      location: "Mumbai",
      summary:
        "Summer internship on brand and growth strategy in the floor-cleaners category, with a final presentation to leadership.",
      tags: ["Brand", "Growth", "FMCG", "Strategy"],
      highlights: [
        "Worked on brand and growth for the floor-cleaners portfolio",
        "Presented the final recommendations in mid-term and final reviews with leadership",
      ],
    },
    {
      company: "Wells Fargo",
      title: "Software Engineer",
      period: "Aug 2023 – Jun 2025",
      summary:
        "Built and ran internal platforms across product, risk and optimisation. Fast-track promotion in a year, two Spotlight Awards, and a ₹9.6L team budget.",
      tags: ["Product", "React", "Spring Boot", "CI/CD", "Stakeholders"],
      highlights: [
        "Impacted 68M customer data syncs by processing 36K records/month through 7 UI screens for an external vendor",
        "Saved 4K hours by turning 40+ stakeholder inputs into 10 features for a third-party software integration",
        "Addressed 4 user pain points with 85% adoption by designing 2 user journeys and 6 wireframes",
        "Orchestrated 20 wireframes with 40+ US–India stakeholders and vendors to align tool vision",
        "99% uptime and 90% better scalability across 6 apps through secure cloud CI/CD and full SDLC automation",
        "Automated 90% of codebase analysis time, saving 800 dev-hours every month",
        "Led a 6-member team managing a ₹9L+ budget for 4 events with 480 participants",
      ],
      metrics: [
        { value: "1 yr", label: "to fast-track promotion" },
        { value: "2", label: "Spotlight Awards" },
        { value: "400+", label: "APIs supported" },
      ],
    },
    {
      company: "FlaskAI",
      title: "Founder's Office Intern",
      period: "2025",
      summary: "Worked with the CXOs on AI product roadmaps, user insights and hiring for an early-stage AI startup.",
      tags: ["AI Product", "Roadmap", "User Research", "Growth"],
      highlights: [
        "Designed 2 AI product roadmaps and 3 features with CXOs; 80% market fit for user onboarding",
        "Analysed 1K+ insights to resolve 25+ pain points, lifting user satisfaction 42% across 10 features",
        "Boosted outreach 35% and cut churn 15% by improving SEO for AI/ML recommendation engines",
        "Cut recruitment time 90% with an MVP talent-acquisition pipeline and hired 3 engineers",
      ],
    },
    {
      company: "Netlab India",
      title: "Backend Developer Intern",
      period: "2022",
      summary: "Built the backend of an enterprise portal in Python that turned Excel workflows into a reliable system.",
      tags: ["Python", "Pandas", "Automation"],
      highlights: [
        "Automated Excel-based workflows covering 90% of data needs",
        "Improved processing efficiency by 20% leading backend development",
      ],
    },
    {
      company: "Universidad de Ibagué, Colombia",
      title: "Feedback Software Developer (Remote)",
      period: "2021",
      summary: "Built automated feedback workflows for a multilingual faculty research project.",
      tags: ["Research", "Apps Script", "International"],
      highlights: [
        "Boosted accuracy by 30% and insights by 25% in multilingual research for 100 students",
        "Built 3 automated feedback workflows, speeding up processing by 50%",
      ],
    },
  ],
  caseStudies: [
    {
      slug: "vendor-platform",
      title: "A vendor platform that 68 million customer records pass through",
      org: "Wells Fargo",
      year: "2024",
      kind: "Platform · B2B",
      problem:
        "Customer data had to sync with an external vendor every month, and the process ran on manual steps and scattered tools. Errors were costly and nobody had the full picture.",
      approach:
        "I gathered input from 40+ stakeholders across the US and India, mapped the flow, and shipped 7 UI screens for the vendor workflow, prioritising the screens where errors started.",
      outcome:
        "36K records a month now flow through one interface, covering 68M customer data syncs. The integration work saved roughly 4,000 hours.",
      metrics: [
        { value: "68M", label: "data syncs" },
        { value: "36K", label: "records / month" },
        { value: "4K hrs", label: "saved" },
      ],
    },
    {
      slug: "user-journeys",
      title: "Two user journeys that 85% of users adopted",
      org: "Wells Fargo",
      year: "2024",
      kind: "UX · Internal tools",
      problem:
        "An internal tool had four recurring complaints. Users had built workarounds, and adoption of new releases stayed flat.",
      approach:
        "Instead of patching each complaint, I redesigned the flow around two core jobs-to-be-done: two strategic journeys and six wireframes, reviewed with users before writing code.",
      outcome: "All four pain points were addressed and 85% of users adopted the new journeys.",
      metrics: [
        { value: "4", label: "pain points solved" },
        { value: "6", label: "wireframes" },
        { value: "85%", label: "adoption" },
      ],
    },
    {
      slug: "ai-roadmap",
      title: "Turning 1,000 user insights into an AI roadmap",
      org: "FlaskAI · Founder's Office",
      year: "2025",
      kind: "AI · 0→1",
      problem:
        "An early-stage AI startup had plenty of feedback and no clear order of priorities. Onboarding was leaking users.",
      approach:
        "I clustered 1K+ insights into 25+ pain points, scored them with the CXOs, and turned the top ones into 2 roadmaps and 3 onboarding features. I also built an MVP hiring pipeline.",
      outcome: "80% market fit on onboarding, 42% higher satisfaction, 15% lower churn, and 90% faster hiring.",
      metrics: [
        { value: "+42%", label: "satisfaction" },
        { value: "−15%", label: "churn" },
        { value: "80%", label: "market fit" },
      ],
    },
    {
      slug: "codebase-analysis",
      title: "800 developer hours back every month",
      org: "Wells Fargo",
      year: "2023",
      kind: "Automation · DevEx",
      problem:
        "Planning work meant engineers manually analysing large codebases before every cycle, which was slow, repetitive and inconsistent.",
      approach:
        "I built a tool that automated the analysis and put the results into 8 UI/UX screens that 40 planners could use without an engineer.",
      outcome: "Analysis time fell by 90%, saving about 800 dev-hours every month.",
      metrics: [
        { value: "90%", label: "less analysis time" },
        { value: "800", label: "dev-hrs / month" },
        { value: "40", label: "users" },
      ],
    },
  ],
  builds: [
    {
      name: "Bhasadd",
      tagline: "India's first improv party card game",
      description:
        "Official website for an improv party card game: how to play, an online card generator, a gallery and reviews.",
      stack: ["React", "Vercel"],
      href: "https://www.bhasadd.in",
      year: "2026",
      category: "Consumer",
      featured: true,
    },
    {
      name: "XLRI Campus View",
      tagline: "The campus as an explorable 3D map",
      description:
        "An interactive 3D view of the XLRI campus with an admin side to manage places, backed by Supabase.",
      stack: ["Three.js", "Supabase", "JavaScript"],
      href: "https://xlri-campus-view.vercel.app",
      year: "2026",
      category: "Campus",
      featured: true,
    },
    {
      name: "Campus Quest",
      tagline: "Orientation, gamified",
      description:
        "An orientation quest for incoming students on a 3D campus map. Missions, progress and a leaderboard instead of a PDF handbook.",
      stack: ["JavaScript", "Supabase", "3D"],
      year: "2026",
      category: "Campus",
      featured: true,
    },
    {
      name: "Brain Tickle",
      tagline: "A daily quiz that refreshes itself",
      description:
        "Five questions a day plus 'today in history', with fresh content each week from a scheduled GitHub Action.",
      stack: ["TypeScript", "GitHub Actions"],
      href: "https://brain-tickle.vercel.app",
      year: "2026",
      category: "Consumer",
      featured: true,
    },
    {
      name: "Section Wars",
      tagline: "Live rankings for a marketing competition",
      description:
        "Website for MAXI Section Wars, XLRI's intra-college marketing competition: live rankings, schedule, gallery and rules.",
      stack: ["HTML", "JavaScript"],
      href: "https://section-wars-eight.vercel.app",
      year: "2025",
      category: "Campus",
    },
    {
      name: "Football Prediction League",
      tagline: "Predict, compete, gloat",
      description:
        "A score-prediction league for friends: groups, predictions and leaderboards, with a React frontend and a FastAPI backend.",
      stack: ["React", "FastAPI", "Python"],
      year: "2025",
      category: "Consumer",
    },
    {
      name: "JMAXI Ganpati Utsav",
      tagline: "An event in your pocket",
      description: "Event site for Ganpati Utsav 2026 at XLRI: schedule, aarti booklet, mandap guide and a mini game.",
      stack: ["React"],
      href: "https://ganpati-jmaxi.vercel.app",
      year: "2026",
      category: "Campus",
    },
    {
      name: "Photo Organizer",
      tagline: "Offline, private, smart",
      description: "Scans, understands and organises photos and videos offline, with a library page that works on its own.",
      stack: ["Python", "AI"],
      year: "2026",
      category: "Tools",
    },
    {
      name: "Vulnerability Manager",
      tagline: "Bugs, triaged automatically",
      description:
        "Internship project at Wells Fargo that automated vulnerability and bug management, raising productivity by 25%.",
      stack: ["React", "Django", "Celery"],
      year: "2023",
      category: "Enterprise",
    },
  ],
  leadership: [
    {
      role: "Junior Executive",
      org: "MAXI, XLRI",
      period: "2025 – 26",
      points: [
        "Selected 1 of 12 from 400 applicants; led a 15-member analytics team",
        "Handled 1M impressions, 12L+ annual website traffic and 92K social followers",
        "Organising MAXI Fair'26 (17K footfall in '25) to gather 3K insights for 7 companies",
      ],
    },
    {
      role: "National Secretary",
      org: "IAESTE India",
      period: "2021 – 22",
      points: [
        "Led a 10-member India delegation at an international conference with 80+ countries",
        "Negotiated 500+ student exchanges across 9 colleges, securing 250 international positions",
        "Directed operations for 200 volunteers with 9 national heads",
      ],
    },
    {
      role: "Data Analyst",
      org: "IAESTE Manipal",
      period: "2020 – 21",
      points: [
        "Cut 80% of manual processes with a 1-click solution; managed 1.5K user records",
        "Ran a 2-month web-dev bootcamp for 20 peers",
      ],
    },
  ],
  achievements: [
    { title: "99.97 percentile, XAT 2025", detail: "Out of 95,000 candidates", year: "2025", category: "Exams" },
    { title: "99.36 percentile, CAT'24 VARC", detail: "Out of 2.93 lakh candidates", year: "2024", category: "Exams" },
    { title: "Campus Winners, Asian Paints Cognoscenti (SCM)", detail: "Supply chain case competition", year: "2025", category: "Case comps" },
    { title: "National Semi-Finalists, Colgate-Palmolive Marketing", detail: "National marketing case competition", year: "2025", category: "Case comps" },
    { title: "2nd National Runners-Up, National Consulting Olympiad", detail: "Ranked among the top teams nationally", year: "2025", category: "Case comps" },
    { title: "Campus Finalist, Capgemini Reflexion", detail: "Top 10% nationwide of 2K+ applications", year: "2025", category: "Case comps" },
    { title: "Top 5%, Airtel iCreate 2025", detail: "Campus finalists among 270+ teams and 5,500+ registrations", year: "2025", category: "Case comps" },
    { title: "Fast-track promotion, Wells Fargo", detail: "Promoted within a year; 2 Spotlight Awards for Candor & Execution", year: "2024", category: "Work" },
    { title: "PPO, Wells Fargo", detail: "Pre-placement offer after the undergraduate internship", year: "2023", category: "Work" },
    { title: "9.06 CGPA, B.Tech CSE", detail: "MIT Manipal; 10/10 in the final semester", year: "2023", category: "Academics" },
    { title: "2nd nationally, Pen Express at IIM-B Unmaad'20", detail: "Writing competition", year: "2020", category: "Writing" },
    { title: "Best Writer, Newslanded", detail: "50+ tech articles, 100K+ views", year: "2020", category: "Writing" },
    { title: "Microsoft AZ-900 and AI-900", detail: "Azure Fundamentals and AI Fundamentals certifications", year: "2024", category: "Certifications" },
  ],
  education: [
    { degree: "MBA (Business Management)", school: "XLRI – Xavier School of Management, Jamshedpur", score: "Batch of 2025–27", period: "2025 – 27" },
    { degree: "B.Tech, Computer Science", school: "Manipal Institute of Technology", score: "9.06 / 10", period: "2019 – 23", note: "Minor in Big Data" },
    { degree: "Class XII", school: "Pace Junior Science College, Mumbai", score: "84%", period: "2019" },
    { degree: "Class X (ICSE)", school: "Ryan International School, Mumbai", score: "96.2% · Rank 2", period: "2017" },
  ],
  skills: [
    { group: "Product", items: ["Discovery & user research", "Roadmapping", "PRDs", "Wireframing (Figma)", "Prioritisation", "A/B thinking", "Stakeholder alignment"] },
    { group: "Business", items: ["Market sizing", "Go-to-market", "Brand strategy", "Consumer insights", "Case structuring"] },
    { group: "Tech", items: ["React / Next.js", "Spring Boot", "Python", "SQL", "CI/CD", "Cloud (Azure)", "APIs"] },
    { group: "Data & AI", items: ["Pandas", "Scikit-learn", "TensorFlow", "Dashboards", "LLM workflows"] },
  ],
  life: [
    { title: "Taekwondo black belt", detail: "Seven levels of training", emoji: "🥋" },
    { title: "Summited Kedarkantha", detail: "12,000 ft, 3 days, 20 km in the snow", emoji: "🏔️" },
    { title: "Writer", detail: "100K+ readers on tech writing", emoji: "✍️" },
    { title: "Volunteer", detail: "12 edu-social projects; peer support for 2,000+ students", emoji: "🌱" },
    { title: "Table tennis", detail: "Ranked 2 of 120 in the inter-school championship", emoji: "🏓" },
    { title: "Quizzer", detail: "1st of 120 at the iGenious quiz", emoji: "🧠" },
  ],
  quote: {
    text: "Have fun, make good networks, keep smiling.",
    by: "My personal operating system",
  },
};
