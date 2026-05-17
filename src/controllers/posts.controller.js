const { default: mongoose } = require("mongoose");
const User = require("../models/User");
const Post = require("../models/Post");

class PostsController {
    getAll = async (req, res) => {
        const posts = await Post.find();
        res.status(200).json({ posts })
    }
    getOne = async (req, res) => {
        const id = req.params.id;
        const post = await Post.findById(id)
            .populate("userId", "-_id -address")

        if(!post) return res.status(404).json("Not Found");

        res.status(200).json({ post })
    }
    add = async (req, res) => {
        const { title, body, userId } = req.body;

        if(!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json("Invalid ID")
        }

        const user = await User.findById(userId);

        if(!user) {
            return res.status(400).json("Invalid ID")
        }

        const post = await Post.create({ title, body, userId });

        res.status(201).json({ post });
    }
    update = async (req, res) => {}
    remove = async (req, res) => {}
}

module.exports = new PostsController();