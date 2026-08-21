const URI = "mongodb+srv://jamresh91_db_user:NgdI4MFwLhUEsLKC@cluster0.pwq3cqg.mongodb.net/devtinder"

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(URI, {});
    } catch (err) {
        console.error(err.message);
    }       
}

module.exports = connectDB;