export async function submitLeadForm(
  fields: Record<string, string>,
  resumeFile?: File | null
): Promise<{ success: boolean; message?: string }> {
  // Validate 10-digit phone if present
  if (fields.phone) {
    const normalized = fields.phone.replace(/^\+?91/, "").replace(/\D/g, "");
    if (!/^[0-9]{10}$/.test(normalized)) {
      return { success: false, message: "Please enter a valid 10-digit mobile number." };
    }
    fields.phone = normalized;
  }

  // Validate email if present
  if (fields.email && fields.email.trim() !== "") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      return { success: false, message: "Please enter a valid email address." };
    }
  }

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  // Use browser-side Web3Forms directly (avoids server-side Cloudflare blocks)
  if (web3Key) {
    let resumeUrl: string | undefined;
    if (resumeFile) {
      const uploadFd = new FormData();
      uploadFd.append("resume", resumeFile);
      const uploadRes = await fetch("/api/upload-resume", {
        method: "POST",
        body: uploadFd,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.success || !uploadData.url) {
        return {
          success: false,
          message: uploadData.message || "Failed to upload resume. Please try again.",
        };
      }
      resumeUrl = uploadData.url;
    }

    const subject = `[Trishabh Group] ${fields.formType || "Website Enquiry"} — ${
      fields.name || fields.fullName || "New Submission"
    }`;

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject,
        from_name: "Trishabh Group Website",
        ...fields,
        ...(resumeFile ? { resumeFileName: resumeFile.name } : {}),
        ...(resumeUrl ? { resumeDownloadLink: resumeUrl } : {}),
      }),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true };
    }
    return { success: false, message: data.message || "Submission failed. Please try again." };
  }

  // Fallback to server-side /api/send-email (Resend / SMTP)
  if (resumeFile) {
    const fd = new FormData();
    for (const [k, v] of Object.entries(fields)) {
      if (v !== undefined && v !== null) fd.append(k, v);
    }
    fd.append("resume", resumeFile);
    const res = await fetch("/api/send-email", { method: "POST", body: fd });
    return res.json();
  }

  const res = await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  return res.json();
}
