
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  Building2,
  HardHat,
  Ruler,
  Paintbrush,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";

const PHONE = "+254720546378";
const EMAIL = "josephokoth894@gmail.com";
const WHATSAPP = "254720546378";

const services = [
  {
    icon: Building2,
    title: "Building Construction",
    description:
      "Quality residential and commercial construction, from foundation to completion.",
  },
  {
    icon: Ruler,
    title: "Architectural Design",
    description:
      "Creative, practical and modern architectural planning and design solutions.",
  },
  {
    icon: HardHat,
    title: "Civil Engineering",
    description:
      "Reliable civil engineering, structural works and infrastructure solutions.",
  },
  {
    icon: Paintbrush,
    title: "Renovation & Finishing",
    description:
      "Professional renovation, interior finishing and property improvement services.",
  },
];

const projects = [
  {
    title: "Modern Residential Development",
    category: "Residential Construction",
    image: "/images/project-house.jpeg",
  },
  {
    title: "Contemporary Commercial Building",
    category: "Commercial Construction",
    image: "/images/project-commercial.jpeg",
  },
  {
    title: "Modern Architectural Design",
    category: "Architectural Design",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
  },
];

const benefits = [
  "Quality workmanship",
  "Professional project management",
  "Client-focused solutions",
  "Commitment to safety",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const navLinks = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <main className="overflow-hidden">
      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full bg-[#0A1F44]/95 text-white backdrop-blur-md">
        <div className="container-width flex h-20 items-center justify-between">
          {/* OFFICIAL COMPANY LOGO */}
          <Link href="#home" className="flex shrink-0 items-center">
            <img
              src="/images/hardex-logo.webp"
              alt="HARDEX Building and Construction Company"
              className="h-12 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[220px]"
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-semibold text-gray-200 transition hover:text-[#00AEEF]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            className="hidden rounded bg-[#00AEEF] px-5 py-3 text-sm font-bold transition hover:bg-white hover:text-[#0A1F44] md:block"
          >
            Get a Quote
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 bg-[#0A1F44] px-6 pb-7 md:hidden">
            {navLinks.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-semibold hover:text-[#00AEEF]"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[750px] items-center bg-cover bg-center pt-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,19,43,.95) 0%, rgba(5,19,43,.78) 50%, rgba(5,19,43,.25) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=2000&q=90')",
        }}
      >
        <div className="container-width relative z-10 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#00AEEF]" />
              <span className="text-sm font-bold uppercase tracking-[4px] text-[#00AEEF]">
                Building the Future
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Building Excellence.
              <span className="block text-[#00AEEF]">
                Delivering Trust.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-200">
              Transforming ideas into lasting structures through quality
              construction, innovative design and professional expertise.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="#services" className="btn-primary">
                Explore Our Services <ArrowRight size={19} />
              </Link>

              <Link href="#contact" className="btn-outline">
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-24 w-1/3 bg-[#00AEEF] md:block" />
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding bg-white">
        <div className="container-width grid items-center gap-14 md:grid-cols-2">
          <div className="relative">
            <img
              src="/images/about-construction.jpeg"
              alt="HARDEX construction project"
              className="h-[450px] w-full rounded-sm object-cover"
            />

            <div className="absolute -bottom-6 -right-5 hidden bg-[#0A1F44] p-7 text-white md:block">
              <Building2 size={38} className="mb-3 text-[#00AEEF]" />
              <p className="text-lg font-bold">HARDEX</p>
              <p className="text-xs text-gray-300">
                Building & Construction
              </p>
            </div>
          </div>

          <div>
            <p className="font-bold uppercase tracking-[3px] text-[#00AEEF]">
              Who We Are
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight text-[#0A1F44]">
              Constructing Quality.
              <span className="block">Creating Possibilities.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              <b>HARDEX BUILDING AND CONSTRUCTION COMPANY</b> is committed to
              delivering quality construction solutions tailored to the
              needs of our clients.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              From initial planning and design to construction and finishing,
              our focus is on quality, reliability and professional service.
            </p>

            <div className="mt-7 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#00AEEF]" size={21} />
                  <span className="font-semibold text-[#0A1F44]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <Link href="#contact" className="btn-primary mt-9">
              Talk to Our Team <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-padding bg-[#F4F6F9]">
        <div className="container-width">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-[3px] text-[#00AEEF]">
              What We Do
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#0A1F44]">
              Our Professional Services
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Comprehensive building and construction solutions designed
              to bring your vision to life.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="group bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded bg-[#0A1F44] text-[#00AEEF] transition group-hover:bg-[#00AEEF] group-hover:text-white">
                    <Icon size={29} />
                  </div>

                  <h3 className="text-xl font-bold text-[#0A1F44]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    href="#contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#00AEEF]"
                  >
                    Enquire Now <ArrowUpRight size={17} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-padding bg-white">
        <div className="container-width">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-[3px] text-[#00AEEF]">
                Our Portfolio
              </p>

              <h2 className="mt-4 text-4xl font-extrabold text-[#0A1F44]">
                Featured Projects
              </h2>

              <p className="mt-4 text-gray-600">
                A glimpse of the construction possibilities we deliver.
              </p>
            </div>

            <Link href="#contact" className="font-bold text-[#00AEEF]">
              Discuss Your Project <ArrowRight className="ml-2 inline" size={18} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {projects.map((project) => (
              <div key={project.title} className="group overflow-hidden">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-[#0A1F44]/0 transition group-hover:bg-[#0A1F44]/30" />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#00AEEF]">
                  {project.category}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#0A1F44]">
                  {project.title}
                </h3>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Illustrative imagery only. Actual company projects will be added
            to this portfolio.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-[#0A1F44] py-20 text-white">
        <div className="container-width flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <p className="font-bold uppercase tracking-[3px] text-[#00AEEF]">
              Let's Build Together
            </p>

            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Have a Construction Project in Mind?
            </h2>

            <p className="mt-4 text-gray-300">
              Let's discuss your next project and turn your vision into reality.
            </p>
          </div>

          <Link href="#contact" className="btn-primary shrink-0">
            Request a Quote <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding bg-[#F4F6F9]">
        <div className="container-width grid gap-14 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[3px] text-[#00AEEF]">
              Get In Touch
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-[#0A1F44]">
              Let's Discuss Your Project
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are planning a new building, renovation or
              construction project, we would love to hear from you.
            </p>

            <div className="mt-10 space-y-7">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-4"
              >
                <Phone className="text-[#00AEEF]" />
                <div>
                  <p className="font-bold text-[#0A1F44]">Phone</p>
                  <p className="text-sm text-gray-500">{PHONE}</p>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-4"
              >
                <Mail className="text-[#00AEEF]" />
                <div>
                  <p className="font-bold text-[#0A1F44]">Email</p>
                  <p className="text-sm text-gray-500">{EMAIL}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <MessageCircle className="text-green-600" />
                <div>
                  <p className="font-bold text-[#0A1F44]">WhatsApp</p>
                  <p className="text-sm text-gray-500">
                    Chat with our team
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <MapPin className="text-[#00AEEF]" />
                <div>
                  <p className="font-bold text-[#0A1F44]">Location</p>
                  <p className="text-sm text-gray-500">Kenya</p>
                </div>
              </div>
            </div>
          </div>

          {/* FUNCTIONAL FORMSPREE CONTACT FORM */}
          <form
            className="space-y-5 bg-white p-8 shadow-sm"
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const formData = new FormData(form);

              setFormStatus("submitting");

              try {
                const response = await fetch(
                  "https://formspree.io/f/xwlogypr",
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Accept: "application/json",
                    },
                    body: JSON.stringify({
                      ...Object.fromEntries(formData.entries()),
                      _subject: "New HARDEX Website Enquiry",
                    }),
                  }
                );

                if (response.ok) {
                  setFormStatus("success");
                  form.reset();
                } else {
                  setFormStatus("error");
                }
              } catch {
                setFormStatus("error");
              }
            }}
          >
            <h3 className="text-2xl font-bold text-[#0A1F44]">
              Send an Enquiry
            </h3>

            <input
              required
              name="name"
              type="text"
              placeholder="Your Full Name"
              className="w-full border border-gray-200 p-4 outline-none focus:border-[#00AEEF]"
            />

            <input
              required
              name="email"
              type="email"
              placeholder="Your Email Address"
              className="w-full border border-gray-200 p-4 outline-none focus:border-[#00AEEF]"
            />

            <input
              required
              name="phone"
              type="tel"
              placeholder="Your Phone Number"
              className="w-full border border-gray-200 p-4 outline-none focus:border-[#00AEEF]"
            />

            <select
              required
              name="service"
              defaultValue=""
              className="w-full border border-gray-200 p-4 text-gray-500 outline-none focus:border-[#00AEEF]"
            >
              <option value="" disabled>
                Select a Service
              </option>
              <option>Building Construction</option>
              <option>Architectural Design</option>
              <option>Civil Engineering</option>
              <option>Renovation & Finishing</option>
              <option>Other</option>
            </select>

            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell us about your project..."
              className="w-full border border-gray-200 p-4 outline-none focus:border-[#00AEEF]"
            />

            {formStatus === "success" && (
              <p className="rounded bg-green-50 p-3 text-sm font-semibold text-green-700">
                Thank you! Your enquiry has been sent successfully. We will
                get back to you soon.
              </p>
            )}

            {formStatus === "error" && (
              <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">
                Sorry, your enquiry could not be sent. Please try again or
                contact us directly by phone or WhatsApp.
              </p>
            )}

            <button
              type="submit"
              disabled={formStatus === "submitting"}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {formStatus === "submitting"
                ? "Sending Enquiry..."
                : "Submit Enquiry"}
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#07172F] py-12 text-white">
        <div className="container-width">
          <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-3">
            {/* OFFICIAL COMPANY LOGO */}
            <div>
              <Link href="#home" className="inline-flex">
                <img
                  src="/images/hardex-logo.webp"
                  alt="HARDEX Building and Construction Company"
                  className="h-20 w-auto max-w-[260px] object-contain"
                />
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
                Building excellence and delivering trust through professional
                construction solutions in Kenya.
              </p>
            </div>

            <div>
              <h3 className="font-bold">Quick Links</h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
                {navLinks.map(([label, href]) => (
                  <Link
                    key={label}
                    href={href}
                    className="hover:text-[#00AEEF]"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold">Contact Us</h3>

              <div className="mt-5 flex flex-col gap-4 text-sm text-gray-400">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-3 hover:text-[#00AEEF]"
                >
                  <Phone size={18} />
                  Call Us
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 hover:text-[#00AEEF]"
                >
                  <Mail size={18} />
                  Email Us
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#00AEEF]"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <p className="pt-7 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} HARDEX Building and Construction
            Company. All rights reserved.
          </p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
          "Hello HARDEX, I would like to enquire about your construction services."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HARDEX on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110 hover:bg-green-600"
      >
        <MessageCircle size={29} />
      </a>
    </main>
  );
}
