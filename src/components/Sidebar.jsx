import React from "react";
import { useNavigate } from "react-router-dom";
import { BsMegaphone, BsSun, BsMoon, BsBoxArrowRight } from "react-icons/bs";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImg from "../assets/profile.jpg";

const Sidebar = ({ theme, onThemeChange }) => {
  const isDark = theme === "dark";
  const navigate = useNavigate();

  return (
    <aside
      className="sidebar-panel border-end d-flex flex-column justify-content-between flex-shrink-0"
      style={{
        width: "250px",
        minHeight: "100vh",
        height: "100vh",
        position: "sticky",
        top: 0,
        alignSelf: "flex-start",
        background: isDark ? "#111827" : "#ffffff",
        color: isDark ? "#f9fafb" : "#111827",
        borderColor: isDark ? "#374151" : "#e5e7eb",
        overflowY: "auto",
      }}
    >
      <div>
        <div className="px-3 px-lg-4 py-3 py-lg-4 fw-bold fs-5">🚀 Frontend Task</div>

        <div className="px-3 pb-3">
          <button
            className="btn w-100 text-start text-white d-flex align-items-center"
            onClick={() => navigate("/")}
            style={{
              background: "linear-gradient(90deg,#5d7eff,#4774ff)",
              borderRadius: "8px",
              minHeight: "45px",
            }}
          >
            <BsMegaphone className="me-2 flex-shrink-0" />
            <span>Campaign</span>
          </button>
        </div>
      </div>

      <div className="p-3">
        <div
          className="border rounded-3 p-3 shadow-sm"
          style={{
            background: isDark ? "#1f2937" : "#f8f9ff",
            color: isDark ? "#f9fafb" : "#111827",
            borderColor: isDark ? "#374151" : "#e5e7eb",
          }}
        >
          <div className="d-flex align-items-center">
            <img src={profileImg} alt="Profile" className="rounded-circle flex-shrink-0" width="45" />

            <div className="ms-2 min-width-0">
              <div className="fw-semibold">John Doe</div>
              <small className="text-secondary d-block">Admin</small>
            </div>

            <BsBoxArrowRight className="ms-auto flex-shrink-0" size={20} />
          </div>

          <div className="small mt-3 text-secondary">Email</div>
          <div className="small text-break">johndoe@gmail.com</div>
        </div>

        <div
          className="d-flex mt-3 border rounded-3 overflow-hidden theme-switcher"
          style={{ borderColor: isDark ? "#374151" : "#e5e7eb" }}
        >
          <button
            className={`btn flex-fill ${theme === "light" ? "btn-light" : "btn-outline-light"}`}
            onClick={() => onThemeChange?.("light")}
          >
            <BsSun /> Light
          </button>

          <button
            className={`btn flex-fill ${theme === "dark" ? "btn-dark" : "btn-outline-secondary"}`}
            onClick={() => onThemeChange?.("dark")}
          >
            <BsMoon /> Dark
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;