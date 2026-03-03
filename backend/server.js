const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const tagRoutes = require("./routes/tagRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/smartTagDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/tags", tagRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));