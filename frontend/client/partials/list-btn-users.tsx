import type { User } from "../../view-types";
function ListBtnUsers({ user }: { user: User }) {
  return (
    <div className="row users-tabs">
      <div className="col-md-12 users-tabs__inner">
        <a className="users-tabs__link" href="/users/not-friend">Danh sách người dùng</a>
        <a className="users-tabs__link" href="/users/friends">Danh sách bạn bè</a>
        <a className="users-tabs__link" href="/users/request">Lời mời đã gửi</a>
        <a className="users-tabs__link" href="/users/accept">
          Lời mời kết bạn
          <span className="badge bg-secondary" badge-users-accept={user.id}>{user.acceptFriends.length}</span>
        </a>
      </div>
    </div>
  );
}

export default ListBtnUsers;
