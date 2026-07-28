import { Router } from "express";
import { createTodo, updateTodo, getEditTodo, deleteTodo, getTodo, 
    getAllTodos, getAllFinishedTodos, finishTodo, unfinishTodo } from "../controllers/todos.controller.js";
import isAuthenticated from "../middleware/requireAuth.js";

const router = Router();

router.route('/create')
    .get((req, res) => {
        res.render('./todos/createTodo.view.ejs');
    })
    .post(isAuthenticated, createTodo);

router.route('/')
    .get(isAuthenticated, getAllTodos)

router.route('/finished')
    .get(isAuthenticated, getAllFinishedTodos);

router.route('/finished/:id')
    .patch(isAuthenticated, finishTodo);

router.route('/unfinished/:id')
    .patch(isAuthenticated, unfinishTodo);

router.route('/:id/edit')
    .get(isAuthenticated, getEditTodo);

router.route('/:id')
    .get(isAuthenticated, (req, res) => {
        res.render('/api/todo/');
    })
    .patch(isAuthenticated, updateTodo)
    .delete(isAuthenticated, deleteTodo);

export default router;

