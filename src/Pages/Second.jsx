import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { BsX } from "react-icons/bs";

const Second = ({ theme, onThemeChange }) => {
  const [selected, setSelected] = useState("advanced");
  const navigate = useNavigate();

  const isDark = theme === "dark";
  const controlStyle = isDark
    ? {
        backgroundColor: "#0f172a",
        color: "#f9fafb",
        border: "1px solid #334155",
      }
    : {
        backgroundColor: "#ffffff",
        color: "#111827",
      };

  return (
    <div
      className="d-flex flex-column flex-lg-row position-relative"
      style={{
        background: isDark ? "#0f172a" : "#f7f8fc",
        height: "100vh",
        overflow: "hidden",
        color: isDark ? "#f9fafb" : "#111827",
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          filter: "blur(4px)",
          transform: "scale(1.02)",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <div className="d-flex flex-column flex-lg-row">
          <Sidebar theme={theme} onThemeChange={onThemeChange} />

          <div className="flex-grow-1 p-3 p-lg-4 d-flex flex-column" style={{ height: "100vh", overflow: "hidden" }}>
            <Navbar theme={theme} />

            <div
              className="rounded-3 mt-3 mt-lg-4 p-3 p-lg-4 flex-grow-1"
              style={{
                overflowY: "auto",
                minHeight: 0,
                background: isDark ? "#1f2937" : "#ffffff",
                boxShadow: isDark ? "0 2px 10px rgba(15,23,42,.5)" : "0 2px 10px rgba(0,0,0,.05)",
                color: isDark ? "#f9fafb" : "#111827",
              }}
            >
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
                <div className="d-flex flex-column flex-md-row gap-3 w-100">
                  <select className="form-select" style={{ width: "170px", ...controlStyle }}>
                    <option>All</option>
                  </select>

                  <input className="form-control" placeholder="Search" style={{ maxWidth: "220px", ...controlStyle }} />
                </div>

                <button className={`btn px-4 ${isDark ? "btn-secondary" : "btn-primary"}`}>
                  New Campaign
                </button>
              </div>

              <div className="d-flex flex-column justify-content-center align-items-center text-center p-3" style={{ minHeight: "68vh" }}>
                <img src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png" className="img-fluid" style={{ maxWidth: "220px", width: "100%" }} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,.28)",
          zIndex: 1000,
        }}
      ></div>

      <div
        className="position-fixed top-50 start-50 translate-middle w-100 px-3"
        style={{
          maxWidth: "640px",
          zIndex: 1001,
        }}
      >
        <div
          className="rounded-3"
          style={{
            borderRadius: "12px",
            background: isDark ? "#111827" : "#ffffff",
            boxShadow: isDark ? "0 20px 60px rgba(0,0,0,.35)" : "0 20px 60px rgba(0,0,0,.18)",
            overflow: "hidden",
            maxHeight: "calc(100vh - 2rem)",
            overflowY: "auto",
          }}
        >
          <div className="d-flex justify-content-between align-items-start p-3 p-md-4" style={{ borderBottom: isDark ? "1px solid #334155" : undefined }}>
            <div>
              <h5 className="mb-1" style={{ fontWeight: 600, fontSize: "22px" }}>
                Select Workflow Mode
              </h5>

              <small style={{ color: isDark ? "#94a3b8" : "#6b7280" }}>
                Choose how you want your campaign to behave
              </small>
            </div>

            <button
              type="button"
              className="rounded-circle d-flex justify-content-center align-items-center flex-shrink-0"
              style={{
                width: "24px",
                height: "24px",
                padding: 0,
                border: isDark ? "1px solid #334155" : "1px solid #D9D9D9",
                background: isDark ? "#1f2937" : "#fff",
                color: isDark ? "#f9fafb" : "#111827",
              }}
              onClick={() => navigate("/")}
            >
              <BsX size={12} />
            </button>
          </div>

          <div className="p-3 p-md-4">
            <div
              onClick={() => setSelected("advanced")}
              className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3 p-3 p-md-4"
              style={{
                cursor: "pointer",
                borderRadius: "10px",
                background: selected === "advanced" ? (isDark ? "#334155" : "#F5F8FF") : (isDark ? "#111827" : "#fff"),
                border: selected === "advanced" ? "1px solid #4F7BFF" : isDark ? "1px solid #334155" : "1px solid #E5E7EB",
              }}
            >
              <div className="d-flex">
                <input type="radio" checked={selected === "advanced"} readOnly className="form-check-input mt-1 me-3" />

                <div>
                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <h6 className="fw-bold mb-0">Advanced Workflow</h6>
                    <span
                      style={{
                        background: "#D9FBE8",
                        color: "#16A34A",
                        fontSize: "11px",
                        padding: "3px 8px",
                        borderRadius: "6px",
                      }}
                    >
                      Recommended
                    </span>
                  </div>

                  <small style={{ color: isDark ? "#cbd5e1" : "#6b7280" }}>Best for high-volume outreach</small>

                  <div className="mt-2" style={{ color: isDark ? "#cbd5e1" : "#6B7280", fontSize: "13px" }}>
                    • Conditional logic &nbsp;&nbsp;• Multiple paths &nbsp;&nbsp;• More control
                  </div>
                </div>
              </div>

              <img src="https://cdn-icons-png.flaticon.com/512/2620/2620989.png" className="img-fluid mt-3 mt-md-0" style={{ maxWidth: "85px" }} alt="" />
            </div>

            <div
              onClick={() => setSelected("standard")}
              className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center p-3 p-md-4"
              style={{
                cursor: "pointer",
                borderRadius: "10px",
                background: selected === "standard" ? (isDark ? "#334155" : "#F5F8FF") : (isDark ? "#111827" : "#fff"),
                border: selected === "standard" ? "1px solid #4F7BFF" : isDark ? "1px solid #334155" : "1px solid #E5E7EB",
              }}
            >
              <div className="d-flex">
                <input type="radio" checked={selected === "standard"} readOnly className="form-check-input mt-1 me-3" />

                <div>
                  <h6 className="fw-bold">Standard Workflow</h6>
                  <small style={{ color: isDark ? "#cbd5e1" : "#6b7280" }}>Best for beginners</small>
                  <div className="mt-2" style={{ color: isDark ? "#cbd5e1" : "#6B7280", fontSize: "13px" }}>
                    • Linear steps &nbsp;&nbsp;• No conditions &nbsp;&nbsp;• Easy Setup
                  </div>
                </div>
              </div>

              <img src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png" className="img-fluid mt-3 mt-md-0" style={{ maxWidth: "85px" }} alt="" />
            </div>
          </div>

          <div className="border-top p-3 d-flex flex-wrap justify-content-end gap-2" style={{ borderColor: isDark ? "#334155" : undefined }}>
            <button
              className="btn"
              style={{
                background: isDark ? "#1f2937" : "#F3F4F6",
                color: isDark ? "#f9fafb" : "#111827",
                minWidth: "90px",
                border: "none",
              }}
              onClick={() => navigate("/")}
            >
              Close
            </button>

            <button
              className="btn text-white"
              style={{
                minWidth: "90px",
                background: isDark ? "#4f7bff" : "#4F7BFF",
                border: "none",
              }}
              onClick={() => navigate("/Third")}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Second;