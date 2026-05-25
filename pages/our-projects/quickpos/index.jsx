import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Menu from "@/components/menu";
import ProjectContentBlock from "@/components/our-projects/single-project/ProjectContentBlock";
import ProjectCtaBanner from "@/components/our-projects/single-project/ProjectCtaBanner";
import ProjectHeroWide from "@/components/our-projects/single-project/ProjectHeroWide";
import SummarySection from "@/components/our-projects/single-project/SummarySection";

export default function QuickposAppWordpressPage() {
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
        value: "React Native app, WooCommerce REST API integration",
      },
      {
        label: "Industry",
        value: "E-commerce, Retail POS",
      },
    ],
    [
      {
        label: "Team Composition",
        value: "1 mobile app developer",
      },
      {
        label: "Work duration",
        value: "3 months",
      },
    ],
  ];

  return (
    <main className="min-h-screen bg-[#021E3B] text-white overflow-x-hidden">
      <Menu />
      <ProjectHeroWide
        desktopImage="/assets/our-projects/quickpos-app-wordpress/hero-desktop.png"
        mobileImage="/assets/our-projects/quickpos-app-wordpress/hero-mobile.png"
        backgroundImage="/assets/background.jpg"
        imageAlt="QuickPOS App WordPress project hero image"
        title="QuickPOS App WordPress"
        description="A portable point-of-sale app connected to WooCommerce, designed to centralize local sales, inventory, tickets and store operations in one simple workflow."
      />

      <SummarySection
        title="Summary:"
        items={summaryItems}
      />

      <ProjectContentBlock
        title="Problem to solve:"

        image = "/assets/our-projects/nutrifram/problem.jpg"
        imageAlt = "A sketch-style infographic illustrating the inventory management problem for medium-sized businesses. It shows the disconnect between local store sales and WooCommerce online sales, featuring a confused store manager in the center. The right side highlights negative consequences such as stock errors, duplicated manual work, and loss of inventory control."
        imageCaption = "The disconnected inventory problem: managing WooCommerce and physical store sales separately leads to stock errors, duplicated work, and a loss of control over inventory."

        paragraphs={[
          "Many medium-sized businesses use WooCommerce for online sales, but still manage their local store sales separately from their website inventory.",
          "This creates stock errors, duplicated work and situations where products are sold in-store even when the online inventory is no longer accurate.",
          "Without a connected POS workflow, store owners risk selling unavailable products, losing control of inventory and spending extra time updating orders manually.",
        ]}
      />

      <ProjectContentBlock
        title="Challenges:"

        image = "/assets/our-projects/nutrifram/challenges.jpg"
        imageAlt = "A sketch-style infographic outlining the engineering challenges of a WooCommerce POS app. It illustrates a fast mobile sales experience connecting directly to an existing WooCommerce store via API to read products, check stock, and create orders without unnecessary infrastructure. A separate section details a secure license validation server used to activate, block, or cancel client access."
        imageCaption = "The main challenges of the WooCommerce POS project: building a fast, direct API connection for seamless inventory synchronization and implementing a secure license validation system."

        paragraphs={[
          "The main challenge is connecting a simple mobile sales experience with an existing WooCommerce store without adding unnecessary infrastructure.",
          "The app needs to read products, check stock, create orders and update inventory through the WooCommerce API while keeping the workflow fast and easy to use.",
          "Another key challenge is protecting access to the app through a license validation system that can activate, block or cancel clients when needed.",
        ]}
      />

      <ProjectContentBlock
        title="Proposed solution:"

        image = "/assets/our-projects/nutrifram/proposed.jpg"
        imageAlt = "A sketch-style infographic illustrating the QuickPOS mobile solution. It displays a step-by-step workflow on a mobile device, including searching products, scanning barcodes, selecting payment methods, and generating digital tickets. Arrows connect these mobile actions directly to a WooCommerce database, establishing it as the single unified source for products, inventory, orders, and sales history."
        imageCaption = "The QuickPOS proposed solution: a mobile point-of-sale app that acts as a portable terminal, syncing directly with WooCommerce to centralize all inventory and sales data."

        paragraphs={[
          "QuickPOS is being designed as a mobile point-of-sale app that works like a portable terminal connected directly to a WooCommerce store.",
          "The admin can search products, scan barcodes, register quick sales, select the payment method used and generate a ticket to share with the customer.",
          "Each sale is registered inside WooCommerce, allowing the online store to remain the main source for products, inventory, orders and sales history.",
        ]}
      />

      <ProjectContentBlock
        title="Technologies used:"
        
        image = "/assets/our-projects/nutrifram/technologies.jpg"
        imageAlt = "A sketch-style infographic displaying the technology stack for QuickPOS. It shows a mobile device representing a React Native app connecting directly to a WooCommerce store via the WooCommerce REST API to retrieve products, validate stock, and create orders. On the right, a license validation server is shown verifying client keys and protecting app usage to prepare for a future SaaS model."
        imageCaption = "The QuickPOS technology stack: a fast React Native mobile app utilizing the WooCommerce REST API for direct inventory synchronization, backed by a secure license validation server."

        paragraphs={[
          "The app is planned to be built with React Native, focused on creating a fast mobile experience for store admins who need to sell from their phone.",
          "WooCommerce REST API will be used to connect with the client store, retrieve products, validate stock, create orders and synchronize inventory changes.",
          "A small license validation server will be used to verify each client key, protect app usage and keep the project ready for a future SaaS model.",
        ]}
      />

      <ProjectCtaBanner
        title="Looking for a mobile POS solution connected to your WooCommerce store?"
        buttonTitle="Build Your WooCommerce POS App"
      />

      <ContactSection />
      <Footer />
    </main>
  );
}