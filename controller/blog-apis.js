const express = require('express');
const router = express.Router();
const{Blog} = require('../models/blog');
const {verifyToken} = require('../middleware/auth-middleware');
const {isAdmin} = require('../middleware/role-check-middleware');
const { verify } = require('jsonwebtoken');


router.post('/create', verifyToken, isAdmin, async (req, res) => {
    const { title, content, image    } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }
    
    try {
        const blog = new Blog({ title, content, image });
        await blog.save();
        res.status(201).json({ message: 'Blog created successfully' });
    } catch (err) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

  router.put('/update/:id', verifyToken, isAdmin, async (req, res) => {  
    try {
        const blogId = req.params.id;
        const updates = req.body;
        const blog = await Blog.findByIdAndUpdate(blogId, updates, { new: true });
        if (!blog) {
            return res.status(404).json({ error: 'Blog not found' });
        }
        return res.status(200).json(blog);
    } catch(error){
        return res.status(500).json({ error: 'Internal server error' });
    }

});

router.get('/get/all', verifyToken, async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.status(200).json(blogs);
}  catch (err) {
    return res.status(500).json({ error: 'Internal Server Error' });
}})
router.get('/get/:id', verifyToken, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        res.status(200).json(blog);
       }   catch (err) {
        return res.status(500).json({ error: 'Blog not found' });
    }
       }
)
router.delete('/delete/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);   
        res.status(200).json({ message: 'Blog deleted successfully' });
    } catch(err) {
        return res.status(500).json({ error: '  Internal Server Error' });
    }
});
module.exports = router;

        