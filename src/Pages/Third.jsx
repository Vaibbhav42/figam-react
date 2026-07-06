import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Modal, Button } from "react-bootstrap";
import { FaInfoCircle } from "react-icons/fa";
import { FaLinkedin, FaUpload, FaChevronRight, FaCog, FaDatabase } from "react-icons/fa";
import { HiOutlineUsers } from "react-icons/hi";

const Third = ({ theme, onThemeChange }) => {
    const [selectedCard, setSelectedCard] = useState("");
    const [linkedinUrl, setLinkedinUrl] = useState("");
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [csvFile, setCsvFile] = useState(null);
    const isDark = theme === "dark";
    const borderColor = isDark ? "#374151" : "#e5e7eb";
    const pageBg = isDark ? "#0f172a" : "#f8f9ff";
    const cardBg = isDark ? "#111827" : "#ffffff";
    const textColor = isDark ? "#f9fafb" : "#111827";
    const textSecondary = isDark ? "#94a3b8" : "#6b7280";
    const inputStyle = {
        backgroundColor: isDark ? "#0f172a" : "#ffffff",
        color: textColor,
        border: `1px solid ${borderColor}`,
    };

    const handleValidate = () => {
        if (linkedinUrl.trim() === "") {
            setError("Enter Linkedin URL");
            return;
        }

        setError("");
        setShowModal(true);
    };

    const cards = [
        {
            id: "linkedin",
            title: "LinkedIn Search",
            desc: "(Basic, Sales Nav, Post, Group or Event URL)",
            icon: <FaLinkedin />,
        },
        {
            id: "csv",
            title: "Upload CSV File",
            desc: "Upload LinkedIn profiles via CSV.",
            icon: <FaUpload />,
        },
        {
            id: "lead",
            title: "Lead Lists",
            desc: "Use Lead Finder to find audience.",
            icon: <HiOutlineUsers />,
        },
        {
            id: "webhook",
            title: "Inbound Webhook",
            desc: "Sync leads from Zapier, n8n etc.",
            icon: <FaDatabase />,
        },
    ];

    return (
        <div className="d-flex flex-column flex-lg-row" style={{ background: pageBg, color: textColor, height: "100vh", overflow: "hidden" }}>
            <Sidebar theme={theme} onThemeChange={onThemeChange} />

            <div className="flex-grow-1 p-3 p-lg-4 d-flex flex-column" style={{ height: "100vh", overflow: "hidden" }}>
                <Navbar theme={theme} />

                <div className="rounded-3 shadow-sm mt-3 mt-lg-4 p-3 p-lg-4 flex-grow-1" style={{ background: cardBg, border: `1px solid ${borderColor}`, overflowY: "auto", minHeight: 0 }}>
                    <div className="border rounded p-3 mb-4">
                        <div className="row text-center g-3">
                            <div className="col-12 col-lg-3">
                                <div className="d-flex flex-wrap align-items-center justify-content-center">
                                    <div className="bg-primary text-white rounded d-flex justify-content-center align-items-center" style={{ width: 30, height: 30 }}>
                                        ✓
                                    </div>
                                    <span className="ms-2 fw-semibold">Define Target Audience</span>
                                    <FaChevronRight className="ms-3 text-secondary d-none d-lg-inline" />
                                </div>
                            </div>

                            <div className="col-12 col-lg-3">
                                <div className="d-flex flex-wrap align-items-center justify-content-center">
                                    <FaLinkedin />
                                    <span className="ms-2">Sender Profiles</span>
                                    <FaChevronRight className="ms-3 text-secondary d-none d-lg-inline" />
                                </div>
                            </div>

                            <div className="col-12 col-lg-3">
                                <div className="d-flex flex-wrap align-items-center justify-content-center">
                                    <FaCog />
                                    <span className="ms-2">Settings</span>
                                    <FaChevronRight className="ms-3 text-secondary d-none d-lg-inline" />
                                </div>
                            </div>

                            <div className="col-12 col-lg-3">
                                <div className="d-flex flex-wrap align-items-center justify-content-center">
                                    <FaDatabase />
                                    <span className="ms-2">Stats</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border rounded p-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 className="mb-0 fw-semibold">Choose Import Method</h6>
                            </div>
                            <button className="btn btn-sm">▲</button>
                        </div>
                    </div>

                    <div className="row mt-3 g-3">
                        {cards.map((item) => (
                            <div key={item.id} className="col-12 col-sm-6 col-xl-3">
                                <div
                                    onClick={() => setSelectedCard(item.id)}
                                    className={`border rounded p-3 h-100 ${selectedCard === item.id ? "shadow" : ""}`}
                                    style={{
                                        cursor: "pointer",
                                        transition: ".3s",
                                        borderRadius: "12px",
                                        border: selectedCard === item.id ? "2px solid #4F7BFF" : `1px solid ${borderColor}`,
                                        background: selectedCard === item.id ? (isDark ? "#1f2937" : "#F5F8FF") : cardBg,
                                    }}
                                >
                                    <div className="d-flex justify-content-between">
                                        <div className="fs-5" style={{ color: selectedCard === item.id ? "#4f7bff" : textSecondary }}>
                                            {item.icon}
                                        </div>

                                        {selectedCard === item.id && (
                                            <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 22, height: 22, fontSize: 12 }}>
                                                ✓
                                            </div>
                                        )}
                                    </div>

                                    <h6 className="mt-3 fw-bold" style={{ color: textColor }}>{item.title}</h6>
                                    <small style={{ color: textSecondary }}>{item.desc}</small>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        {selectedCard === "linkedin" && (
                            <div className="mt-4">
                                <div className="border rounded p-3" style={{ borderColor }}>
                                    <h6 className="fw-semibold mb-0">Paste LinkedIn Search URL</h6>
                                </div>

                                <div className="border rounded p-3 p-md-4 mt-3" style={{ background: cardBg, borderColor, color: textColor }}>
                                    <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center mb-3 gap-2">
                                        <FaInfoCircle className="text-primary me-2" />

                                        <small className="text-secondary">
                                            Find your target audience with
                                            <span className="text-primary fw-semibold"> LinkedIn Search</span>
                                            {" "}or
                                            <span className="text-primary fw-semibold"> Sales Navigator</span>
                                            {" "}or
                                            <span className="text-primary fw-semibold"> Post URL</span>
                                            {" "}or
                                            <span className="text-primary fw-semibold"> Group URL</span>
                                        </small>

                                        <small className="ms-lg-auto text-primary">Search Guide</small>
                                    </div>

                                    <div className="row g-3">
                                        <div className="col-12 col-lg-10">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="https://www.linkedin.com/search/results/people/?keywords="
                                                value={linkedinUrl}
                                                onChange={(e) => {
                                                    setLinkedinUrl(e.target.value);
                                                    setError("");
                                                }}
                                                style={inputStyle}
                                            />
                                            {error && <small className="text-danger">{error}</small>}
                                        </div>

                                        <div className="col-12 col-lg-2">
                                            <button className="btn w-100" onClick={handleValidate} style={{ background: isDark ? "#4f7bff" : undefined, borderColor: isDark ? "#4f7bff" : undefined, color: "#ffffff" }}>
                                                Validate
                                            </button>
                                        </div>
                                    </div>

                                    <small className="text-secondary mt-3 d-block">Paste the search URL directly from LinkedIn</small>
                                </div>
                            </div>
                        )}

                        {selectedCard === "csv" && (
                            <div className="mt-4">
                                <div className="border rounded p-3 d-flex justify-content-between align-items-center" style={{ borderColor }}>
                                    <div>
                                        <h6 className="fw-semibold mb-0">Upload CSV File</h6>
                                        <small className="text-secondary">Step 1 of 2</small>
                                    </div>
                                    <button className="btn btn-sm">▲</button>
                                </div>

                                <div className="mt-3 rounded p-4 p-md-5 text-center" style={{ border: "2px dashed #6C8CFF", background: isDark ? "#111827" : "#fbfbff", color: textColor }}>
                                    <div className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle" style={{ width: 60, height: 60, background: "#EEF2FF", color: "#4F7BFF", fontSize: 28 }}>
                                        <FaUpload />
                                    </div>

                                    <h6 className="text-primary fw-semibold">Drag a File or click to browse</h6>
                                    <small className="text-secondary d-block">File with up to 100 rows works best</small>
                                    <input type="file" accept=".csv" className="form-control mt-4" onChange={(e) => setCsvFile(e.target.files[0])} />
                                </div>
                                {csvFile && <div className="mt-3 text-success fw-semibold">Selected File : {csvFile.name}</div>}
                                <div className="mt-3">
                                    <button className="btn btn-link text-decoration-none p-0">
                                        <FaUpload className="me-2" />
                                        Download a sample file
                                    </button>
                                </div>
                            </div>
                        )}

                        {selectedCard === "lead" && <div className="alert alert-light border">Lead Lists screen coming in Part 2C.</div>}
                        {selectedCard === "webhook" && <div className="alert alert-light border">Webhook screen coming in Part 2C.</div>}
                    </div>

                    <div className="d-flex justify-content-end mt-5">
                        <button className="btn px-4" style={{ background: "#4F7BFF", color: "#fff", borderRadius: "8px", minWidth: "100px" }}>
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Validation Successful</Modal.Title>
                </Modal.Header>

                <Modal.Body className="text-center">
                    <div className="rounded-circle bg-success text-white mx-auto mb-3 d-flex justify-content-center align-items-center" style={{ width: 70, height: 70, fontSize: 28 }}>
                        ✓
                    </div>

                    <h5>LinkedIn URL Verified</h5>
                    <p className="text-secondary">URL has been validated successfully.</p>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="primary" onClick={() => setShowModal(false)}>
                        OK
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Third;