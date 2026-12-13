import { useLogForm } from "../../hooks/useLogForm";
import { STAGE_LABELS, STAGES, type LogFormValues, type RepairLogInput } from "../../lib/types";
import { LOG_LIMITS, parseCost, todayString } from "../../lib/validateLog";
import { Button, ButtonLink } from "../ui/Button";
import { Input, Select, Textarea } from "../ui/Field";
import { Notice } from "../ui/Notice";
import { LogArticle } from "./LogArticle";

// 등록·수정 공용 폼. 처음 값과 저장 방법(onSubmit)은 페이지가 정한다.
export function LogForm({
  initialValues,
  submitLabel,
  cancelTo,
  authorName,
  onSubmit,
}: {
  initialValues: LogFormValues;
  submitLabel: string;
  cancelTo: string;
  authorName: string;
  onSubmit: (input: RepairLogInput) => Promise<void>;
}) {
  const { values, errors, submitting, submitError, setValue, handleSubmit } = useLogForm(initialValues, onSubmit);
  const cost = parseCost(values.cost);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="flex flex-col gap-5">
        <Input
          label="제목"
          name="title"
          value={values.title}
          onChange={(e) => setValue("title", e.target.value)}
          error={errors.title}
          maxLength={LOG_LIMITS.title}
          placeholder="예: 거실 장판 걷어 내기"
        />
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Select
            label="공정"
            name="stage"
            value={values.stage}
            onChange={(e) => setValue("stage", e.target.value)}
            error={errors.stage}
          >
            <option value="">골라 주세요</option>
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[stage]}
              </option>
            ))}
          </Select>
          <Input
            label="작업일"
            name="workDate"
            type="date"
            max={todayString()}
            value={values.workDate}
            onChange={(e) => setValue("workDate", e.target.value)}
            error={errors.workDate}
          />
        </div>
        <Input
          label="비용 (선택)"
          name="cost"
          required={false}
          inputMode="numeric"
          value={values.cost}
          onChange={(e) => setValue("cost", e.target.value)}
          error={errors.cost}
          hint="원 단위로 적어 주세요. 예: 350,000"
        />
        <Textarea
          label="작업 내용"
          name="content"
          rows={8}
          value={values.content}
          onChange={(e) => setValue("content", e.target.value)}
          error={errors.content}
          hint={`${values.content.length.toLocaleString("ko-KR")} / ${LOG_LIMITS.content.toLocaleString("ko-KR")}자`}
        />
        {submitError && (
          <Notice tone="error">
            <b>저장하지 못했습니다.</b> {submitError}
          </Notice>
        )}
        <div className="flex gap-3">
          <Button type="submit" variant="primary" loading={submitting}>
            {submitting ? "저장하는 중…" : submitLabel}
          </Button>
          <ButtonLink to={cancelTo}>취소</ButtonLink>
        </div>
      </form>

      <section aria-labelledby="preview" className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-6">
        <h2 id="preview" className="font-semibold">
          미리보기
        </h2>
        <LogArticle
          title={values.title}
          stage={values.stage}
          workDate={values.workDate}
          cost={Number.isNaN(cost) ? null : cost}
          content={values.content}
          authorName={authorName}
          heading="h3"
        />
      </section>
    </div>
  );
}
