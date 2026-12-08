const moment = require("moment");

function MomentDateTime({ time }) {
  return <span>{moment(time).format("DD/MM/YYYY HH:mm:ss")}</span>;
}

function MomentDate({ time }) {
  return <span>{moment(time).format("DD/MM/YYYY")}</span>;
}

function MomentTime({ time }) {
  return <span>{moment(time).format("HH:mm:ss")}</span>;
}

module.exports = { MomentDateTime, MomentDate, MomentTime };
