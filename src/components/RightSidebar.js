import React from 'react';
import { Card, ListGroup, Image, Button } from 'react-bootstrap';
import '../styles/RightSidebar.css';

const RightSidebar = () => {
    const suggestions = [
        { id: 1, name: 'Sarah Wilson', mutual: '5 mutual friends', avatar: 'https://i.pravatar.cc/150?img=4' },
        { id: 2, name: 'Mike Chen', mutual: '12 mutual friends', avatar: 'https://i.pravatar.cc/150?img=5' },
        { id: 3, name: 'Emma Davis', mutual: '8 mutual friends', avatar: 'https://i.pravatar.cc/150?img=6' },
        { id: 4, name: 'David Lee', mutual: '3 mutual friends', avatar: 'https://i.pravatar.cc/150?img=7' },
    ];

    const birthdays = [
        { name: 'Tom Brown', date: 'Today' },
        { name: 'Lisa Anderson', date: 'Tomorrow' },
    ];

    const onlineUsers = [
        { id: 1, name: 'Alex Smith', avatar: 'https://i.pravatar.cc/150?img=8' },
        { id: 2, name: 'Rachel Green', avatar: 'https://i.pravatar.cc/150?img=9' },
        { id: 3, name: 'Mark Johnson', avatar: 'https://i.pravatar.cc/150?img=10' },
        { id: 4, name: 'Sophie Turner', avatar: 'https://i.pravatar.cc/150?img=11' },
    ];

    return (
        <div className="right-sidebar-container">
            {/* Birthdays */}
            {birthdays.length > 0 && (
                <Card className="sidebar-card mb-3">
                    <Card.Header className="sidebar-card-header">
                        <span className="birthday-icon">🎂</span> Birthdays
                    </Card.Header>
                    <ListGroup variant="flush">
                        {birthdays.map((birthday, index) => (
                            <ListGroup.Item key={index} className="birthday-item">
                                <div>
                                    <strong>{birthday.name}</strong>
                                    <p className="text-muted small mb-0">{birthday.date}</p>
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </Card>
            )}

            {/* Online Friends */}
            <Card className="sidebar-card mb-3">
                <Card.Header className="sidebar-card-header">
                    <span className="online-icon">🟢</span> Online Friends
                </Card.Header>
                <ListGroup variant="flush">
                    {onlineUsers.map((user) => (
                        <ListGroup.Item key={user.id} className="online-user-item">
                            <button className="online-user-link" aria-label={`Chat with ${user.name}`}>
                                <div className="position-relative">
                                    <Image
                                        src={user.avatar}
                                        alt={user.name}
                                        roundedCircle
                                        width={40}
                                        height={40}
                                    />
                                    <span className="online-badge"></span>
                                </div>
                                <strong>{user.name}</strong>
                            </button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card>

            {/* Friend Suggestions */}
            <Card className="sidebar-card">
                <Card.Header className="sidebar-card-header">
                    <span className="suggestion-icon">👥</span> People You May Know
                </Card.Header>
                <ListGroup variant="flush">
                    {suggestions.map((suggestion) => (
                        <ListGroup.Item key={suggestion.id} className="suggestion-item">
                            <div className="suggestion-content">
                                <Image
                                    src={suggestion.avatar}
                                    alt={suggestion.name}
                                    roundedCircle
                                    width={50}
                                    height={50}
                                />
                                <div className="suggestion-info">
                                    <strong>{suggestion.name}</strong>
                                    <p className="text-muted small mb-2">{suggestion.mutual}</p>
                                    <div className="suggestion-actions">
                                        <Button size="sm" variant="primary" className="me-2">
                                            Add Friend
                                        </Button>
                                        <Button size="sm" variant="outline-secondary">
                                            Remove
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card>
        </div>
    );
};

export default RightSidebar;
