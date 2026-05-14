import React, { useState } from 'react';
import {
    Collapse,
    Navbar,
    NavbarToggler,
    NavbarBrand,
    Nav,
    NavItem,
    NavLink,
    Button
} from 'reactstrap';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import BASE_URL from '../service/restapi';

function Header(props) {
    const [collapsed, setCollapsed] = useState(true);
    const toggleNavbar = () => setCollapsed(!collapsed);

    const runJwtDemo = () => {
        toast.info("Logging in to get JWT...", { position: "top-center", autoClose: 2000 });
        axios.post(`${BASE_URL}/login`, { username: 'admin', password: 'password' })
            .then(res => {
                const token = res.data.token;
                toast.success("JWT received! Accessing protected route...", { position: "top-center", autoClose: 2000 });
                
                // Test the protected route with the token
                setTimeout(() => {
                    axios.get(`${BASE_URL}/demo-jwt`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    }).then(authRes => {
                        toast.success("🔐 " + authRes.data, { position: "top-center", autoClose: 8000 });
                    }).catch(err => {
                        toast.error("JWT Auth Failed: " + err.message, { position: "top-center" });
                    });
                }, 2000);
            })
            .catch(err => {
                toast.error("Login Failed. Ensure backend is restarted with new JWT code.", { position: "top-center" });
            });
    };

    return (
        <div>
            <Navbar className="my-3 rounded glass-nav" expand="md" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(15px)', border: '1px solid rgba(255,255,255,0.2)', padding: '15px 25px' }}>
                <NavbarBrand href="/" className="me-auto text-white fw-bold" style={{ fontSize: '1.5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    ✨ Employee Hub
                </NavbarBrand>
                <NavbarToggler onClick={toggleNavbar} className="me-2" style={{ filter: 'invert(1)' }} />
                <Collapse isOpen={!collapsed} navbar>
                    <Nav navbar className="ms-auto align-items-center">
                        <NavItem>
                            <NavLink href="/" className="text-white fw-semibold mx-2">Home</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink href="/all-employees" className="text-white fw-semibold mx-2">Directory</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink href="/add-employee" className="text-white fw-semibold mx-2">Add New</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink href="/update-employee" className="text-white fw-semibold mx-2">Update</NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink href="/delete-employee" className="text-white fw-semibold mx-2">Delete</NavLink>
                        </NavItem>
                        <NavItem>
                            <Button color="warning" className="fw-bold ms-3 rounded-pill shadow-sm" onClick={runJwtDemo} style={{ letterSpacing: '0.5px' }}>
                                Test JWT 🔐
                            </Button>
                        </NavItem>
                    </Nav>
                </Collapse>
            </Navbar>
            <ToastContainer />
        </div>
    );
}

export default Header;