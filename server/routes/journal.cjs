const express = require("express");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const filePath = path.join(__dirname, "../data/post.json");

// Get all blogs
router.get("/", (req, res) => {
    try {
        const posts = JSON.parse(fs.readFileSync(filePath, "utf8"));
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get a single blog
router.get("/:id", (req, res) => {
    try {
        const posts = JSON.parse(fs.readFileSync(filePath, "utf8"));

        const post = posts.find(
            p => p.id === req.params.id
        );

        if (!post) {
            return res.status(404).json({
                error: "Post doesn't exist"
            });
        }

        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create a new blog
router.post("/", (req, res) => {
    try {
        const { title, image, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                error: "Missing fields"
            });
        }

        const posts = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        const newPost = {
            id: Date.now().toString(),
            title,
            content,
            image: image || "",
            createdAt: new Date().toISOString()
        };

        posts.push(newPost);

        fs.writeFileSync(
            filePath,
            JSON.stringify(posts, null, 2)
        );

        res.status(201).json(newPost);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;