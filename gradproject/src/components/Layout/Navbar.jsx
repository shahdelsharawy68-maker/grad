import React from "react";
import { Bell } from "lucide-react";

const navLinks = [
  { label: "لوحة التحكم", active: false },
  { label: "الإيصالات", active: true },
  { label: "الإعدادات", active: false },
];

const Navbar = () => {
  return (
    <div
      style={{
        height: "56px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #e9ecef",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: "24px",
        paddingRight: "24px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0, 
        zIndex: 1050,
      }}
    >
     
     <span className="fw-bold" style={{ color: "#0d6efd", fontSize: "20px" }}>
  Fix<span style={{ color: "#ffc107" }}>Flow</span>
    </span>

      <div className="d-flex gap-4">
        {navLinks.map((link) => (
          <span
            key={link.label}
            style={{
              cursor: "pointer",
              color: link.active ? "#0d6efd" : "#6c757d",
              fontWeight: link.active ? "600" : "normal",
              fontSize: "14px",
              borderBottom: link.active ? "2px solid #0d6efd" : "none",
              paddingBottom: "2px",
            }}
          >
            {link.label}
          </span>
        ))}
      </div>

      <div className="d-flex align-items-center gap-3">
        <Bell size={20} color="#6c757d" style={{ cursor: "pointer" }} />
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            backgroundColor: "#dee2e6",
            cursor: "pointer",
          }}
        />
      </div>
    </div>
  );
};

export default Navbar;