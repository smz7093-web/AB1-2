import { EmptyState } from "../status/EmptyState";
import { ButtonLink } from "../ui/Button";

export function LogNotFound() {
  return (
    <EmptyState
      title="일지를 찾을 수 없습니다."
      description="삭제되었거나 주소가 잘못되었습니다."
      action={<ButtonLink to="/logs">목록으로</ButtonLink>}
    />
  );
}
