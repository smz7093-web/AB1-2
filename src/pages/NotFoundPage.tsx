import { EmptyState } from "../components/status/EmptyState";
import { ButtonLink } from "../components/ui/Button";
import { PageTitle } from "../components/ui/PageTitle";

export function NotFoundPage() {
  return (
    <>
      <PageTitle title="페이지를 찾을 수 없습니다" />
      <EmptyState
        title="없는 주소입니다."
        description="주소를 다시 확인하거나 홈에서 시작해 주세요."
        action={<ButtonLink to="/">홈으로</ButtonLink>}
      />
    </>
  );
}
