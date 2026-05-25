// components/ProjectsSection.jsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const FILTERS = ["All", "Branding & Web design", "E - Commerce", "Mobile app", "Web App"];

const PROJECTS = [
  {
    slug: "budgela",
    title: "Budgela",
    type: "Mobile app",
    img: "/assets/ourworkdev01.jpg",
    desc: "A clean personal finance mobile app designed to help users track income, expenses, budgets, investments, and spending habits through a simple dashboard, custom categories, visual reports, and manual transaction management.",
    liveText: "View Project",
  },
  {
    slug: "codetrials",
    title: "CodeTrials",
    type: "Web App",
    img: "/assets/ourworkdev02.jpg",
    desc: "A real-time competitive coding platform where developers solve programming challenges against opponents with similar skill levels, track live progress, submit solutions through an online judge, climb ranked levels, and improve through guided explanations and technical battle history.",
    liveText: "View Project",
  },
  {
    slug: "stockcore",
    title: "StockCore",
    type: "Mobile app",
    img: "/assets/ourworkdev06.jpg",
    desc: "A lightweight inventory management system designed for small businesses to manage products, stock levels, entries, exits, low-stock alerts, barcode scanning, movement history, and real-time inventory updates from both desktop and mobile without the complexity of a full ERP.",
    liveText: "View Project",
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    type: "Mobile app",
    img: "/assets/ourworkdev07.jpg",
    desc: "A personal productivity and routine tracking mobile app designed to help users organize daily activities, schedule tasks by specific days, track simple check-based goals, measure timed tasks with built-in timers, accumulate monthly progress, and stay consistent with the routines that matter most.",
    liveText: "View Project",
  },
  {
    slug: "glamur",
    title: "Glamur",
    type: "Mobile App",
    img: "/assets/ourwork11.jpg",
    desc: "An innovative e-commerce app by Valentin CodeWorks LLC, featuring proprietary AI clothing recognition (CNN) and built with React Native to deliver a smart and scalable shopping experience.",
    liveText: "View Project",
  },
  {
    slug: "nutrifram",
    title: "NutriFram",
    type: "Mobile app",
    img: "/assets/ourworkdev03.jpg",
    desc: "An AI-powered nutrition tracking mobile app that helps users log meals, estimate calories, track macros, and analyze eating habits through food image recognition, convolutional neural networks, smart meal summaries, progress insights, and editable nutrition suggestions.",
    liveText: "View Project",
  },
  {
    slug: "",
    title: "Dr Reilly",
    type: "Branding & Web design",
    img: "/assets/ourwork1.jpg",
    desc: "A fully responsive website crafted to maximize digital marketing impact, featuring advanced SEO optimization for top Google rankings, a modern and engaging design, and tailored content for the health, wellness, and nutrition industry.",
  },
  {
    slug: "quickpos",
    title: "QuickPOS",
    type: "Mobile app",
    img: "/assets/ourworkdev04.jpg",
    desc: "A portable point-of-sale mobile app connected to WooCommerce that helps businesses register local sales, scan barcodes, check real-time stock, generate tickets, select payment methods, and automatically synchronize orders and inventory with their online store.",
    liveText: "View Project",
  },
  {
    slug: "ritmoa",
    title: "Ritmoa",
    type: "Mobile app",
    img: "/assets/ourworkdev05.jpg",
    desc: "A personal routine and habit tracking mobile app that helps users organize daily activities, build consistent routines, track completion, measure time-based goals, monitor weekly progress, use focus timers, and stay disciplined with the habits that matter most.",
    liveText: "View Project",
  },
  {
    slug: "hf-abogados",
    title: "HF ABOGADOS",
    type: "Web design & Marketing",
    img: "/assets/ourwork2.jpg",
    desc: "A professional website for a legal firm designed to convey trust, authority, and expertise. It features a refined visual identity, responsive design, strategic SEO for higher search engine visibility, and an elegant user experience tailored to connect with clients seeking legal services.",
    liveUrl: "https://mediumorchid-beaver-801733.hostingersite.com/",
    liveText: "View Live Project",
  },
  {
    slug: "punto-capillare",
    title: "Punto Capillare",
    type: "E - Commerce",
    img: "/assets/ourwork3.jpg",
    desc: "A fully responsive e-commerce platform dedicated to hair products, including high-quality hair prostheses and accessories. Featuring user account management, secure credit card payment integration, and nationwide shipping, the site is designed to provide customers with a seamless shopping experience, optimized performance, and strong digital presence.",
  },
  {
    slug: "molli's-accesorios",
    title: "Molli's Accesorios",
    type: "E - Commerce",
    img: "/assets/ourwork4.jpg",
    desc: "A modern e-commerce platform specializing in clothing and accessories, designed for a smooth and responsive shopping experience. Integrated with secure online payments, user account management, and nationwide shipping, the store is complemented by strategic digital marketing and SEO campaigns on Google and Facebook to maximize visibility and drive sales.",
    liveUrl: "https://mollisaccesorios.com",
    liveText: "View Live Project",
  },
  {
    slug: "b-master",
    title: "B Master",
    type: "E - Commerce",
    img: "/assets/ourwork5.jpg",
    desc: "A global e-commerce platform built under Valentin CodeWorks LLC, showcasing B-MASTER, a premium and fully trademarked protein brand. Designed for maximum digital impact, the platform integrates advanced marketing strategies, worldwide shipping, secure payments, and responsive design. As the flagship product, B-MASTER embodies innovation, quality, and a powerful brand presence, positioning itself as a leader in the sports nutrition market.",
    liveUrl: "http://b-master.com.mx",
    liveText: "View Live Project",
  },
  {
    slug: "vital-cuidados",
    title: "Vital Cuidados",
    type: "Branding & Web design",
    img: "/assets/ourwork6.jpg",
    desc: "Branding and web platform for Vital Cuidados, offering specialized elderly home-care and nursing services. Features include easy appointment scheduling, direct communication, and SEO-optimized design, supported by targeted digital marketing to reach families in need of trusted in-home care.",
    liveUrl: "https://vitalcuidados.online",
    liveText: "View Live Project",
  },
  {
    slug: "mariachi-nungaray",
    title: "Mariachi Los Nungaray",
    type: "Branding & Web design",
    img: "/assets/ourwork7.jpg",
    desc: "Branding, website development, and full digital marketing for Mariachi Nungaray, a highly recognized and successful music group in Guadalajara. The platform is designed for event booking, showcasing their performances, and leveraging SEO and social media campaigns to maximize reach and engagement.",
    liveUrl: "https://mariachilosnungaray.com",
    liveText: "View Live Project",
  },
  {
    slug: "orthopedics-and-traumatology",
    title: "Orthopedics And Traumatology",
    type: "Branding & Web design",
    img: "/assets/ourwork8.jpg",
    desc: "Branding, responsive web design, and effective digital marketing for an Orthopedics and Traumatology clinic. The platform offers a seamless user experience for booking appointments, showcasing medical services, and attracting new patients through optimized online campaigns.",
    liveUrl: "https://traumatologiagdl.xyz",
    liveText: "View Live Project",
  },
  {
    slug: "mariachi-tapatrio",
    title: "Mariachi Tapatrio",
    type: "Branding & Web design",
    img: "/assets/ourwork9.jpg",
    desc: "One of our flagship digital marketing projects, where we developed an attractive, functional, and fully optimized website. Thanks to our comprehensive strategy, Mariachi Tapatrío has achieved outstanding results and a strong online presence.",
    liveUrl: "https://lightseagreen-goshawk-735702.hostingersite.com",
    liveText: "View Live Project",
  },
  {
    slug: "",
    title: "Dr. Carlos",
    type: "Branding & Web design",
    img: "/assets/ourwork10.jpg",
    desc: "A beautifully designed and highly functional website that reflects professionalism and trust. This project stands out for its clean interface, intuitive navigation, and effective presentation of medical services, delivering an excellent user experience.",
  },

  {
    slug: "",
    title: "B-Master Gym System",
    type: "Management Software",
    img: "/assets/ourwork12.jpg",
    desc: "A comprehensive gym management platform developed in Java using Spring Boot and JavaFX, designed to streamline membership control, sales tracking, and overall business operations with efficiency and scalability.",
  },
  {
    slug: "",
    title: "URDI Medical Center",
    type: "Branding & Web design",
    img: "/assets/ourwork13.jpg",
    desc: "A modern healthcare website designed to strengthen online visibility through responsive design, intuitive navigation, SEO optimization, and a professional user experience tailored for rehabilitation and wellness services.",
  },
  {
    slug: "esto-es-jalisco",
    title: "Esto Es Jalisco",
    type: "Branding & Web design",
    img: "/assets/ourwork14.jpg",
    desc: "A modern mariachi website created to increase online visibility and client bookings through responsive design, engaging visuals, SEO optimization, and a professional digital presence tailored for the entertainment industry.",
    liveUrl: "https://orange-shrew-408275.hostingersite.com",
    liveText: "View Live Project",
  },
  {
    slug: "",
    title: "Articaps’ Ecommerce",
    type: "E - Commerce",
    img: "/assets/ourwork15.jpg",
    desc: "A modern streetwear e-commerce platform developed to enhance online sales through responsive design, optimized shopping experience, mobile-first performance, and a visually engaging interface tailored for fashion and apparel brands.",
  },
  {
    slug: "",
    title: "Beauty First",
    type: "Branding & Web design",
    img: "/assets/ourwork16.jpg",
    desc: "A modern aesthetic care website designed to elevate brand presence through elegant visuals, responsive design, SEO optimization, and a refined user experience tailored for beauty and cosmetic services.",
  },
  {
    slug: "alamos-ecommerce",
    title: "Alamo’s Ecommerce",
    type: "E - Commerce",
    img: "/assets/ourwork17.jpg",
    desc: "A responsive construction materials e-commerce platform developed to improve online sales, product visibility, and customer experience through modern UI/UX, optimized performance, and mobile-first shopping functionality.",
    liveUrl: "https://construalamo.shop",
    liveText: "View Live Project",
  },
  {
    slug: "tinto-green",
    title: "Tinto Green",
    type: "Branding & Web design",
    img: "/assets/ourwork18.jpg",
    desc: "An ecological laundry service website designed to strengthen brand identity through responsive design, modern UI/UX, SEO optimization, and a clean digital experience focused on sustainability and professional services.",
    liveUrl: "http://tintogreen.online",
    liveText: "View Live Project",
  },
  {
    slug: "legado-sports-ecommerce",
    title: "Legado Sports’ Ecommerce",
    type: "E - Commerce",
    img: "/assets/ourwork19.jpg",
    desc: "A modern sportswear e-commerce platform developed to enhance online sales through responsive design, optimized shopping experience, fast performance, and a visually dynamic interface tailored for sports and lifestyle brands.",
    liveUrl: "https://legadosports.com.mx",
    liveText: "View Live Project",
  },
  {
    slug: "alamos-branding",
    title: "Alamo’s Branding",
    type: "Branding & Web design",
    img: "/assets/ourwork20.jpg",
    desc: "A modern brand identity and website experience developed to strengthen digital presence through elegant visuals, responsive design, refined UI/UX,, and a professional presentation tailored for the construction materials industry.",
    liveUrl: "https://www.construalamo.com",
    liveText: "View Live Project",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(FILTERS[0]);

  const filtered = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.type === active);
  }, [active]);

  return (
    <section className="bg-[#0E1E2E] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Filtros */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="text-white/80">Filter by type</div>

          <nav className="overflow-visible">
            <ul className="flex flex-wrap items-center gap-3">
              {FILTERS.map((label) => {
                const isActive = active === label;

                return (
                  <li key={label} className="shrink-0">
                    <button
                      onClick={() => setActive(label)}
                      disabled={isActive}
                      className={`inline-flex items-center justify-center
                        whitespace-nowrap shrink-0 min-w-max
                        px-4 h-11 rounded border text-base leading-none
                        transition ${
                          isActive
                            ? "bg-white text-[#0E1E2E] border-white cursor-default"
                            : "border-white/30 text-white/90 hover:border-white"
                        }`}
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Grid de proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
          {filtered.map((p) => {
            const hasSlug = Boolean(p.slug?.trim());
            const hasLiveUrl = Boolean(p.liveUrl?.trim());
            const hasLiveText = Boolean(p.liveText?.trim());

            const projectHref = hasSlug ? `/our-projects/${p.slug}` : "";
            const liveHref = hasLiveUrl ? p.liveUrl : projectHref;

            return (
              <article key={p.slug || p.title} className="block group">
                {/* Imagen y título */}
                {hasSlug ? (
                  <Link href={projectHref} className="block">
                    <div className="w-full aspect-[22/15] rounded-md overflow-hidden">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <h4 className="text-[1.85rem] font-normal mt-[15px] mb-[5px]">
                      {p.title}
                    </h4>
                  </Link>
                ) : (
                  <div className="block">
                    <div className="w-full aspect-[22/15] rounded-md overflow-hidden">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h4 className="text-[1.85rem] font-normal mt-[15px] mb-[5px]">
                      {p.title}
                    </h4>
                  </div>
                )}

                {/* Tipo + link */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h5 className="text-white/90">{p.type}</h5>

                  {hasLiveText && liveHref && (
                    <>
                      {hasLiveUrl ? (
                        <a
                          href={liveHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#3B82F6] text-sm font-medium hover:text-[#60A5FA] hover:underline underline-offset-4 transition"
                        >
                          {p.liveText}
                        </a>
                      ) : (
                        <Link
                          href={liveHref}
                          className="text-[#3B82F6] text-sm font-medium hover:text-[#60A5FA] hover:underline underline-offset-4 transition"
                        >
                          {p.liveText}
                        </Link>
                      )}
                    </>
                  )}
                </div>

                {/* Descripción */}
                {hasSlug ? (
                  <Link href={projectHref} className="block">
                    <p className="mt-3 text-white/70 leading-relaxed">
                      {p.desc}
                    </p>
                  </Link>
                ) : (
                  <p className="mt-3 text-white/70 leading-relaxed">
                    {p.desc}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}