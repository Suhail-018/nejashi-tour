import { Metadata } from "next";
import RegistrationClient from "@/components/RegistrationClient";

export const metadata: Metadata = {
  title: "Registration | Najashi Tour",
  description: "Secure your spot for the Najashi Tour. Complete the 3-step registration to coordinate your stay, flight, and spiritual itinerary.",
};

export default function RegistrationPage() {
  return <RegistrationClient />;
}