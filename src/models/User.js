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
    /* profile: {
        type: {
            bio: {
                type: String
            },
            avatar: {
                type: String
            },
        }
    } */
}, { 
    toJSON: {
        virtuals: true
    },
    timestamps: true 
});

// virtuals
userSchema.virtual("birthDate").get(function() {
    const year = new Date().getFullYear(); // 2026
    return year - this.age; // 2026 - (age)
})

userSchema.virtual("info").get(function() {
    return `${this.username} ${this.age}`; 
})
// methods => document
userSchema.methods.skillsCount = function() {
    return this.skills.length;
}
// statics => collection => model
userSchema.statics.findByAge = function(age) {
    return this.find().where("age").gte(age);
}

userSchema.statics.findByActive = function(val) {
    return this.find().where({ active: val });
}

// query => like statics but implemenet after find() => example: user.find().byActive(true)
userSchema.query.byActive = function(val) {
    return this.where({ active: val });
}

const model = mongoose.model("User", userSchema)

module.exports = model