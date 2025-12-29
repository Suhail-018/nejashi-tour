import { Metadata } from "next";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Najashi Tour | The Gateway to Al-Najashi",
  description: "Experience the historical importance of the First Hijra. Join our 3-day spiritual and cultural journey to the sacred Al-Najashi Mosque in Tigray, Ethiopia.",
  openGraph: {
    title: "Najashi Tour | The Gateway to Al-Najashi",
    description: "Experience the historical importance of the First Hijra in Tigray, Ethiopia.",
    images: ["https://images.unsplash.com/photo-1590076214667-c0f3531682b8?q=80&w=1200"],
  },
};

export default function Home() {
  return <HomeClient />;
}