import React, { useState, useEffect } from "react";
import axios from "axios";
import Alert from "../components/Alert";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

const Login = ({ setToken }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const navigate = useNavigate();
    
    useEffect(() => {
        if(message){
            const timer = setTimeout (() => setMessage(""), 2000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try{
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, { email, password });

            setMessage("Login successful!");
            setMessageType("success");

            localStorage.setItem("token", res.data.token);   
            setToken(res.data.token);                  //save token
            navigate("/");
        }
        catch(err){
            setMessage(err.response?.data?.message || "Invalid username or password");
            setMessageType("error");
        }
        finally{
            setLoading(false);
        }
    };

    return(
        <div className = "login-page">
            <div className = "login-card">
                {loading && <Loader />}
                <h2 className = "login-title">Login</h2>

                <Alert message = {message} type = {messageType} />
            
                <form onSubmit = {handleLogin}>
                    <input type = "email" placeholder = "Email" value = {email} onChange = {e => setEmail(e.target.value)} required /><br /><br />

                    <input type = "password" placeholder = "Password" value = {password} onChange = {e => setPassword(e.target.value)} required /><br /><br />

                    <button type = "submit">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;