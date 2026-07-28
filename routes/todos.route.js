import { Router } from "express";
import { createTodo, updateTodo, deleteTodo, getTodo, getAllTodos } from "../controllers/todos.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/create')
    .get((req, res) => {
        res.render('./todos/createTodo.view.ejs');
    })
    .post(isAuthenticated, createTodo);

router.route('/')
    .get(isAuthenticated, getAllTodos)

router.route('/:id')
    .get(isAuthenticated, getTodo)
    .patch(isAuthenticated, updateTodo)
    .delete(isAuthenticated, deleteTodo);

export default router;

