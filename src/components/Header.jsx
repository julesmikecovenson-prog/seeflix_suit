import React from "react";
import { Link } from "react-router-dom"; // 1. Ou dwe enpòte Link paske w ap itilize li

function Header() {
    return (
        <header className="header">
            <div className="header-bg"></div>

            <nav className="navbar">
                <Link to="/" className="logo">Seeflix</Link>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/media">Media</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header; 