const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
require('dotenv').config();
const PORT = process.env.PORT || 5000;

const app = express();

//Middlewarres
app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("uploads"));

//IMPORT routes
const speciesRoutes = require("./routes/speciesRoutes");

// USE routes
app.use("/api/species", speciesRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

//IMPORT Model
const Species = require('./models/speciesModel');

//Test route to check MongoDB
app.get("/test-species", async(req, res) =>{
    try{
        const species = await Species.find();
        res.json(species);
    }
    catch(err){
        res.status(500).send(err.message);
    }
});

//Basic route
app.get("/", (req, res) => {
    res.send("Uttar Pradesh Biodiversity Backend Running...");
});

//Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.log("MongoDB Error:", err));

app.listen(PORT, () => console.log(`Server running on ${PORT}`));