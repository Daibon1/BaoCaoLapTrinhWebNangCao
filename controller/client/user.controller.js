const User = require("../../models/user.model");
const md5 = require("md5");
const SaveJob = require("../../models/saved-jobs.model");
const gennerate = require("../../helpers/generate");
const ForgotPassword = require("../../models/forgot-password.model");
const sendMailHelper = require("../../helpers/sendMail");
const passportConfig = require("../../config/passport");
const {
    exchangeCode,
    getProfile
} = require("../../helpers/github-oauth");

const authCookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000
};
// [GET] /user/register
module.exports.register = async (req, res) => {
    res.render("client/pages/user/register.tsx", {
        pageTitle: "Đăng ký tài khoản"
    });
}
// [POST] /user/register
module.exports.registerPost = async (req, res) => {
    try {
        const email = req.body.email.trim();
        const exitsEmail = await User.findOne({
            email: email
        });
        if (exitsEmail) {
            req.flash('error', 'Email đã được sử dụng');
            res.redirect(req.get("Referrer") || "/user/register");
            return;
        }
        const user = new User({
            fullName: req.body.fullName.trim(),
            email: email,
            password: md5(req.body.password)
        });
        await user.save();
        res.cookie('tokenUser', user.tokenUser);
        req.flash('success', 'Đăng ký thành công!');
        res.redirect("/");
    } catch (err) {
        req.flash('error', err.message);
        res.redirect(req.get("Referrer") || "/user/register");
        return;
    }
}
// [GET] /user/login
module.exports.login = async (req, res) => {
    res.render("client/pages/user/login.tsx", {
        pageTitle: "Đăng nhập"
    });
}
// [POST] /user/login
module.exports.loginPost = async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    const user = await User.findOne({
        email: email
    });
    if (!user) {
        req.flash('error', 'Email không tồn tại!');
        res.redirect(req.get("Referrer") || "/user/login");
        return;
    }
    if (md5(password) != user.password) {
        req.flash('error', 'Mật khẩu không đúng!');
        res.redirect(req.get("Referrer") || "/user/login");
        return;
    }
    if (user.status != "active") {
        req.flash('error', 'Tài khoản đã bị khóa!');
        res.redirect(req.get("Referrer") || "/user/login");
        return;
    }
    const saveJob = await SaveJob.findOne({
        userId: user.id
    });
    if (saveJob) {
        res.cookie('saveJobId', saveJob.id);
    } else {
        await SaveJob.updateOne({
            _id: req.cookies.saveJobId
        }, {
            userId: user.id
        });
    }

    res.cookie('tokenUser', user.tokenUser);
    await User.updateOne({
        _id: user.id
    }, {
        statusOnline: "online"
    })
    _io.once("connection", (socket) => {
        socket.broadcast.emit("CLIENT_USER_ONLINE", {
            userId: user.id,
            status: "online"
        })
    })
    req.flash('success', 'Đăng nhập thành công!');
    res.redirect("/");
}
module.exports.googleCallback = async (req, res) => {
    const user = req.user;

    if (!user) {
        req.flash("error", "Đăng nhập Google thất bại!");
        return res.redirect("/user/login");
    }

    if (user.deleted || user.status !== "active") {
        req.flash("error", "Tài khoản đã bị khóa!");
        return res.redirect("/user/login");
    }

    const saveJob = await SaveJob.findOne({
        userId: user.id,
    });

    if (saveJob) {
        res.cookie("saveJobId", saveJob.id);
    } else if (req.cookies.saveJobId) {
        await SaveJob.updateOne({
            _id: req.cookies.saveJobId,
        }, {
            userId: user.id,
        });
    }

    res.cookie("tokenUser", user.tokenUser);

    req.flash("success", "Đăng nhập Google thành công!");
    res.redirect("/");
};

module.exports.githubCallback = async (req, res) => {
    try {
        const expectedState = req.cookies.githubOAuthState || req.session.githubOAuthState;
        delete req.session.githubOAuthState;
        res.clearCookie("githubOAuthState", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production"
        });

        if (!expectedState || !req.query.state || expectedState !== req.query.state) {
            req.flash("error", "GitHub OAuth không hợp lệ hoặc đã hết hạn!");
            return res.redirect("/user/login");
        }

        if (!req.query.code) {
            req.flash("error", "GitHub không trả về mã xác thực!");
            return res.redirect("/user/login");
        }
        const accessToken = await exchangeCode(req.query.code);
        const profile = await getProfile(accessToken);
        const user = await passportConfig.findOrCreateSocialUser({
            providerField: "githubId",
            providerId: profile.id,
            profile: {
                id: profile.id,
                displayName: profile.displayName,
                emails: profile.email ? [{ value: profile.email }] : [],
                photos: profile.avatar ? [{ value: profile.avatar }] : []
            }
        });

        if (!user || user.deleted || user.status !== "active") {
            req.flash("error", "Tài khoản GitHub đã bị khóa!");
            return res.redirect("/user/login");
        }

        res.cookie("tokenUser", user.tokenUser, authCookieOptions);
        req.flash("success", "Đăng nhập GitHub thành công!");
        return res.redirect("/");
    } catch (error) {
        console.error("GitHub OAuth error:", error.message);
        req.flash("error", "Đăng nhập GitHub thất bại!");
        return res.redirect("/user/login");
    }
};

