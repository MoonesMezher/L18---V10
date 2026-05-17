require("dotenv").config()
const express = require("express");
const app = express();

const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());
app.use(require("morgan")("dev"));

app.get("/api/health", (req, res) => res.status(200).json("Server is Healthy"))
app.use("/api/v1/users", require("./routes/users.route"));
app.use("/api/v1/posts", require("./routes/posts.route"));
app.use("/api/v1/groups", require("./routes/groups.route"))

app.use(errorHandler)
app.use(notFound)

const PORT = process.env.PORT;
const MONGODB_URL = process.env.MONGODB_URL;

const mongoose = require("mongoose");

mongoose.connect(MONGODB_URL)
    .then(() => {
        console.log("Connected to MONGODB Successfully");
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        })
    })
    .catch(err => {
        console.log('Error MONGODB', err.message);
    })
