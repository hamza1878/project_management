const router = require("express").Router();
const taskCtrl = require("../controllers/taskController");

router.post("/", taskCtrl.createTask);
router.get("/:project_id", taskCtrl.getTasksByProject);
router.put("/:id", taskCtrl.updateTask);
router.delete("/:id", taskCtrl.deleteTask);

module.exports = router;
