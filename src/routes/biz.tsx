import { createFileRoute } from "@tanstack/react-router";
import { OpenAppPage } from "../components/marketing/OpenAppPage";
import { parseEmailVerification } from "../lib/email-verification";

// Universal/App Link target: opens the Ewà Biz app when installed (see src/well-known/).
export const Route = createFileRoute("/biz")({
  validateSearch: parseEmailVerification,
  head: () => ({
    meta: [
      { title: "Open Ewà Biz" },
      { name: "description", content: "Continue in the Ewà Biz app." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OpenApp,
});

function OpenApp() {
  const { email_verification } = Route.useSearch();
  return <OpenAppPage app="pro" emailVerification={email_verification} />;
}
