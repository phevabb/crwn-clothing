import React from "react";
import { useNavigate, useMatch } from "react-router-dom";

const MenuItem = ({ title, imageUrl, size, linkUrl }) => {
    const navigate = useNavigate();
    const match = useMatch("/*"); // matches current URL pattern

    return (
        <div
            style={{ backgroundImage: `url(${imageUrl})` }}
            onClick={() => navigate(`${match.pathnameBase}${linkUrl}`)}
            className={`${size} menu-item`}
        >
            <div className="content">
                <h1 className="title">{title.toUpperCase()}</h1>
                <span className="subtitle">SHOP NOW</span>
            </div>
        </div>
    );
};

export default MenuItem;
