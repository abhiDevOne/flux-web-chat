import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import axios from "axios";

// 1. Import the SocketProvider
import { SocketProvider } from "./context/SocketContext.jsx";

// --- SETTING THE LIVE BACKEND URL ---
axios.defaults.baseURL = "https://flux-web-messenger.onrender.com";
axios.defaults.withCredentials = true; // To send/receive cookies

ReactDOM.createRoot(document.getElementById("root")).render(
  <SocketProvider>
    <App />
  </SocketProvider>
);
