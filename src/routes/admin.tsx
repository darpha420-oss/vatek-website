import { createFileRoute } from "@tanstack/react-router";
import { AdminPanel } from "@/components/admin/AdminPanel";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "VATEK AI-CMS" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPanel,
});
