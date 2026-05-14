import React from "react";

const Footer = () => {
    return (
        <div className="mt-5 mb-3" style={{ width: "100%" }}>
            <footer className="text-center text-white p-4 rounded glass-card" style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="d-flex flex-column align-items-center justify-content-center">
                    <p className="mb-1 fw-bold" style={{ letterSpacing: '1px' }}>
                        ✨ Employee Management System ✨
                    </p>
                    <p className="mb-0 text-white-50" style={{ fontSize: '0.9rem' }}>
                        © {new Date().getFullYear()} All Rights Reserved. Crafted with React & Spring Boot.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Footer;