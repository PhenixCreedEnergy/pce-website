import type { Metadata } from "next";
import { ProjectsClient } from "./ProjectsClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work",
  description: "Battery storage, solar and EV charging projects delivered and in progress by Phoenix Creed Energy.",
  path: "/projects",
  image: "/projects/bess-800kva.webp",
});

export default function ProjectsPage() {
  return <ProjectsClient />;
}
