import React from 'react';
import { Card, ListGroup, Image, Badge } from 'react-bootstrap';
import '../styles/Sidebar.css';

const Sidebar = ({ currentUser }) => {
    const menuItems = [
        { icon: '👤', label: 'My Profile', link: '#profile' },
        { icon: '👥', label: 'Friends', link: '#friends' },
        { icon: '💬', label: 'Messages', link: '#messages', badge: '5' },
        { icon: '📷', label: 'Photos', link: '#photos' },
        { icon: '📺', label: 'Videos', link: '#videos' },
        { icon: '🎯', label: 'Events', link: '#events', badge: '2' },
        { icon: '📰', label: 'Pages', link: '#pages' },
        { icon: '👁️', label: 'Saved', link: '#saved' },
        { icon: '⭐', label: 'Memories', link: '#memories' },
    ];

    const groups = [
        { name: 'React Developers', members: '2.4K' },
        { name: 'Web Designers', members: '1.8K' },
        { name: 'Tech Enthusiasts', members: '5.2K' },
    ];

    return (
        <div className="sidebar-container">
            {/* User Card */}
            <Card className="user-card mb-3">
                <Card.Body>
                    <div className="text-center">
                        <Image
                            src={currentUser?.photoURL || 'https://i.pravatar.cc/150?img=default'}
                            alt={currentUser?.displayName}
                            roundedCircle
                            width={80}
                            height={80}
                            className="mb-3"
                        />
                        <h6 className="mb-1">{currentUser?.displayName || 'User'}</h6>
                        <p className="text-muted small">{currentUser?.email}</p>
                    </div>
                </Card.Body>
            </Card>

            {/* Menu Items */}
            <Card className="menu-card mb-3">
                <ListGroup variant="flush">
                    {menuItems.map((item, index) => (
                        <ListGroup.Item key={index} className="menu-item">
                            <a href={item.link} className="menu-link">
                                <span className="menu-icon">{item.icon}</span>
                                <span className="menu-label">{item.label}</span>
                                {item.badge && <Badge bg="primary" className="ms-auto">{item.badge}</Badge>}
                            </a>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card>

            {/* Groups Section */}
            <Card className="groups-card">
                <Card.Header className="groups-header">
                    <strong>👥 Your Groups</strong>
                </Card.Header>
                <ListGroup variant="flush">
                    {groups.map((group, index) => (
                        <ListGroup.Item key={index} className="group-item">
                            <button className="group-link" aria-label={group.name}>
                                <div className="group-info">
                                    <strong>{group.name}</strong>
                                    <p className="text-muted small">{group.members} members</p>
                                </div>
                                <span className="text-muted">›</span>
                            </button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card>
        </div>
    );
};

export default Sidebar;
