"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const weddingTypes = [
  "Destination Wedding",
  "Intimate Ceremony",
  "Palace / Heritage",
  "Beach Wedding",
  "Other",
];

interface BookingFormProps {
  className?: string;
}

export default function BookingForm({ className }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", location: "", type: "", message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={cn("flex flex-col items-center justify-center text-center py-20 border border-ink-border p-12", className)}>
        <CheckCircle size={48} className="text-gold mb-6" />
        <h2 className="font-montserrat font-black text-2xl text-ink-offwhite mb-4">
          Message received.
        </h2>
        <p className="text-ink-gray font-inter text-base max-w-sm leading-relaxed">
          We'll be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Your Name *</label>
          <input type="text" name="name" required value={form.name} onChange={handleChange}
            className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder-ink-muted"
            placeholder="e.g. Priya & Rahul" />
        </div>
        <div>
          <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Email *</label>
          <input type="email" name="email" required value={form.email} onChange={handleChange}
            className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder-ink-muted"
            placeholder="hello@youremail.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Phone</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
            className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder-ink-muted"
            placeholder="+91 98765 43210" />
        </div>
        <div>
          <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Wedding Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange}
            className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors" />
        </div>
      </div>

      <div>
        <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Location / Venue</label>
        <input type="text" name="location" value={form.location} onChange={handleChange}
          className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder-ink-muted"
          placeholder="e.g. Taj Falaknuma Palace, Hyderabad" />
      </div>

      <div>
        <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Wedding Type</label>
        <select name="type" value={form.type} onChange={handleChange}
          className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors cursor-pointer">
          <option value="">Select a type</option>
          {weddingTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <label className="block font-montserrat text-[10px] tracking-[0.25em] uppercase text-ink-gray mb-2">Tell us more *</label>
        <textarea name="message" required rows={5} value={form.message} onChange={handleChange}
          className="w-full bg-ink-dark border border-ink-border text-ink-offwhite font-inter text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none placeholder-ink-muted"
          placeholder="Tell us about your wedding vision, what matters most to you..." />
      </div>

      <button type="submit"
        className="w-full font-montserrat text-xs font-700 tracking-[0.2em] uppercase py-4 bg-gold text-ink-black hover:bg-gold-light transition-all duration-300">
        Send Enquiry
      </button>

      <p className="text-center font-montserrat text-[10px] tracking-[0.15em] uppercase text-ink-muted">
        We respond within 24 hours · Your details are never shared
      </p>
    </form>
  );
}
