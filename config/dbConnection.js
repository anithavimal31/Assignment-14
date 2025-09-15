const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI, { 
    ssl: true,
     tlsAllowInvalidCertificates: false
     });
     console.log("Database connection established");
    } catch(err){
        console.error(err);
    }}
    module.exports = dbConnection;
