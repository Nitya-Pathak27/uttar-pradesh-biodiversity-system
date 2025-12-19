import axios from "axios";

const API_URL = "http://localhost:5000/api/species";

// Get all species
export const getAllSpecies = async () => {
    try{
        const res = await axios.get(API_URL);
        return res.data;
    }
    catch(err){
        console.error("Error fetching species :", err);
        return [];
    }
}