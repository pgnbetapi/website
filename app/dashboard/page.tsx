import { getPreviewSummary } from "./summary";
import Dashboard from "./dashboard";
import "./portal.css";

export const metadata = { title: "Member dashboard | Phi Gamma Nu" };

export default function Page() {
  const member = getPreviewSummary();
  return <Dashboard member={member} />;
}
