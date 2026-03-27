import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        try {
            setError('');
            setLoading(true);
            await login(email, password);
            navigate('/home');
        } catch (error) {
            setError(error.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <Container fluid className="h-100">
                <Row className="h-100 align-items-center justify-content-center">
                    {/* Left Section - Branding */}
                    <Col md={6} className="brand-section d-none d-md-flex align-items-center justify-content-center">
                        <div className="brand-content">
                            <h1 className="brand-title">Infobloom</h1>
                            <p className="brand-subtitle">Connect with friends and the world around you</p>
                            <div className="brand-features">
                                <div className="feature-item">
                                    <div className="feature-icon">📱</div>
                                    <span>Share your moments</span>
                                </div>
                                <div className="feature-item">
                                    <div className="feature-icon">👥</div>
                                    <span>Connect with friends</span>
                                </div>
                                <div className="feature-item">
                                    <div className="feature-icon">🌍</div>
                                    <span>Explore the world</span>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Right Section - Login Form */}
                    <Col md={6} className="form-section d-flex align-items-center justify-content-center">
                        <Card className="auth-card">
                            <Card.Body className="p-4">
                                <h2 className="text-center mb-4 auth-title">Log in to Infobloom</h2>

                                {error && <Alert variant="danger" className="mb-3">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="form-input"
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="form-input"
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Button
                                        variant="primary"
                                        type="submit"
                                        className="w-100 login-btn mb-3"
                                        disabled={loading}
                                    >
                                        {loading ? 'Logging in...' : 'Log In'}
                                    </Button>

                                    <div className="divider">
                                        <span>or</span>
                                    </div>

                                    <Button
                                        variant="outline-primary"
                                        className="w-100 signup-btn"
                                        disabled={loading}
                                    >
                                        Create New Account
                                    </Button>
                                </Form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-2">Don't have an account?</p>
                                    <Link to="/signup" className="signup-link">
                                        Create one now
                                    </Link>
                                </div>

                                <hr className="my-4" />

                                <p className="text-center text-muted small">
                                    Use demo credentials:
                                    <br />
                                    Email: demo@test.com | Password: test123
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
