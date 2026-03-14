import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiClock, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';
import PlatformCard from './PlatformCard';

const API_BASE = 'http://localhost:8000/api';

const Dashboard = () => {
    const [windows, setWindows] = useState([]);
    const [selectedWindow, setSelectedWindow] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchWindows = async () => {
        try {
            const res = await axios.get(`${API_BASE}/windows`);
            setWindows(res.data);
            if (res.data.length > 0 && !selectedWindow) {
                setSelectedWindow(res.data[0].id);
            }
        } catch (err) {
            setError('Failed to fetch time windows from backend.');
            console.error(err);
        }
    };

    const fetchPosts = async (windowId) => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/posts?window_id=${windowId}`);
            setPosts(res.data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch posts for this window.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWindows();
    }, []);

    useEffect(() => {
        if (selectedWindow) {
            fetchPosts(selectedWindow);
        }
    }, [selectedWindow]);

    const handleRefresh = () => {
        fetchWindows();
        if (selectedWindow) fetchPosts(selectedWindow);
    };

    const groupedPosts = posts.reduce((acc, curr) => {
        if (!acc[curr.tweet_id]) {
            acc[curr.tweet_id] = {
                tweet_id: curr.tweet_id,
                original_text: curr.original_text,
                author: curr.author,
                scraped_at: curr.scraped_at,
                platforms: {},
            };
        }
        acc[curr.tweet_id].platforms[curr.platform] = curr;
        return acc;
    }, {});

    return (
        <div>
            {/* Toolbar */}
            <div className="glass-card toolbar">
                <div className="toolbar-left">
                    <div className="toolbar-icon">
                        <FiClock size={20} />
                    </div>
                    <div>
                        <label className="toolbar-label">Time Window</label>
                        <select
                            className="toolbar-select"
                            value={selectedWindow || ''}
                            onChange={(e) => setSelectedWindow(e.target.value)}
                        >
                            {windows.length === 0 && <option value="">No windows yet — scrape running…</option>}
                            {windows.map(w => (
                                <option key={w.id} value={w.id}>
                                    {new Date(w.start_time + 'Z').toLocaleTimeString()} – {new Date(w.end_time + 'Z').toLocaleTimeString()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <button className="refresh-btn" onClick={handleRefresh}>
                    <FiRefreshCw className={loading ? 'spin' : ''} size={15} />
                    Refresh Data
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="alert-error">
                    <FiAlertCircle size={18} />
                    {error}
                </div>
            )}

            {/* Content */}
            {loading ? (
                <div className="loading-wrapper">
                    <div className="spinner" />
                </div>
            ) : Object.keys(groupedPosts).length === 0 ? (
                <div className="empty-state">
                    <p>No posts found in this 30-minute window.</p>
                    <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>@WatcherGuru may not have posted recently. The system will auto-check every 30 minutes.</p>
                </div>
            ) : (
                <div className="tweet-groups">
                    {Object.values(groupedPosts).map(tweetGroup => (
                        <div key={tweetGroup.tweet_id}>
                            <div className="original-tweet-card">
                                <div className="original-tweet-meta">
                                    <span className="original-tweet-badge">Original Tweet · @{tweetGroup.author}</span>
                                    <span className="original-tweet-time">
                                        {new Date(tweetGroup.scraped_at + 'Z').toLocaleString()}
                                    </span>
                                </div>
                                <p className="original-tweet-text">{tweetGroup.original_text}</p>
                            </div>

                            <div className="platform-grid">
                                {['telegram', 'instagram', 'discord', 'threads', 'whatsapp'].map(platform => (
                                    <PlatformCard
                                        key={platform}
                                        platform={platform}
                                        data={tweetGroup.platforms[platform]}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
