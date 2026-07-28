import { Todo } from "../models/todos.model.js";

const createTodo = async (req, res) => {
    try {

        const { title, description } = req.body;

        const todo = await Todo.create({
            title,
            description,
            completed: false,
            user: req.session.userId
        });

        res.redirect('/api/todo/');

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
            {
                title,
                description
            },
            { new: true }
        );

        if (!todo) {
            return res.status(400).json({ 
                message: "error, todo item does not exist or you do not own it!" 
            });
        }

        res.redirect('/api/todo/');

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

        res.redirect('/api/todo/');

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

        res.render('./todos/viewTodos.view.ejs', {
            todos
        });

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