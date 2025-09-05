import mongoose from "mongoose";

mongoose.connect(`mongodb://127.0.0.1:27017/todolist`);

const workSchema = new mongoose.Schema({
   work : String,
   state : {
    type:String,
    default:"pending"
   },
   checked : Boolean
})

const workModel = mongoose.model("workModel", workSchema)
export default workModel;
