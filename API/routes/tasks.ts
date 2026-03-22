import express from "express";
import auth, {RequestWithUser} from "../middleware/auth";
import mongoose from "mongoose";
import Task from "../models/Task";

const tasksRouter = express.Router();

tasksRouter.post("/",auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    try {
        const newTask = new Task({
            user: user._id,
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
        });
        await newTask.save();
        res.send(newTask);
    }catch(err) {
        if (err instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(err);
        }
        next(err);
    }
});

tasksRouter.get("/", auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    try {
        const tasksOfOneUser = await Task.find({user: user._id});
        res.send(tasksOfOneUser);
    }catch (error) {
        next(error);
    }
});

tasksRouter.delete("/:id", auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id as string)) return res.status(400).send( {message:"Invalid ID"});
    try {
        const deleteTask = await Task.findOneAndDelete({_id: id, user: user._id});
        if (!deleteTask) return res.status(403).send({message:"This task yuo doesn't delete"});
        res.send("success deleted task");
    }catch(err) {
        next(err);
    }
});

tasksRouter.patch("/:id", auth, async (req, res, next) => {
    const user = (req as RequestWithUser).user;
    const { id } = req.params;
    if (!id || !mongoose.Types.ObjectId.isValid(id as string)) return res.status(400).send({message:"Invalid ID"});
    const newTask: { title?: string; description?: string; status?: "new" | "in_progress" | "complete" } = {}

    if ("title" in req.body) newTask.title = req.body.title;

    if ("description" in req.body) newTask.description = req.body.description;

    if ("status" in req.body) newTask.status = req.body.status;

    if (Object.keys(newTask).length === 0) {
        return res.status(400).send({ message: "No valid fields to update" });
    }

    try {
        const taskUpdate = await Task.findOneAndUpdate(
            {_id: id, user: user._id},
            {$set: newTask},
            {returnDocument: "after", runValidators: true}
        );
        if (!taskUpdate) return res.status(403).send({message:"You don't have permission to update"});
        res.send(taskUpdate);
    }catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).send(error);
        }
        next(error);
    }
});

export default tasksRouter;