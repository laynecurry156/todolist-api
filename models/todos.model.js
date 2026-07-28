import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        completed: {
            type: Boolean
        },
        user: {
            type: String,
            required: true
        }
    }
);

export const Todo = mongoose.model('Todo', todoSchema);