import type { Metadata } from "next";
import { ContactView } from "@/features/public/contact-view";

export const metadata: Metadata = {
  title: "Contact & Demo Enquiry",
  description:
    "Placeholder campus contact details and validated demo enquiry form (no real enquiries submitted or stored).",
};

export default function ContactPage() {
  return <ContactView />;
}
