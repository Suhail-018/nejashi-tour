import { Metadata } from "next";
import LogisticsClient from "@/components/LogisticsClient";

export const metadata: Metadata = {
  title: "Travel Coordination | Najashi Tour",
  description: "All you need to know about airport pickups, local transportation, and visa requirements for your journey to Al-Najashi Mosque.",
};

export default function LogisticsPage() {
  return <LogisticsClient />;
}