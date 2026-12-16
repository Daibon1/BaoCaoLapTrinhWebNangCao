const sendPageData = require("../../helpers/pageData");
const Chat = require("../../models/chat.model");
const User = require("../../models/user.model");
const chatSocket = require("../../sockets/client/chat.socket");
module.exports.index = async (req, res) => {
    const roomChatId = req.params.roomChatId;
    chatSocket(req, res);
    // Lấy data ra
    const chats = await Chat.find({
        room_chat_id:roomChatId,
        deleted: false
    }).lean();
    for (var chat of chats) {
        const userInfo = await User.findById(chat.user_id).select("fullName");
        chat.userInfo = userInfo;
    }
    // console.log(chats);
    sendPageData(res, {
        pageTitle: "Chat App",
        chats: chats
    });
}