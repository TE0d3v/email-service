const express = require('express');
const cors = require('cors');
const app = express();
const port = 1200;
require('dotenv').config();

const emailRoutes =  require("./src/routes/email")

app.use(express.json())

app.use(cors({
    origin: 'http://localhost:4467',
    methods: ['GET', 'POST']
}))

app.use("/email", emailRoutes)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})