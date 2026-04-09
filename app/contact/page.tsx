"use client";

import { useState } from "react";
import { Phone, Mail, Instagram, CheckCircle, Loader2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/shared/ScrollReveal";

const weddingTypes = ["Destination Wedding", "Intimate Ceremony", "Palace / Heritage", "Beach Wedding", "Other"];
type FormState = "idle" | "submitting" | "success" | "error";

const inputCls = "w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder-ink-muted";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">{label}</label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", location: "", type: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) { const d = await res.json(); throw new Error(d.error || "Something went wrong."); }
      setFormState("success");
    } catch (err) {
      setFormState("error");
      setErrorMsg(err instanceof Error ? err.message : "Please try again.");
    }
  };

  const contacts = [
    { icon: <Phone size={15} />, label: "Call / WhatsApp", value: "+91 98765 43210", href: "tel:+919876543210" },
    { icon: <Mail size={15} />, label: "Email", value: "hello@grayscale.studio", href: "mailto:hello@grayscale.studio" },
    { icon: <Instagram size={15} />, label: "Instagram", value: "@grayscale.studio", href: "https://instagram.com" },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <p className="font-montserrat text-xs font-600 tracking-[0.4em] uppercase text-gold mb-6">Get in Touch</p>
                <h1 className="font-montserrat font-black text-4xl md:text-5xl text-ink-offwhite leading-tight">
                  Let&apos;s make<br /><span className="italic font-light text-gold">something real.</span>
                </h1>
                <div className="mt-8 w-12 h-[2px] bg-gold" />
                <p className="mt-10 text-ink-gray font-inter text-base leading-relaxed">
                  We take on a limited number of weddings each year. Tell us about yours — your date, your vision, and what you care about most. We&apos;ll be in touch within 24 hours.
                </p>
                <div className="mt-12 space-y-5">
                  {contacts.map(({ icon, label, value, href }) => (
                    <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="flex items-center gap-4 text-ink-gray hover:text-gold transition-colors group">
                      <div className="w-10 h-10 border border-ink-border group-hover:border-gold flex items-center justify-center transition-colors shrink-0">{icon}</div>
                      <div>
                        <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-ink-muted mb-0.5">{label}</p>
                        <p className="font-montserrat font-600 text-sm">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>
                <div className="mt-12 p-6 border border-ink-border bg-ink-dark">
                  <p className="font-montserrat text-xs font-600 tracking-[0.2em] uppercase text-gold mb-3">Response Time</p>
                  <p className="text-ink-gray font-inter text-sm leading-relaxed">We personally respond to every enquiry within 24 hours. For urgent bookings, WhatsApp is fastest.</p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-3">
              <ScrollReveal delay={150}>
                {formState === "success" ? (
                  <div className="flex flex-col items-center justify-center text-center py-24 border border-ink-border px-12">
                    <CheckCircle size={52} className="text-gold mb-6" strokeWidth={1.5} />
                    <h2 className="font-montserrat font-black text-2xl text-ink-offwhite mb-4">Message received.</h2>
                    <p className="text-ink-gray font-inter text-base max-w-sm leading-relaxed">Thank you for reaching out. We&apos;ll review your details and get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Your Name *"><input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Priya & Rahul" className={inputCls} /></Field>
                      <Field label="Email *"><input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="hello@youremail.com" className={inputCls} /></Field>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Phone / WhatsApp"><input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputCls} /></Field>
                      <Field label="Wedding Date"><input type="date" name="date" value={form.date} onChange={handleChange} className={inputCls} /></Field>
                    </div>
                    <Field label="Location / Venue"><input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Taj Falaknuma Palace, Hyderabad" className={inputCls} /></Field>
                    <Field label="Wedding Type">
                      <select name="type" value={form.type} onChange={handleChange} className={inputCls + " cursor-pointer appearance-none"}>
                        <option value="">Select a type</option>
                        {weddingTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </Field>
                    <Field label="Tell us more *"><textarea name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell us about your wedding vision, what matters most to you…" className={inputCls + " resize-none"} /></Field>
                    {formState === "error" && (
                      <p className="text-red-400 font-inter text-sm bg-red-400/10 border border-red-400/20 px-4 py-3">{errorMsg}</p>
                    )}
                    <button type="submit" disabled={formState === "submitting"} className="w-full font-montserrat text-xs font-700 tracking-[0.2em] uppercase py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                      {formState === "submitting" ? <><Loader2 size={14} className="animate-spin" />Sending…</> : "Send Enquiry"}
                    </button>
                    <p className="text-center font-montserrat text-[10px] tracking-[0.15em] uppercase text-ink-muted">We respond within 24 hours · Your details are never shared</p>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
