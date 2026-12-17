// Gửi dữ liệu giao diện, không gửi toàn bộ res.locals hoặc thông tin đăng nhập.
module.exports = function sendPageData(res, data) {
    const { user, role, layoutProductsCategory, miniSavedJobs } = res.locals;
    const messages = res.req.flash();
    const admin = res.req.originalUrl.startsWith("/api/admin/");
    const context = admin ? { role } : {
        layoutProductsCategory,
        miniSavedJobs: {
            jobIds: miniSavedJobs?.jobIds || [],
            totalSavedJobs: miniSavedJobs?.jobIds.length || 0
        }
    };

    if (user && (!admin || role)) {
        const { _id, fullName, avatar, email, phone, status, cvFile, acceptFriends, company_id } = user;
        context.user = { _id, fullName, avatar, email, phone, status, cvFile, acceptFriends, company_id };
        if (admin && res.locals.companyLogo) context.user.companyLogo = res.locals.companyLogo;
    }
    return res.json({ ...data, ...context, messages });
};
