import React from "react";
import { BsHouseDoor } from "react-icons/bs";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImg from "../assets/profile.jpg";

const Navbar = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <div
      className="shadow-sm rounded-3 px-3 px-lg-4 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
      style={{
        background: isDark ? "#1f2937" : "#ffffff",
        color: isDark ? "#f9fafb" : "#111827",
        border: isDark ? "1px solid #374151" : "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div className="d-flex align-items-center">
        <BsHouseDoor className="text-primary me-2" />
        <small style={{ color: isDark ? "#94a3b8" : undefined }}>Campaign</small>
      </div>

      <div className="d-flex align-items-center ms-auto">
        <div className="text-end me-3">
          <div className="fw-semibold">John Doe</div>
          <small style={{ color: isDark ? "#94a3b8" : undefined }}>Admin</small>
        </div>

        <img src={profileImg} alt="Profile" className="rounded-circle flex-shrink-0" width="45" />
      </div>
    </div>
  );
};

export default Navbar;