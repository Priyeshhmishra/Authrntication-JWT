require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("Connected to MongoDB"))
.catch(err=> console.log(err));
app.use("/api/auth", require("./routes/auth"));
app.listen(process.env.PORT, () => {
    console.log("server running on port 5000");
});