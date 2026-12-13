import { useState, type FormEvent } from "react";
import { useAuth } from "../../contexts/auth";
import { errorMessage } from "../../lib/errors";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Input } from "../ui/Field";
import { Notice } from "../ui/Notice";

type Action = "email" | "guest";

// 이메일 로그인·가입과 체험 로그인. 성공하면 AuthProvider의 user가 바뀌고 LoginPage가 화면을 옮긴다.
export function LoginForm() {
  const { signIn, signUp, signInAsGuest } = useAuth();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState<Action | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);

  const isSignUp = mode === "signUp";
  const name = values.name.trim();
  const email = values.email.trim();
  const errors = {
    name: isSignUp && !name ? "이름을 입력해 주세요." : undefined,
    email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "이메일을 정확히 입력해 주세요.",
    password: values.password.length >= 6 ? undefined : "비밀번호는 6자 이상 입력해 주세요.",
  };
  const shown: Partial<typeof errors> = submitted ? errors : {};

  async function run(action: Action, request: () => Promise<void>) {
    setPending(action);
    setRequestError(null);
    try {
      await request();
    } catch (error) {
      setRequestError(errorMessage(error));
    } finally {
      setPending(null);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setSubmitted(true);
    if (errors.name || errors.email || errors.password) return;
    run("email", () => (isSignUp ? signUp(name, email, values.password) : signIn(email, values.password)));
  }

  function toggleMode() {
    setMode(isSignUp ? "signIn" : "signUp");
    setSubmitted(false);
    setRequestError(null);
  }

  return (
    <>
      {requestError && <Notice tone="error">{requestError}</Notice>}
      <Card className="gap-4">
        <p>가입하지 않아도 일지를 쓰고, 고치고, 지워 볼 수 있습니다.</p>
        <Button
          variant="primary"
          loading={pending === "guest"}
          disabled={pending !== null}
          onClick={() => run("guest", signInAsGuest)}
        >
          체험으로 시작하기
        </Button>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">{isSignUp ? "이메일로 가입" : "이메일로 로그인"}</h2>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {isSignUp && (
            <Input
              label="이름"
              name="name"
              autoComplete="nickname"
              maxLength={20}
              hint="일지에 작성자로 표시됩니다."
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              error={shown.name}
            />
          )}
          <Input
            label="이메일"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            error={shown.email}
          />
          <Input
            label="비밀번호"
            name="password"
            type="password"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            value={values.password}
            onChange={(e) => setValues({ ...values, password: e.target.value })}
            error={shown.password}
          />
          <Button type="submit" loading={pending === "email"} disabled={pending !== null}>
            {isSignUp ? "가입하기" : "로그인"}
          </Button>
        </form>
        <button
          type="button"
          onClick={toggleMode}
          disabled={pending !== null}
          className="h-11 self-start font-semibold text-accent underline"
        >
          {isSignUp ? "이미 계정이 있습니다" : "이메일로 새로 가입하기"}
        </button>
      </Card>
    </>
  );
}
