import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function StockCorePage() {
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
          "Web system, mobile app, backend API, authentication, database, private client environment",
      },
      {
        label: "Industry",
        value: "Inventory Management",
      },
    ],
    [
      {
        label: "Duration",
        value: "12 weeks",
      },
      {
        label: "Team composition",
        value: "1 Full-stack developer",
      },
    ],
  ];

  return (
    <>
      <Menu />

      <ProjectHeroWide
        desktopImage="/assets/our-projects/stockcore/hero-desktop.png"
        mobileImage="/assets/our-projects/stockcore/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="StockCore lightweight inventory management dashboard"
        title="StockCore — Lightweight inventory control for small businesses"
        description="A simple inventory management system built for businesses that need to manage products, stock movements, and availability from both desktop and mobile without the complexity of a full ERP."
      />

      <SummarySection items={summaryItems} />

      <ProjectContentBlock
        title="Problem to solve:"

        image = "/assets/our-projects/stockcore/problem.jpg"
        imageAlt = "A sketch-style infographic illustrating the inventory management problem for small businesses. On the left, a frustrated business owner struggles with chaotic tracking methods like outdated Excel sheets, handwritten notes, and WhatsApp messages. The center lists affected businesses such as local stores and warehouses, while the right side highlights negative consequences like loss of visibility, overselling, overbuying, and wasting time checking stock manually."
        imageCaption = "The Stockcore problem statement: relying on outdated spreadsheets, handwritten notes, and disconnected tools leads to inventory chaos, stockouts, and poor decision-making for growing small businesses."

        paragraphs={[
          "Many small businesses still manage their inventory using Excel sheets, handwritten notes, WhatsApp messages, or disconnected tools that become hard to maintain as products, stock movements, and daily operations grow.",
          "This problem affects small businesses, local stores, warehouses, distributors, product-based businesses, mini storage operations, and teams that need a simple way to know what they have in stock without adopting a large and expensive ERP system.",
          "If the problem is not solved, businesses can lose visibility over their inventory, sell products that are already out of stock, overbuy items they do not need, lose time checking availability manually, and make decisions based on outdated or incomplete information.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"

        image = "/assets/our-projects/stockcore/challenges.jpg"
        imageAlt = "A sketch-style infographic outlining the engineering and UX challenges of Stockcore. The left side emphasizes maintaining simplicity and avoiding heavy ERP systems by focusing on quick product registration and easy stock updates. The center and right sections highlight technical requirements such as real-time stock control, secure authentication, multi-client data separation, low-stock alerts, and barcode workflows."
        imageCaption = "Stockcore's key challenges: delivering essential real-time inventory tools and secure multi-client data management while maintaining a simple, frictionless user experience that avoids heavy ERP complexity."

        paragraphs={[
          "The main challenge is keeping the system simple, fast, and easy to use without turning it into a heavy ERP. The platform must provide the essential tools for inventory control while avoiding unnecessary complexity for small business owners and employees.",
          "The project includes important UX, dashboard, performance, security, and data management challenges. The interface must allow users to register products quickly, update stock easily, search inventory without friction, and understand the status of their business at a glance.",
          "Technical challenges include real-time stock control, clear dashboards, user roles, secure authentication, product movement history, low-stock alerts, barcode-based workflows, mobile access, and a structure that keeps each client’s data organized and separated.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"
        
        image = "/assets/our-projects/stockcore/proposed.jpg"

        imageAlt = "A sketch-style infographic outlining the proposed solution for Stockcore. It displays a lightweight web and mobile app interface, illustrating simple user workflows like recording stock entries and exits. The graphic highlights essential tracking tools, barcode scanning, and low-stock alerts, while explicitly emphasizing that it is a practical inventory tool rather than a massive ERP."
        imageCaption = "The Stockcore proposed solution: a lightweight, practical web and mobile app designed for everyday inventory tracking, featuring simple workflows, barcode scanning, and low-stock alerts without the complexity of a massive ERP."

        paragraphs={[
          "StockCore is a lightweight web system and mobile app for managing products, categories, stock levels, inventory movements, and low-stock alerts from a simple dashboard.",
          "Users can log in, create products, register initial stock, update quantities, record product entries and exits, and review available inventory from either a computer or a mobile device. The system can also support barcode scanning or mobile scanning flows to make product registration and stock updates faster.",
          "StockCore is not designed to be a massive ERP. It is built for businesses that need a basic, practical, and fast inventory tool for everyday use. The goal is simple: help users know how much they have of each product, what is running low, and how stock changes over time.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"
        
        image = "/assets/our-projects/stockcore/technologies.jpg"
        imageAlt = "A sketch-style infographic showing the technology stack and system architecture for Stockcore. It details frontend technologies like Next.js, React, and TailwindCSS, alongside a Node.js backend and a MySQL or PostgreSQL database. It illustrates user workflows across web and mobile apps, secured by multi-client data separation, and highlights an MVP scope focused on core features with optional barcode scanner support, excluding complex payment integrations."
        imageCaption = "The Stockcore technology stack and architecture: a Next.js and Node.js platform designed for secure, multi-client inventory management, keeping the MVP focused on essential features without complex integrations."

        paragraphs={[
          "The project is planned with Next.js, React, Node.js, Express, MySQL or PostgreSQL, TailwindCSS, and a private backend API to manage products, users, roles, inventory movements, and client data.",
          "The system includes a web dashboard, a mobile app, authentication, database storage, and a simple client account structure. Each client can log in, manage their products, update stock, review history, and keep their inventory organized from their own environment.",
          "For the MVP, StockCore does not require payment systems or complex external integrations. The only possible external or device-related integration would be barcode scanner support, depending on the final implementation.",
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