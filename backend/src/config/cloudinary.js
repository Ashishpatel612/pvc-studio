const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

if (process.env.CLOUDINARY_URL) {
    // Cloudinary library automatically uses process.env.CLOUDINARY_URL
} else {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'demo_cloud',
        api_key: process.env.CLOUDINARY_API_KEY || 'demo_key',
        api_secret: process.env.CLOUDINARY_API_SECRET || 'demo_secret'
    });
}

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        return {
            folder: 'pvc_studio',
            allowed_formats: ['jpeg', 'png', 'jpg', 'mp4'],
            resource_type: 'auto',
        };
    },
});

const upload = multer({ storage: storage });

module.exports = { cloudinary, upload };
