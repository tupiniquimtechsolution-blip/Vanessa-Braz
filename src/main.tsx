import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { assertNoServiceRoleOnClient } from "./lib/config";

assertNoServiceRoleOnClient();
try {
  if (localStorage.getItem('vb-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#22192e');
  }
} catch { /* A vitrine funciona sem armazenamento. */ }

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
