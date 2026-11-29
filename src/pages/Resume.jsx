import React from "react";
import { motion } from "framer-motion";
import "../CSS/Resume.css";

import githubLogo from '../../public/github.png'
import linkedinLogo from '../../public/linkedin.png'
import gmailLogo from '../../public/gmail.png'
import whatsappLogo from '../../public/whatsapp.png'
import instagramLogo from '../../public/insta.png'

// Updated Resume Google Drive Link
const resumeId = "1ZxjOFUUHrOn4Ti9wxmyv72FQJtus5Xz4";

const resumeView = `https://drive.google.com/file/d/${resumeId}/preview`;
const resumeDownload = `https://drive.google.com/uc?export=download&id=${resumeId}`;

const experience = [
  {
    role: "Data Analyst Intern",
    company: "AtliQ Technologies",
    date: "Oct 2026 – Nov 2026",
    location: "",
    tools: "Python, MySQL, Power BI",
    bullets: [
      "Cleaned and validated datasets using Python, preparing reliable, analysis-ready data for reporting and further analysis.",
      "Executed 8 MySQL queries and ad-hoc analysis to evaluate revenue, trip trends, city performance, and passenger behaviour.",
      "Developed the GoodCabs Power BI dashboard to present key transportation KPIs and business trends.",
    ],
  },
  {
    role: "MIS & Reporting Associate (Part-time)",
    company: "Vinod Electronics Store",
    date: "Mar 2026 – Sep 2026",
    location: "Etah, Uttar Pradesh",
    tools: "Advanced Excel",
    bullets: [
      "Maintained daily sales, billing, expense, and transaction records using Excel, ensuring accurate and organized business data.",
      "Consolidated monthly sales and expense data into reports to monitor business performance and operating costs.",
      "Tracked customer and inventory records in Excel to support stock monitoring and daily operational reporting.",
    ],
  },
];

const projects = [
  {
    title: "Retail Demand, Forecast & Inventory Analytics",
    tools: "Power BI · SQL · Python · AWS · dbt",
    bullets: [
      "Engineered an end-to-end analytics pipeline using AWS S3, Glue, Athena, Redshift and dbt, processing 73,100+ retail records into a 3-page Power BI dashboard.",
      "Measured forecast error at 6.09% WAPE and identified +3.71% overall forecast bias, revealing consistent demand overestimation across stores and products.",
      "Validated systematic over-forecasting through 5 SQL business analyses and Python statistical testing; found 66.74% of records over-forecasted and translated findings into inventory planning recommendations.",
    ],
    github:
      "https://github.com/00AbhiChaunhan00/Retail-Demand-Forecast-Performance-Inventory-Analytics",
    live:
      "https://app.powerbi.com/view?r=eyJrIjoiZGVmOTJmZDYtNWI1Ni00NjBiLWJiZjgtZjlhNDQ0MTAyMjdmIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
  },
  {
    title: "Customer Behavior & Revenue Analytics",
    tools: "Power BI · MySQL",
    bullets: [
      "Developed a 4-page Power BI customer analytics dashboard using MySQL, DAX, and RFM analysis to track revenue, customer value, retention, churn, and behavioral drivers.",
      "Segmented customers into 5 RFM groups, identifying ~45.5% revenue contribution from the top 20% of customers and ₹133.6M At-Risk revenue for retention prioritization.",
      "Completed 8 SQL business analyses covering revenue concentration, retention, churn, and customer behaviour, using AI-assisted analytical reasoning to refine findings and formulate retention and cross-sell recommendations.",
    ],
    github:
      "https://github.com/00AbhiChaunhan00/Customer-Behavior-Revenue-Analytics",
    live:
      "https://app.powerbi.com/view?r=eyJrIjoiZjQzOTkzNTMtZGJhNS00MzljLTg2NTItOGI0NmM2MzY0NGRlIiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
  },
  {
    title: "Business Performance & Decision Analytics",
    tools: "Power BI · SQL · n8n",
    bullets: [
      "Built an 8-page Power BI decision-support solution on 1M+ records, integrating Finance, Sales, Customer/Product, Supply Chain, Executive, Alerts and RCA views using SQL/MySQL, Power Query and DAX.",
      "Diagnosed $823.85M sales (+207.4% YoY) generating -$54.65M Net Profit, tracing loss drivers from region to product using RCA.",
      "Automated CSV-to-MySQL ingestion using n8n, with data validation, approvals, and exception alerts for business reporting.",
    ],
    github:
      "https://github.com/00AbhiChaunhan00/Business-Performance-Decision-Analytics",
    live:
      "https://app.powerbi.com/view?r=eyJrIjoiZTBjYTJiZmEtODg4NS00Y2Q5LTgxODgtMjZmYjhjZjVjMjA0IiwidCI6ImM2ZTU0OWIzLTVmNDUtNDAzMi1hYWU5LWQ0MjQ0ZGM1YjJjNCJ9",
    video: "https://lnkd.in/p/g39KAq7E",
  },
  {
    title: "NYC Taxi Revenue & Payment Behavior Analysis",
    tools: "Python · MySQL · Statistical Analysis",
    bullets: [
      "Analyzed 2.7M+ NYC taxi trips using Python, Pandas, NumPy, MySQL to identify fare and payment patterns; leveraged ChatGPT for SQL development and Python debugging.",
      "Applied 6 SQL analyses and Welch’s t-test, using data cleaning and hypothesis testing to identify a statistically significant $0.19 average fare difference between Cash and Credit Card trips.",
    ],
    github:
      "https://github.com/00AbhiChaunhan00/NYC-Taxi-Revenue-Payment-Behavior-Analysis",
  },
];

