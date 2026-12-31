
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AquaEnquiry() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "General Enquiry",
    message: "",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".aqua-enquiry-copy", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
        },
      });

      gsap.from(".aqua-enquiry-form", {
        y: 45,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setStatus("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Enquiry submission failed");
      }

      setStatus("Thank you. Your enquiry has been submitted.");
      setFormData({
        name: "",
        phone: "",
        email: "",
        interest: "General Enquiry",
        message: "",
      });
    } catch {
      setStatus(
        "We could not submit your enquiry. Please try again shortly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="aqua-enquiry"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f1eee7] px-5 py-20 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

        {/* LEFT CONTENT */}
        <div className="aqua-enquiry-copy pt-2">
          <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#927344]">
            <span className="h-px w-8 bg-[#927344]" />
            Get in touch
          </span>

          <h2 className="max-w-[540px] font-display text-[38px] font-medium leading-[1.12] text-[#25231f] sm:text-[44px] lg:text-[50px]">
            Let us help you find the right place to call home.
          </h2>

          <p className="mt-7 max-w-[460px] text-[14px] leading-[1.9] text-[#6d6961]">
            Have a question about Saakaar Aqua City or need more
            information about the project? Share your details and
            our team will get in touch with you.
          </p>

          <div className="mt-12 border-t border-[#d8d1c5] pt-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927344]">
              Project
            </p>
            <p className="mt-3 font-display text-[25px] text-[#25231f]">
              Saakaar Aqua City
            </p>
            <p className="mt-2 text-[13px] leading-7 text-[#777168]">
              Usari Bandh Road, Sahpur,
              <br />
              Danapur, Patna, Bihar – 801503
            </p>
          </div>

          <div className="mt-9 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full border border-[#c9bda8] flex items-center justify-center text-[#927344]">
              <span className="text-lg">↗</span>
            </div>
            <p className="max-w-[260px] text-[12px] leading-6 text-[#777168]">
              Connect with the Saakaar team for project-related
              information and assistance.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="aqua-enquiry-form border border-[#ded8cd] bg-[#faf9f6] p-6 shadow-[0_18px_55px_rgba(45,38,25,0.05)] sm:p-9 lg:p-11">
          <div className="mb-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#927344]">
              Enquiry form
            </p>
            <h3 className="mt-3 font-display text-[29px] text-[#25231f] sm:text-[32px]">
              How can we assist you?
            </h3>
            <p className="mt-2 text-[12px] leading-6 text-[#827d74]">
              Fill in your details and tell us what you would like to know.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="aqua-name"
                className="mb-2 block text-[11px] font-medium text-[#49453e]"
              >
                Full Name *
              </label>
              <input
                id="aqua-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                autoComplete="name"
                className="w-full border-b border-[#d5cfc3] bg-transparent px-0 py-3 text-[13px] text-[#25231f] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#927344]"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="aqua-phone"
                  className="mb-2 block text-[11px] font-medium text-[#49453e]"
                >
                  Mobile Number *
                </label>
                <input
                  id="aqua-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  autoComplete="tel"
                  className="w-full border-b border-[#d5cfc3] bg-transparent px-0 py-3 text-[13px] text-[#25231f] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#927344]"
                />
              </div>

              <div>
                <label
                  htmlFor="aqua-email"
                  className="mb-2 block text-[11px] font-medium text-[#49453e]"
                >
                  Email Address
                </label>
                <input
                  id="aqua-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  autoComplete="email"
                  className="w-full border-b border-[#d5cfc3] bg-transparent px-0 py-3 text-[13px] text-[#25231f] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#927344]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="aqua-interest"
                className="mb-2 block text-[11px] font-medium text-[#49453e]"
              >
                What would you like to know?
              </label>
              <select
                id="aqua-interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full border-b border-[#d5cfc3] bg-transparent px-0 py-3 text-[13px] text-[#49453e] outline-none focus:border-[#927344]"
              >
                <option>General Enquiry</option>
                <option>Project Information</option>
                <option>Amenities & Facilities</option>
                <option>Location & Connectivity</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="aqua-message"
                className="mb-2 block text-[11px] font-medium text-[#49453e]"
              >
                Your Message
              </label>
              <textarea
                id="aqua-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={3}
                className="w-full resize-none border-b border-[#d5cfc3] bg-transparent px-0 py-3 text-[13px] leading-6 text-[#25231f] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#927344]"
              />
            </div>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className="text-[12px] leading-6 text-[#76613d]"
              >
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group flex w-full items-center justify-between bg-[#25231f] px-6 py-[17px] text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#927344] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </span>
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

            <p className="text-[10px] leading-5 text-[#969087]">
              By submitting this form, you agree to be contacted by
              the Saakaar team regarding your enquiry.
            </p>
          </form>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#d9d1c4] opacity-50" />
    </section>
  );
}
