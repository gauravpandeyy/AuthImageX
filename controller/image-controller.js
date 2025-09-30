const Image = require("../models/Image");

const {uploadToCloudinary}=require('../helper/cloudinaryHelper');

const fs = require('fs')

const uploadImage = async (req, res) => {
  try {
    // check if file is missing in req object
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "file is required pls upload",
      });
    }
    //upload to cloudinary
    const {url,publicId}=await uploadToCloudinary(req.file.path)

    // store the image url and public id along with uploaded user id

    const newUploadedImage=new Image({
        url,
        publicId,
        uploadedBy:req.userInfo.userId
    })

    await newUploadedImage.save()

    // delete the file from local storage
    fs.unlinkSync(req.file.path); // Delete local image after upload

    res.status(201).json({
        success:true,
        message:"Image Uploaded Successfully",
        image:newUploadedImage
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "something went wrong pls try again",
    });
  }
};

const fetchImageController=async(req,res)=>{
  try {
    const page=parseInt(req.query.page) || 1
    const limit=parseInt(req.query.limit) || 5
    const skip=(page-1)*limit
    const sortBy=req.query.sortBy || 'createdAt'
    const sortOrder=req.query.sortOrder==='asc'?1:-1
    const totalImages= await Image.countDocuments()
    const totalPages=Math.ceil(totalImages/limit)
    const sortObj={}
    sortObj[sortBy]=sortOrder
    const images=await Image.find().sort(sortObj).skip(skip).limit(limit)
    if(images)
    {
      res.status(200).json({
        success:true,
        currentPage:page,
        totalPages:totalPages,
        totalImages:totalImages,
        data:images
      })
    }
  } catch (error) {
    console.log(`Error:${error}`);
    res.status(500).json({
      success: false,
      message: "something went wrong pls try again",
    });
    
  }
}


// steps to delete  1-> find imageId , userId 2->check if the same user uploaded the img if not throw an error 3->find the curr image
// 4->delete first from cloudinary 5->delete from mongodb
const deleteImageController=async(req,res)=>{
  try {
    const getCurrentImageIdToBeDeleted=req.params.id
    
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "something went wrong pls try again",
    });
  }
}

module.exports={uploadImage,fetchImageController}