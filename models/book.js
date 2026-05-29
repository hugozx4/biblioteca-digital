const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
    title: { type: String}, // titulo do livro
    author: {type: String}, // autor do livro 
    year: {type: Number}, // ano de lançamento
    genre: {type: String}, //genero
    createdAt: { type: Date, default: Date.now }  // Data de criação 

});

const book = mongoose.model('book', bookSchema);

module.exports = book;