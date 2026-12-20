import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Trishabh Group",
  description: "Privacy Policy and Privacy Statement for Trishabh Group.",
};

export default function PrivacyPolicyPage() {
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
          Privacy <span style={{ color: "#E86F16" }}>Policy</span>
        </h1>

        <div
          className="bg-white border border-[#E7E2D9] rounded-2xl p-7 sm:p-10 md:p-12 shadow-sm space-y-5 text-[#3F3F46]/85 leading-relaxed text-[0.9375rem]"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          <p>
            Company recognizes the importance of protecting the privacy of all information provided by visitors of this Website. We have created this privacy statement in order to demonstrate its commitment to user&apos;s privacy.
          </p>
          <p>
            Our website would follow accepted standards of security and confidentiality of customer data as practiced on the internet.
          </p>
          <p>
            Except where the users / Members are explicitly informed we do not sell, rent, share, trade or give away any of the user&apos;s personal information to third parties without previous consent of the user concerned. Information of a general nature may however be revealed to external parties. The information will be used only for promotional use and cross sell purposes. Every effort will be made to keep the information provided by users in a safe manner, the information will be shown only after obtaining consent from the users/members.
          </p>
          <p>The user agrees that we may use personal information about the user:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>To serve the user better and provide services requested by the user</li>
            <li>To improve its marketing and promotional efforts</li>
            <li>To analyze site usage and improve the Site&apos;s content</li>
            <li>Product offerings, and customize the Site&apos;s content, layout, and services.</li>
          </ol>
          <p>
            These uses improve the Site and better tailor it to meet the user needs, so as to provide the user with a smooth, efficient, safe and customized experience while using the Site. We also use it to gather broad demographic information about our visitors in general. This information does not contain anything that can identify visitors personally.
          </p>
          <p>
            The user agrees that we may use his/her/it personal information to contact him/her and deliver information to him/her that, in some cases, are targeted to his/her/its interests, such as targeted banner advertisements, administrative notices, product offerings, and communications relevant to his/her/its use of the Site. By accepting the User Agreement and Privacy Policy, he/she/it expressly agrees to receive this information. If he/she do not wish to receive these communications, we offer him/her to opt out of the receipt of certain communications in his/her profile. It is the belief by us that privacy of a person can be best guaranteed by working in conjunction with the Law enforcement authorities.
          </p>
          <p>
            The Company shall not be responsible for any technical failure or malfunctioning of the software/hardware or delays of any kind.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-5 text-xs uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-josefin)" }}>
          <Link href="/terms" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Terms &amp; Conditions &rarr;
          </Link>
          <Link href="/disclaimer" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Disclaimer &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
