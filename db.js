let mongoose = require("mongoose")

let connecDB = function () {
    mongoose.connect("mongodb://127.0.0.1:27017/mydatabase", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
        .then(() => console.log(" MongoDB Connected Successfully"))
        .catch(err => console.log("MongoDB Connection Error:", err));

}


module.exports = connecDB
