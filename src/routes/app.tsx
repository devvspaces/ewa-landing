import { createFileRoute } from "@tanstack/react-router";
import { OpenAppPage } from "../components/marketing/OpenAppPage";
import { parseEmailVerification } from "../lib/email-verification";

// Universal/App Link target: opens the Ewà app when installed (see src/well-known/).
export const Route = createFileRoute("/app")({
  validateSearch: parseEmailVerification,
  head: () => ({
    meta: [
      { title: "Open Ewà" },
      { name: "description", content: "Continue in the Ewà app." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OpenApp,
});

function OpenApp() {
  const { email_verification } = Route.useSearch();
  return <OpenAppPage app="customer" emailVerification={email_verification} />;
}
