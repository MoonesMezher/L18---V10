const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    bio: {
        type: String
    },
    avatar: {
        type: String
    },
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    }
},{ timestamps: true })

module.exports = mongoose.model("Profile", profileSchema)