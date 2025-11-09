let mongoose = require("mongoose")

let userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    clgName: { type: String },
    id: { type: Number, required: true }
})




module.exports = mongoose.model("User", userSchema)
 