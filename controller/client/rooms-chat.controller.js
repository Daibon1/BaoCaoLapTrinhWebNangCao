const sendPageData = require("../../helpers/pageData");
const RoomChat = require("../../models/room-chat");
const User = require("../../models/user.model");
module.exports.index = async (req, res) => {
    const rooms = await RoomChat.find({
        deleted: false,
        status: "active",
        type: "group",
        "users.user_id": res.locals.user.id
    }).sort({
        updatedAt: "desc"
    });

    sendPageData(res, {
        pageTitle: "Danh sách phòng chat",
        rooms: rooms
    });
}
module.exports.create = async (req, res) => {
    const friendList = res.locals.user.friendList.map(({ user_id }) => ({ user_id }));
    for (let friend of friendList) {
        const infoFriend = await User.findOne({
            _id: friend.user_id
        }).select("fullName statusOnline");
        friend.infoFriend = infoFriend;
    }
    // console.log(friendList);
    sendPageData(res, {
        pageTitle: "Chat App",
        friendList: friendList
    });
}
module.exports.createPost = async (req, res) => {
    const title = req.body.title;
    const userId = req.body.userId;
    // console.log(title);
    // console.log(userId);
    let roomChat = {
        title: title,
        type: "group",
        users:[]
    }
    for (let user of userId) {
        roomChat.users.push({
            user_id: user,
            role: "user"
        })
    }
    roomChat.users.push({
        user_id: res.locals.user.id,
        role: "superAdmin"
    })
    const roomChatNew = new RoomChat(roomChat);
    await roomChatNew.save();
    req.flash('success', 'Đã tạo phòng chat thành công!');
    res.redirect(`/chat/${roomChatNew.id}`);
}