const express = require('express');
require('dotenv').config();

const app = express();
const port = 3000;
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).send("Current time: " + new Date().toLocaleString());
});

app.listen(port, () => {
    console.log('App listening on port: http://localhost:', port);
})
