import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ _id: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
});

router.post("/", async (req, res) => {
  const { title, date } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  try {
   const todo = await Todo.create({
    title,
    date: date || new Date(),
    completed: true   
  });


    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ message: "Failed to create todo" });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete todo" });
  }
});

export default router;
