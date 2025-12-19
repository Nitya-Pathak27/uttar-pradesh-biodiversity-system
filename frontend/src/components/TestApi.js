import React, {useEffect, useState} from "react";
import { getAllSpecies } from "../api/speciesApi";

const TestApi = () => {
    const [species, setSpecies] = useState([]);

    useEffect(() => {
        getAllSpecies().then(data => setSpecies(data));
    }, []);

    return(
        <div>
            <h1>All Species</h1>
            <ul>
                {species.map(s => (
                    <li key = {s._id}>
                        <strong>{s.name}</strong> - {s.type} - {s.location}
                        <br/>
                        {s.imageUrl && <img src = {`http://localhost:5000${s.imageUrl}`} alt = {s.name} width = "100" />}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TestApi;