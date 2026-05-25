import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function RitmoaAppPage() {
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
        value: "React Native mobile app, backend API, authentication, database",
      },
      {
        label: "Industry",
        value: "Productivity, Personal development, Self-improvement",
      },
    ],
    [
      {
        label: "Duration",
        value: "8 weeks",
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
        desktopImage="/assets/our-projects/taskflow/hero-desktop.png"
        mobileImage="/assets/our-projects/taskflow/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="Ritmoa productivity and personal routine tracking app interface"
        title="A personal routine app designed to help users stay consistent"
        description="Ritmoa is a mobile productivity app that helps users organize daily activities, build routines, track completion, measure time-based goals, and stay consistent with the habits that matter most."
      />

      <SummarySection items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"
        paragraphs={[
          "Ritmoa solves the lack of organization and consistency that many people face when trying to complete activities, personal habits, or weekly goals.",
          "This problem affects students, freelancers, entrepreneurs, busy professionals, and anyone who wants to structure their days without using an overly complicated productivity app.",
          "Without a simple system, users can forget important activities, lose continuity, procrastinate, and feel like their personal goals are moving forward in a disorganized way.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"
        paragraphs={[
          "The main challenge is to create an app that feels simple, fast, and clear, while still supporting different types of goals such as check-based tasks, time-based goals, and open-ended time tracking.",
          "From a UX perspective, the app must show only the activities that matter for the current day, avoiding unnecessary noise while keeping the user motivated and focused.",
          "The most complex part is the tracking logic, because some activities are completed with a simple check, others require a specific amount of time, and others start from zero to accumulate progress throughout the month.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"
        paragraphs={[
          "Ritmoa is designed as a mobile productivity app where users can create activities, assign them to specific days, and automatically see what they need to complete each day.",
          "Users can define whether an activity has a specific schedule or not, and choose the type of goal they want to track: simple completion, required time, or accumulated time during the month.",
          "The main flow is simple: create an activity, select the active days, add an optional schedule, choose the goal type, view the daily list, complete tasks or start a timer, and review daily or monthly progress.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"
        paragraphs={[
          "The project is planned as a React Native mobile app built with Expo and TypeScript, using a clean component-based architecture for scalability and maintainability.",
          "The backend can be built with Node.js and Express, connected to a PostgreSQL database to store users, activities, schedules, timers, and progress history.",
          "The app can integrate Firebase Authentication, push notifications, analytics tools, and a future subscription structure for a Pro version with advanced productivity features.",
        ]}
      />

      <ProjectCtaBanner
        title="Looking to build a productivity app that helps users create better routines?"
        buttonTitle="Start your project"
        />

      <ContactSection />

      <Footer />
    </>
  );
}