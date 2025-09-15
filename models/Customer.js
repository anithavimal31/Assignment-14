const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { 
    type: String,
     required: true 
    },
  email: {
     type: String,
      required: true
     },
  phone: {
     type: String, 
     required: true 
    },
  address: String,
});

module.exports = mongoose.model('Customer', customerSchema);
