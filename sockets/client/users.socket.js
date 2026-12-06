const User = require("../../models/user.model");
const RoomChat = require("../../models/room-chat");
module.exports = (res) => {
    _io.once("connection", (socket) => {
        // Chức năng gửi yêu cầu kết bạn
        socket.on("CLIENT_ADD_FRIEND", async (userId) => {
            const myUserId = res.locals.user.id;
            // console.log(userId);//id của B
            // console.log(myUserId); id của A
            // Thêm id của A vào acceptFriends của B
            const existIdAinB = await User.findOne({
                _id: userId,
                acceptFriends: myUserId
            })
            if (!existIdAinB) {
                await User.updateOne({
                    _id: userId
                }, {
                    $push: {
                        acceptFriends: myUserId
                    }
                })
            }
            // Thêm id của B vào requestFriends của A
            const existIdBinA = await User.findOne({
                _id: myUserId,
                requestFriends: userId
            })
            if (!existIdBinA) {
                await User.updateOne({
                    _id: myUserId
                }, {
                    $push: {
                        requestFriends: userId
                    }
                })
            }
            // Lấy độ dài acceptFriend của B trả về cho B
            const infoUserB = await User.findOne({
                _id: userId
            });
            const lengthAcceptFriends = infoUserB.acceptFriends.length;
            socket.broadcast.emit("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", {
                userId: userId,
                lengthAcceptFriends: lengthAcceptFriends
            })
            // Lấy info của A trả về cho B
            const infoUserA = await User.findOne({
                _id: myUserId
            }).select("id fullName avatar");
            socket.broadcast.emit("SERVER_RETURN_INFO_ACCEPT_FRIEND", {
                userId: userId,
                infoUserA: infoUserA
            })
        })
        // Chức năng hủy yêu cầu kết bạn
        socket.on("CLIENT_CANCEL_FRIEND", async (userId) => {
            const myUserId = res.locals.user.id;
            // console.log(userId);//id của B
            // console.log(myUserId); id của A
            // xóa id của A vào acceptFriends của B
            const existIdAinB = await User.findOne({
                _id: userId,
                acceptFriends: myUserId
            })
            if (existIdAinB) {
                await User.updateOne({
                    _id: userId
                }, {
                    $pull: {
                        acceptFriends: myUserId
                    }
                })
            }
            // xóa id của B vào requestFriends của A
            const existIdBinA = await User.findOne({
                _id: myUserId,
                requestFriends: userId
            })
            if (existIdBinA) {
                await User.updateOne({
                    _id: myUserId
                }, {
                    $pull: {
                        requestFriends: userId
                    }
                })
            }
            // Lấy độ dài acceptFriend của B trả về cho B
            const infoUserB = await User.findOne({
                _id: userId
            });
            const lengthAcceptFriends = infoUserB.acceptFriends.length;
            socket.broadcast.emit("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", {
                userId: userId,
                lengthAcceptFriends: lengthAcceptFriends
            })
            // lấy id của A và trả về cho B
            socket.broadcast.emit("SERVER_RETURN_USER_ID_CANCEL_FRIEND", {
                userIdA: myUserId,
                userIdB: userId
            })
        })
        // Chức năng từ chối kết bạn
        socket.on("CLIENT_REFUSE_FRIEND", async (userId) => {
            const myUserId = res.locals.user.id;
            // console.log(myUserId);//id của B
            // console.log(userId); id của A
            // xóa id của A vào acceptFriends của B
            const existIdAinB = await User.findOne({
                _id: myUserId,
                acceptFriends: userId
            })
            if (existIdAinB) {
                await User.updateOne({
                    _id: myUserId
                }, {
                    $pull: {
                        acceptFriends: userId
                    }
                })
            }
            // xóa id của B vào requestFriends của A
            const existIdBinA = await User.findOne({
                _id: userId,
                requestFriends: myUserId
            })
            if (existIdBinA) {
                await User.updateOne({
                    _id: userId
                }, {
                    $pull: {
                        requestFriends: myUserId
                    }
                })
            }
        })
        // Chức năng chấp nhận kết bạn
        socket.on("CLIENT_ACCEPT_FRIEND", async (userId) => {
            const myUserId = res.locals.user.id;
            const existIdAinB = await User.findOne({
                _id: myUserId,
                acceptFriends: userId
            })
            const existIdBinA = await User.findOne({
                _id: userId,
                requestFriends: myUserId
            })
            // console.log(myUserId);//id của B
            // console.log(userId); id của A
            var roomChat;
            if (existIdAinB && existIdBinA) {
                roomChat = {
                    type: "friend",
                    users: [{
                            user_id: myUserId,
                            role: "superAdmin"
                        },
                        {
                            user_id: userId,
                            role: "superAdmin"
                        }
                    ]
                }
                roomChat = new RoomChat(roomChat);
                await roomChat.save();
            }
            // Thêm {user_id,room_chat_id} của A vào friendList của B
            // xóa id của A vào acceptFriends của B
            if (existIdAinB) {
                await User.updateOne({
                    _id: myUserId
                }, {
                    $push: {
                        friendList: {
                            user_id: userId,
                            room_chat_id: roomChat.id
                        }
                    },
                    $pull: {
                        acceptFriends: userId
                    }
                })
            }
            // Thêm {user_id,room_chat_id} của B vào friendList của A
            // xóa id của B vào requestFriends của A
            if (existIdBinA) {
                await User.updateOne({
                    _id: userId
                }, {
                    $push: {
                        friendList: {
                            user_id: myUserId,
                            room_chat_id: roomChat.id
                        }
                    },
                    $pull: {
                        requestFriends: myUserId
                    }
                })
            }
        })
        // Chức năng user online

    });
}