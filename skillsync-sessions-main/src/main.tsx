import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// 🚫 Remove any existing favicon
const links = document.querySelectorAll("link[rel*='icon']");
links.forEach((link) => link.remove());

// ✅ Add blank favicon (no logo)
const newLink = document.createElement("link");
newLink.rel = "icon";
newLink.href = "data:,";
document.head.appendChild(newLink);

createRoot(document.getElementById("root")!).render(<App />);