const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        trim: true,
        required: true,
        minLength: 3,
        maxLength: 40
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        match: [/^[a-zA-Z](?!.*\.\.)(?!.*\+\.)(?!.*\_\+)(?!.*\.$)[a-zA-Z\d\.\+]{1,}[a-zA-Z\d]@(gmail|outlook|yahoo)\.com$/, "please enter a valid email"]
    },
    url: {
        type: String,
        trim: true,
        required: true
    }
})

module.exports = mongoose.model("User", userSchema)