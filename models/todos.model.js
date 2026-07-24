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
        user: {
            type: String,
            required: true
        }
    }
);

export const Todo = mongoose.Schema('Todo', todoSchema);