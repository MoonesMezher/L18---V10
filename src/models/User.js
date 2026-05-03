const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: String,
    age: Number,
    active: Boolean,
    email: {
        type: String,
        required: true,
        unique: true,
        /* lowercase: true */
        /* minLength: 10,
        maxLenght: 20 */
        /* validate: {
            validator: (val) => {
                return `ddsd`.test(val)
            },
            message: "Invalid Email"
        } */
    },
    skills: [String],
    address: {
        code: String,
        location: String
    }
}, { timestamps: true });

const model = mongoose.model("User", userSchema)

module.exports = model