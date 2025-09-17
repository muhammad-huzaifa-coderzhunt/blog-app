const express = require('express');
const  router = express.Router();
const multer = require('multer');
const { cloudinary } = require('../config/Cloudinary');
const { upload } = require('../middleware/multer');

router.post('/upload', upload.single('image'), async (req, res) => {
    cloudinary.uploader.upload(req.file.path, (error, result) => {
        if (error) {
            console.log(error);
            return res.status(500).json({ error: 'Something went wrong' });
        }
    
        res.status(200).json({
            success: true,
            message: 'Image uploaded successfully',
            data: result,
        });
    });
   })
   module.exports = router;