import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Alert from "../components/Alert";
import Loader from "../components/Loader";

const AddSpecies = () => {
    const [formData, setFormData] = useState({
        name: "",
        scientificName: "",
        type: "", 
        habitat: "",
        status: "",
        description: ""
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = ("");

    useEffect(() => {
        if(message) {
            const timer = setTimeout(() => setMessage(""), 2000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    // Handle text inputs
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle image upload
    const handleImage = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if(!token){
            alert("You must be logged in to add a species.");
            return;
        }

        //Prepare formData for upload
        const data = new FormData();
        Object.keys(formData).forEach((key) => data.append(key, formData[key]));

        if(image){
            data.append("image", image);
        }

        try{
            setLoading(true);
            await axios.post(`${process.env.REACT_APP_API_URL}/api/species`, data, {
                headers: { 
                    Authorization : `Bearer ${token}`,
                    "Content-Type" : "multipart/form-data"
                }
            });

            setLoading(false);
            alert("Species added successfully!");
            window.location.href = "/";           //redirect to list page
        }
        catch(err){
            setLoading(false);
            alert("Error adding species: " + (err.response?.data?.error || err.message));
        }
    };

    return (
        <div className = "page-container">
            <div className = "form-card">
                <Navbar />
                {loading && <Loader />}
                <h2 className = "form-title">Add New Species</h2>

                <Alert message = {message} type = {messageType} />

                <form onSubmit = {handleSubmit}>

                    <input type = "text" name = "name" placeholder = "Name" onChange = {handleChange} required /><br /><br />

                    <input type = "text" name = "scientificName" placeholder = "Scientific Name" onChange = {handleChange} required/><br /><br />

                    <input type = "text" name = "type" placeholder = "Type (mammal, bird, reptile, insect, plant, aquatic)" onChange = {handleChange} required /><br /><br />

                    <input type = "text" name = "habitat" placeholder = "Habitat" onChange = {handleChange} required /><br /><br />

                    <input type = "text" name = "status" placeholder = "Status (Endangered...)" onChange = {handleChange} required /><br /><br />

                    <textarea className = "form-input"  name = "description" placeholder = "Description" onChange = {handleChange}></textarea><br /><br />

                    <input type = "file" name = "image" onChange = {handleImage} /><br /><br />

                    <button type = "submit" disabled = {loading}>{loading ? "Adding..." : "Add Species"}</button>
                </form>
            </div>
        </div>
    );
};

export default AddSpecies;