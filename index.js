
let express = require("express");
let app = express();
let multer = require('multer')
let bodyParser = require("body-parser");
let cors = require('cors');
const { count } = require("console");
const connecDB = require("./db")
connecDB()
let User = require("./user")

app.use(bodyParser.urlencoded({ extended: true }));
app.use((cors()))
app.use(express.json())
let port = 8080

app.post("/", async (req, res) => {
    //console.log(req.body)
    let ok = await User.findOne({}).sort({ _id: -1 })
    console.log(ok.id)
    let id = ok.id + 1
    let newUser = new User({ id, ...req.body })
    newUser.save()
        .then((result) => {
            res.status(201).json({ message: "data success", data: result, info: "this is changes" })
        })
        .catch((err) => {
            res.status(501).json({ message: err.message })
        })

})

app.get("/show", async (req, res) => {
    // let {name}=req.params
    let data = await User.find()
    console.log(data)

})

app.post("/update", (req, res) => {
    let { name, age } = req.body
    User.updateOne({ name }, { $set: { age } }, { new: true })
        .then((result) => {
            res.json({ message: "success update", data: result })
        })
})
app.post("/delete/:name", async (req, res) => {
    let { name } = req.params

    let first = await User.deleteOne({ name })
    console.log(first)
        .then((result) => {
            res.json(({ message: "delete successfully", data: result }))
        })
})

let storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "C:/Users/shubh/OneDrive/Documents/universal/free/backend/images")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
})
let upload = multer({ storage: storage });

app.post("/upload", upload.array('File', count), (req, res) => {
    console.log(req.files)

    res.send("saved file succesfully")

})

app.listen(port, () => {
    console.log("start your server");
})

