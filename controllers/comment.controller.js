const { Comment, User, Post } = require("../models");
const { Op } = require("sequelize");



exports.createComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const comment = await Comment.create({
      postId,
      userId,
      content
    });

    return res.status(201).json({
      message: "comment created successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};



exports.bulkCreateComments = async (req, res) => {
  try {
    const comments = req.body.comments;

    if (!Array.isArray(comments)) {
      return res.status(400).json({
        message: "comments must be an array"
      });
    }

    await Comment.bulkCreate(comments, {
      validate: true
    });

    return res.status(201).json({
      message: "comments created"
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


exports.updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "comment not found."
      });
    }

    if (Number(comment.userId) !== Number(req.body.userId)) {
      return res.status(403).json({
        message: "you are not authorized to update this comment."
      });
    }


    comment.content = req.body.content;
    await comment.save();

    return res.status(200).json({
      message: "comment updated"
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


exports.findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content }
    });

    return res.status(200).json({
      comment: {
        id: comment.id,
        content: comment.content,
        postId: comment.postId,
        userId: comment.userId,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt
      },
      created
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


exports.searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const { count, rows } = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    if (count === 0) {
      return res.json({
        message: "no comments found."
      });
    }

    return res.json({
      count,
      comments: rows.map(comment => ({
        id: comment.id,
        content: comment.content,
        postId: comment.postId,
        userId: comment.userId,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt
      }))
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


exports.getNewestComments = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
      attributes: ["id", "content", "createdAt"]
    });

    return res.json(
      comments.map(comment => ({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt
      }))
    );

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};


exports.getCommentDetails = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, {
  include: [
    {
      model: User,
      as: "User",   
      attributes: ["id", "name", "email"]
    },
    {
      model: Post,
      as: "Post",   
      attributes: ["id", "title", "content"]
    }
  ]
});
    if (!comment) {
      return res.status(404).json({
        message: "comment not found"
      });
    }

    return res.json({
      id: comment.id,
      content: comment.content,
      user: comment.User,
      post: comment.Post,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};