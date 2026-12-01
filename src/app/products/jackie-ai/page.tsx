import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import JackiePageClient from "./JackiePageClient";

export const metadata: Metadata = createPageMetadata({
  title: "Jackie AI: Your Personal Home Assistant",
  description:
    "Meet Jackie AI from Phoenix Creed Energy, a personal home assistant that keeps an eye on your home energy, solar, battery storage and EV charging. Coming soon.",
  path: "/products/jackie-ai",
  image: "/product-jackie-ai.svg",
});

export default function JackiePage() {
  return <JackiePageClient />;
}
