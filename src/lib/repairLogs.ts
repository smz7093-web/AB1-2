import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from "firebase/firestore/lite";
import { db } from "./firebase";
import type { RepairLog, RepairLogInput } from "./types";

// 수리 일지 CRUD. Firestore를 아는 코드는 이 파일에만 둔다.
const logs = collection(db, "repairLogs");
export const MAX_LOGS = 200;

function toLog(id: string, d: DocumentData): RepairLog {
  return {
    id,
    title: d.title,
    stage: d.stage,
    workDate: d.workDate,
    cost: d.cost,
    content: d.content,
    uid: d.uid,
    authorName: d.authorName,
  };
}

const byWorkDateDesc = (a: RepairLog, b: RepairLog) => b.workDate.localeCompare(a.workDate);

export async function fetchLogs(): Promise<RepairLog[]> {
  const snap = await getDocs(query(logs, orderBy("workDate", "desc"), limit(MAX_LOGS)));
  return snap.docs.map((d) => toLog(d.id, d.data()));
}

// 복합 색인을 만들지 않으려고 정렬은 받은 뒤에 한다.
export async function fetchLogsByUser(uid: string): Promise<RepairLog[]> {
  const snap = await getDocs(query(logs, where("uid", "==", uid)));
  return snap.docs.map((d) => toLog(d.id, d.data())).sort(byWorkDateDesc);
}

// 없는 id면 null
export async function fetchLog(id: string): Promise<RepairLog | null> {
  const snap = await getDoc(doc(logs, id));
  return snap.exists() ? toLog(snap.id, snap.data()) : null;
}

// 새 일지의 id. 폼을 열 때 한 번 만들어 두고, 다시 시도할 때도 같은 id를 쓴다.
export const newLogId = () => doc(logs).id;

export async function createLog(
  id: string,
  input: RepairLogInput,
  author: { uid: string; name: string },
): Promise<void> {
  try {
    await setDoc(doc(logs, id), {
      ...input,
      uid: author.uid,
      authorName: author.name,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // 저장은 됐는데 응답만 끊겼을 수 있다. 이미 있으면 지금 입력값으로 맞추고 성공으로 본다.
    const saved = await fetchLog(id).catch(() => null);
    if (!saved) throw error;
    await updateLog(id, input);
  }
}

export async function updateLog(id: string, input: RepairLogInput) {
  await updateDoc(doc(logs, id), { ...input, updatedAt: serverTimestamp() });
}

export async function deleteLog(id: string) {
  await deleteDoc(doc(logs, id));
}
