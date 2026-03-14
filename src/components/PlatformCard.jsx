import React from 'react';
import { FaTelegramPlane, FaInstagram, FaDiscord, FaWhatsapp } from 'react-icons/fa';
import { SiThreads } from 'react-icons/si';

const platformConfig = {
    telegram: { icon: FaTelegramPlane, headerClass: 'telegram-header', iconClass: 'telegram-icon' },
    instagram: { icon: FaInstagram, headerClass: 'instagram-header', iconClass: 'instagram-icon' },
    discord: { icon: FaDiscord, headerClass: 'discord-header', iconClass: 'discord-icon' },
    threads: { icon: SiThreads, headerClass: 'threads-header', iconClass: 'threads-icon' },
    whatsapp: { icon: FaWhatsapp, headerClass: 'whatsapp-header', iconClass: 'whatsapp-icon' },
};

const PlatformCard = ({ platform, data }) => {
    const config = platformConfig[platform.toLowerCase()] || platformConfig.telegram;
    const Icon = config.icon;

    if (!data) {
        return (
            <div className="platform-card platform-card-empty">
                <Icon className={config.iconClass} size={28} />
                <p>{platform}</p>
                <small>No data for this window</small>
            </div>
        );
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(data.formatted_content).catch(() => { });
    };

    return (
        <div className="platform-card">
            <div className={`platform-card-header ${config.headerClass}`}>
                <Icon className={config.iconClass} size={17} />
                <span>{platform}</span>
            </div>

            {data.image_url && (
                <img
                    src={data.image_url}
                    alt="Extracted citation media"
                    className="platform-img"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
            )}

            <div className="platform-content">
                {data.formatted_content}
            </div>

            <div className="platform-footer">
                <span>Ready to post</span>
                <button className="copy-btn" onClick={handleCopy}>Copy</button>
            </div>
        </div>
    );
};

export default PlatformCard;
