import React from "react";
import ReactDOM from "react-dom/client";
import "./demo/demo";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("message"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
