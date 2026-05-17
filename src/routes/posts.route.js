const express = require("express");
const asyncHandler = require("../utils/asyncHandler");
const postsController = require("../controllers/posts.controller");
const id = require("../middlewares/id");
const router = express.Router();

router.get("/", asyncHandler(postsController.getAll))

router.get("/:id", [id], asyncHandler(postsController.getOne))

router.post("/", asyncHandler(postsController.add))

router.put("/:id", [id], asyncHandler(postsController.update))

router.delete("/:id", [id], asyncHandler(postsController.remove))

module.exports = router;