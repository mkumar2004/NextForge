import mongoose from "mongoose";

export default async function connectDB(){
    try{
          mongoose.connect(process.env.MONODB_URL!);
          const connection = mongoose.connection;

          connection.on('connected',()=>{
            console.log("Mongobd connected sucessfully");
          })
    }
    catch(error){
        console.log("Mongodb connection went wrong");
        console.log(error);
    }
}