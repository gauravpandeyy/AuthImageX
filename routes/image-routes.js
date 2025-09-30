const express=require("express")

const authMiddleware=require("../middleware/auth-middleware")

const isAdmin=require('../middleware/admin-middleware')

const uploadMiddleware=require('../middleware/upload-middleware')

const {uploadImage,fetchImageController}=require('../controller/image-controller')

const router=express.Router()

//upload the image
router.post("/upload",authMiddleware,isAdmin,uploadMiddleware.single('image'),uploadImage)

// to get all the images
router.get("/get",authMiddleware,fetchImageController )



//get all the image



module.exports=router