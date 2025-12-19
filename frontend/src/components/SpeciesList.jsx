import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const SpeciesList = () => {
    const [species, setSpecies] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");
    const API_BASE = process.env.REACT_APP_API_URL;

    useEffect(() => {
        const fetchSpecies = async () => {
            try{
                const res = await axios.get(`${API_BASE}/api/species`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setSpecies(res.data);
                setLoading(false);
            }
            catch(err){
                console.error(err);
                setLoading(false);
            }
        };
        fetchSpecies();
    }, [token]);

    if(loading){
        return <h2 style = {{ color: "white", textAlign: "center" }}>Loading species...</h2>
    }

    return(
        <>
            <Navbar />

            <div className = "dashboard-container">
                <h2 className = "dashboard-title">🌿 Species List</h2>

                <div className = "species-grid">
                    {species.map((item) => (
                        <div className = "species-card" key = {item._id}>
                            {/* IMAGE */}
                            {item.imageUrl && (
                                <img
                                    src = {`${API_BASE}${item.imageUrl}`}
                                    alt = {item.name}
                                    className = "species-image"
                                />
                            )}

                            {/* DETAILS */}
                            <h3>{item.name}</h3>

                            <p><strong>Scientific Name:</strong> {item.scientificName}</p>

                            <p><strong>Type:</strong> {item.type}</p>

                            <p><strong>Habitat:</strong> {item.habitat}</p>

                            <p className = {`status ${item.status?.toLowerCase().split(" ")[0]}`}>
                                {item.status}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default SpeciesList;