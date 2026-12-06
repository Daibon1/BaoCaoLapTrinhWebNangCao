const mongoose = require("mongoose");
const gennerate = require("../helpers/generate");
const roomChatSchema = new mongoose.Schema({
    title:String,
    avatar:String,
    users:[
        {
            user_id:String,
            role:String
        }
    ],
    status:{
        type:String,
        default:"active"
    },
    type: String,
    deleted: {
        type: Boolean,
        default: false
    },
    theme:String,
    deletedAt: Date
}, {
    timestamps: true
});
const RoomChat = mongoose.model("RoomChat", roomChatSchema, "room_chats");
module.exports = RoomChat;
