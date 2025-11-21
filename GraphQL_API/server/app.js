// server/app.js
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const mongoose = require('mongoose');
const schema = require('./schema/schema');

const app = express();

// MongoDB Atlas connection string
const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb+srv://atlasUser:Atlascoding@cluster0.8bszad1.mongodb.net/?appName=Cluster0';

// Connect to MongoDB Atlas
mongoose
  .connect(MONGO_URI, {
    dbName: 'myDatabase', 
  })
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// GraphQL endpoint
app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true,
  })
);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
