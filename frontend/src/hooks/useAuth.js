import { useContext } from "react";
import { SessionContext } from "../stores/session";

export function useAuth() {
  return useContext(SessionContext);
}
