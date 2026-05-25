import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function BudgelaPage() {
  const summaryItems = [
    [
      {
        label: "Client",
        value: "Anonymous",
      },
      {
        label: "Country",
        value: "USA",
      },
    ],
    [
      {
        label: "Project scope and technology",
        value:
          "Mobile app, backend API, database, authentication, financial dashboard",
      },
      {
        label: "Industry",
        value: "Personal Finance",
      },
    ],
    [
      {
        label: "Team Composition",
        value: "1 Full-stack developer",
      },
      {
        label: "Work duration",
        value: "8–10 weeks",
      },
    ],
  ];

  return (
    <main className="min-h-screen bg-[#021E3B] text-white overflow-x-hidden">
      <Menu />

      <ProjectHeroWide
        desktopImage="/assets/our-projects/budgela/hero-desktop.png"
        mobileImage="/assets/our-projects/budgela/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="Budgela personal finance app interface"
        title="Budgela — Personal finance tracking made simple"
        description="A clean mobile app designed to help users track income, expenses, budgets, investments, and financial habits from one organized place."
      />

      <SummarySection title="Summary:" items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"

        image="/assets/our-projects/budgela/problem1.jpg"
        imageAlt= "A side-by-side sketch illustration comparing a stressed person surrounded by messy paperwork and financial confusion on the left, with the same person calmly managing their money using the Budgela mobile app on the right."
        imageCaption= "The transition from financial confusion to control, highlighting how Budgela simplifies personal financial management."
        
        paragraphs={[
          "Many people lose control of their personal finances because they do not have a clear view of where their money goes every month. Income, daily expenses, fixed payments, variable spending, and small purchases are often managed separately or not tracked at all.",

          "Budgela is designed for everyday users who want a simple way to understand their financial behavior without using complex spreadsheets or advanced accounting tools. The main goal is to make personal finance easier to manage, especially for people who only need clarity, organization, and quick tracking.",

          "Without a clear system, users can overspend, forget recurring expenses, underestimate variable costs, or fail to understand how much money is actually available. Budgela reduces the stress of not knowing where money is going and helps users make better day-to-day decisions.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"

        image="/assets/our-projects/budgela/challenges.jpg"
        imageAlt = "Conceptual sketch showing a puzzle where security pieces with a padlock, a clean financial chart, and a minimalist user interface fit together to represent the balance between design simplicity, calculation accuracy, and data protection."
        imageCaption = "Budgela's main challenges: balancing a simple user experience with robust financial logic, dynamic filters, and a secure mobile authentication flow."

        paragraphs={[
          "The main challenge is creating a financial experience that feels simple but still provides enough structure to be useful. The app needs to support income, expenses, budgets, categories, reports, investments, and history without making the interface feel heavy or difficult to use.",

          "Another important challenge is building accurate financial calculations and filters. Users need to review their information by date, category, income source, expense type, weekly reports, monthly reports, and overall balance, so the data model must stay clean and flexible from the beginning.",

          "Security and privacy are also important because the app manages personal financial information. The authentication flow must be simple for mobile users, including a four-digit PIN experience, while still keeping each user’s data protected and separated inside the backend.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"

        image="/assets/our-projects/budgela/proposed.jpg"
        imageAlt= "A sketch-style infographic outlining the proposed solution for Budgela. It features three main sections: an onboarding flow asking simple financial questions to build context, a step-by-step daily user flow for manual tracking without bank connections, and a clean mobile dashboard displaying charts, budgets, history, and exportable data."
        imageCaption= "Budgela's proposed solution: a mobile-first, manual entry financial system focused on simple onboarding, organized daily tracking, and clear visual reports."


        paragraphs={[
          "Budgela is a mobile-first personal finance app that allows users to register income, expenses, budgets, categories, investments, and financial movements manually. Instead of connecting to banks, the app focuses on fast user input, clear organization, and a clean dashboard for daily use.",

          "The onboarding flow asks the user simple questions about their financial situation, such as income sources, fixed expenses, variable expenses, payment dates, investments, and recurring financial habits. This gives the app enough context to build a useful starting point without overwhelming the user.",

          "The main user flow is simple: the user creates an account, sets up their income and expenses, creates custom categories, records daily transactions, and reviews their weekly or monthly financial reports. From there, Budgela shows charts, balances, budgets, history, and exportable data in a clear visual format.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"

        image="/assets/our-projects/budgela/technologies.jpg"
        imageAlt= "A sketch-style infographic illustrating the technology stack for the Budgela app. It displays a layered architecture: a mobile frontend using React Native or React with charting libraries, a backend layer featuring Node.js with secure account access and a 4-digit PIN flow, and a database layer using PostgreSQL and Prisma. An icon emphasizes the MVP focus on manual control without external banking APIs."
        imageCaption= "Budgela's technology stack: a secure, independent architecture utilizing React, Node.js, and PostgreSQL to deliver a fast and private manual financial tracking experience."

        paragraphs={[
          "The project is built as a mobile app supported by a real backend, database, and authentication system. The frontend can be developed with React Native or a mobile-first React interface, keeping the user experience fast, clean, and focused on simple financial tracking.",

          "The backend uses Node.js with a structured API, PostgreSQL as the main database, and Prisma for database modeling. Authentication includes account access and a simple four-digit PIN flow for quick mobile access, while user financial records remain private and linked only to the authenticated account.",

          "The dashboard and reports use Recharts or a similar charting library to display balances, categories, budgets, income, expenses, and trends. No external banking APIs are required for the MVP, which keeps the product easier to build, easier to test, and more focused on manual financial control.",
        ]}
      />

      <ProjectCtaBanner title="Start your project" buttonTitle="Start your project" />

      <ContactSection />
      <Footer />
    </main>
  );
}