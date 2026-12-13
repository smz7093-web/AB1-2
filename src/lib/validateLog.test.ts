import { describe, expect, it } from "vitest";
import type { LogFormValues } from "./types";
import { parseCost, toLogInput, validateLog } from "./validateLog";

const valid: LogFormValues = {
  title: "거실 바닥 철거",
  stage: "demolition",
  workDate: "2026-08-14",
  cost: "350,000",
  content: "장판을 걷어 냈다.",
};
const today = "2026-12-13";

describe("validateLog", () => {
  it("올바른 값이면 오류가 없다", () => {
    expect(validateLog(valid, today)).toEqual({});
  });

  it("필수값이 비면 칸마다 오류가 난다", () => {
    const errors = validateLog({ title: " ", stage: "", workDate: "", cost: "", content: "\n" }, today);
    expect(Object.keys(errors).sort()).toEqual(["content", "stage", "title", "workDate"]);
  });

  it("비용은 비워도 되지만 숫자여야 한다", () => {
    expect(validateLog({ ...valid, cost: "" }, today)).toEqual({});
    expect(validateLog({ ...valid, cost: "약 30만" }, today).cost).toBeTruthy();
    expect(validateLog({ ...valid, cost: "-100" }, today).cost).toBeTruthy();
  });

  it("미래 날짜와 너무 긴 제목은 막는다", () => {
    expect(validateLog({ ...valid, workDate: "2026-12-14" }, today).workDate).toBeTruthy();
    expect(validateLog({ ...valid, title: "가".repeat(61) }, today).title).toBeTruthy();
  });
});

describe("변환", () => {
  it("쉼표가 있는 비용을 숫자로 바꾼다", () => {
    expect(parseCost("1,200,000")).toBe(1200000);
    expect(parseCost("")).toBeNull();
  });

  it("앞뒤 공백을 지우고 저장할 모양으로 바꾼다", () => {
    expect(toLogInput({ ...valid, title: "  제목 " })).toMatchObject({ title: "제목", cost: 350000 });
  });
});
