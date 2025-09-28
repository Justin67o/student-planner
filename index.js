const express = require('express');
const app = express();
const path = require('path')

// routers
const assignmentsRouter = require('./routes/assignments');
const clubsRouter = require('./routes/clubs');
const coursesRouter = require('./routes/courses');
const foodRouter = require('./routes/food');
const suppliesRouter = require('./routes/supplies');


app.get('/', (req, res) => {
    res.send('Hello World!');
})

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})