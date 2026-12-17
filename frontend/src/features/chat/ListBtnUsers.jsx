import { useLocation } from "react-router";

const sections = [
  ["/users/not-friend", "Danh sách người dùng"],
  ["/users/friends", "Danh sách bạn bè"],
  ["/users/request", "Lời mời đã gửi"],
  ["/users/accept", "Lời mời kết bạn"],
];

function ListBtnUsers({ user }) {
  const { pathname } = useLocation();
  return (
    <nav className="row users-tabs" aria-label="Kết nối">
      <div className="col-md-12 users-tabs__inner">
        {sections.map(([path, label]) => (
          <a className="users-tabs__link" href={path} key={path} aria-current={path === pathname ? "page" : undefined}>
            {label}
            {path === "/users/accept" && (
              <span className="badge bg-secondary" badge-users-accept={user.id}>{user.acceptFriends.length}</span>
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default ListBtnUsers;
