import React from "react";

const Loader = () =>{
    return (
        <div style = {styles.loaderContainer}>
            <div style = {styles.spinner}></div>
        </div>
    );
};

const styles = {
    loaderContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "30px",
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "5px solid #cbd5e1",
        borderTop: "5px solid #14532d",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    },
};

export default Loader;