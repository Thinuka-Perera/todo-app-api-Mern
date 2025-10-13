const Todo = require('../model/TodoSchema');
const User = require('../model/UserSchema');


const createTodo = async(req,resp) =>{

    try {
        const {title, description, dueDate} = req.body;
        const selectedUser = await User.findOne({email:req.userEmail});
        if(!selectedUser){
            return resp.status(404).json({message:'user not found'});
        }
        const todo = new Todo({
            user:selectedUser._id,
            title,
            description,
            dueDate
        });
        await  todo.save();
        resp.status(201).json({todo});
    } catch (e) {
        resp.status(500).json({message: 'Internal Server Error', error: e})
    }

}

const findAllPendingTodos = async(req,resp) =>{

}

const findAllCompletedTodos = async(req,resp) =>{

}

const findTodoById = async(req,resp) =>{

}

const updatedTodoStatus = async(req,resp) =>{

}


const updateTodoContent = async(req,resp) =>{

}

//the user must verify here to delete (can not delete others todos)
const  deleteTodoById = async(req,resp) =>{

}


module.exports= {createTodo,
    findAllPendingTodos,
    findAllCompletedTodos,
    findTodoById,
    updatedTodoStatus,
    updateTodoContent}