const skills = [
  {
    name: "SQL & Databases",
    detail:
      "MySQL, PostgreSQL, Joins, Aggregations, Subqueries, CTEs, Window Functions",
  },
  {
    name: "Microsoft Excel",
    detail:
      "Advanced Excel, Pivot Tables, XLOOKUP, VLOOKUP, Power Pivot",
  },
  {
    name: "Power BI & Business Intelligence",
    detail:
      "Dashboard Development, DAX, Data Modelling, KPI Reporting, Data Visualization",
  },
  {
    name: "Python & Data Analysis",
    detail:
      "Pandas, NumPy, Data Cleaning, Data Transformation, Exploratory Data Analysis (EDA)",
  },
  {
    name: "Cloud & Data Engineering",
    detail:
      "AWS S3, AWS Glue, Amazon Athena, Amazon Redshift, dbt, ETL Pipelines",
  },
  {
    name: "Business Analytics & Automation",
    detail:
      "MIS Reporting, Data Validation, AI-Assisted SQL & Python Development, n8n Workflow Automation",
  },
];

const quickLinks = [
  {
    img: githubLogo,
    title: 'GitHub',
    link: 'https://github.com/00AbhiChaunhan00'
  },
  {
    img: linkedinLogo,
    title: 'LinkedIn',
    link: 'https://www.linkedin.com/in/00abhichauhan00/'
  },
  {
    img: gmailLogo,
    title: 'Email',
    link: 'mailto:00abhichauhann00@gmail.com'
  },
  {
    img: whatsappLogo,
    title: 'WhatsApp',
    link: 'https://wa.me/917217645866'
  },
  {
    img: instagramLogo,
    title: 'Instagram',
    link: 'https://www.instagram.com/004bhichauhan00/'
  }
];

const certifications = [
  {
    title: "Data Analytics Bootcamp",
    org: "Codebasics",
    link: "https://codebasics.io/certificate/CB-BT-1-733458",
  },
  {
    title: "SQL Intermediate",
    org: "HackerRank",
    link: "https://www.hackerrank.com/certificates/b491e8c2dc7a?utm_medium=email&utm_source=mail_template_1393&utm_campaign=hrc_skills_certificate",
  },
  {
    title: "Power BI Data Analytics",
    org: "Codebasics",
    link: "https://codebasics.io/certificate/CB-49-733458",
  },
];

function SectionHeading({ children }) {
  return <h2 className="ar-section-title">{children}</h2>;
}

function ExternalLink({ href, children }) {
  if (!href || href === "your_kinof_link") return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} ↗
    </a>
  );
}

