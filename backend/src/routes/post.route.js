const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload.middleware");

const { postCreate, getPosts } = require("../controllers/post.controller");

router.post("/post-create", upload.single("image"), postCreate);
router.get("/posts", getPosts);

module.exports = router;
