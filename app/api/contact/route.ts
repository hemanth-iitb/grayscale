import { NextRequest, NextResponse } from "next/server";

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  date?: string;
  location?: string;
  type?: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    /*
     * ─── PRODUCTION INTEGRATION ────────────────────────────────────────────
     * Uncomment and configure ONE of the following options:
     *
     * Option A — Resend (recommended)
     *   npm install resend
     *   import { Resend } from "resend";
     *   const resend = new Resend(process.env.RESEND_API_KEY);
     *   await resend.emails.send({
     *     from: "Grayscale Website <noreply@grayscale.studio>",
     *     to: "hello@grayscale.studio",
     *     subject: `New enquiry from ${body.name}`,
     *     html: buildEmailHtml(body),
     *   });
     *
     * Option B — Nodemailer (SMTP / Gmail)
     *   npm install nodemailer
     *   import nodemailer from "nodemailer";
     *   const transporter = nodemailer.createTransporter({ ... });
     *   await transporter.sendMail({ ... });
     *
     * Option C — Save to a database (e.g. Supabase / PlanetScale)
     *   import { createClient } from "@supabase/supabase-js";
     *   const supabase = createClient(...);
     *   await supabase.from("enquiries").insert([body]);
     * ───────────────────────────────────────────────────────────────────────
     */

    // For now, log to console (development mode)
    console.log("📬 New enquiry received:", {
      name: body.name,
      email: body.email,
      phone: body.phone,
      date: body.date,
      location: body.location,
      type: body.type,
      message: body.message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! We'll be in touch within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or email us directly." },
      { status: 500 }
    );
  }
}

// Helper to build a nice HTML email body
function buildEmailHtml(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
      <head><meta charset="utf-8"></head>
      <body style="font-family: sans-serif; color: #333; padding: 32px; max-width: 600px;">
        <h2 style="color: #c9a96e; font-family: Georgia, serif;">New Enquiry — Grayscale</h2>
        <table style="width:100%; border-collapse: collapse; margin-top: 20px;">
          <tr><td style="padding:8px 0; color:#888; font-size:12px;">NAME</td><td style="padding:8px 0;">${data.name}</td></tr>
          <tr><td style="padding:8px 0; color:#888; font-size:12px;">EMAIL</td><td style="padding:8px 0;">${data.email}</td></tr>
          ${data.phone ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">PHONE</td><td style="padding:8px 0;">${data.phone}</td></tr>` : ""}
          ${data.date ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">DATE</td><td style="padding:8px 0;">${data.date}</td></tr>` : ""}
          ${data.location ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">LOCATION</td><td style="padding:8px 0;">${data.location}</td></tr>` : ""}
          ${data.type ? `<tr><td style="padding:8px 0; color:#888; font-size:12px;">TYPE</td><td style="padding:8px 0;">${data.type}</td></tr>` : ""}
        </table>
        <div style="margin-top:20px; padding:16px; background:#f9f9f9; border-left:3px solid #c9a96e;">
          <p style="color:#888; font-size:12px; margin:0 0 8px;">MESSAGE</p>
          <p style="margin:0; line-height:1.6;">${data.message}</p>
        </div>
        <p style="margin-top:24px; font-size:11px; color:#aaa;">Received: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
      </body>
    </html>
  `;
}
