import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; 
import { Provider as JotaiProvider } from "jotai";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
     <JotaiProvider>
    <App />
     </JotaiProvider>
    </BrowserRouter>
  </React.StrictMode>
);
