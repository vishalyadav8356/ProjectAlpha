const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerController(req, res) {
  try {
    const { username, email, password, confirmPassword} = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  if(password !== confirmPassword){
   return res.status(400).json({
  "message": "Passwords do not match"
})
  }

  const hash = await bcryptjs.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "30d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      username: user.username,
      email: user.email,
    },
  });
  } catch (error) {
    res.status(500).json({message:error.message})
  }
  
}

const loginController = async (req, res) => {
  const { username, email, password } = req.body;
  
  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  })

  if (!user) {
    return res.status(409).json({
      message: "User not found",
    });
  }

  const isPasswordCorrect = await bcryptjs.compare(password, user.password);

  if(!isPasswordCorrect){
    return res.status(400).json({
      message: "Password is invalid",
    });
}

    const token = jwt.sign(
        {
        id: user._id,
        username: user.username
    },
    process.env.JWT_SECRET,
    {  expiresIn: "30d"}
    )

    res.cookie("token", token);

    res.status(200).json({
        message: "user Logged in successfully",
        user:{
            username: user.username,
            email: user.email   
        }
    })

};

module.exports = {
  registerController,
  loginController,
};
