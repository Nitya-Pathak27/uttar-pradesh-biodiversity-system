const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const validateSpecies = require("../middleware/validateSpecies");
const auth = require("../middleware/authMiddleware");

const{
    createSpecies,
    getAllSpecies,
    getSpeciesById,
    updateSpecies,
    deleteSpecies,
    searchSpecies
} = require("../controllers/speciesController");

//Routes
router.post(
    "/",
    auth,
    upload.single("image"),
    validateSpecies,
    createSpecies
);

router.get("/", auth, getAllSpecies);

//Search + Filter + Pagination
router.get("/search/filter", auth, searchSpecies);

router.put("/update/:id", auth, upload.single("image"), validateSpecies, updateSpecies);

router.delete("/:id", auth, deleteSpecies);

router.get("/:id", auth, getSpeciesById);

module.exports = router;