import type { MomentInput } from "moment";
import moment from "moment";

function MomentDateTime({ time }: { time: MomentInput }) {
  return <span>{moment(time).format("DD/MM/YYYY HH:mm:ss")}</span>;
}

function MomentDate({ time }: { time: MomentInput }) {
  return <span>{moment(time).format("DD/MM/YYYY")}</span>;
}

function MomentTime({ time }: { time: MomentInput }) {
  return <span>{moment(time).format("HH:mm:ss")}</span>;
}

export { MomentDateTime, MomentDate, MomentTime };
