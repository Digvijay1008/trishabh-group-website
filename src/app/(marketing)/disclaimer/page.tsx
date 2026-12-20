import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | Trishabh Group",
  description: "Legal Disclaimer for the Trishabh Group website.",
};

export default function DisclaimerPage() {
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
          Legal <span style={{ color: "#E86F16" }}>Disclaimer</span>
        </h1>

        <div
          className="bg-white border border-[#E7E2D9] rounded-2xl p-7 sm:p-10 md:p-12 shadow-sm space-y-5 text-[#3F3F46]/85 leading-relaxed text-[0.9375rem]"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          <p>
            Any person using the site has unconditionally accepted the terms and conditions of use and these constitute a binding and enforceable agreement between the visitor and us.
          </p>
          <p>
            The visitor is presumed to have read the terms and conditions of the website and is deemed to have agreed, understood and accepted unconditionally all the terms, conditions, procedure and risks of logging onto the website and cannot claim, at any time, ignorance of any or all of them. All relationships of any visitor of this website whosesoever&apos;s situated are governed by and in accordance with the laws and jurisdiction of Mumbai, India.
          </p>
          <p>
            We use all diligence, skill and expertise available to provide information on this website but do not accept or undertake any express or implied warranty of any nature whatsoever and disclaim all or any errors and mistakes to the fullest extent. We do not warrant that the information offered will be error-free, or that the defects will be corrected, or that this site or the server that makes it available are or will be free of viruses or other harmful components. We shall not be under any obligation to ensure compliance or handle complaints.
          </p>
          <p>
            Our Web site may unintentionally include inaccuracies or errors with respect to the description of a plot/flat size, site plan, floor plan, a rendering, a photo, the elevation, prices, taxes, adjacent properties, amenities, design guidelines, completion dates, features, zoning, buyer incentives etc. Square footage and room sizes are approximate and may vary.
          </p>
          <p>
            Company makes no express or implied representation or warranty of any kind, including, without limitation, any representation or warranty of title, non-infringement, merchantability or fitness for a particular purpose or use, concerning this Website and any information or materials on or accessible through this Website.
          </p>
          <p>
            The plans, specifications, images and other details herein are only indicative and we reserve the right to change, add, modify or remove any information or materials or all of these in the interest of the project/development. The Website does not constitute an offer and/or contract of any nature whatsoever. Any purchase/leave and license in any project shall be governed by the terms of the agreement entered into between the parties and no details mentioned on this website shall govern the transaction. We and our respective subsidiaries and affiliates, and their respective officers, directors, partners, employees, agents, managers, trustees, representatives or contractors of any of them, related thereto and any successors or assigns of any of the foregoing shall not be liable for any direct, indirect, actual, punitive, incidental, special, consequential damages or economic loss whatsoever, arising from or related to the use of or reliance on this Web site. We reserve the right to alter, amend and vary the layout, plans, and specifications or feature without prior notice or obligation, but subject to the approval of the competent authorities as applicable. Further we reserve the right to suspend, limit, restrict and/or deny access to any aspect or part of this Website at any time for any reason, including, without limitation, for any scheduled or unscheduled maintenance, upgrades, improvements or corrections.
          </p>
          <p>
            Without limiting any of the foregoing, in no event will the Company or any of its subsidiaries or affiliates or any director, officer or employee of the foregoing be liable for any consequential, special, punitive, incidental, indirect or similar damages arising from, related to or connected with your access and use of this Website and the information and materials on this Website, even if notified or advised of the possibility of such damages.
          </p>
          <p>
            The visitor represents and warrants that he/she is fully aware of the laws of the country/state he/she resides in and also those of India particularly those governing use, sale, lease, transfer of real estate and the visitor is neither violating nor attempting to violate any law. The information and materials on this Website are not directed to and may not be used by any person or entity in any jurisdiction where the direction or use of such information and materials is prohibited or would be contrary to applicable laws, rules or regulations of any governmental authority or regulatory organization.
          </p>
          <p>
            The contents, information and material contained in this website are the exclusive property of us and are protected by copyright and intellectual property laws. No person shall use, copy, reproduce, distribute, initiate, publish, display, modify, create derivative works or database, use, transmit, upload, exploit, sell or distribute the same in whole or in part or any part thereof without prior express written permission from us. Facility to print an article or portion of text or material on this website through computer/electronic device does not tantamount to prior written consent.
          </p>
          <p>
            Notwithstanding anything stated hereinabove or in this website, it is clarified, understood and agreed that we through our website do not intend to make any offer, proposal or contract as per prevailing laws in India or any similar or relevant law in the country of residence or access of the visitor. We are not responsible (i) to maintain, update, correct or remove any information and materials on this Website for any reason or (ii) to advise or identify any information and materials on this Website which may be outdated, incomplete, inaccurate or erroneous.
          </p>
          <p>
            This Website is governed by and shall be construed in accordance with the laws of India and any dispute as to its terms shall be submitted to the exclusive jurisdiction of the courts of Mumbai only.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-5 text-xs uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-josefin)" }}>
          <Link href="/privacy-policy" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Privacy Policy &rarr;
          </Link>
          <Link href="/terms" className="text-[#3F3F46]/70 hover:text-[#E86F16] transition-colors">
            Terms &amp; Conditions &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
