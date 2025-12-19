const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//USER REGISTER
const register = async (req, res) => {
    try{
        const{name, email, password, role} = req.body;

        //email already exists?
        const exist = await User.findOne({email});
        if(exist){
            return res.status(400).json({error: "Email already registered"});
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();
        res.json({message: "User registered successfully"});
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};

// LOGIN
const login = async(req, res) => {
    try{
        const{email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({error: "Invalid email"});
        }
        const match = await bcrypt.compare(password, user.password);
        if(!match){
            return res.status(400).json({error: "Invalid password"});
        }

        // create jwt token
        const token = jwt.sign(
          {id: user._id, role: user.role},
          "SECRET123",  
          {expiresIn: "1h"}
        );

        res.json({message: "Login successful", token});
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};

module.exports = {register, login};