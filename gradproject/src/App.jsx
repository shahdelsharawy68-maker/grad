import React from "react";
import Sidebar from "./components/Layout/Sidebar";
import Navbar from "./components/Layout/Navbar";
import ReceiptsPage from "./pages/ReceiptsPage";
import "./index.css";

function App() {
  return (
    <div dir="rtl" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <div style={{ marginRight: "220px", padding: "80px 24px 24px 24px" }}>
        <ReceiptsPage />
      </div>
    </div>
  );
}

export default App;