export default function Resume() {
  return (
    <section className="ar-page">
      <motion.div
        className="ar-card"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <header className="ar-header">
          <div>
            <h1 className="ar-title">
              <span aria-hidden="true">▤</span> Resume
            </h1>
            <p className="ar-subtitle">
              A quick glance at my journey.
            </p>
          </div>

          <a
            className="ar-download"
            href={resumeDownload}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">↓</span> Download Resume
          </a>
        </header>

        <div className="ar-profile">
          <div className="ar-profile-info">
            <h2>Abhishek Singh Chauhan</h2>
            <p className="ar-role">
              Entry-Level Data Analyst
            </p>
            <p className="ar-muted">New Delhi, India</p>

            <p className="ar-contact">
              <a href="mailto:00abhichauhann00@gmail.com">
                00abhichauhann00@gmail.com
              </a>

              <a href="tel:+917217645866">
                +91 7217645866
              </a>

              <a
                href="https://www.linkedin.com/in/00abhichauhan00/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile ↗
              </a>
            </p>
          </div>

          <div className="ar-summary">
            <strong>Professional Summary</strong>
            <p>
              Entry-level Data Analyst with hands-on experience gained
              through analytics internships, practical projects, and MIS
              reporting. Skilled in Advanced Excel, SQL, Power BI, Python,
              DAX, Power Query, and Power Pivot. Experienced in data
              cleaning, dashboard development, KPI reporting, AI-assisted
              data analytics, business analysis, and workflow automation
              to support data-driven business decisions.
            </p>
          </div>
        </div>

        <section className="ar-section">
          <SectionHeading>Analytics Experience</SectionHeading>

          {experience.map((job) => (
            <article className="ar-entry" key={job.role}>
              <div className="ar-entry-heading">
                <h3>
                  {job.role} <span>| {job.company}</span>
                </h3>

                <span className="ar-date">{job.date}</span>
              </div>

              {job.location && (
                <p className="ar-muted">{job.location}</p>
              )}

              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <p className="ar-tools">
                <strong>Tools used:</strong> {job.tools}
              </p>
            </article>
          ))}
        </section>

        <section className="ar-section">
          <SectionHeading>Education</SectionHeading>

          <article className="ar-entry">
            <div className="ar-entry-heading">
              <h3>
                Bachelor of Technology — Computer Science &amp; Engineering
              </h3>

              <span className="ar-date">
                Aug 2023 – Sep 2027
              </span>
            </div>

            <p className="ar-muted">
              Dr. A.P.J Abdul Kalam Technical University (AKTU)
            </p>
          </article>
        </section>

        <section className="ar-section">
          <SectionHeading>Projects</SectionHeading>

          {projects.map((project) => (
            <article className="ar-entry" key={project.title}>
              <h3>{project.title}</h3>

              <p className="ar-tools">{project.tools}</p>

              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="ar-project-links">
                <ExternalLink href={project.github}>
                  View Project
                </ExternalLink>

                <ExternalLink href={project.live}>
                  Live Dashboard
                </ExternalLink>

                <ExternalLink href={project.video}>
                  Video Presentation
                </ExternalLink>
              </div>
            </article>
          ))}
        </section>

        <section className="ar-section">
          <SectionHeading>Skills</SectionHeading>

          <dl className="ar-skills">
            {skills.map((skill) => (
              <div key={skill.name}>
                <dt>{skill.name}</dt>
                <dd>{skill.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ar-section">
          <SectionHeading>Certifications</SectionHeading>

          <ul className="ar-certifications">
            {certifications.map((certificate) => (
              <li key={certificate.title}>
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {certificate.title} ↗
                </a>

                <span> — {certificate.org}</span>
              </li>
            ))}
          </ul>
        </section>

        <motion.div className="quick-links">
          <div className="quick-links-list">
            {quickLinks.map((item, i) => (
              <motion.a
                key={i}
                href={item.link}
                title={item.title}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 250 }}
              >
                <motion.img
                  src={item.img}
                  alt={item.title}
                  whileHover={{
                    filter:
                      'drop-shadow(0 0 15px var(--accent)) brightness(1.2)'
                  }}
                  className="quick-link-img"
                />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="ar-pdf"
        >
          <iframe
            src={resumeView}
            title="Abhishek Singh Chauhan Resume"
            loading="lazy"
            style={{
              width: "100%",
              height: "650px",
              border: "none",
              background: "#111",
              display: "block",
            }}
          />

          <a
            className="ar-pdf-link"
            href={`https://drive.google.com/file/d/${resumeId}/view`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF in a new tab ↗
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
