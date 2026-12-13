import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "./Header";

// 모든 화면의 공통 틀. 주소에 맞는 페이지가 Outlet 자리에 들어간다.
export function Layout() {
  const { pathname } = useLocation();

  // SPA는 화면이 바뀌어도 스크롤이 그대로라서, 주소가 바뀔 때마다 맨 위로 올린다.
  // 중괄호로 감싸 아무것도 반환하지 않는다. effect가 반환한 값은 정리 함수로 쓰이는데, scrollTo는 Promise를 줄 수 있다.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-line bg-surface">
        <p className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-ink-2">
          온기로의 디자인을 활용해 만든 React 학습 프로젝트입니다.{" "}
          <a href="https://onkiro.kr" className="underline">
            onkiro.kr
          </a>
        </p>
      </footer>
    </div>
  );
}
