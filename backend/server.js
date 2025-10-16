const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyParser = require('body-parser')


dotenv.config()


// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'Password';
const app = express()
const port = 3000
app.use(bodyParser.json())
client.connect()


app.get('/', async(req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('documents');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
});

app.post('/', async(req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('documents');
  const findResult = await collection.insertOne(password)
  res.send({success:true,data:"data is available"})
});

app.delete('/', async(req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('documents');
  const findResult = await collection.deleteOne(password)
  res.send({success:true,data:"data is available"})
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
