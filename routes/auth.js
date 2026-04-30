const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user = require("../models/user");

router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);
    const user = new user({
        email,password: hashed
    });

    await user.save();
    res.json( "User registered successfully" );
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json("Invalid credentials");

    const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1m" });
    const refreshToken = jwt.sign({ id: user._id }, process.env.REFRESH_SECRET, { expiresIn: "7d" });
    res.json({ accessToken, refreshToken });
});

router.post("/refresh", (req, res) => {
    const { token } = req.body;
    if (!token) return res.sendStatus(401);
    jwt.verify(token,process.env.REFRESH_SECRET,(err,USER)=>{
        if(err) return res.sendStatus(403);

        const newAcessToken = jwt.sign({id:USER._id},process.env.JWT_SECRET,{expiresIn:"1m"});
        res.json({acessToken:newAccessToken});
    });
    });
    module.exports=router;