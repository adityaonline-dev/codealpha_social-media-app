const router =
require("express").Router();

const User =
require("../models/User");

const bcrypt =
require("bcryptjs");

router.post(
"/register",
async (req,res)=>{

const hash =
await bcrypt.hash(
req.body.password,
10
);

const user =
new User({

username:
req.body.username,

email:
req.body.email,

password:
hash

});

await user.save();

res.json(user);

});

module.exports = router;