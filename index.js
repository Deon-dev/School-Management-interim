require('dotenv').config();

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Student = require('./models/student')


// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');



// Database connection
mongoose.connect(process.env.DATABASE_LOCAL)
    .then(() => console.log('Connected to Mongodb'))
    .catch(err => console.error('Connection unsuccessful', err));

// routes
app.get('/', async(req, res) => {
    try {
        const students = await Student.find();
        res.render('index', { students });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.get('/add', (req, res) => {
    res.render('add');
});

app.post('/add', async (req, res) => {
    const { name, email, age, grade } = req.body;
    try {
        const newStudent = new Student({ name, email, age, grade }); // added age
        await newStudent.save();
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.get('/student/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('student', { student });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.get('/edit/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('edit', { student }); // render 'edit' view
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.post('/edit/:id', async (req, res) => {
    const { name, email, age, grade } = req.body;
    try {
        await Student.findByIdAndUpdate(req.params.id, {
            name, email, age, grade
        });
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.post('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});