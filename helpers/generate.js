const { randomBytes } = require("node:crypto");

module.exports.generateAuthToken = () => randomBytes(32).toString("hex");

module.exports.generateRandomNumber= function(length) {
    var result           = '';
    var characters       = '0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
