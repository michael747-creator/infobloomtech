import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Auth.css';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !confirmPassword) {
            setError('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            setError('');
            setLoading(true);
            await signup(email, password, name);
            navigate('/home');
        } catch (error) {
            setError(error.message || 'Failed to create account');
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
                            <p className="brand-subtitle">Join millions of people connecting worldwide</p>
                            <div className="brand-features">
                                <div className="feature-item">
                                    <div className="feature-icon">🚀</div>
                                    <span>Get started instantly</span>
                                </div>
                                <div className="feature-item">
                                    <div className="feature-icon">🎉</div>
                                    <span>Enjoy amazing features</span>
                                </div>
                                <div className="feature-item">
                                    <div className="feature-icon">🔒</div>
                                    <span>Your data is secure</span>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Right Section - Signup Form */}
                    <Col md={6} className="form-section d-flex align-items-center justify-content-center">
                        <Card className="auth-card">
                            <Card.Body className="p-4">
                                <h2 className="text-center mb-4 auth-title">Create Your Account</h2>

                                {error && <Alert variant="danger" className="mb-3">{error}</Alert>}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Full Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="form-input"
                                            disabled={loading}
                                        />
                                    </Form.Group>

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

                                    <Form.Group className="mb-3">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="At least 6 characters"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="form-input"
                                            disabled={loading}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label>Confirm Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Confirm your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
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
                                        {loading ? 'Creating Account...' : 'Sign Up'}
                                    </Button>
                                </Form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-0">Already have an account?</p>
                                    <Link to="/login" className="signup-link">
                                        Log in here
                                    </Link>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Signup;
