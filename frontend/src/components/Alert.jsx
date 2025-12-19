import React from "react";

const Alert = ({ message, type }) => {
    if(!message){
        return null;
    }

    return (
        <div style = {{
            background: type === "error" ? "#fee2e2" : "#166534",
            color: type === "error" ? "#b91c1c" : "166534",
            padding: "8px",
            marginBottom: "15px",
            border: type === "error" ? "1px solid #fca5a5" : "1px solid #86efac",
            fontSize: "14px",
            fontWeight: "500",
        }}>
            {message};
        </div>
    );
};

export default Alert;