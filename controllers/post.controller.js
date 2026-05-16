const { Post, User, Comment } = require("../models");

exports.createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;


    const post = new Post({
      title,
      content,
      userId
    });

    await post.save();

    return res.status(201).json({
      message: "post created successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

exports.getPostsCommentCount = async (req, res) => {
  try {

    const posts = await Post.findAll({
      attributes: ["id", "title"]
    });

    const result = await Promise.all(
      posts.map(async (post) => {

        const count = await Comment.count({
          where: { postId: post.id }
        });

        return {
          id: post.id,
          title: post.title,
          commentcount: count
        };
      })
    );

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


exports.deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

  
    const post = await Post.findByPk(postId);

    if (!post) {
      return res.status(404).json({
        message: "post not found"
      });
    }


    if (post.userId != userId) {
      return res.status(403).json({
        message: "you are not authorized to deleted this post."
      });
    }


    await post.destroy();

    return res.status(200).json({
      message: "post deleted"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

exports.getPosts = async (req, res) => {
  try {

    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: User,
          as: "User",
          attributes: ["id", "name"]
        },
        {
          model: Comment,
           as: "Comments",
          attributes: ["id", "content"]
        }
      ]
    });

    const formatted = posts.map(post => {
      return {
        id: post.id,
        title: post.title,

        user: {
          id: post.User?.id,
          name: post.User?.name
        },

        comment: post.Comments?.map(c => ({
          id: c.id,
          content: c.content
        })) || []
      };
    });

    return res.status(200).json(formatted);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};