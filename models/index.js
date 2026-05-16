const User = require("./user.model");
const Post = require("./post.model");
const Comment = require("./comment.model");

User.hasMany(Post, { foreignKey: "userId", as: "Posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "User" });

Post.hasMany(Comment, { foreignKey: "postId", as: "Comments" });
Comment.belongsTo(Post, { foreignKey: "postId", as: "Post" });

User.hasMany(Comment, { foreignKey: "userId", as: "Comments" });
Comment.belongsTo(User, { foreignKey: "userId", as: "User" });

module.exports = { User, Post, Comment };