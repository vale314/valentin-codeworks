import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function NutriFrameAppPage() {
  const summaryItems = [
    [
      {
        label: "Client",
        value: "Personal project",
      },
      {
        label: "Country",
        value: "USA / Mexico",
      },
    ],
    [
      {
        label: "Project scope and technology",
        value:
          "Mobile app, AI image detection, nutrition tracking, backend API",
      },
      {
        label: "Industry",
        value: "Health, fitness and nutrition",
      },
    ],
    [
      {
        label: "Team Composition",
        value: "1 Full-stack developer, 1 UI/UX designer",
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
        desktopImage="/assets/our-projects/nutrifram/hero-desktop.png"
        mobileImage="/assets/our-projects/nutrifram/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="NutriFrame AI nutrition tracking mobile app interface"
        title="NutriFrame — AI-powered meal tracking through food image recognition"
        description="A mobile app concept designed to help users log meals, estimate calories, track macros, and understand their nutrition using AI-assisted image detection and convolutional neural networks."
      />

      <SummarySection title="Summary:" items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"

        image = "/assets/our-projects/nutrifram/problem.jpg"
        
        imageAlt = "A sketch-style infographic contrasting the slow, frustrating process of manual meal tracking on the left with the NutriFrame solution on the right. In the center, a smartphone uses AI-assisted food image detection and computer vision to scan a plate of food, automatically estimating nutrients, calories, and macros to help users easily track their fitness progress."
        imageCaption =  "How NutriFrame solves the manual tracking problem: replacing spreadsheets and generic notes with AI-assisted food image detection for fast, accurate daily nutrition logging."

        paragraphs={[
          "Many people want to improve their nutrition, lose fat, build muscle, or simply eat with more discipline, but they do not have a clear view of what they consume every day. Manual tracking can feel slow, repetitive, and difficult to maintain over time.",
          "This problem affects fitness users, busy professionals, beginners starting a diet, and anyone who wants to understand calories, macros, and eating habits without using complicated spreadsheets or generic notes. Without a simple system, progress becomes harder to measure and decisions are based on assumptions instead of real data.",
          "NutriFrame reduces the friction of daily meal logging by combining a clean mobile experience with AI-assisted food image detection. Instead of forcing users to manually enter every detail from scratch, the app uses computer vision and convolutional neural networks to support faster meal recognition and smarter nutrition estimates.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"

        image = "/assets/our-projects/nutrifram/challenges.jpg"
        imageAlt = "A sketch-style infographic outlining the engineering challenges of NutriFrame. It features a scale balancing a simple user experience with advanced AI features, a smartphone illustrating an AI flow where food image detection requires manual confirmation and editing, and a diagram of a scalable backend architecture highlighting secure image storage, user profiles, and privacy."
        imageCaption = "NutriFrame's main engineering challenges: balancing a simple UX with advanced AI recognition, designing an editable feedback loop for accurate tracking, and building a secure, scalable architecture."

        paragraphs={[
          "One of the main challenges is making nutrition tracking feel fast, accurate, and easy enough to use every day. The app must balance a simple user experience with advanced AI features such as food image analysis, macro estimation, and visual meal recognition.",
          "From a technical perspective, the hardest part is designing an AI-assisted flow that can analyze meal photos, detect possible food items, and provide useful nutrition suggestions without pretending to be perfectly automatic. The system needs manual confirmation, editable results, and a clean feedback loop to improve accuracy.",
          "Another important challenge is creating a scalable architecture for user profiles, meal history, progress summaries, image storage, and backend nutrition data. Performance, privacy, authentication, and secure handling of food images are also key parts of the project experience.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"

        image = "/assets/our-projects/nutrifram/proposed.jpg"
        imageAlt = "A sketch-style infographic illustrating the proposed solution for NutriFrame. It features a guided meal logging flow on the left, a central smartphone using AI and convolutional neural networks to detect food and allow user confirmation, and a section on the right highlighting manual control, daily macro summaries, and weekly progress charts."
        imageCaption = "NutriFrame's proposed solution: combining AI-assisted food image detection with manual control, daily summaries, and clear progress tracking to guide users toward better nutritional habits."

        paragraphs={[
          "NutriFrame is designed as a mobile nutrition tracking app where users can register meals manually or upload food photos for AI-assisted analysis. The app helps estimate calories, proteins, carbohydrates, and fats while keeping the interface clean and focused on daily consistency.",
          "The main flow starts with the user creating a profile, defining a nutrition goal, and logging meals throughout the day. When a meal image is uploaded, the AI model analyzes the photo using computer vision techniques and convolutional neural networks, then suggests possible foods and nutrition values that the user can confirm or adjust.",
          "The value of the solution is not only automation, but better guidance. NutriFrame combines AI-powered image detection, manual control, saved meals, daily macro summaries, and weekly progress insights to help users understand their habits and make better decisions without feeling overwhelmed.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"

        image = "/assets/our-projects/nutrifram/technologies.jpg"
        imageAlt = "A sketch-style infographic illustrating the technology stack for NutriFrame. It features a smartphone representing the React Native and TypeScript frontend, a backend architecture with Node.js, PostgreSQL, and secure cloud storage, and an AI layer depicting neural networks for food image detection and macro suggestions."
        imageCaption = "NutriFrame's technology stack: a cross-platform React Native app powered by a Node.js backend and advanced computer vision models for AI-assisted meal logging."

        paragraphs={[
          "The mobile app is planned with React Native and TypeScript to create a clean cross-platform experience for iOS and Android. The interface focuses on fast meal logging, photo uploads, nutrition summaries, progress cards, and a simple dashboard for daily calorie and macro tracking.",
          "The backend can be built with Node.js, Express, PostgreSQL, JWT authentication, and a REST API to manage users, meals, nutrition records, image metadata, and progress history. Cloud storage would be used to securely handle uploaded food images and keep the app scalable as the user base grows.",
          "For the AI layer, the project includes food image detection supported by convolutional neural networks and computer vision models. The AI system would assist with meal recognition, calorie estimation, and macro suggestions, while keeping the user in control through editable results and manual confirmation.",
        ]}
      />

      <ProjectCtaBanner
        title="Want to build a smarter AI nutrition tracking app?"
        buttonTitle="Start your project"
      />

      <ContactSection />
      <Footer />
    </main>
  );
}