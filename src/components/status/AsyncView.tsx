import type { ReactNode } from "react";
import type { AsyncState } from "../../lib/types";
import { ErrorState } from "./ErrorState";
import { Loading } from "./Loading";

// 로딩, 에러, 빈 상태, 내용 중 하나만 보여준다.
// 데이터를 불러오는 모든 화면이 이 컴포넌트를 거치므로 상태 표시가 항상 같다.
export function AsyncView<T>({
  state,
  onRetry,
  isEmpty,
  empty,
  children,
}: {
  state: AsyncState<T>;
  onRetry: () => void;
  isEmpty: (data: T) => boolean;
  empty: ReactNode;
  children: (data: T) => ReactNode;
}) {
  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <ErrorState message={state.message} onRetry={onRetry} />;
  if (isEmpty(state.data)) return empty;
  return children(state.data);
}
