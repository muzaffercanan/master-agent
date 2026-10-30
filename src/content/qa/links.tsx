import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { uniById, viewByKey } from "../../state/data";

/** Program link by "uni/prog" key; a stale key renders as marked plain text instead of a dead link. */
export function P({ k, children }: { k: string; children?: ReactNode }) {
  const v = viewByKey.get(k);
  if (!v) return <span className="qa-missing" title={`Kayıt bulunamadı: ${k}`}>{children ?? k}</span>;
  return <Link to={`/program/${v.key}`}>{children ?? `${v.uni.short} ${v.program.name}`}</Link>;
}

/** School link by id. */
export function U({ id, children }: { id: string; children?: ReactNode }) {
  const u = uniById.get(id);
  if (!u) return <span className="qa-missing" title={`Kayıt bulunamadı: ${id}`}>{children ?? id}</span>;
  return <Link to={`/okul/${u.id}`}>{children ?? u.short}</Link>;
}
