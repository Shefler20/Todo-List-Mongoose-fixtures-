import mongoose from "mongoose";

const Schema = mongoose.Schema;

const TaskSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    description: {
        type: String,
        default: null,
        trim: true,
    },
    status: {
        type: String,
        enum: ["new", "in_progress", "complete"],
        default: "new",
    }
});

const Task = mongoose.model("Task", TaskSchema);

export default Task;