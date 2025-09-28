const express = require('express');
const app = express();
const path = require('path')
const PORT = process.env.PORT || 3000;
const expressLayouts = require('express-ejs-layouts');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');  

// routers
const assignmentsRouter = require('./routes/assignments');
const clubsRouter = require('./routes/clubs');
const coursesRouter = require('./routes/courses');
const foodRouter = require('./routes/food');
const suppliesRouter = require('./routes/supplies');

app.use('/courses', coursesRouter);

app.use(express.urlencoded({ extended: true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')))

app.get('/', (req, res) => {
    res.render('index');
})

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})