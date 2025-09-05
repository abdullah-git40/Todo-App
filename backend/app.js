import express from 'express';
import path from "path";
import { dirname } from "path";
import { fileURLToPath } from 'url';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import workModel from './models/work.js';


const app = express()
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//=========================================== Middleware ================================
app.use(cors());
app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

app.get('/', async (req,res)=>{
   let works = await workModel.find()
   res.json(works)
})

app.post('/', async(req,res)=>{
    let {work , state , checked } = req.body
    let addedwork = await workModel.create({
        work,
        state ,
        checked
    })
    res.send(addedwork)
    
})

app.put('/:id',async(req,res)=>{
    let { id } = req.params;
    let {item} = req.body;
    let checked = item.checked
    console.log(id,checked);

    let updatedChecked = !checked;
    let updatedState = updatedChecked? "completed" : "pending";
    let toggle = await workModel.findByIdAndUpdate(id, {
        state: updatedState,
        checked: updatedChecked
    },{new : true});
    console.log(toggle);
    
    res.send(toggle)
})
app.delete('/:id',async(req,res)=>{
    let { id } = req.params;
    let deletedWork = await workModel.findByIdAndDelete(id)
    console.log(deletedWork);
    
    res.send(deletedWork)
})

app.put('/update/:id', async(req,res)=>{
    let {id} = req.params;
    let {newtitle} = req.body
    let update = await workModel.findByIdAndUpdate(id, {
        work : newtitle
    },{new: true})
    res.send(update)

})

app.listen(port)