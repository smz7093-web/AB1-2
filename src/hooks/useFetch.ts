import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../lib/errors";
import type { AsyncState } from "../lib/types";

// 데이터를 불러와 로딩/에러/성공 상태로 돌려주는 공통 훅.
// fetcher가 바뀌거나 reload를 부르면 useEffect가 다시 실행되어 새로 요청한다.
// 부르는 쪽은 fetcher를 useCallback으로 감싸야 한다. 매 렌더마다 새 함수를 넘기면 요청이 끝없이 반복된다.
export function useFetch<T>(fetcher: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // 응답이 오기 전에 화면을 떠나거나 다른 요청이 시작되면, 늦게 온 응답은 버린다.
    let ignore = false;
    setState({ status: "loading" });
    fetcher().then(
      (data) => {
        if (!ignore) setState({ status: "success", data });
      },
      (error) => {
        if (!ignore) setState({ status: "error", message: errorMessage(error) });
      },
    );
    return () => {
      ignore = true;
    };
  }, [fetcher, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  return { state, reload };
}
