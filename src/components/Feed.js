import React from 'react';
import { Card, Image, Button } from 'react-bootstrap';
import '../styles/Feed.css';

const Feed = ({ posts, onLike, onShare }) => {
    return (
        <div className="feed-container">
            {posts.map((post) => (
                <Card key={post.id} className="post-card mb-3">
                    {/* Post Header */}
                    <Card.Body className="post-header p-3">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center gap-2">
                                <Image
                                    src={post.avatar}
                                    alt={post.author}
                                    roundedCircle
                                    width={40}
                                    height={40}
                                />
                                <div>
                                    <strong className="d-block">{post.author}</strong>
                                    <small className="text-muted">{post.timestamp}</small>
                                </div>
                            </div>
                            <Button variant="light" className="more-btn">
                                ···
                            </Button>
                        </div>
                    </Card.Body>

                    <div className="divider"></div>

                    {/* Post Content */}
                    <Card.Body className="post-content p-3">
                        <p className="mb-3">{post.content}</p>
                        {post.image && (
                            <Image
                                src={post.image}
                                alt="Post"
                                className="post-image w-100 rounded"
                            />
                        )}
                    </Card.Body>

                    {/* Post Stats */}
                    <Card.Body className="post-stats p-3 py-2">
                        <div className="d-flex justify-content-between text-muted small">
                            <span>👍 {post.likes} Likes</span>
                            <span>{post.comments} Comments</span>
                        </div>
                    </Card.Body>

                    <div className="divider"></div>

                    {/* Post Actions */}
                    <Card.Body className="post-actions p-2">
                        <Button
                            variant="light"
                            className="action-btn w-100"
                            onClick={() => onLike(post.id)}
                        >
                            <span className="action-icon">{post.liked ? '👍' : '🤍'}</span>
                            <span>{post.liked ? 'Liked' : 'Like'}</span>
                        </Button>
                        <Button variant="light" className="action-btn w-100">
                            <span className="action-icon">💬</span>
                            <span>Comment</span>
                        </Button>
                        <Button
                            variant="light"
                            className="action-btn w-100"
                            onClick={() => onShare(post.id)}
                        >
                            <span className="action-icon">📤</span>
                            <span>Share</span>
                        </Button>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );
};

export default Feed;
