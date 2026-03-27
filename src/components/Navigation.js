import React, { useState } from 'react';
import { Navbar, Nav, Container, Image, Dropdown, Form, InputGroup } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Navigation.css';

const Navigation = ({ currentUser }) => {
    const { logout } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            alert('Failed to logout: ' + error.message);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            // Implement search functionality
            console.log('Search for:', searchTerm);
        }
    };

    return (
        <Navbar bg="light" expand="lg" className="navbar-custom sticky-top shadow-sm">
            <Container fluid className="px-4">
                <Navbar.Brand className="brand-logo">
                    <Link to="/home" className="text-decoration-none">
                        <strong>Infobloom</strong>
                    </Link>
                </Navbar.Brand>

                {/* Search Bar */}
                <Form className="search-form d-none d-md-flex ms-3 me-3" onSubmit={handleSearch}>
                    <InputGroup>
                        <InputGroup.Text className="search-icon">🔍</InputGroup.Text>
                        <Form.Control
                            type="text"
                            placeholder="Search Infobloom"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </InputGroup>
                </Form>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center gap-3">
                        {/* Navigation Links */}
                        <Nav.Link href="/home" className="nav-link-custom">
                            <span className="nav-icon">🏠</span>
                            <span className="d-md-none">Home</span>
                        </Nav.Link>

                        <Nav.Link href="#" className="nav-link-custom">
                            <span className="nav-icon">👥</span>
                            <span className="d-md-none">Friends</span>
                        </Nav.Link>

                        <Nav.Link href="#" className="nav-link-custom">
                            <span className="nav-icon">👁️</span>
                            <span className="d-md-none">Watch</span>
                        </Nav.Link>

                        <Nav.Link href="#" className="nav-link-custom">
                            <span className="nav-icon">🎮</span>
                            <span className="d-md-none">Games</span>
                        </Nav.Link>

                        <div className="divider-vertical"></div>

                        {/* Notifications */}
                        <Nav.Link href="#" className="nav-link-custom position-relative">
                            <span className="nav-icon">🔔</span>
                            <span className="badge badge-danger">3</span>
                        </Nav.Link>

                        {/* Messages */}
                        <Nav.Link href="#" className="nav-link-custom position-relative">
                            <span className="nav-icon">💬</span>
                            <span className="badge badge-danger">5</span>
                        </Nav.Link>

                        {/* User Dropdown */}
                        <Dropdown className="user-dropdown">
                            <Dropdown.Toggle
                                id="user-dropdown"
                                className="user-toggle"
                                variant="none"
                            >
                                <Image
                                    src={currentUser?.photoURL || 'https://i.pravatar.cc/150?img=default'}
                                    alt={currentUser?.displayName || 'User'}
                                    roundedCircle
                                    width={35}
                                    height={35}
                                    className="user-avatar"
                                />
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end" className="user-menu">
                                <Dropdown.Item disabled className="user-info">
                                    <strong>{currentUser?.displayName || 'User'}</strong>
                                    <br />
                                    <small className="text-muted">{currentUser?.email}</small>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item href="#profile">👤 View Profile</Dropdown.Item>
                                <Dropdown.Item href="#settings">⚙️ Settings & Privacy</Dropdown.Item>
                                <Dropdown.Item href="#help">❓ Help & Support</Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item onClick={handleLogout} className="logout-btn">
                                    🚪 Log Out
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
