import { useCallback } from "react";
import { fetchLog } from "../lib/repairLogs";
import { useFetch } from "./useFetch";

// 일지 하나. id가 바뀌면 다시 불러오고, 없는 일지면 data가 null이다.
export function useLog(id: string) {
  const fetcher = useCallback(() => fetchLog(id), [id]);
  return useFetch(fetcher);
}
