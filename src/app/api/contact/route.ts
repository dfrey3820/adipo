import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const serviceLabels: Record<string, string> = {
      commercial: "Commercial Law",
      litigation: "Litigation",
      arbitration: "Commercial Arbitration",
      conveyancing: "Conveyancing",
      insurance: "Insurance Law",
      indemnity: "Professional Indemnity",
      other: "Other",
    };

    await transporter.sendMail({
      from: `"Adipo Advocates Website" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || "info@adipoadvocates.co.ke",
      replyTo: email,
      subject: `New Enquiry from ${name}${service ? ` — ${serviceLabels[service] || service}` : ""}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #926844; padding: 20px 30px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #fff; margin: 0; font-size: 20px;">New Website Enquiry</h2>
          </div>
          <div style="background: #f9f9f9; padding: 30px; border: 1px solid #e5e5e5; border-top: none; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px; width: 120px; vertical-align: top;"><strong>Name:</strong></td>
                <td style="padding: 8px 0; color: #333; font-size: 14px;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px; vertical-align: top;"><strong>Email:</strong></td>
                <td style="padding: 8px 0; color: #333; font-size: 14px;"><a href="mailto:${escapeHtml(email)}" style="color: #926844;">${escapeHtml(email)}</a></td>
              </tr>
              ${phone ? `<tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px; vertical-align: top;"><strong>Phone:</strong></td>
                <td style="padding: 8px 0; color: #333; font-size: 14px;">${escapeHtml(phone)}</td>
              </tr>` : ""}
              ${service ? `<tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px; vertical-align: top;"><strong>Service:</strong></td>
                <td style="padding: 8px 0; color: #333; font-size: 14px;">${escapeHtml(serviceLabels[service] || service)}</td>
              </tr>` : ""}
              <tr>
                <td style="padding: 8px 0; color: #666; font-size: 14px; vertical-align: top;"><strong>Message:</strong></td>
                <td style="padding: 8px 0; color: #333; font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</td>
              </tr>
            </table>
          </div>
          <p style="font-size: 11px; color: #999; margin-top: 15px; text-align: center;">
            Sent from adipoadvocates.co.ke contact form
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
