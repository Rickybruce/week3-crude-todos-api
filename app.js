require("dotenv").config();
const express = require("express");
const app = express();

// parsing a middleware

app.use(express.json());

let todos = [
    { id : 1 , "task" : "Create a CRUD APP" , "completed" : true },
    { id : 2 , "task" : "Practice more and API and servers" , "completed" : false }
];

app.get('/todos', (req,res)=>{
    res.status(200).json(todos)
});

app.get('/todos/active' , (req,res)=> {
     const activeTodos = todos.filter((t)=> t.completed === false)
     res.status(202).json(activeTodos)
});

app.get('/todos/:id' , (req,res)=>{
    const Id = Number(req.params.id);
       const todo = todos.find(t => t.id === Id);
    if(todo) {
        res.status(200).json(todo);
    } else {
        res.status(404).json({ message: "Todo not found" });
    }
});

app.post("/todos", (req, res) => {
    if (!req.body.task) {
        return res.status(400).json({ message: "Task field is required" });
    }
    const newTodo = { id: todos.length + 1, ...req.body };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});
    
app.patch("/todos/:id", (req,res)=>{
    const todo = todos.find((t)=>{ return t.id === parseInt(req.params.id)})
    if(!todo) return res.status(404).json({message : "Todo Not Found "});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});
app.delete("/todos/:id", (req,res)=>{
    const id = parseInt(req.params.id)
    const initialLength= todos.length;
    todos = todos.filter((t)=>t.id !== id) 
    if(todos.length === initialLength){
        return res.status(404).json({message: "Todo not found "})
    }
    res.status(200).json({message: "todo deleted successfully"})
});

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`)
});