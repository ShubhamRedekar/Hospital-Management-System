"use client";
import { useEffect, useMemo, useState } from "react";

type Column<Row> = {
  key: keyof Row;
  header: string;
};

type CrudActions<Row extends { id: string }> = {
  create?: (row: Omit<Row, "id">) => Promise<Row>;
  update?: (id: string, patch: Partial<Row>) => Promise<Row>;
  remove?: (id: string) => Promise<void>;
};

type CrudTableProps<Row extends { id: string }> = {
  columns: Column<Row>[];
  initialRows: Row[];
  emptyRow: Omit<Row, "id">;
  rowLabel: string;
  actions?: CrudActions<Row>;
};

export default function CrudTable<Row extends { id: string }>(props: CrudTableProps<Row>) {
  const { columns, initialRows, emptyRow, rowLabel, actions } = props;
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Row> | null>(null);

  // Keep internal rows in sync when the source list changes (e.g., fetched from server)
  useEffect(() => {
    setRows(initialRows);
  }, [initialRows]);

  const headers = useMemo(() => columns.map((c) => c.header), [columns]);

  function onAdd() {
    const newId = `tmp_${crypto.randomUUID()}`;
    const row = { id: newId, ...emptyRow } as Row;
    setRows((r) => [row, ...r]);
    setEditingId(newId);
    setDraft(row);
  }

  function onEdit(id: string) {
    const row = rows.find((r) => r.id === id);
    if (!row) return;
    setEditingId(id);
    setDraft({ ...row });
  }

  function onCancel() {
    setEditingId(null);
    setDraft(null);
  }

  async function onSave() {
    if (!editingId || !draft) return;
    const isNew = editingId.startsWith("tmp_");
    if (isNew && actions?.create) {
      const { id: _omit, ...payload } = (draft as Row);
      const created = await actions.create(payload as Omit<Row, "id">);
      setRows((prev) => prev.map((r) => (r.id === editingId ? created : r)));
    } else if (!isNew && actions?.update) {
      const updated = await actions.update(editingId, draft as Partial<Row>);
      setRows((prev) => prev.map((r) => (r.id === editingId ? updated : r)));
    } else {
      setRows((prev) => prev.map((r) => (r.id === editingId ? ({ ...r, ...(draft as Row) } as Row) : r)));
    }
    setEditingId(null);
    setDraft(null);
  }

  async function onDelete(id: string) {
    if (actions?.remove && !id.startsWith("tmp_")) {
      await actions.remove(id);
    }
    setRows((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) onCancel();
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onAdd}
          className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90"
        >
          Add {rowLabel}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="text-left text-sm text-black/60 dark:text-white/60">
              {headers.map((h) => (
                <th key={h} className="border-b border-black/10 dark:border-white/10 p-2">
                  {h}
                </th>
              ))}
              <th className="border-b border-black/10 dark:border-white/10 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="text-sm">
                {columns.map((col) => (
                  <td key={String(col.key)} className="border-b border-black/10 dark:border-white/10 p-2">
                    {editingId === row.id ? (
                      <input
                        className="w-full rounded border border-black/10 dark:border-white/10 bg-transparent px-2 py-1"
                        value={String((draft ? draft[col.key] : "") ?? "")}
                        onChange={(e) =>
                          setDraft((d) => ({ ...(d ?? {}), [col.key]: e.target.value } as Partial<Row>))
                        }
                      />
                    ) : (
                      <span>{String(row[col.key] ?? "")}</span>
                    )}
                  </td>
                ))}
                <td className="border-b border-black/10 dark:border-white/10 p-2 whitespace-nowrap">
                  {editingId === row.id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={onSave}
                        className="rounded border border-black/10 dark:border-white/10 px-3 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        Save
                      </button>
                      <button
                        onClick={onCancel}
                        className="rounded border border-black/10 dark:border-white/10 px-3 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(row.id)}
                        className="rounded border border-black/10 dark:border-white/10 px-3 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/5"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(row.id)}
                        className="rounded border border-black/10 dark:border-white/10 px-3 py-1 text-xs hover:bg-black/5 dark:hover:bg-white/5 text-red-600 dark:text-red-400"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


