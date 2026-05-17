const express = require("express");
const router = express.Router();

const usersController = require("../controllers/users.controller");
const id = require("../middlewares/id");
const asyncHandler = require("../utils/asyncHandler");
const page = require("../middlewares/page");

router.get("/", asyncHandler(usersController.getAll))

router.get("/pagination", [page], asyncHandler(usersController.pagination))

router.get("/posts/:id", [id], asyncHandler(usersController.getUserPosts))

router.get("/test", asyncHandler(usersController.test))

router.get("/:id", [id], asyncHandler(usersController.getById))

router.post("/", asyncHandler(usersController.add))

router.put("/:id", [id], asyncHandler(usersController.update))

router.delete("/:id", [id], asyncHandler(usersController.remove))

module.exports = router;