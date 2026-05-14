import mongoose from 'mongoose';

async function ConnectDb(url){
     return mongoose.connect(url)
}

export default ConnectDb;