const express = require('express');
const app = express();

app.use(express.json());

app.get('/search', (req, res) => {
    res.send("INSIDE SEARCH API!");
});

app.get('/view', (req, res) => {
    res.send("INSIDE VIEW API");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
