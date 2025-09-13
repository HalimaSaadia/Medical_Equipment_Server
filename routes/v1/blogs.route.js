const express = require("express");
const router = express.Router();
const blogController = require("../../controllers/blogs.controller");
// get all blogs
router.route("/").get(blogController.getAllBlogs);

router.route("/create-blog").post(blogController.createBlog);
// http://localhost:5000/api/v1/blogs/create-blog
//body:
// {  "title":"Exploring the MERN Stack",
//     "image": "https://example.com/images/mern-stack.png",
//     "description": "This blog post explores the fundamentals of the MERN stack, including MongoDB, Express.js, React, and Node.js.",
//   }

router
  .route("/:blogId")
  .get(blogController.getSingleBlog)
  .delete(blogController.DeleteSingleBlog)
  .put(blogController.updateSingleBlog);

module.exports = router;
