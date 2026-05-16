const router = require("express").Router();

const postController = require("../controllers/post.controller");

router.post("/", postController.createPost);

router.delete("/:postId", postController.deletePost);

router.get("/details", postController.getPosts);

router.get("/comment-count", postController.getPostsCommentCount);

module.exports = router;