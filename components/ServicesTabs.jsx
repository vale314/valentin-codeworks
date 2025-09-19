import { useState } from "react";

const services = [
  {
    id: "tab1",
    number: "01",
    title: "Design & Animation",
    items: [
      "Branding",
      "Rebranding",
      "Logo Design",
      "Brand Guidelines",
      "Wireframing",
      "User Research & Testing",
      "Rapid prototyping",
      "UX/UI Design",
      "Modern Animated Experiences",
    ],
    description:
      "We design brand identities that inspire trust and connection — perfect for creating something new or refreshing what already exists.",
    link: "#",
  },
  {
    id: "tab2",
    number: "02",
    title: "Web Development",
    items: [
      "Landing Page Development",
      "E-commerce Web Development",
      "Frontend Development",
      "Back-End Development",
      "Full-Stack Development",
      "CMS Development",
      "API Development & Integration",
    ],
    description:
      "We craft web experiences that are distinctive, scalable, and tailored to your business.",
    link: "#",
  },
  {
    id: "tab3",
    number: "03",
    title: "Custom Software Development",
    items: [
      "SaaS Development",
      "Custom Software Development",
      "CRM Development",
      "MVP Development",
      "API Development & Integration",
      "ERP Software",
    ],
    description:
      "Our software solutions are crafted to fit your business perfectly, integrating smoothly and evolving with your growth.",
    link: "#",
  },
  {
    id: "tab4",
    number: "04",
    title: "Mobile Development",
    items: ["Hybrid App Development", "PWA Development"],
    description:
      "We create mobile apps designed to engage your customers and grow your business — from concept to launch, we handle it all.",
    link: "#",
  },
  {
    id: "tab5",
    number: "05",
    title: "Maintenance & Support",
    items: [
      "Performance Optimization",
      "Software & System Updates",
      "Database Management",
      "Third-Party Integration Support",
    ],
    description:
      "We deliver continuous support to ensure your systems run seamlessly. Leave the tech to us and focus on scaling your business.",
    link: "#",
  },
  // Puedes seguir agregando más objetos como "tab3", "tab4", etc...
];

export default function ServicesTabs() {
  const [activeTab, setActiveTab] = useState("tab1");

  return (
    <section
      className="tab_section my-24"
      style={{ paddingLeft: "3%", paddingRight: "3%" }}
    >
      <div className="wrapper flex flex-col md:flex-row gap-8">
        <div className="tabtitle w-full md:w-1/2">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`tablink cursor-pointer mb-6 pl-12 relative ${
                activeTab === service.id ? "active" : ""
              }`}
            >
              <span className="number absolute left-0 top-0 font-black text-3xl text-gray-300">
                {service.number}
              </span>
              <h2 className="text-2xl text-[32px] font-bold transition-colors duration-200 hover:text-indigo-500">
                {service.title}
              </h2>
              <div
                className={`text mt-3 transition-all duration-500 overflow-hidden ${
                  activeTab === service.id ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <div className="flex flex-wrap gap-3 mt-2">
                  {service.items.map((item, i) => (
                    <span
                      key={i}
                      className="bg-indigo-50 text-gray-800 text-sm font-medium px-4 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-gray-600">{service.description}</p>
                {/* <a
                  href={service.link}
                  className="inline-block mt-4 font-semibold"
                >
                  Learn More
                </a> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
