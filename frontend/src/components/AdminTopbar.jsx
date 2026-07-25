import React from "react";

function AdminTopbar({ title }) {
    return (
        <header className="topbar">

            <div className="topbar-title">
                {title}
            </div>

            <div className="topbar-search">
                <span className="search-icon">🔍</span>

                <input
                    type="text"
                    placeholder="Quick search across platform..."
                />
            </div>

        </header>
    );
}

export default AdminTopbar;