const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadPath = path.join(__dirname, "..", "uploads");
if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath);
}

// storage location + rename file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

// file type validation (image only)
const fileFilter = (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const isValid = allowed.test(path.extname(file.originalname).toLowerCase()) && allowed.test(file.mimetype);

    if(isValid){
        cb(null, true);
    }
    else{
        cb(new Error("Only image files are allowed!"));
    }
};

const upload = multer({
    storage
});

module.exports = upload;