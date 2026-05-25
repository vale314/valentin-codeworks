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
        value: "Mobile app, backend API, authentication system, database and future subscription structure",
      },
      {
        label: "Industry",
        value: "Productivity, Personal development, Self-improvement, Lifestyle tech",
      },
    ],
    [
      {
        label: "Team Composition",
        value: "1 Full-stack developer, 1 UI/UX designer",
      },
      {
        label: "Work duration",
        value: "8 weeks",
      },
    ],
  ];

  return (
    <main className="min-h-screen bg-[#021E3B] text-white overflow-x-hidden">
      <Menu />

      <ProjectHeroWide
        desktopImage="/assets/our-projects/ritmoa/hero-desktop.png"
        mobileImage="/assets/our-projects/ritmoa/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="Ritmoa productivity and personal routine tracking app interface"
        title="A personal routine app designed to help users stay consistent"
        description="Ritmoa is a mobile productivity app that helps users organize daily activities, build routines, track completion, measure time-based goals, and stay consistent with the habits that matter most."
      />

      <SummarySection title="Summary:" items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"
        paragraphs={[
          "Many people struggle to stay organized and consistent when trying to complete personal activities, habits, or weekly goals. Their routines often depend on memory, motivation, or scattered notes, which makes progress difficult to maintain.",
          "This problem affects students, freelancers, entrepreneurs, busy professionals, and users who want more structure in their daily lives without relying on a complicated productivity system.",
          "Without a clear routine tracker, users can forget important activities, lose continuity, procrastinate, and feel that their goals are moving forward in an inconsistent way. Ritmoa reduces that mental load by making each day easier to follow.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"
        paragraphs={[
          "The main challenge is to design a mobile app that feels simple, fast, and clear, while still being flexible enough to support different types of personal goals and daily activities.",
          "From a UX perspective, the app must show only the activities that are relevant for the current day without overwhelming the user. From a technical perspective, it needs to manage optional schedules, timers, monthly progress, recurring days, authentication, and data synchronization.",
          "One of the most complex parts is the progress tracking logic. Some activities are completed with a simple check, others require a specific time goal, and others start from zero and accumulate time throughout the month.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"
        paragraphs={[
          "Ritmoa is designed as a personal productivity mobile app where users can create activities, assign them to specific days, and automatically see what they need to complete each day.",
          "The user creates an activity, selects the days when it should appear, adds an optional schedule, and chooses the goal type: simple completion, a specific time target, or free accumulated time during the month.",
          "Unlike a basic to-do list, Ritmoa adapts to the way each activity should be measured. This makes it useful for simple habits, study routines, workouts, reading goals, deep work sessions, and personal practice.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"
        paragraphs={[
          "The mobile app is planned with React Native, Expo, TypeScript, and NativeWind to create a modern, responsive, and maintainable interface for iOS and Android.",
          "The backend will use Node.js, Express, and PostgreSQL to manage user data, activities, recurrence rules, timers, progress history, and future subscription-related features.",
          "The platform will also integrate Firebase Authentication, push notifications, analytics tools, and potentially calendar integrations in future versions. The MVP will include its own backend, database, user authentication, and a structure prepared for a future Pro plan.",
        ]}
      />

      <ProjectCtaBanner
        title="Looking to build a productivity app that helps users create better routines?"
        buttonTitle="Start your project"
      />

      <ContactSection />
      <Footer />
    </main>
  );
}