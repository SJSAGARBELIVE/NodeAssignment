const Todo = require("../models/Todo.js");

exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    userId: req.user,
    title: req.body.title,
    description: req.body.description,
  });
  res.json(todo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ userId: req.user });
  res.json(todos);
};

exports.updateTodo = async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, userId: req.user },
    { status: req.body.status },
    { new: true }
  );
  res.json(todo);
};

exports.deleteTodo = async (req, res) => {
  await Todo.findOneAndDelete({ _id: req.params.id, userId: req.user });
  res.json({ message: "Todo deleted" });
};
