import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Image, Form } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import Navigation from '../components/Navigation';
import Sidebar from '../components/Sidebar';
import Feed from '../components/Feed';
import RightSidebar from '../components/RightSidebar';
import '../styles/Home.css';

const Home = () => {
    const { currentUser } = useAuth();
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'John Doe',
            avatar: 'https://i.pravatar.cc/150?img=1',
            content: 'Just finished an amazing project! Feeling productive today 🚀',
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
            timestamp: '2 hours ago',
            likes: 242,
            comments: 18,
            liked: false
        },
        {
            id: 2,
            author: 'Jane Smith',
            avatar: 'https://i.pravatar.cc/150?img=2',
            content: 'Beautiful sunset at the beach today 🌅✨',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop',
            timestamp: '4 hours ago',
            likes: 582,
            comments: 45,
            liked: false
        },
        {
            id: 3,
            author: 'Alex Johnson',
            avatar: 'https://i.pravatar.cc/150?img=3',
            content: 'Coffee and coding - the perfect combination ☕💻',
            image: null,
            timestamp: '6 hours ago',
            likes: 158,
            comments: 12,
            liked: false
        }
    ]);

    const handleLike = (postId) => {
        setPosts(posts.map(post => {
            if (post.id === postId) {
                return {
                    ...post,
                    liked: !post.liked,
                    likes: post.liked ? post.likes - 1 : post.likes + 1
                };
            }
            return post;
        }));
    };

    const handleShare = (postId) => {
        alert('Share functionality will be implemented with Firebase backend');
    };

    return (
        <div className="home-page">
            <Navigation currentUser={currentUser} />

            <Container fluid className="home-container mt-4">
                <Row>
                    {/* Left Sidebar */}
                    <Col lg={3} className="d-none d-lg-block">
                        <Sidebar currentUser={currentUser} />
                    </Col>

                    {/* Main Feed */}
                    <Col lg={6} md={12} className="feed-section">
                        {/* Create Post Card */}
                        <Card className="post-card mb-3 create-post-card">
                            <Card.Body className="p-3">
                                <div className="d-flex align-items-center gap-2">
                                    <Image
                                        src={currentUser?.photoURL || 'https://i.pravatar.cc/150?img=default'}
                                        alt={currentUser?.displayName || 'User'}
                                        roundedCircle
                                        width={40}
                                        height={40}
                                    />
                                    <Form className="flex-grow-1">
                                        <Form.Control
                                            type="text"
                                            placeholder={`What's on your mind, ${currentUser?.displayName?.split(' ')[0] || 'Friend'}?`}
                                            className="create-post-input"
                                            disabled
                                        />
                                    </Form>
                                </div>
                                <div className="divider my-3"></div>
                                <div className="post-actions">
                                    <Button variant="light" className="post-action-btn">
                                        <span className="action-icon">📷</span> Photo/Video
                                    </Button>
                                    <Button variant="light" className="post-action-btn">
                                        <span className="action-icon">😊</span> Feeling
                                    </Button>
                                    <Button variant="light" className="post-action-btn">
                                        <span className="action-icon">📍</span> Check In
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Feed Posts */}
                        <Feed posts={posts} onLike={handleLike} onShare={handleShare} />
                    </Col>

                    {/* Right Sidebar */}
                    <Col lg={3} className="d-none d-lg-block">
                        <RightSidebar />
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Home;
