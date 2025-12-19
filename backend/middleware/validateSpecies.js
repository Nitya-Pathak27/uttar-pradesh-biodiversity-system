function validateSpecies(req, res, next){

    if(!req.body){
        return res.status(400).json({error: "Request body is missing"});
    }

    const{name, scientificName, type, habitat, location, status, description, imageUrl} = req.body;

    //Helper function: check empty string
    const isEmpty = (val) => !val || val.trim() === "";

    // ============NAME VALIDATION============
    if(isEmpty(name)){
        return res.status(400).json({error: "Name is required"});
    }

    if(name.length < 2 || name.length > 50){
        return res.status(400).json({error: "Name must be 2-50 characters"});
    }
    if(!/^[A-Za-z\s]+$/.test(name)){
        return res.status(400).json({error: "Name can contain only letters and spaces"});
    }

    //========SCIENTIFIC NAME========
    if(isEmpty(scientificName)){
        return res.status(400).json({error: "Scientific name is required"});
    }
    if(!/^[A-Z][a-z]+(\s[a-z]+)*$/.test(scientificName)){
        return res.status(400).json({
            error: "Scientific name must be in format: Panthera pardus"
        });
    }

    // ========TYPE VALIDATION (case-sensitive)======
    const validTypes = ["mammal", "bird", "reptile", "insect", "plant", "aquatic"];

    if(isEmpty(type) || !validTypes.includes(type.toLowerCase())){
        return res.status(400).json({
            error: `Type must be one of: ${validTypes.join(", ")}`
        });
    }

    //=====HABITAT OPTIONAL BUT VALID IF PROVIDED=========
    if(habitat && habitat.length > 100){
        return res.status(400).json({error: "Habitat must be under 100 character"});
    }

    //======LOCATION VALIDATION========
    if(location && !/^[A-Za-z\s]+$/.test(location)){
        return res.status(400).json({
            error: "Location must contain only letters"
        });
    }

    //=========STATUS (case-sensitive)========
    const validStatus = [
        "least concern",
        "near threatened",
        "vulnerable",
        "endangered",
        "critically endangered",
        "extinct"
    ];

    if(status && !validStatus.includes(status.toLowerCase())){
        return res.status(400).json({
            error: `Status must be one of: ${validStatus.join(", ")}`
        });
    }

    //========DESCRIPTION==========
    if(description && description.length < 10){
        return res.status(400).json({
            error: "Description must be at least 10 characters"
        });
    }

    //========IMAGE URL VALIDATION==========
    if(imageUrl && !/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif)$/i.test(imageUrl)){
        return res.status(400).json({
            error: "Image URL must be valid HTTP/HTTPS image link"
        });
    }

    next();
}

module.exports = validateSpecies;