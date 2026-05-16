const router = require("express").Router();
const commentController = require("../controllers/comment.controller");

router.post("/single", commentController.createComment);

router.post("/", commentController.bulkCreateComments);

router.patch("/:commentId", commentController.updateComment);

router.post("/find-or-create", commentController.findOrCreateComment);

router.get("/search", commentController.searchComments);

router.get("/newest/:postId", commentController.getNewestComments);

router.get("/details/:id", commentController.getCommentDetails);

module.exports = router;