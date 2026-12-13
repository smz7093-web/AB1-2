import { Link, NavLink } from "react-router";
import { useAuth } from "../../contexts/auth";
import { cx } from "../../lib/cx";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cx(
    "inline-flex h-11 items-center rounded-lg px-2.5 font-semibold whitespace-nowrap hover:text-accent sm:px-3",
    "focus-visible:outline-2 focus-visible:outline-accent",
    isActive ? "bg-accent-soft text-accent" : "text-ink",
  );

export function Header() {
  const { user, checking } = useAuth();
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <Link to="/" className="inline-flex h-12 items-center gap-2 text-lg font-bold whitespace-nowrap">
          <img src="/onkiro-mark.png" alt="" width={159} height={192} className="h-9 w-auto" />
          온기로 수리 일지
        </Link>
        <nav aria-label="주요 메뉴" className="-mx-2.5 flex items-center gap-1 sm:mx-0">
          <NavLink to="/logs" end className={linkClass}>
            일지 목록
          </NavLink>
          <NavLink to="/logs/new" className={linkClass}>
            일지 쓰기
          </NavLink>
          {/* 로그인 여부를 확인하는 동안에는 자리만 잡아 둔다 */}
          {checking ? (
            <span className="w-20" />
          ) : (
            <NavLink to={user ? "/me" : "/login"} className={linkClass}>
              {user ? "내 일지" : "로그인"}
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
