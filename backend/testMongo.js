const mongoose = require("mongoose");
require("dotenv").config();

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Connected to MongoDB for Test!");

        //SIMPLE TEST SCHEMA
        const testSchema = new mongoose.Schema({
            name: String,
        });

        const Test = mongoose.model("Test", testSchema);

        //Insert sample data
        Test.create({name: "MongoDB Working!"})
            .then(() => {
                console.log("Test data inserted!");
                mongoose.connection.close();
            })
            .catch((err) => console.log("Insert error:", err));
    })
    .catch((err) => console.log("Connection error:", err));