import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <nav className = "navbar">
            <div className = "navbar-left">UTTAR PRADESH BIODIVERSITY SYSTEM</div>

            <div className = "navbar-right">
                <button  onClick = {() => navigate("/add")}>
                    Add Species
                </button>

                <button onClick = {() => navigate("/")}>
                    Species List
                </button>

                <button className = "logout" onClick = {handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;