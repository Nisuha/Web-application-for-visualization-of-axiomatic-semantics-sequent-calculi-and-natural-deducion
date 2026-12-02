const express = require("express")
const PORT = process.env.PORT || 8000
const cors = require("cors")
const { execFile } = require("child_process")

let app = express()
app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    res.send(`Hello World`)
})

app.post("/solve", async (req, res) => {
    let body = req.body;
    console.log(body)
    if (!body || typeof body.userInput !== "string") {
        res.status(400).send("userInput must be a text");
        return;
    }

    execFile("python", ["theoremProver.py", " " + body.userInput + " "], { cwd: __dirname }, (error, stdout, stderr) => {
        if (error && typeof error.code !== "number") {
            console.error(error);
            res.status(500).send("Internal server error");
            return;
        }

        if (error || stderr) {
            res.status(400).send(`An error occurred: ${stderr}`);
            return;
        }

        const result = stdout.trim();
        console.log(result);
        res.json({ result })
    });
})

app.post("/equivalent", async (req, res) => {
    let body = req.body;
    if (!body || typeof body.userInput !== "string") {
        res.status(400).send("userInput must be a text");
        return;
    }

    execFile("python", ["theoremProver.py", "--equivalent", " " + body.userInput + " "], { cwd: __dirname }, (error, stdout, stderr) => {
        if (error && typeof error.code !== "number") {
            console.error(error);
            res.status(500).send("Internal server error");
            return;
        }
        if (error || stderr) {
            res.status(400).send(`An error occurred: ${stderr}`);
            return;
        }
        res.json(JSON.parse(stdout.trim()))
    });
})

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Listening on port ${PORT}`)
    })
}

module.exports = app