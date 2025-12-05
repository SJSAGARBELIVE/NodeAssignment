const router = require("express").Router();
const auth = require("../middleware/authMiddleware.js");
const todoController = require("../Controller/todoController.js");

router.post("/", auth, todoController.createTodo);
router.get("/", auth, todoController.getTodos);
router.patch("/:id", auth, todoController.updateTodo);
router.delete("/:id", auth, todoController.deleteTodo);

module.exports = router;
