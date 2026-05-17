const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const groupsController = require("../controllers/groups.controller");
const id = require("../middlewares/id");
const router = express.Router();

router.get("/", asyncHandler(groupsController.getAll))

router.get("/:id", [id], asyncHandler(groupsController.getOne))

router.post("/", asyncHandler(groupsController.add))

router.post("/enter/:id", [id], asyncHandler(groupsController.enterToChatGroup))

router.put("/:id", [id], asyncHandler(groupsController.update))

router.delete("/:id", [id], asyncHandler(groupsController.remove))

module.exports = router;