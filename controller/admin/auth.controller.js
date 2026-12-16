const sendPageData = require("../../helpers/pageData");
const systemConfig = require("../../config/system.js");
const Account = require("../../models/account.model");
const md5 = require('md5');
// [GET] /admin/auth/login
module.exports.login = (req, res) => {
    sendPageData(res, {
        title: "Đăng nhập"
    })
}
// [POST] /admin/auth/login
module.exports.loginPost = async (req, res) => {
    const email = String(req.body.email);
    const password = String(req.body.password);
    let user = await Account.findOne({
        email: email,
        deleted: false
    });
    if (!user) {
        req.flash('error', 'Email không tồn tại!');
        res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/auth/login`);
        return;
    }
    if (md5(password) !== user.password) {
        req.flash('error', 'Mật khẩu không đúng!');
        res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/auth/login`);
        return;
    }
    if(user.status=="inactive"){
        req.flash('error', 'Tài khoản đã bị khóa!');
        res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/auth/login`);
        return;
    }
    res.cookie('token',user.token,{ httpOnly: true, maxAge: 24*60*60*1000 });
    res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/dashboard`);
    // res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/dashboard`);
}
// [GET] /admin/auth/logout
module.exports.logout = (req, res) => {
    res.clearCookie('token');
    res.redirect(res.get("Referrer") || `${systemConfig.prefixAdmin}/auth/login`);
}