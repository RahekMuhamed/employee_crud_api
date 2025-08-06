const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employee.controller");
const { validateObjectId } = require("../middlewares/index");

// GET all
router.get("/", employeeController.getAll);

// GET by ID
router.get("/:id", validateObjectId, employeeController.getById);

// POST
router.post("/", employeeController.create);

// PUT
router.put("/:id", validateObjectId, employeeController.update);

// DELETE
router.delete("/:id", validateObjectId, employeeController.deleteEmployee);

module.exports = router;
