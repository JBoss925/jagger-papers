import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "katex/dist/katex.min.css";
import "@jagger-ui/styles/base.css";
import "@jagger-ui/styles/editorial.css";
import "./features/papers/interactive/erdos558Interactive.css";
import "./features/papers/interactive/erdos273Interactive.css";
import "./features/papers/interactive/erdos195/erdos195Interactive.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
