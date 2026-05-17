const { default: mongoose } = require("mongoose");
const User = require("../models/User");
const ChatGroup = require("../models/ChatGroup");
const UserChatGroup = require("../models/UserChatGroup")

class ChatGroupsController {
    getAll = async (req, res) => {
        const chatGroups = await ChatGroup.find();

        res.status(200).json({ chatGroups })
    }
    getOne = async (req, res) => {
        const id = req.params.id;
        const chatGroup = await ChatGroup.findById(id)

        if(!chatGroup) return res.status(404).json("Not Found");

        const users = await UserChatGroup.find({ groupId: id })
            .populate("userId", "username")

        res.status(200).json({ chatGroup, users })
    }
    add = async (req, res) => {
        const { title, picture } = req.body;

        const chatGroup = await ChatGroup.create({ title, picture });

        res.status(201).json({ chatGroup });
    }
    enterToChatGroup = async (req, res) => {
        const id = req.params.id;
        const chatGroup = await ChatGroup.findById(id)

        if(!chatGroup) return res.status(404).json("Not Found");

        const { userId } = req.body;

        const thisUserIsExistInTheSameGroup = await UserChatGroup.findOne({ userId, groupId: id });

        if(thisUserIsExistInTheSameGroup) return res.status(404).json("You Can Not Make This");

        const userChatGroup = await UserChatGroup.create({ userId, groupId: id });

        res.status(201).json({ data: userChatGroup });
    }
    update = async (req, res) => {}
    remove = async (req, res) => {}
}

module.exports = new ChatGroupsController();