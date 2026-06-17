// ============================================
// ✏️  改這裡就好
// ============================================

export const config = {
  name:      "Michael Lai",
  role:      "DevOps Engineer",
  location:  "Austin, TX",
  email:     "michael.lai.eng@gmail.com",
  available: true,

  bio: "DevOps Engineer with 4 years of experience specializing in infrastructure automation, observability, and cloud-native technologies. Passionate about optimizing CI/CD pipelines, implementing comprehensive monitoring solutions, and ensuring high system availability.",

  links: {
    github:   "https://github.com/michael1018",
    linkedin: "https://linkedin.com/in/michael1018",
    resume:   "/Michael_Lai_resume_DevOps_.pdf", // 根據你目前的履歷檔名更新
  },

  skills: [
    { category: "Backend & Databases",        items: ["Python", "PostgreSQL", "Redis", "RabbitMQ", "FastAPI"] },
    { category: "Cloud & DevOps",        items: ["GCP", "AWS", "Terraform","Docker","Kubernetes"] },
    { category: "CI/CD & Automation:",   items: ["GitHub Actions", "Jenkins", "CloudWatch"] },
    { category: "Observability & Analytics:", items: ["Prometheus", "Grafana", "ELK Stack"] },

  ],

  experience: [
    {
      company:     "Taiwan Good Fortune Cloud Co., Ltd.",
      role:        "Team Lead / DevOps Engineer",
      period:      "June 2021 — Sept 2022",
      description: "Orchestrated 5+ CDN providers and migrated legacy logs to ELK & Grafana for real-time global traffic dashboards. Hardened system stability by implementing standardized CI/CD workflows, reducing deployment-related incidents by 40%. Led weekly technical sharing sessions and study groups to bridge the gap between Dev and Ops.",
    },
    {
      company:     "Taiwan Good Fortune Cloud Co., Ltd.",
      role:        "Full-stack Engineer",
      period:      "May 2019 — May 2021",
      description: "Automated CI/CD workflows with K8s/Docker resulting in an 80% efficiency gain, and built a Flask/Vue.js portal that saved 85% of manual task hours. Engineered a Kafka-based alerting system and RabbitMQ microservices, reducing MTTR by 70% and ensuring seamless asynchronous communication.",
    },
    {
      company:     "Cantron",
      role:        "Hardware & Automation Engineering Intern",
      period:      "May 2016 — Sep 201ˊ", // 請依據你實際的實習月份修改
      description: "Deployed an automated Arduino-based environmental monitoring system with sensors to track server room stability and catch anomalies proactively. Engineered automated data pipelines and barcode inspection systems using Excel VBA and C++ to optimize supply chain workflow efficiency. Diagnosed production circuit failures and collaborated with EU/US clients in Agile syncs to align technical specifications.",
    },
  ],

  education: [
    {
      school:      "The University of Texas at Austin",
      degree:      "M.S. in Electrical and Computer Engineering",
      period:      "Aug 2023 — May 2025",
      description: "Austin, TX",
    },
    {
      school:      "Fu Jen Catholic University",
      degree:      "B.S. in Physics",
      period:      "Sept 2013 — June 2017",
      description: "New Taipei City, Taiwan",
    },
  ],

  projects: [
    {
      name:        "OpsPilot",
      description: "A self-hosted infrastructure observability platform integrating ELK Stack for centralized log aggregation, Grafana dashboards for real-time traffic and resource metrics, and automated alerting pipelines — giving ops teams a single pane of glass across distributed services.",
      tags:        ["ELK Stack", "Grafana", "Prometheus", "Docker", "Self-hosted"],
      link:        "https://github.com/michael-lai-eng/OpsPilot",
    },
    {
      name:        "Stock Agent",
      description: "A Flask web app that uses Claude AI to generate comprehensive stock reports. Fetches live price data via yfinance, runs technical and fundamental analysis through an LLM pipeline, and renders interactive charts with peer comparison — results cached in Redis for one week.",
      tags:        ["Python", "Flask", "Claude AI", "yfinance", "Redis"],
      link:        "https://github.com/michael-lai-eng/stock-agent",
    },
    {
      name:        "LangGraph Research Agent",
      description: "A multi-step research agent built with LangGraph and FastAPI. Uses a stateful graph to orchestrate web search, summarization, and citation nodes — enabling automated deep-research workflows with a clean REST API interface.",
      tags:        ["LangGraph", "FastAPI", "Python", "AI Agent", "LLM"],
      link:        "https://github.com/michael-lai-eng/langgraph-research-agent",
    },
  ]
};
