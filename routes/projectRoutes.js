const router = require("express").Router();
const projectCtrl = require("../controllers/projectController");

router.post("/", projectCtrl.createProject);
router.get("/", projectCtrl.getAllProjects);
router.get("/:id", projectCtrl.getProjectById);
router.put("/:id", projectCtrl.updateProject);
router.delete("/:id", projectCtrl.deleteProject);

module.exports = router;
