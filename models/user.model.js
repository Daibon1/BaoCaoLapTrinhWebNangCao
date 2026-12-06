const mongoose = require("mongoose");
const { generateAuthToken } = require("../helpers/generate");
const userSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    password: String,
    tokenUser:{
        type: String,
        default: generateAuthToken
    },
    googleId: String,
    githubId: String,
    facebookId: String,

    phone:String,
    avatar:String,
    status:{
        type:String,
        default:"active"
    },
    requestFriends:Array, //Lời mời đã gửi
    acceptFriends:Array, //Lời mời đã nhận
    friendList:[
        {
            user_id:String,
            room_chat_id:String
        }
    ],//Danh sách bạn bè
    statusOnline:String,
    cvFile:String,
    deleted: {
        type: Boolean,
        default: false
    },
    deletedAt: Date
}, {
    timestamps: true
});
const User = mongoose.model("User", userSchema, "users");
module.exports = User;
