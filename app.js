const express = require("express");
const sequelize = require("./config/database");
require("./models/index");
require("dotenv").config();

const app = express();
app.use(express.json());

app.use("/users", require("./routes/user.routes"));
app.use("/user", require("./routes/user.routes")); // for GET /user/:id
app.use("/posts", require("./routes/post.routes"));
app.use("/comments", require("./routes/comment.routes"));

const PORT = process.env.PORT || 3000;
sequelize.sync({ force: false }).then(() => {
  console.log("DB synced");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});