"use client";
import { useState } from "react";
import Card from "./components/Card.jsx";
import Link from "next/link";

export default function Dashboard() {
const [jobs] = useState([
  { id:1,
    title: "Frontend Developer",
    description:
      "We are hiring a frontend developer with experience in React, Next.js, and Tailwind CSS.",
  },
  { id:2,
    title: "Backend Developer",
    description:
      "Looking for a backend developer skilled in Node.js, Express, PostgreSQL, and REST APIs.",
  },
  { id:3,
    title: "Full Stack Developer",
    description:
      "Seeking a full stack engineer who can work on both client and server-side applications.",
  },
  { id:4,
    title: "UI/UX Designer",
    description:
      "We need a designer who can deliver modern, clean, and user-friendly designs.",
  },
  { id:5,
    title: "Mobile App Developer",
    description:
      "Hiring a mobile developer with experience in React Native or Flutter.",
  },
  { id:6,
    title: "DevOps Engineer",
    description:
      "Looking for someone experienced in CI/CD pipelines, Docker, Kubernetes, and cloud platforms.",
  },
  { id:7,
    title: "Cloud Architect",
    description:
      "We need a cloud architect experienced with AWS, Azure, or GCP infrastructure.",
  },
  { id:8,
    title: "AI/ML Engineer",
    description:
      "Hiring an engineer skilled in machine learning, Python, TensorFlow, and data processing.",
  },
  { id:9,
    title: "Cybersecurity Analyst",
    description:
      "Seeking someone to manage security audits, threat detection, and vulnerability scans.",
  },
  { id:10,
    title: "Product Manager",
    description:
      "Looking for a PM who can manage features, roadmap planning, and team coordination.",
  },
  { id:11,
    title: "QA Automation Engineer",
    description:
      "Hiring a QA engineer with experience in automated testing tools like Selenium or Cypress.",
  },
  { id:12,
    title: "Data Analyst",
    description:
      "We need a data analyst skilled in SQL, Power BI, dashboards, and reporting.",
  },
]);

  return (
    <div className="min-h-screen p-6 bg-gray-200">
      <div
        className="
          grid 
          gap-8 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4
        "
      >
        {jobs.map((job, index) => (
          // <Link href="/example-project" key={index}>
          //   <Card 
          //   title={job.title}
          //   description={job.description}
          // /></Link>
          <Link
  href={{
    pathname: "/jobportal",
    query: {
      title: job.title,
      description: job.description
    }
  }}
  key={index}
>
  <Card 
    title={job.title}
    description={job.description}
  />
</Link>
        ))}
      </div>
    </div>
  );
}
