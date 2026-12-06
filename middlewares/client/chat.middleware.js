const RoomChat = require("../../models/room-chat");

module.exports.isAccess = async (req, res, next) => {
    const roomChatId = req.params.roomChatId;
    const userId = res.locals.user.id;

    const existsUserinRoom = await RoomChat.findOne({
        _id: roomChatId,
        "users.user_id": userId,
        deleted: false
    });

    if (!existsUserinRoom) {
        return res.redirect("/users/friends");
    }

    return next();
};