const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
//register end point controller
const registerUser = async (req, res) => {
  try {
    //extract user information from req.body
    const { username, email, password, role } = req.body;

    //check if the user is already exists in our database
    const checkExistingUser = await User.findOne({
      $or: [{ username }, { email }],
    });
    if (checkExistingUser) {
      return res.status(400).json({
        success: false,
        message:
          "user exist either with same name or same email do try different user name",
      });
    }

    //hash user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //now create a new user and save in db
    const newCreatedUser = new User({
      username,
      email,
      password: hashedPassword,
      role,
    });
    await newCreatedUser.save();

    if (newCreatedUser) {
      res.status(201).json({
        success: true,
        message: "User registered successfully",
      });
    } else {
      res.status(404).json({
        success: false,
        message: "User already exists try new username and email",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured please try again",
    });
  }
};

//login controller
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // find if current user exists in db
    const currentUser = await User.findOne({ username });
    if (!currentUser) {
      res.status(401).json({
        success: false,
        message: "invalid credentials",
      });
    }
    // if the passsword is correct or not
    const isPasswordMatch = await bcrypt.compare(
      password,
      currentUser.password
    );
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: "invalid credentials",
      });
    }

    //create user token
    const accessToken = jwt.sign(
      {
        userId: currentUser._id,
        username: currentUser.username,
        role: currentUser.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "logged in successfully",
      accessToken,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "some error occured please try again",
    });
  }
};

const changePassword = async (req, res) => {
  try {
    const userId = req.userInfo.userId;

    // extract old and new passsword
    const { oldPassword, newPassword } = req.body;

    //find the current logged in user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found!",
      });
    }
    //check if the old password is correct
    const isPasswordMatch=await bcrypt.compare(oldPassword,user.password)
    if(!isPasswordMatch)
    {
        return res.status(400).json({
        success: false,
        message: "old password not  correct try again found!",
      });
    }
    //hash the new password
    const salt=await bcrypt.genSalt(10)
    const newHashedPassword=await bcrypt.hash(newPassword,salt)

    //update user password
    user.password=newHashedPassword
    await user.save()

    res.status(200).json({
        success:true,
        message:'password changed successfully'
    })

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "some error occured please try again!",
    });
  }
};

module.exports = { registerUser, loginUser ,changePassword};
