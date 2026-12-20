import { Metadata } from "next";
import { getJobs } from "@/sanity/lib/queries";
import CareersPageClient from "./CareersPageClient";

export const metadata: Metadata = {
  title: "Careers | Trishabh Group",
  description: "Explore open positions and build your career with Trishabh Group in Mumbai.",
};

export default async function CareersPage() {
  const jobs = await getJobs();
  return <CareersPageClient initialJobs={jobs} />;
}
