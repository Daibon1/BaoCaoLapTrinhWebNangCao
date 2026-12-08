const User = require("../../models/user.model");
const usersSocket = require("../../sockets/client/users.socket");
module.exports.notFriend = async (req, res) => {
    // socket
    usersSocket(res);
    // end socket
    const userId = res.locals.user.id;
    const myUser = await User.findOne({
        _id: userId
    });
    const requestFriends = myUser.requestFriends;
    const acceptFriends = myUser.acceptFriends;
    const friends = myUser.friendList.map(friend => friend.user_id);
    const users = await User.find({
        $and: [{
                _id: {
                    $ne: userId
                }
            },
            {
                _id: {
                    $nin: requestFriends
                }
            },
            {
                _id: {
                    $nin: acceptFriends
                }
            },
            {
                _id: {
                    $nin: friends
                }
            }
        ],
        status: "active",
        deleted: false
    }).select("id fullName avatar");
    // console.log(users);
    res.render("client/pages/users/not-friend.tsx", {
        pageTitle: "Danh sách người dùng",
        users: users
    })
}
module.exports.request = async (req, res) => {
    // socket
    usersSocket(res);
    // end socket
    const userId = res.locals.user.id;
    const myUser = await User.findOne({
        _id: userId
    });
    const requestFriends = myUser.requestFriends;
    const users = await User.find({
        _id: {
            $in: requestFriends
        },
        status: "active",
        deleted: false
    }).select("id fullName avatar");
    // console.log(users);
    res.render("client/pages/users/request.tsx", {
        pageTitle: "Lời mời đã gửi",
        users: users
    })
}
module.exports.accept = async (req, res) => {
    // socket
    usersSocket(res);
    // end socket
    const userId = res.locals.user.id;
    const myUser = await User.findOne({
        _id: userId
    });
    const acceptFriends = myUser.acceptFriends;
    const users = await User.find({
        _id: {
            $in: acceptFriends
        },
        status: "active",
        deleted: false
    }).select("id fullName avatar");
    // console.log(users);
    res.render("client/pages/users/accept.tsx", {
        pageTitle: "Lời mời đã gửi",
        users: users
    })
}
module.exports.friends = async (req, res) => {
    // socket
    usersSocket(res);
    // end socket
    const userId = res.locals.user.id;
    const myUser = await User.findOne({
        _id: userId
    });
    const friends = myUser.friendList;
    const users = await User.find({
        _id: {
            $in: friends.map(friend => friend.user_id)
        },
        status: "active",
        deleted: false
    }).select("id fullName avatar statusOnline");
    for (user of users){
        const friend = friends.find(friend=>friend.user_id==user.id);
        if(friend){
            user.inforFriend = friend;
        }
    }
    // console.log(users);
    res.render("client/pages/users/friends.tsx", {
        pageTitle: "Danh sách bạn bè",
        users: users
    })
}