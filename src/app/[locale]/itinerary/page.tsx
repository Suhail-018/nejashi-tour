import { Metadata } from "next";
import ItineraryClient from "@/components/ItineraryClient";

export const metadata: Metadata = {
  title: "Journey Schedule | Najashi Tour",
  description: "View our detailed 3-day itinerary for the Al-Najashi spiritual tour. Includes historical workshops, communal prayers, and cultural explorations in Mekelle.",
};

export default function ItineraryPage() {
  return <ItineraryClient />;
}