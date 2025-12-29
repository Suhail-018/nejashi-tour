import { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Najashi Tour",
  description: "Learn about our mission to preserve the legacy of King Najashi and facilitate authentic spiritual journeys to the home of the First Hijra.",
};

export default function AboutPage() {
  return <AboutClient />;
}