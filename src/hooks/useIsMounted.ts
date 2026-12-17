import { useCallback, useEffect, useRef } from "react";

// 화면이 아직 떠 있는지 알려주는 함수를 돌려준다.
// 요청이 끝나기 전에 사용자가 다른 화면으로 갔다면 강제로 이동시키지 않으려고 쓴다.
export function useIsMounted() {
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  return useCallback(() => mounted.current, []);
}