module.exports.facebookCallback = async (req, res) => {
    const user = req.user;

    if (!user) {
        req.flash("error", "Đăng nhập Facebook thất bại!");
        return res.redirect("/user/login");
    }

    if (user.deleted || user.status !== "active") {
        req.flash("error", "Tài khoản đã bị khóa!");
        return res.redirect("/user/login");
    }

    const saveJob = await SaveJob.findOne({
        userId: user.id,
    });

    if (saveJob) {
        res.cookie("saveJobId", saveJob.id);
    } else if (req.cookies.saveJobId) {
        await SaveJob.updateOne({
            _id: req.cookies.saveJobId
        }, {
            userId: user.id
        });
    }

    res.cookie("tokenUser", user.tokenUser);

    req.flash("success", "Đăng nhập Facebook thành công!");
    res.redirect("/");
};

// [GET] /user/logout
module.exports.logout = async (req, res) => {
    await User.updateOne({
        _id: res.locals.user.id
    }, {
        statusOnline: "offline"
    })
    _io.once("connection", (socket) => {
        socket.broadcast.emit("CLIENT_USER_ONLINE", {
            userId: res.locals.user._id,
            status: "offline"
        })
    })
    res.clearCookie('tokenUser');
    res.clearCookie('saveJobId');
    req.flash('success', 'Đăng xuất thành công!');
    res.redirect("/");
}
// [GET] /user/password/forgot
module.exports.forgotPassword = async (req, res) => {
    res.render("client/pages/user/forgot-password.tsx", {
        pageTitle: "Lấy lại mật khẩu"
    });
}
// [POST] /user/password/forgot
module.exports.forgotPasswordPost = async (req, res) => {
    const email = req.body.email;
    const user = await User.findOne({
        email: email,
        deleted: false
    });
    if (!user) {
        req.flash('error', 'Email không tồn tại!');
        res.redirect(req.get("Referrer") || "/user/password/forgot");
        return;
    }
    // Lưu thông tin vào db
    const otp = gennerate.generateRandomNumber(8);
    const objectForgotPassword = {
        email: email,
        otp: otp,
        expireAt: Date.now()
    }
    const forgoPassword = new ForgotPassword(objectForgotPassword);
    await forgoPassword.save();
    // console.log(objectForgotPassword);
    ///Gửi otp qua email cho user
    const subject = "Mã OTP lấy lại mật khẩu";
    const html = `<p>Mã OTP của bạn là: <b>${otp}</b></p><p>Mã OTP có hiệu lực trong vòng 3 phút</p>`;
    await sendMailHelper.sendMail(email, subject, html);
    // xqxz fakv kgsu zcpe
    res.redirect(`/user/password/otp?email=${email}`);
}
// [GET] /user/password/otp
module.exports.otpPassword = async (req, res) => {
    const email = req.query.email;
    res.render("client/pages/user/otp-password.tsx", {
        pageTitle: "Mã OTP",
        email: email
    });
}
// [POST] /user/password/otp
module.exports.otpPasswordPost = async (req, res) => {
    const email = req.body.email;
    const otp = req.body.otp;
    console.log(email, otp);
    const result = await ForgotPassword.findOne({
        email: email,
        otp: otp
    });
    if (!result) {
        req.flash('error', 'Mã OTP không đúng!');
        res.redirect(req.get("Referrer") || "/user/password/otp");
        return;
    }
    const user = await User.findOne({
        email: email
    });
    res.cookie('tokenUser', user.tokenUser);
    res.redirect("/user/password/reset");
}
// [GET] /user/password/reset
module.exports.resetPassword = async (req, res) => {
    res.render("client/pages/user/reset-password.tsx", {
        pageTitle: "Đặt lại mật khẩu"
    });
}
// [POST] /user/password/reset
module.exports.resetPasswordPost = async (req, res) => {
    const password = req.body.password;
    const tokenUser = req.cookies.tokenUser;
    await User.updateOne({
        tokenUser: tokenUser
    }, {
        password: md5(password)
    });
    req.flash('success', 'Đặt lại mật khẩu thành công!');
    res.redirect("/");
}
// [GET] /user/info
module.exports.info = async (req, res) => {
    res.render("client/pages/user/info.tsx", {
        pageTitle: "Thông tin tài khoản"
    });
}
// [GET] /user/info/edit
module.exports.edit = async (req, res) => {
    res.render("client/pages/user/edit.tsx", {
        pageTitle: "Chỉnh sửa thông tin tài khoản"
    });
}
// [PATCH] /user/info/edit
module.exports.editPatch = async (req, res) => {
    try {
        await User.updateOne({
            _id: res.locals.user._id
        }, req.body);
        req.flash('success', 'Cập nhật thành công!');
        res.redirect(`/user/info`);
    } catch (error) {
        console.error(error);
        req.flash('error', 'Có lỗi xảy ra khi cập nhật thông tin!');
        res.redirect(`/user/info/edit`);
    }
}
