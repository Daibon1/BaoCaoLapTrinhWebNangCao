const sendPageData = require("../../helpers/pageData");
const Account = require("../../models/account.model.js");
const systemConfig = require("../../config/system.js");
// [GET] /admin/my-account
module.exports.index = async (req, res) => {
    const account = await Account.findOne({
        _id: res.locals.user._id
    }).select("fullName email phone avatar status createdAt");
    const role = res.locals.role;
    sendPageData(res, {
        title: "Trang tài khoản của tôi",
        account: account,
        role: role
    })
}
// [GET] /admin/my-account/edit
module.exports.edit = async (req, res) => {
    sendPageData(res, {
        title: "Chỉnh sửa thông tin cá nhân",
    })
}
// [PATCH] /admin/my-account/edit
module.exports.editPatch = async (req,res) =>{
    const id=res.locals.user.id;
    try{
        await Account.updateOne({_id:id},req.body);
        req.flash('success', 'Cập nhật thông tin thành công!');
        res.redirect(`${systemConfig.prefixAdmin}/my-account/edit`);
    }catch(error){
        console.error(error);    
        req.flash('error', 'Có lỗi xảy ra khi cập nhật thông tin!');
        res.redirect(`${systemConfig.prefixAdmin}/my-account/edit`);
    }
}