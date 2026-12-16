// Chức năng gửi yêu cầu kết bạn
const listBtnAddFriend = document.querySelectorAll("[btn-add-friend]");
if (listBtnAddFriend.length > 0) {
    listBtnAddFriend.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const userId = btn.getAttribute("btn-add-friend");
            btn.closest(".box-user").classList.add("add");
            // console.log(btn);
            // console.log(userId);
            socket.emit("CLIENT_ADD_FRIEND", userId);
        })
    })
}
// end chức năng gửi ưu cầu
// Chức năng hủy yêu cầu kết bạn
const listBtnCancelFriend = document.querySelectorAll("[btn-cancel-friend]");
if (listBtnCancelFriend.length > 0) {
    listBtnCancelFriend.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const userId = btn.getAttribute("btn-cancel-friend");
            btn.closest(".box-user").classList.remove("add");
            // console.log(btn);
            // console.log(userId);
            socket.emit("CLIENT_CANCEL_FRIEND", userId);
        })
    })
}
// end chức năng hủy yêu cầu kết bạn
// Chức năng từ chối kết bạn
const refuseFriend = (btn) => {
    btn.addEventListener("click", (e) => {
        const userId = btn.getAttribute("btn-refuse-friend");
        btn.closest(".box-user").classList.add("refuse");
        socket.emit("CLIENT_REFUSE_FRIEND", userId);
    })
}
const listBtnRefuseFriend = document.querySelectorAll("[btn-refuse-friend");
if (listBtnRefuseFriend.length > 0) {
    listBtnRefuseFriend.forEach(btn => {
        refuseFriend(btn);
    })
}
// end chức năng từ chối kết bạn
//  chức năng chấp nhận kết bạn
const acceptFriend = (btn) => {
    btn.addEventListener("click", (e) => {
        const userId = btn.getAttribute("btn-accept-friend");
        btn.closest(".box-user").classList.add("accepted");
        socket.emit("CLIENT_ACCEPT_FRIEND", userId);
    })
}
const listBtnAcceptFriend = document.querySelectorAll("[btn-accept-friend");
if (listBtnAcceptFriend.length > 0) {
    listBtnAcceptFriend.forEach(btn => {
        acceptFriend(btn);
    })
}
// end chức năng chấp nhận kết bạn
// SERVER_RETURN_LENGTH_ACCEPT_FRIEND
const badgeUsersAccept = document.querySelector("[badge-users-accept");
if (badgeUsersAccept) {
    const userId = badgeUsersAccept.getAttribute("badge-users-accept");
    socket.on("SERVER_RETURN_LENGTH_ACCEPT_FRIEND", (data) => {
        if (data.userId !== userId) return;
        badgeUsersAccept.innerHTML = data.lengthAcceptFriends;
    })
}
//end SERVER_RETURN_LENGTH_ACCEPT_FRIEND
// SERVER_RETURN_INFO_ACCEPT_FRIEND
socket.on("SERVER_RETURN_INFO_ACCEPT_FRIEND", (data) => {
    // console.log(data);
    // Trang acceptFriend
    const dataUserAccept = document.querySelector("[data-user-accept]");
    if (dataUserAccept) {
        const userId = dataUserAccept.getAttribute("data-user-accept");
        if (data.userId == userId) {
            // vẽ user ra giao diện
            const div = document.createElement("div");
            div.classList.add("col-12", "col-sm-6", "col-md-6", "col-lg-4");
            div.setAttribute("user-id", data.infoUserA._id);
            const string = `
                <div class="box-user">
                    <div class="inner-avatar">
                        <img src=${data.infoUserA.avatar?data.infoUserA.avatar:'/images/avatar.png'} alt=${data.infoUserA.fullName}>
                    </div>
                    <div class="inner-info">
                        <div class="inner-name">${data.infoUserA.fullName}
                        </div>
                        <div class="inner-buttons">
                            <button class="btn btn-primary m-1" btn-accept-friend=${data.infoUserA._id}>Chấp nhận</button>
                            <button class="btn btn-danger m-1" btn-refuse-friend=${data.infoUserA._id}>Xóa</button>
                            <button class="btn btn-secondary m-1" btn-deleted-friend="" disable="">Đã xóa</button>
                            <button class="btn btn-primary m-1" btn-accepted-friend="" disable="">Đã chấp nhận</button></div>
                    </div>
                </div>
            `
            div.innerHTML = string;
            dataUserAccept.appendChild(div);
            // end vẽ user ra gioa diện
            // Hủy lời mời kết bạn
            const btnRefuse = div.querySelector("[btn-refuse-friend]");
            if (btnRefuse) {
                refuseFriend(btnRefuse);
            }
            // end hủy lời mời kết bạn
            // Chấp nhận lời mời kết bạn
            const btnAccept = div.querySelector("[btn-accept-friend]");
            if (btnAccept) {
                acceptFriend(btnAccept);
            }
            // end chất nhận lời mời kết bạn
        }
    }
    // Trang notFriend A gửi yêu cầu cho B thì Trang notfriend mất đi A
    const dataUserNotFriend = document.querySelector("[data-user-not-friend]");
    if (dataUserNotFriend) {
        const userId = dataUserNotFriend.getAttribute("data-user-not-friend");
        if (data.userId === userId) {
            const boxUser = dataUserNotFriend.querySelector(`[user-id="${data.infoUserA._id}"]`);
            if (boxUser) {
                // console.log(boxUser);
                dataUserNotFriend.removeChild(boxUser);
            }
        }
    }
})
// end SERVER_RETURN_INFO_ACCEPT_FRIEND
// SERVER_RETURN_USER_ID_CANCEL_FRIEND
socket.on("SERVER_RETURN_USER_ID_CANCEL_FRIEND", (data) => {
    const userIdA = data.userIdA;
    const userIdB = data.userIdB;
    const dataUserAccept = document.querySelector(`[data-user-accept="${userIdB}"]`);
    if (dataUserAccept) {
        const boxUser = dataUserAccept.querySelector(`[user-id="${userIdA}"]`);
        if (boxUser) {
            // console.log(boxUser);
            dataUserAccept.removeChild(boxUser);
        }
    }

})
// END SERVER_RETURN_USER_ID_CANCEL_FRIEND
// CLIENT_USER_ONLINE
const dataUserAccept = document.querySelector("[data-user-accept]");
if(dataUserAccept){
    socket.on("CLIENT_USER_ONLINE", (data) => {
        const {userId,status} = data;
        // console.log(userId);
        // console.log(status);
        const boxUser = dataUserAccept.querySelector(`[user-id="${userId}"]`);
        if(boxUser){
            boxUser.querySelector(".inner-status").setAttribute("status", status);
        }
    })
}
// END CLIENT_USER_ONLINE