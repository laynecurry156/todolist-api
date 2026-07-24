import { Todo } from "../models/todos.model.js";

const createTodo = async (req, res) => {
    try {

        const { title, description } = req.body;

        const todo = await Todo.create({
            title,
            description,
            user: req.session.userId
        });

        res.status(201).send({ 
            message: "todo item successfully created!",
            todo
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on createTodo:', err: err.message });
    }
}

const updateTodo = async (req, res) => {
    try {

        const todo = await Todo.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.session.userId
            },
            req.body,
            { new: true }
        );

        if (!todo) {
            return res.status(400).json({ 
                message: "error, todo item does not exist or you do not own it!" 
            });
        }

        res.status(200).json({ 
            message: "todo item successfully updated!",
            todo
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on updateTodo:', err: err.message });
    }
}

const deleteTodo = async (req, res) => {
    try {

        const todo = await Todo.findOneAndDelete(
            {
                _id: req.params.id,
                user: req.session.userId
            }
        );
        if (!todo)
            return res.status(400).json({
                message: "error, cannot delete nonexisting todo item!"
            });

        res.status(204).json({ 
            message: "todo item successfully deleted!"
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on deleteTodo:', err: err.message });
    }
}

const getTodo = async (req, res) => {
    try {

        const todo = await Todo.findOne({
            _id: req.params.id,
            user: req.session.userId
        });
        if (!todo)
            return res.status(400).json({
                message: "error, cannot find todo item!"
            });

        res.status(200).send({ 
            todo
        });

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on getTodo:', err: err.message });
    }
} 

const getAllTodos = async (req, res) => {
    try {

        const todos = await Todo.find({
            user: req.session.userId
        });

        res.status(200).send({
            todos
        })

    } catch (err) {
        return res.status(500).send({ message: 'internal server error on getAllTodos:', err: err.message });
    }
}

export {
    createTodo,
    updateTodo,
    deleteTodo,
    getTodo,
    getAllTodos
};