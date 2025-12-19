const Species = require("../models/speciesModel");

// Create species
const createSpecies = async(req, res) => {
    try{
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        const {
            name,
            scientificName,
            type,
            habitat,
            status,
            description,
        } = req.body;

        const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

        const species = new Species({
            name,
            scientificName,
            type,
            habitat,
            status,
            description,
            imageUrl
        });

        await species.save();

        res.status(201).json(species);
    }
    catch (error) {
        console.error("CREATE SPECIES ERROR:", error);
        res.status(500).json({ error: "Failed to add species" });
    }
};

// get all species
const getAllSpecies = async (req, res) => {
    try{
        const speciesList = await Species.find();
        res.json(speciesList);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
};

//get one species by id
const getSpeciesById = async (req, res) => {
    try{
        const item = await Species.findById(req.params.id);
        if(!item){
           return res.status(404).json({ message: "Species not found" }); 
        } 

        res.json(item);
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
};

//update species by ID
const updateSpecies = async (req, res) => {
    try{
        let updateData = { ...req.body };

        if(req.file){
            updateData.imageUrl = `/uploads/${req.file.filename}`;
        }

        const updated = await Species.findByIdAndUpdate(
            req.params.id, 
            updateData, 
            { new: true }
        );

        if(!updated){
            return res.status(404).json({ message: "Species not found" });
        }

        res.json({
            message: "Species updated successfully", updated
        });
    }
    catch(err){
        res.status(400).json({ error: err.message });
    }
};

//delete species
const deleteSpecies = async (req, res) => {
    try{
        const deleted = await Species.findByIdAndDelete(req.params.id);
        if(!deleted){
            return res.status(404).json({ message: "Species not found" });
        }

        res.json({ message: "Species deleted successfully" });
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
};

// Search + Filter + Pagination API
const searchSpecies = async(req, res) => {
    try{
        const {name, type, location, page = 1, limit = 10} = req.query;

        let query = {};

        if(name){
            query.name = {$regex: name, $options: "i"};
        }
        if(type){
            query.type = type;
        }
        if(location){
            query.location = {$regex: location, $options: "i"};
        }

        const data = await Species.find(query)
            .limit(Number(limit))
            .skip((page - 1) * Number(limit));

        res.json({
            page: Number(page),
            limit: Number(limit),
            results: data.length,
            data
        });
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    createSpecies,
    getAllSpecies,
    getSpeciesById,
    updateSpecies,
    deleteSpecies,
    searchSpecies
};
