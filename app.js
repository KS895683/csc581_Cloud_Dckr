const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 8080;

const {
  MONGO_USERNAME = 'sharkUser',
  MONGO_PASSWORD,
  MONGO_HOSTNAME = 'localhost',
  MONGO_PORT = '27017',
  MONGO_DB = 'sharkinfo'
} = process.env;

const url = `mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOSTNAME}:${MONGO_PORT}/${MONGO_DB}?authSource=admin`;

mongoose.connect(url)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

const sharkSchema = new mongoose.Schema({
  name: String,
  character: String
});
const Shark = mongoose.model('Shark', sharkSchema);

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/sharks', async (req, res) => {
  const sharks = await Shark.find();
  res.render('sharks', { sharks });
});

app.post('/sharks/addshark', async (req, res) => {
  await Shark.create({ name: req.body.name, character: req.body.character });
  res.redirect('/sharks');
});

app.listen(port, () => {
  console.log(`🚀 App running on http://localhost:${port}/sharks`);
});