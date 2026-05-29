const mongoose = require('mongoose');

const userSchema =  new.mongoose.Schema({

    nome: {type: String}, //nome do userx
    email: {type: String},
    numero: {type: Number},
    createdAt: { type: Date, default: Date.now }

});

const user = mongoose.model('user', userSchema);

model.exports = user