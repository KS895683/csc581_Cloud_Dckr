const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 8080;

const {
  MONGO_USERNAME = 'sharkUser',
  MONGO_PASSWORD = 'KathySharkMongo',
  MONGO_HOSTNAME = 'mongodb',
  MONGO_PORT = '27017',
  MONGO_DB = 'sharkinfo'
} = process.env;

const url = `mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOSTNAME}:${MONGO_PORT}/${MONGO_DB}?authSource=admin`;

mongoose.connect(url)
  .then(() => console.log(' MongoDB connected'))
  .catch(err => console.error(' MongoDB error:', err.message));

const sharkSchema = new mongoose.Schema({
  name: String,
  character: String
});
const Shark = mongoose.model('Shark', sharkSchema);

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/sharks', async (req, res) => {
  try {
    const sharks = await Shark.find({});
    res.render('sharks', { sharks });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error loading sharks');
  }
});

app.post('/sharks/addshark', async (req, res) => {
  console.log('POST received:', req.body);
  try {
    const { name, character } = req.body;
    const newShark = new Shark({ name, character });
    await newShark.save();
    console.log('Shark added:', name);
    res.redirect('/sharks');
  } catch (err) {
    console.error('Error saving:', err);
    res.status(400).send('Unable to save shark');
  }
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}/sharks`);
});
