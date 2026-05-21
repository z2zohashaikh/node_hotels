const mongoose = require('mongoose');

// Define the MongoDB connection URL
// "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe"
const mongoURL = 'mongodb://localhost:27017/hotel'; // Replace mydatabase with your database name

mongoose.connect(mongoURL);

// Get the default connection
// Mongoose maintains a default connection object representing the MongoDB connection.
const db = mongoose.connection;

// Define event listeners for database connection
db.on('connected', ()=>{
    console.log('Connected to MongoDB server');
});

db.on('error', (err)=>{
    console.error('MongoDB connection error: ', err);
});

db.on('disconnected', ()=>{
    console.log('MongoDB disconnected');
});

// Export the Database connection
module.exports = db;