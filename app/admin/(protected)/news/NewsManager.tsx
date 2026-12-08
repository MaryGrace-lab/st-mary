"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { createNews, deleteNews, reorderNews } from "@/lib/actions/news";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

type News = { id: string; title: string; summary: string; date: Date; createdAt: Date; imageUrl: string | null };

const field =
  "w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-orange-600 focus:ring-2 focus:ring-orange-200 outline-none";
const iconButton = "p-2 rounded-lg text-gray-500 hover:bg-blue-50 disabled:opacity-30";
const sortButton =
  "rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50 disabled:opacity-50";

// Shrinks the banner in the browser so uploads are quick and small
async function compress(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject()), "image/jpeg", 0.7)
  );
}

export default function NewsManager({ news }: { news: News[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<News | null>(null);

  async function run(
    action: () => Promise<{ error?: string; success?: boolean }>,
    message: string
  ) {
    setBusy(true);
    try {
      const result = await action();
      if (result.error) {
        toast.error(result.error);
        return false;
      }
      toast.success(message);
      router.refresh();
      return true;
    } catch {
      toast.error("Something went wrong.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const added = await run(async () => {
      const data = new FormData(form);
      const file = data.get("image") as File;
      if (file.size > 0) data.set("image", await compress(file), "banner.jpg");
      else data.delete("image");
      return createNews(data);
    }, "News added!");
    if (added) form.reset();
  }

  const saveOrder = (list: News[]) =>
    run(() => reorderNews(list.map((n) => n.id)), "Order updated.");

  function move(index: number, step: -1 | 1) {
    const list = [...news];
    [list[index], list[index + step]] = [list[index + step], list[index]];
    saveOrder(list);
  }

  const sortBy = (compare: (a: News, b: News) => number) => saveOrder([...news].sort(compare));
  const time = (d: Date) => new Date(d).getTime();

  return (
    <div className="space-y-8">
      <form onSubmit={handleAdd} className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6 space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Headline
          <input name="title" required maxLength={120} className={field} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Event date
          <input name="date" type="date" required className={field} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Summary
          <textarea name="summary" required rows={3} maxLength={400} className={field} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Banner image (optional)
          <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className={field} />
        </label>
        <button disabled={busy} className="bg-blue-900 text-white font-bold py-2.5 px-6 rounded-lg flex items-center gap-2 disabled:opacity-50">
          {busy && <Loader2 className="w-4 h-4 animate-spin" />}
          Add News
        </button>
      </form>

      <div className="flex flex-wrap gap-3">
        <button disabled={busy} className={sortButton}
          onClick={() => sortBy((a, b) => time(b.createdAt) - time(a.createdAt))}>
          Newest published first
        </button>
        <button disabled={busy} className={sortButton}
          onClick={() => sortBy((a, b) => time(a.date) - time(b.date))}>
          Earliest event first
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-blue-100 divide-y divide-gray-100">
        {news.length === 0 && <p className="p-8 text-center text-gray-500">No news added yet.</p>}
        {news.map((item, i) => (
          <div key={item.id} className="p-4 md:p-6 flex items-start justify-between gap-4">
            {item.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.imageUrl} alt="" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
            )}
            <div className="flex-1">
              <h3 className="font-bold text-blue-900">{item.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.summary}</p>
              <p className="text-xs text-gray-400 mt-2">
                Event: {new Date(item.date).toLocaleDateString("en-GB", { timeZone: "UTC" })}
              </p>
            </div>
            <div className="flex shrink-0">
              <button className={iconButton} aria-label="Move up" disabled={busy || i === 0}
                onClick={() => move(i, -1)}>
                <ArrowUp className="w-4 h-4" />
              </button>
              <button className={iconButton} aria-label="Move down" disabled={busy || i === news.length - 1}
                onClick={() => move(i, 1)}>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button className={iconButton} aria-label="Delete" disabled={busy}
                onClick={() => setSelected(item)}>
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <ConfirmDialog
          title="Delete News?"
          message={`Delete "${selected.title}"? This cannot be undone.`}
          onConfirm={async () => {
            await run(() => deleteNews(selected.id), "News removed.");
            setSelected(null);
          }}
          onCancel={() => setSelected(null)}
          loading={busy}
        />
      )}
    </div>
  );
}