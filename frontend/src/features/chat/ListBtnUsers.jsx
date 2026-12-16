function ListBtnUsers({ user }) {
  return (
    <div className="row users-tabs">
      <div className="col-md-12 users-tabs__inner">
        <a className="users-tabs__link tw:inline-flex tw:items-center tw:justify-center tw:min-h-10 tw:py-[9px] tw:px-3.5 tw:rounded-[8px] tw:text-[#1d4ed8] tw:text-[14px] tw:font-semibold tw:leading-[1.35] tw:no-underline" href="/users/not-friend">Danh sách người dùng</a>
        <a className="users-tabs__link tw:inline-flex tw:items-center tw:justify-center tw:min-h-10 tw:py-[9px] tw:px-3.5 tw:rounded-[8px] tw:text-[#1d4ed8] tw:text-[14px] tw:font-semibold tw:leading-[1.35] tw:no-underline" href="/users/friends">Danh sách bạn bè</a>
        <a className="users-tabs__link tw:inline-flex tw:items-center tw:justify-center tw:min-h-10 tw:py-[9px] tw:px-3.5 tw:rounded-[8px] tw:text-[#1d4ed8] tw:text-[14px] tw:font-semibold tw:leading-[1.35] tw:no-underline" href="/users/request">Lời mời đã gửi</a>
        <a className="users-tabs__link tw:inline-flex tw:items-center tw:justify-center tw:min-h-10 tw:py-[9px] tw:px-3.5 tw:rounded-[8px] tw:text-[#1d4ed8] tw:text-[14px] tw:font-semibold tw:leading-[1.35] tw:no-underline" href="/users/accept">
          Lời mời kết bạn
          <span className="badge bg-secondary" badge-users-accept={user.id}>{user.acceptFriends.length}</span>
        </a>
      </div>
    </div>
  );
}

export default ListBtnUsers;
