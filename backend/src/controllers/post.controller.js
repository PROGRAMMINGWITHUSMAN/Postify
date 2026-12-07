const uploadImage = require("../utils/uploadImage");
const model = require("../models/posts.model");

const postCreate = async (req, res) => {
  try {
    const caption = req.body.caption;

    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const result = await uploadImage(req.file.buffer);

    const post = await model.create({
      caption: caption,
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post: post,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Error Creating Post",
    });
  }
}

const getPosts = async (req, res) => {
  try {
    const posts = await model.find();
    return res.status(200).json({
      message: "Posts fetched successfully",
      data: posts,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error Fetching Posts",
    });
  }
}

module.exports = {
    postCreate,
    getPosts
}

// Delete Post

// app.delete("/posts/:id", async (req, res) => {
//   try {
//     const post = await model.findOneAndDelete({
//       publicId: req.params.id,
//     });
//     if (!post) {
//       return res.status(404).json({
//         message: "Post Not Found",
//       });
//     }
//     res.status(200).json({
//       message: "Post Deleted",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Internal Server Error",
//     });
//   }
// });