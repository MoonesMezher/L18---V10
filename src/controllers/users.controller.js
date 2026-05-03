const User = require("../models/User")
class UsersController {
    getAll = async (req, res) => {
        const users = await User.find()
        res.status(200).json({ data: users })
    }

    test = async (req, res) => {
        /* const total = await User.countDocuments();

        res.status(200).json(total) */

        /* const users = await User
            .find()
            .select("username age");

        res.status(200).json(users) */
        const users = await User
            .find(/* { age: { $gt: 20 } } */)
            .select("age -_id")
            .where("age").gt(20); 

        fn();

        res.status(200).json(users)
    }

    getById = async (req, res) => {
        const id = req.params.id;
        const user = await User.findById(id); // findOne({ _id: id })

        if(!user) return res.status(404).json("This User Not Found");

        res.status(200).json({ data: user })
    }

    add = async (req, res) => {
        const { username, age, skills, email, address } = req.body;

        const user = await User.create({ 
            username, age, active: true, skills, email, address }
        );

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
}

module.exports = new UsersController();