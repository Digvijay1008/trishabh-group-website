import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    const fields: Record<string, string> = {};
    let attachment: { filename: string; content: Buffer; contentType?: string } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          if (value.size > 0) {
            if (value.size > MAX_RESUME_BYTES) {
              return NextResponse.json(
                { success: false, message: "Resume file must be under 5 MB." },
                { status: 400 }
              );
            }
            const arrayBuffer = await value.arrayBuffer();
            attachment = {
              filename: value.name || "resume.pdf",
              content: Buffer.from(arrayBuffer),
              contentType: value.type || "application/pdf",
            };
          }
        } else {
          fields[key] = String(value);
        }
      }
    } else {
      const json = await req.json();
      for (const [key, value] of Object.entries(json || {})) {
        if (value !== undefined && value !== null) {
          fields[key] = String(value);
        }
      }
    }

    const formType = fields.formType || "Website Enquiry";
    const subject =
      fields.subject ||
      `[Trishabh Group] ${formType} — ${fields.name || fields.fullName || "New Submission"}`;

    // Server-side validation for phone (10 digits), email, and resume extension
    if (fields.phone) {
      const normalizedPhone = fields.phone.replace(/^\+?91/, "").replace(/\D/g, "");
      if (!/^[0-9]{10}$/.test(normalizedPhone)) {
        return NextResponse.json(
          { success: false, message: "Please enter a valid 10-digit mobile number." },
          { status: 400 }
        );
      }
      fields.phone = normalizedPhone;
    }

    if (fields.email && fields.email.trim() !== "") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
        return NextResponse.json(
          { success: false, message: "Please enter a valid email address." },
          { status: 400 }
        );
      }
    }

    if (attachment) {
      const lowerName = attachment.filename.toLowerCase();
      if (!lowerName.endsWith(".pdf") && !lowerName.endsWith(".doc") && !lowerName.endsWith(".docx")) {
        return NextResponse.json(
          { success: false, message: "Only PDF, DOC, or DOCX resume files are allowed." },
          { status: 400 }
        );
      }
    }

    const isCareer = formType.toLowerCase().includes("career");
    const defaultTo = isCareer
      ? process.env.CAREERS_EMAIL || process.env.NOTIFY_EMAIL || "careers@trishabhgroup.com"
      : process.env.NOTIFY_EMAIL || "info@trishabh.com";

    // Build clean HTML table of submitted fields
    const ignoreKeys = new Set(["formType", "subject"]);
    const rowsHtml = Object.entries(fields)
      .filter(([k, v]) => !ignoreKeys.has(k) && v.trim() !== "")
      .map(
        ([k, v]) => `
          <tr>
            <td style="padding:10px 14px;border-bottom:1px solid #e7e2d9;font-weight:600;color:#161616;text-transform:capitalize;width:160px;">
              ${escapeHtml(k.replace(/([A-Z])/g, " $1"))}
            </td>
            <td style="padding:10px 14px;border-bottom:1px solid #e7e2d9;color:#3f3f46;">
              ${escapeHtml(v).replace(/\n/g, "<br/>")}
            </td>
          </tr>`
      )
      .join("");

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e7e2d9;border-radius:12px;overflow:hidden;background:#ffffff;">
        <div style="background:#161616;padding:20px 24px;border-bottom:3px solid #E86F16;">
          <h2 style="margin:0;color:#ffffff;font-size:18px;font-weight:600;">${escapeHtml(formType)}</h2>
          <p style="margin:4px 0 0;color:#a1a1aa;font-size:12px;">Received via Trishabh Group Website</p>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
        ${
          attachment
            ? `<div style="padding:14px 16px;background:#faf9f7;font-size:12px;color:#3f3f46;">Attached Resume: <strong>${escapeHtml(attachment.filename)}</strong></div>`
            : ""
        }
      </div>
    `;

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendFrom =
        process.env.RESEND_FROM || "Trishabh Group <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [defaultTo],
          reply_to: fields.email || undefined,
          subject,
          html,
          attachments: attachment
            ? [
                {
                  filename: attachment.filename,
                  content: attachment.content.toString("base64"),
                },
              ]
            : undefined,
        }),
      });

      if (!resendRes.ok) {
        const errBody = await resendRes.text();
        console.error("Resend API error:", errBody);
        return NextResponse.json(
          { success: false, message: "Email delivery failed. Please try again." },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true });
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Trishabh Group Website" <${smtpUser}>`,
        to: defaultTo,
        replyTo: fields.email || undefined,
        subject,
        html,
        attachments: attachment ? [attachment] : [],
      });

      return NextResponse.json({ success: true });
    }

    // Web3Forms (works for all forms including Careers text details on free plan)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3Key) {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: "Trishabh Group Website",
          ...fields,
          ...(attachment ? { resumeAttached: attachment.filename } : {}),
        }),
      });
      const w3Data = await w3Res.json();
      if (w3Data.success) {
        return NextResponse.json({ success: true });
      }
      return NextResponse.json(
        { success: false, message: w3Data.message || "Web3Forms submission failed." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Email service not configured yet. Please add WEB3FORMS_ACCESS_KEY in environment variables.",
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
