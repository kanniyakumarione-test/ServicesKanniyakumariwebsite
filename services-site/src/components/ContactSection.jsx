"use client";
import Link from 'next/link';
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaWhatsapp, FaCheck } from "react-icons/fa"
import HoldButton from "./HoldButton"
import BriefPaperPreview from "./BriefPaperPreview"

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "Website Development",
  budget: "Rs. 5,000 - 15,000",
  message: "",
}

const SERVICES = [
  "Website Development", "Custom Software / CRM / ERP", "Mobile App Development", "SaaS / MVP Product",
  "API & Integrations", "UI/UX & Figma Design", "Cloud, DevOps & Maintenance", "AI Services", "Automation Setup",
  "Google Ads", "Meta Ads", "SEO Services", "Google Business Optimization",
  "Logo Design", "Video Editing", "Photo Editing", "Photoshoot"
]

const BUDGETS = [
  "Rs. 5,000 - 15,000", "Rs. 15,000 - 35,000", "Rs. 35,000+", "Need guidance"
]

const CustomSelect = ({ options, value, onChange, name }) => {
  const [isOpen, setIsOpen] = useState(false)
  const selectRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
      <div className="relative" ref={selectRef}>
        <div
          className={`w-full cursor-pointer appearance-none rounded-xl border bg-white/[0.03] px-4 py-3.5 text-sm outline-none transition-all ${
            isOpen ? 'border-[#f97316] text-white ring-1 ring-[#f97316]/60' : 'border-white/[0.09] text-white hover:border-white/25'
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {value}
          <div className={`pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#fb923c]' : ''}`}>
            <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
          </div>
        </div>

        {isOpen && (
          <div className="absolute z-[100] mt-2 w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#0a0c12]/95 backdrop-blur-sm shadow-2xl">
            <div
              className="max-h-60 overflow-y-auto p-1.5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              data-lenis-prevent="true"
            >
              {options.map((option) => (
                <div
                  key={option}
                  className={`cursor-pointer rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                    value === option
                      ? 'bg-[#ea580c]/10 text-[#fb923c] font-semibold'
                      : 'text-white hover:bg-[#0b0d14]'
                  }`}
                  onClick={() => {
                    onChange({ target: { name, value: option } })
                    setIsOpen(false)
                  }}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
  )
}

export default function ContactSection({ hideHeader = false }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: "idle", text: "", referenceId: "" })
  const [previewMode, setPreviewMode] = useState(false)

  const handleChange = ({ target }) => {
    setForm((current) => ({
      ...current,
      [target.name]: target.value,
    }))
  }

  const openWhatsApp = () => {
    const text = [
      "Hello SOFTGENZ, I want to discuss a project.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Service: ${form.service}`,
      `Budget: ${form.budget}`,
      `Message: ${form.message}`,
    ].filter(Boolean).join("\n")

    window.open(
      `https://wa.me/917358847752?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    )
  }

  const submitToApi = async () => {
    setStatus({ type: "submitting", text: "", referenceId: "" })

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        setPreviewMode(false)
        setStatus({ type: "error", text: data.error || "Please check your details and try again.", referenceId: "" })
        return
      }
      setStatus({ type: "success", text: data.message, referenceId: data.referenceId || "" })
      setForm(initialForm)
      setTimeout(() => setPreviewMode(false), 1800)
    } catch {
      setPreviewMode(false)
      setStatus({ type: "error", text: "Network error. You can also send your inquiry via WhatsApp.", referenceId: "" })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus({ type: "idle", text: "", referenceId: "" })
    setPreviewMode(true)
  }

  return (
    <section id="contact-form" aria-labelledby="contact-form-heading" className="bg-transparent py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex h-full flex-col"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-10 text-white backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <div>
              {!hideHeader && (
                <>
                  <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">08 · Project Brief</p>
                  <h2 id="contact-form-heading" className="font-brand text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
                    Tell Us About{" "}
                    <span className="font-editorial font-normal italic text-[#f97316] block mt-1">
                      Your Project.
                    </span>
                  </h2>
                </>
              )}
              <p className={hideHeader ? "leading-relaxed text-zinc-400 text-sm md:text-base" : "mt-5 text-sm md:text-base leading-relaxed text-zinc-400"}>
                Submit your project brief directly to our engineering team - or send it via WhatsApp in one tap.
              </p>

              <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                {[
                  { step: "01", text: "Instant reference ID & email confirmation" },
                  { step: "02", text: "Architecture & scope review within 1 business day" },
                  { step: "03", text: "Clear milestone plan & transparent pricing" },
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-3 text-sm text-zinc-300">
                    <span className="font-mono text-xs font-bold text-[#fb923c]">{item.step}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.03] p-6">
              <h3 className="font-brand text-base font-bold text-white">Direct Engineering Call</h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                Prefer to speak first? Book a call for guidance on architecture, timeline, and scope.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="tel:+917358847752"
                  className="rounded-full bg-[#ea580c] px-6 py-2.5 font-brand text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f97316] transition-colors"
                >
                  Book Free Call
                </Link>
                <Link
                  href="mailto:softgenzservices@gmail.com"
                  className="rounded-full border border-white/20 px-6 py-2.5 font-brand text-xs font-semibold uppercase tracking-wider text-white hover:border-[#f97316] transition-colors"
                >
                  Send Email
                </Link>
                <a
                  href="https://share.google/zY0aCTDFnj7pXJ1Sr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-6 py-2.5 font-brand text-xs font-semibold uppercase tracking-wider text-white hover:border-[#f97316] transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex h-full flex-col"
        >
          <div className="flex h-full flex-col rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-10 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <AnimatePresence mode="wait">
              {previewMode ? (
                <BriefPaperPreview
                  key="paper-preview"
                  form={form}
                  isSubmitting={status.type === "submitting"}
                  isSent={status.type === "success"}
                  onDispatch={submitToApi}
                  onBack={() => setPreviewMode(false)}
                />
              ) : (
            <motion.form
              key="brief-form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="flex h-full flex-col relative z-10"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Name</span>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[#f97316] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#f97316]/60"
                    placeholder="Your name"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Phone</span>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[#f97316] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#f97316]/60"
                    placeholder="+91 98765 43210"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Work Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[#f97316] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#f97316]/60"
                    placeholder="you@company.com"
                  />
                </label>

                <label className="block relative z-50">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Service</span>
                  <CustomSelect 
                    name="service" 
                    value={form.service} 
                    onChange={handleChange} 
                    options={SERVICES} 
                  />
                </label>

                <label className="block relative z-40">
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Budget</span>
                  <CustomSelect 
                    name="budget" 
                    value={form.budget} 
                    onChange={handleChange} 
                    options={BUDGETS} 
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400">Message</span>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full resize-none rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[#f97316] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#f97316]/60"
                  placeholder="Tell us about your business, timeline, and what you need."
                />
              </label>

              {status.type === "success" && (
                <div className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-300">
                  <p className="font-semibold">{status.text}</p>
                  {status.referenceId && (
                    <p className="mt-1 text-xs text-emerald-400">Reference ID: {status.referenceId}</p>
                  )}
                </div>
              )}
              {status.type === "error" && (
                <div className="mt-6 rounded-xl border border-red-500/35 bg-red-500/10 px-5 py-4 text-sm text-red-300">
                  {status.text}
                </div>
              )}

              <div className="mt-8 pt-4 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="flex-1 rounded-full bg-[#ea580c] px-6 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(234,88,12,0.3)] hover:bg-[#f97316] transition-colors disabled:opacity-60"
                >
                  Preview &amp; Send Inquiry
                </button>
                <HoldButton
                  icon={<FaWhatsapp className="text-sm text-[#fb923c]" />}
                  doneIcon={<FaCheck className="text-xs" />}
                  doneLabel="Opening..."
                  backgroundColor="#14161f"
                  fillColor="#ea580c"
                  textColor="#ffffff"
                  fillTextColor="#ffffff"
                  size="lg"
                  radius={999}
                  holdTime={1000}
                  onHold={openWhatsApp}
                  className="text-xs font-bold uppercase tracking-wider"
                >
                  Hold for WhatsApp
                </HoldButton>
              </div>
            </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
