export type BlogBlock = {
  _type: "block";
  style?: "normal" | "h2" | "h3" | "blockquote";
  children: { text: string; marks?: string[] }[];
};

export type BlogPost = {
  title: string;
  slug: string;
  excerpt: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  publishedAt: string;
  readTime: string;
  mainImage: { asset: { url: string } };
  body: BlogBlock[];
};

const p = (text: string): BlogBlock => ({
  _type: "block",
  style: "normal",
  children: [{ text }],
});

const h2 = (text: string): BlogBlock => ({
  _type: "block",
  style: "h2",
  children: [{ text }],
});

const h3 = (text: string): BlogBlock => ({
  _type: "block",
  style: "h3",
  children: [{ text }],
});

const quote = (text: string): BlogBlock => ({
  _type: "block",
  style: "blockquote",
  children: [{ text }],
});

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Society Redevelopment in Chembur & Mumbai: What Managing Committees Should Know in 2026",
    slug: "society-redevelopment-chembur-mumbai-guide",
    excerpt:
      "A practical guide to Section 79A guidelines, MahaRERA protections, bank guarantees, and choosing a developer with a 100% OC track record for your housing society.",
    metaDescription:
      "Planning cooperative housing society redevelopment in Chembur or Mumbai? Learn Section 79A rules, MahaRERA safeguards, OC verification, and how Trishabh Group delivers on time.",
    keywords: [
      "society redevelopment in Chembur",
      "Mumbai cooperative housing society redevelopment",
      "Section 79A guidelines redevelopment",
      "MahaRERA redevelopment rules",
      "Trishabh Group redevelopment",
    ],
    category: "Redevelopment",
    publishedAt: "2026-11-25",
    readTime: "6 min read",
    mainImage: { asset: { url: "/images/blogs/chembur-redevelopment.jpg" } },
    body: [
      p(
        "Across Chembur and Mumbai, cooperative housing societies built in the 1970s, 1980s, and 1990s are reaching a pivotal moment. Rising structural maintenance costs, limited parking, and outdated layouts make redevelopment an attractive path—but for managing committees and residents, the decision carries lifelong financial and emotional weight."
      ),
      quote(
        "Redevelopment is not a transaction. It is a decision about your home, your security, and your future."
      ),
      h2("1. Understanding Section 79A Guidelines Under the MCS Act"),
      p(
        "In Maharashtra, cooperative housing society redevelopment is governed by Section 79A directives under the Maharashtra Co-operative Societies Act, 1960. These rules exist to ensure transparency and protect existing members from rushed or one-sided agreements."
      ),
      h3("Key Milestones Every Committee Must Follow"),
      p(
        "A minimum of 25% of society members must initiate a formal requisition for redevelopment. Special General Body Meetings (SGMs) require a 2/3rd (66.6%) quorum, and final approval of the developer requires at least 51% consent of total members. Societies must also appoint an independent Project Management Consultant (PMC) and invite competitive tenders."
      ),
      h2("2. Why Proof of Delivery Beats Big Promises"),
      p(
        "Many developers promise inflated carpet areas or unrealistic timelines during tendering, only to stall mid-construction. Before shortlisting a partner, managing committees should audit delivered projects—specifically comparing Promised Dates against actual municipal Occupancy Certificate (OC) dates."
      ),
      p(
        "At Trishabh Group, every project since 1999 has secured 100% OC—including Trishabh Signet (OC received in March 2019, nine months ahead of its December 2019 promise), Cypress and Riviera at Trishabh Greens, and Trishabh Aura (OC received in December 2025 ahead of its March 2026 schedule)."
      ),
      h2("3. Financial Safeguards: Bank Guarantees, Escrow & PAAA"),
      p(
        "Under MahaRERA, 70% of free-sale collections must be ring-fenced in a dedicated project escrow account. Additionally, societies should insist on a robust Bank Guarantee covering transit rent and timely completion, alongside registered Permanent Alternate Accommodation Agreements (PAAAs) for every individual member within the stipulated timeline."
      ),
      h2("4. Direct Accountability Without Call Centres"),
      p(
        "Redevelopment works best when society members have direct access to decision-makers. Working with a family-led, financially disciplined developer ensures that your society’s warmth, unity, and timeline are protected from demolition right through to handover."
      ),
    ],
  },
  {
    title: "What Is PT-Slab Construction? Why Column-Free Luxury Homes Are Changing Chembur",
    slug: "pt-slab-construction-column-free-homes-chembur",
    excerpt:
      "Discover how Post-Tensioned (PT) slab engineering eliminates intrusive columns and beams between rooms—unlocking flexible layouts, higher ceilings, and timeless space at Trishabh Miraya.",
    metaDescription:
      "Learn what PT-slab construction is and why column-free apartments in Chembur like Trishabh Miraya offer superior layouts, natural light, and Jodi home flexibility.",
    keywords: [
      "PT slab construction Mumbai",
      "post tensioned slab residential building",
      "column free apartments Chembur",
      "Trishabh Miraya 15th Road Chembur",
      "2 BHK and 4 BHK Jodi Chembur",
    ],
    category: "Architecture & Engineering",
    publishedAt: "2026-11-20",
    readTime: "5 min read",
    mainImage: { asset: { url: "/images/blogs/pt-slab-architecture.jpg" } },
    body: [
      p(
        "Walk into most urban apartments in Mumbai and you immediately notice thick concrete columns jutting out of living room corners or heavy drop beams cutting across ceilings. For decades, conventional RCC beam-and-column framing limited how families could furnish, expand, or customize their homes."
      ),
      h2("How Post-Tensioned (PT) Slab Technology Works"),
      p(
        "Post-Tensioned (PT) slab engineering replaces dense internal grids of drop beams and intermediate columns with high-strength steel tendons embedded inside the concrete floor slab. After the concrete cures, these tendons are tensioned, allowing thinner slabs to span much wider distances safely and with superior seismic resilience."
      ),
      quote(
        "With almost no internal columns or beams between flats, architecture adapts to your family—not the other way around."
      ),
      h2("3 Key Advantages for Mumbai Homebuyers"),
      h3("1. True Column-Free Living Spaces & Jodi Flexibility"),
      p(
        "Because internal partition walls are non-load-bearing, homeowners can effortlessly combine adjacent residences into expansive 4 BHK or 4.5 BHK Jodi homes without awkward structural pillars blocking sightlines or furniture placement."
      ),
      h3("2. Cleaner Ceilings & Better Natural Light"),
      p(
        "Eliminating deep internal drop beams creates cleaner, higher-feeling soffits, allowing floor-to-ceiling windows and uninterrupted cross-ventilation across the living and dining areas."
      ),
      h3("3. Faster, Precision-Engineered Construction"),
      p(
        "PT-slab formwork enables uniform, high-precision floor cycles and superior long-term crack resistance—critical in Mumbai’s coastal monsoon climate."
      ),
      h2("Chembur’s First PT-Slab Residential Landmark: Trishabh Miraya"),
      p(
        "Located on 15th Road, Chembur, Trishabh Miraya brings 14 floors of thoughtfully planned 2 BHK and custom 4 BHK Jodi residences built with Chembur’s first PT-slab residential structure—pairing structural innovation with biophilic greenery and modern lifestyle amenities."
      ),
    ],
  },
  {
    title: "Why a 100% OC Track Record Matters More Than Ever When Buying a Home in Mumbai",
    slug: "why-100-percent-oc-track-record-matters-mumbai",
    excerpt:
      "From legal habitation and permanent water/power connections to home loan eligibility and resale value—here is why checking a developer’s OC history protects your investment.",
    metaDescription:
      "Understand why an Occupancy Certificate (OC) is essential when buying property in Mumbai and how Trishabh Group maintains a 100% OC track record across 15+ projects.",
    keywords: [
      "100% OC track record Mumbai",
      "Occupancy Certificate importance Mumbai",
      "Trishabh Aura OC",
      "Trishabh Signet OC",
      "safe property investment Chembur",
    ],
    category: "Buyer's Guide",
    publishedAt: "2026-11-12",
    readTime: "5 min read",
    mainImage: { asset: { url: "/images/banners/trishabh Aura webpage banner image.png" } },
    body: [
      p(
        "When evaluating residential projects in Mumbai, brochures often spotlight rooftop pools and marble lobbies. Yet the single most important legal document determining whether a building is truly ready, safe, and bankable is the Municipal Occupancy Certificate (OC)."
      ),
      h2("What Does an Occupancy Certificate Actually Certify?"),
      p(
        "Issued by the local municipal authority (such as the BMC in Mumbai), an OC confirms that the completed structure adheres strictly to sanctioned architectural plans, fire-safety NOCs, structural stability norms, and environmental clearances."
      ),
      h2("4 Risks of Living in or Buying a Non-OC Property"),
      p(
        "1. Legal Habitation: Occupying a flat without an OC is technically unauthorized under municipal regulations.\n2. Permanent Utilities: Regularized municipal water supply and permanent electricity meters depend on OC issuance.\n3. Home Loans & Resale: Leading banks decline housing loans for secondary purchases in buildings lacking an OC, hurting future liquidity.\n4. Property Tax & Society Conveyance: Clean title transfer and standard property tax assessment require valid OC documentation."
      ),
      quote(
        "Quality is not an act, it is a habit—and delivering every home with a clear OC ahead of schedule is how trust is earned."
      ),
      h2("Trishabh Group’s Proof of Delivery Since 1999"),
      p(
        "Across 26+ years and 15+ delivered landmarks, Trishabh Group holds a 100% OC track record—consistently delivering ahead of promised dates. Trishabh Signet received its OC on 16th March 2019 against a 31st December 2019 promise; Cypress at Trishabh Greens received OC in October 2022; Riviera & Crystal received OC in November 2024; and Trishabh Aura received its OC on 30th December 2025 ahead of its March 2026 timeline."
      ),
    ],
  },
  {
    title: "Why Chembur Is Mumbai’s Most Balanced Luxury Residential Hub: Golf Views to BKC Access",
    slug: "why-chembur-mumbai-luxury-residential-hub",
    excerpt:
      "With 15-minute access to BKC via SCLR, 25 minutes to South Mumbai via the Eastern Freeway, and Metro Line 2B connectivity, Chembur pairs lush greenery with unmatched transit.",
    metaDescription:
      "Explore why Chembur is Mumbai's top luxury real estate destination in 2026—featuring Eastern Freeway, BKC SCLR access, Metro Line 2B, and golf-view residences.",
    keywords: [
      "luxury apartments in Chembur",
      "Chembur real estate 2026",
      "Eastern Freeway BKC connectivity",
      "Metro Line 2B Chembur",
      "golf view apartments Chembur",
    ],
    category: "Market Insights",
    publishedAt: "2026-11-05",
    readTime: "6 min read",
    mainImage: { asset: { url: "/images/blogs/chembur-skyline-lifestyle.jpg" } },
    body: [
      p(
        "Few neighbourhoods in Mumbai offer the rare equilibrium that Chembur enjoys today. Once celebrated primarily for its quiet, tree-lined avenues, iconic clubs, and educational institutions, Chembur has evolved into one of Mumbai’s most strategic luxury residential hubs."
      ),
      h2("Multi-Modal Connectivity That Saves Hours Every Week"),
      p(
        "Today’s Mumbai homebuyers value time above all else. Chembur sits at the intersection of four transformative transit corridors:"
      ),
      h3("Eastern Freeway to South Mumbai"),
      p(
        "The 16.8 km signal-free Eastern Freeway links Chembur directly to Fort, Ballard Estate, and Nariman Point in roughly 20 to 25 minutes—making it effortless for professionals working in South Mumbai’s business districts."
      ),
      h3("SCLR & 15-Minute BKC Access"),
      p(
        "The Santacruz–Chembur Link Road (SCLR) and its extension arms connect Chembur seamlessly to Bandra-Kurla Complex (BKC) in 15 to 20 minutes, drawing senior executives, founders, and families looking for larger homes without Bandra’s congestion."
      ),
      h3("Metro Line 2B & Atal Setu Reach"),
      p(
        "With Metro Line 2B stations serving Diamond Garden and Mandale, alongside quick access to the Atal Setu (MTHL) toward Navi Mumbai and the new international airport, Chembur offers future-proof east-west and trans-harbour mobility."
      ),
      h2("Green Enclaves Around the Bombay Presidency Golf Club"),
      p(
        "Unlike dense concrete clusters elsewhere in the city, pockets near the Bombay Presidency Golf Club, 15th Road, and D.K. Sandu Marg retain mature canopy cover and open views. Developments like Trishabh Greens, Trishabh Aura, Trishabh Signet, and Trishabh Miraya are rooted in these premier Chembur micro-locations—combining serene neighbourhood charm with modern boutique living."
      ),
    ],
  },
];
