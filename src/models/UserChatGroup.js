const mongoose = require("mongoose");

const userChatGroupSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    groupId: {
        type: mongoose.Types.ObjectId,
        ref: "ChatGroup"
    }
}, { timestamps: true })

module.exports = mongoose.model("UserChatGroup", userChatGroupSchema);