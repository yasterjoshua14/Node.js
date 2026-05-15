const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

app.listen(3001, () => {  
	console.log('Server is running on port 3001');
	console.log('Press Ctrl+C to stop the server');
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/s', (req, res) => {
    res.send('Hello');
});

app.post('/data', (req, res) => {
	res.send('Data received!');
});
