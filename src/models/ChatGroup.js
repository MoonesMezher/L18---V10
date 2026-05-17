const mongoose = require("mongoose");

const chatGroupSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    picture: {
        type: String,
    },
    isPublic: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

module.exports = mongoose.model("ChatGroup", chatGroupSchema);