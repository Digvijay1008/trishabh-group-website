import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Trishabh Group",
  description: "Terms of Use and Terms & Conditions for the Trishabh Group website.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#FAF9F7] min-h-[100dvh] pt-32 pb-20 md:pb-28">
      <div className="container-luxury max-w-4xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-10 h-px bg-[#E86F16]" />
          <span
            className="text-[#3F3F46]/60 uppercase"
            style={{ fontFamily: "var(--font-josefin)", fontSize: "0.625rem", letterSpacing: "0.2em" }}
          >
            Legal
          </span>
        </div>

        <h1
          className="text-[#161616] mb-10"
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          Terms &amp; <span style={{ color: "#E86F16" }}>Conditions</span>
        </h1>

        <div
          className="bg-white border border-[#E7E2D9] rounded-2xl p-7 sm:p-10 md:p-12 shadow-sm space-y-5 text-[#3F3F46]/85 leading-relaxed text-[0.9375rem]"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          <p className="font-semibold text-[#161616]">Please read these terms and conditions carefully.</p>
          <p>
            Your use of this Website or any of its sections or pages is governed by the terms and conditions on this Website.
          </p>
          <p>
            The content of the pages of this website is for your general information and use only. It is subject to change without notice.
          </p>
          <p>
            By accessing this site and any pages thereof, you agree to be bound by the terms and conditions below. If you do not agree to the terms and conditions below, do not access this site, or any pages thereof. By continuing to use the site and/or any of the services shown on the site, you agree to be bound by these terms and conditions.
          </p>
          <p>
            The trademarks, names, logos displayed on this website are registered trademarks of the website owner. Nothing contained on this website should be construed as granting any license or right to use any trademark without the prior written permission of the website owner. This Website and the contents provide information about the company and the group to the target audience. The written content displayed on this website is owned by its respective author and you may not be permitted to modify, copy, distribute, transmit, display, publish, reproduce in whole, or in part, without the express written permission.
          </p>
          <p>
            Company reserves the right without notice to revise the terms and conditions of this Agreement at any time. Any such revision will be binding and effective immediately upon posting of the revised Agreement on our web site. Your continued use of our site constitutes agreement to any revision of the terms and conditions of this Agreement.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-5 text-xs uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-josefin)" }}>
          <Link href="/privacy-policy" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Privacy Policy &rarr;
          </Link>
          <Link href="/disclaimer" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Disclaimer &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
