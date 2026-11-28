import React from "react";
import { NavLink } from "react-router-dom";
import "./EventsTabs.css";

export default function EventsTabs() {
    return (
        <nav className="centmed-events-tabs" aria-label="Events sections">
            <NavLink end to="/events" className={({ isActive }) => isActive ? "selected" : ""}>Events</NavLink>
            <NavLink end to="/events/gallery" className={({ isActive }) => isActive ? "selected" : ""}>Gallery</NavLink>
        </nav>
    );
}
