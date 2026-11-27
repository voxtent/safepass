import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles/safepass-landing.css";

// Render the app (SEO tags are injected server-side in the HTML head)
const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
