import { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "The Legacy | Trishabh Group",
  description: "Learn about Trishabh Group's 27+ year legacy of building luxury real estate landmarks in Mumbai with 100% OC on all delivered projects.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
