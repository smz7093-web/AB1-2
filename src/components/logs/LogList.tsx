import type { RepairLog } from "../../lib/types";
import { LogCard } from "./LogCard";

export function LogList({ logs }: { logs: RepairLog[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {logs.map((log) => (
        <li key={log.id} className="grid">
          <LogCard log={log} />
        </li>
      ))}
    </ul>
  );
}
