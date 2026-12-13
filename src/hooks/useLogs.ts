import { useCallback } from "react";
import { fetchLogs, fetchLogsByUser } from "../lib/repairLogs";
import { useFetch } from "./useFetch";

// 일지 목록. uid를 주면 그 사람이 쓴 것만 불러온다.
export function useLogs(uid?: string) {
  const fetcher = useCallback(() => (uid ? fetchLogsByUser(uid) : fetchLogs()), [uid]);
  return useFetch(fetcher);
}
