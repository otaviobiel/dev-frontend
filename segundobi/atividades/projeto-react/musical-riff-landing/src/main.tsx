import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./pages/Home";
import "./styles/index.css";
import "./styles/utility.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/contact.css";
import "./styles/footer.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>,
);
