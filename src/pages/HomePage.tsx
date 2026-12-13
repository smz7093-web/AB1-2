import { Link } from "react-router";
import { LogList } from "../components/logs/LogList";
import { AsyncView } from "../components/status/AsyncView";
import { EmptyState } from "../components/status/EmptyState";
import { ButtonLink } from "../components/ui/Button";
import { useLogs } from "../hooks/useLogs";

export function HomePage() {
  const { state, reload } = useLogs();

  return (
    <>
      <title>온기로 빈집 수리 일지</title>
      <section className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-5">
          <h1 className="border-l-4 border-brand pl-4 font-display text-3xl leading-tight font-bold md:text-4xl">
            빈집이 다시
            <br />
            집이 되는 과정
          </h1>
          <p className="max-w-[46ch] text-lg text-ink-2">
            철거부터 마감까지, 언제 무엇을 고쳤고 얼마가 들었는지 공정별로 기록합니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/logs/new" variant="primary">
              일지 쓰기
            </ButtonLink>
            <ButtonLink to="/logs">목록 보기</ButtonLink>
          </div>
        </div>
        <figure className="flex flex-col gap-2">
          <img
            src="/house1-living-room.jpg"
            alt="나무 천장에 샹들리에가 달린 거실. 흰 소파와 줄무늬 러그가 놓여 있다"
            width={1200}
            height={1600}
            className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-[4/5]"
          />
          <figcaption className="text-sm text-ink-2">수리를 마친 온기로 스테이 1호점 거실</figcaption>
        </figure>
      </section>

      <section aria-labelledby="recent" className="flex flex-col gap-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="recent" className="text-xl font-bold">
            최근 작업
          </h2>
          <Link to="/logs" className="inline-flex h-11 items-center font-semibold text-accent underline">
            모두 보기
          </Link>
        </div>
        <AsyncView
          state={state}
          onRetry={reload}
          isEmpty={(logs) => logs.length === 0}
          empty={<EmptyState title="아직 일지가 없습니다." description="첫 작업을 기록해 보세요." />}
        >
          {(logs) => <LogList logs={logs.slice(0, 3)} />}
        </AsyncView>
      </section>
    </>
  );
}
