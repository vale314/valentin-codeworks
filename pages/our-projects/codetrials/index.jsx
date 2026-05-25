import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function CodeTrialsApp() {
  const summaryItems = [
    [
      {
        label: "Client",
        value: "Personal project",
      },
      {
        label: "Country",
        value: "Global",
      },
    ],
    [
      {
        label: "Project scope and technology",
        value:
          "Web app, real-time coding battles, backend API, ranking system, online judge engine",
      },
      {
        label: "Industry",
        value: "EdTech, Software Development, Developer Training",
      },
    ],
    [
      {
        label: "Duration",
        value: "10–12 weeks",
      },
      {
        label: "Team composition",
        value: "1 Full-stack developer, 1 UI/UX designer",
      },
    ],
  ];

  return (
    <>
      <Menu />

      <ProjectHeroWide
        title="CodeTrials — Real-time coding battles for developers"
        description="A competitive web platform where developers solve programming challenges in real time, face opponents with similar skill levels, and improve through ranked technical battles, coding problems, and guided explanations."
        desktopImage="/assets/our-projects/codetrials/hero-desktop.png"
        mobileImage="/assets/our-projects/codetrials/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="CodeTrials real-time programming challenge platform interface"
      />

      <SummarySection title="Summary:" items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"

        image = "/assets/our-projects/codetrials/problem.jpg"
        imageAlt = "A sketch-style infographic illustrating the problem of isolated developer practice. It shows various developer profiles studying alone without time constraints, a frustrated programmer lacking performance measurements and feedback, and the negative consequences of this isolation, such as lost motivation, repeating simple problems, and fear of technical interviews."
        imageCaption = "The core problem CodeTrials addresses: the negative impact of passive, isolated programming practice that lacks structure, competition, and clear feedback."

        paragraphs={[
          "CodeTrials solves the lack of interactive, competitive, and structured practice for developers who want to improve their problem-solving skills. Many developers study algorithms, data structures, and technical concepts alone, without real pressure, ranking, feedback, or a clear way to measure their level against others.",
          "This problem affects programming students, self-taught developers, junior developers, competitive programming learners, and engineers preparing for technical interviews. It is especially useful for people who want to improve faster by competing against developers with a similar skill level.",
          "If this problem is not solved, developers may continue practicing in a passive or isolated way. They can lose motivation, repeat the same type of problems, struggle to know their real level, and avoid the pressure of solving problems under time constraints.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"

        image = "/assets/our-projects/codetrials/challenges.jpg"
        imageAlt =  "A sketch-style infographic detailing the engineering challenges of building CodeTrials. It illustrates three main technical hurdles: the matchmaking logic to pair developers of similar skill levels, the real-time battle system showing two programmers competing with challenge synchronization, and the challenge evaluation engine for validating code and updating rankings. It also highlights the need for a scalable backend to handle multiple active battles simultaneously."
        imageCaption = "The core engineering challenges of CodeTrials: building a fair matchmaking system, a synchronized real-time battle engine, and a scalable architecture to evaluate code instantly."

        paragraphs={[
          "The main challenge is creating a real-time competitive experience that feels fair, exciting, and technically valuable. The platform must match developers with opponents of a similar level, track their progress during each challenge, and make every battle feel balanced and useful.",
          "The project requires real-time communication, challenge synchronization, user ranking, live progress tracking, code submission handling, problem validation, matchmaking, and a strong user experience. It also needs a scalable backend capable of handling multiple active battles at the same time.",
          "The most difficult parts are the real-time battle system, the matchmaking logic, and the challenge evaluation engine. The platform must fairly compare users, detect progress, validate submitted solutions, and update rankings without making the experience feel slow or unfair.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"

        image = "/assets/our-projects/codetrials/proposed.jpg"
        imageAlt = "A sketch-style infographic illustrating the proposed solution for CodeTrials. It outlines the user flow from entering the platform to skill-based matchmaking, features a central real-time battle system where two developers compete 1-on-1, and highlights system tracking for submissions alongside key differentiators like guided explanations and a clear progression system."
        imageCaption = "CodeTrials' proposed solution: a real-time, 1-on-1 competitive coding platform featuring skill-based matchmaking, live progress tracking, and a structured progression system to accelerate developer improvement."

        paragraphs={[
          "CodeTrials is a real-time competitive coding web platform where developers can face each other in programming challenges, solve the same problem at the same time, track each other’s progress, and improve through ranked technical battles.",
          "A developer enters the platform, selects a category or ranked mode, and gets matched with another developer of a similar level. Both receive the same challenge and compete to solve it. The system tracks submissions, progress, attempts, and final results.",
          "Unlike traditional coding platforms where users mostly compete against themselves, CodeTrials creates a direct one-on-one experience. It combines real-time competition, skill-based matchmaking, challenge categories, guided explanations, and a clear progression system.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"
        
        image = "/assets/our-projects/codetrials/technologies.jpg"

        imageAlt = "A sketch-style infographic illustrating the technology stack for CodeTrials. It breaks down the architecture into system components like a real-time battle engine and online judge, platform technologies including Next.js, Node.js, WebSockets, Redis, and Docker, and data storage using PostgreSQL. It also highlights a secure code execution service, optional AI support, and admin panel functions."
        imageCaption =  "The CodeTrials technology stack: a scalable, secure, and real-time architecture utilizing modern web technologies and a secure code execution service to power competitive coding battles."

        paragraphs={[
          "The platform can be built with Next.js, React, TypeScript, Node.js or NestJS, PostgreSQL, Prisma, WebSockets, Redis, Docker, and a secure code execution service for validating submissions.",
          "The system includes a web application, backend API, real-time battle engine, ranking system, user dashboard, admin panel, and online judge service. PostgreSQL stores users, matches, submissions, rankings, categories, problems, and challenge history.",
          "External services may include authentication, analytics, email notifications, push notifications, and optional AI support for explanations, personalized practice paths, and problem drafting. The admin panel allows the team to manage problems, categories, difficulty levels, ranked seasons, and platform activity.",
        ]}
      />

      <ProjectCtaBanner
        title="Looking for a real-time coding platform to challenge and grow developers?"
        buttonTitle="Build your developer platform"
      />

      <ContactSection />
      <Footer />
    </>
  );
}