const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('index', { error: null });
});

app.post('/calculate', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height) / 100;

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.render('index', { error: "Please enter positive numbers!" });
    }

    const bmiValue = (weight / (height * height)).toFixed(2);
    let category = "Normal weight";
    let color = "green";

    if (bmiValue < 18.5) {
        category = "Underweight";
        color = "yellow";
    } else if (bmiValue < 25) {
        category = "Normal weight";
        color = "green";
    } else if (bmiValue < 30) {
        category = "Overweight";
        color = "orange";
    } else {
        category = "Obesity";
        color = "red";
    }

    res.render('result', { bmiValue, category, color });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
