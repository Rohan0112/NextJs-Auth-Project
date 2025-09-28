import mongoose from 'mongoose';

export async function connect(){
    try{
        mongoose.connect(process.env.MONGO_URI!);
        const connection = mongoose.connection;

        connection.on('connected',()=>{
            console.log("Mongodb connected successfully")
        })

        connection.on('error',(err)=>{
            console.log("Mongodb connection Error",err)
        })

    }catch(error){
        console.log("something went wrong bro!")
        console.log(error)
    }
}