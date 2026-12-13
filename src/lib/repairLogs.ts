import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
} from "firebase/firestore/lite";
import { db } from "./firebase";
import type { RepairLog, RepairLogInput } from "./types";

// 수리 일지 CRUD. Firestore를 아는 코드는 이 파일에만 둔다.
const logs = collection(db, "repairLogs");
const MAX_LOGS = 200;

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

export async function createLog(
  input: RepairLogInput,
  author: { uid: string; name: string },
): Promise<string> {
  const ref = await addDoc(logs, {
    ...input,
    uid: author.uid,
    authorName: author.name,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateLog(id: string, input: RepairLogInput) {
  await updateDoc(doc(logs, id), { ...input, updatedAt: serverTimestamp() });
}

export async function deleteLog(id: string) {
  await deleteDoc(doc(logs, id));
}
