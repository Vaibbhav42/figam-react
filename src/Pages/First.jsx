import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const First = ({ theme, onThemeChange }) => {
  const navigate = useNavigate();
  const isDark = theme === "dark";

  return (
    <div
      className="d-flex flex-column flex-lg-row"
      style={{
        background: isDark ? "#0f172a" : "#f7f8fc",
        height: "100vh",
        overflow: "hidden",
        color: isDark ? "#f9fafb" : "#111827",
      }}
    >
      <Sidebar theme={theme} onThemeChange={onThemeChange} />

      <div className="flex-grow-1 p-3 p-lg-4 d-flex flex-column" style={{ height: "100vh", overflow: "hidden" }}>
        <Navbar theme={theme} />

        <div
          className="rounded-3 mt-3 mt-lg-4 p-3 p-lg-4 flex-grow-1"
          style={{
            overflowY: "auto",
            minHeight: 0,
            background: isDark ? "#1f2937" : "#ffffff",
            color: isDark ? "#f9fafb" : "#111827",
            boxShadow: isDark ? "0 2px 10px rgba(15,23,42,.5)" : "0 2px 10px rgba(0,0,0,.05)",
          }}
        >
          <div className="d-flex gap-3 flex-wrap align-items-center">
            <select
              className="form-select"
              style={{
                maxWidth: "180px",
                backgroundColor: isDark ? "#0f172a" : undefined,
                color: isDark ? "#f9fafb" : undefined,
                border: isDark ? "1px solid #334155" : undefined,
              }}
            >
              <option>All</option>
            </select>

            <input
              type="text"
              placeholder="Search"
              className="form-control"
              style={{
                maxWidth: "250px",
                backgroundColor: isDark ? "#0f172a" : undefined,
                color: isDark ? "#f9fafb" : undefined,
                border: isDark ? "1px solid #334155" : undefined,
              }}
            />
          </div>

          <div className="d-flex flex-column justify-content-center align-items-center text-center p-3" style={{ minHeight: "70vh" }}>
            <img src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png" alt="" className="img-fluid" style={{ maxWidth: "220px", width: "100%" }} />

            <button
              className="btn text-white mt-4 px-4 px-md-5"
              style={{
                background: isDark ? "#334155" : "linear-gradient(90deg,#5d7eff,#4774ff)",
                borderRadius: "8px",
                border: "none",
              }}
              onClick={() => navigate("/Second")}
            >
              New Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default First;