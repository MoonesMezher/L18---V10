const { Profiler } = require("react")
const Post = require("../models/Post")
const User = require("../models/User")
const Profile = require("../models/Profile")
class UsersController {
    getAll = async (req, res) => {
        const users = await Profile.find().populate("userId")
        
        res.status(200).json({ data: users })
    }

    pagination = async (req, res) => {
        const page = req._page;
        const limit = req._limit;

        // 1 => 5
        // 2 => 5 - 10
        // 3 => 10 - 15
        const total = await User.countDocuments();
        const pages = Math.ceil(total / limit); // 2.1 => 3

        const data = await User
            .find()
            .skip((page - 1) * limit)
            .limit(limit);
        
        const isPrev = page > 1;
        const isNext = page < pages;

        res.status(200).json({
            total,
            pages,
            page,
            isPrev,
            isNext,
            data
        })
    }

    test = async (req, res) => {
        /* const total = await User.countDocuments();

        res.status(200).json(total) */

        /* const users = await User
            .find()
            .select("username age");

        res.status(200).json(users) */

        /* const users = await User
            .find(// { age: { $gt: 20 } })
            .select("age -_id")
            .where("age").gt(20); 

        fn();*/

        /* const users = await User.findByAge(20) */
        
        /* await User.find().where("age").gte(20); //statics

        const user = await User.findById("dwqdwd");

        const skillsCount = user.skills.length; // methods */

        const users = await User.find().byActive(false)

        res.status(200).json(users)
    }

    getById = async (req, res) => {
        const id = req.params.id;
        const user = await User.findById(id); // findOne({ _id: id })

        if(!user) return res.status(404).json("This User Not Found");

        const skills = await user.skillsCount(); // user.skills.length

        res.status(200).json({ data: user, skills })
    }

    add = async (req, res) => {
        const { username, age, skills, email, address } = req.body;

        const user = await User.create({ 
            username, age, active: true, skills, email, address }
        );

        const profile = await Profile.create({ userId: user._id });

        res.status(201).json({ data: user })
    }

    update = async (req, res) => {
        const { username, age } = req.body;

        const id = req.params.id;

        const user = await User.findById(id);

        if(!user) return res.status(404).json("Not Found")

        user.username = username;
        user.age = age;

        await user.save();
        /* await User.findByIdAndUpdate(id, { username, age }) */

        res.status(201).json({ data: user })
    }

    remove = async (req, res) => {
        const id = req.params.id;

        const user = await User.findByIdAndDelete(id);
        
        res.status(200).json({ data: null })
    }

    getUserPosts = async (req, res) => {
        const id = req.params.id;

        const posts = await Post.find({ userId: id }).populate("userId");

        res.status(200).json({ posts })
    }
}

module.exports = new UsersController();