import { draftIsPublished, listImages, readDraft } from "@/lib/content";
import { AdminPanel } from "@/app/admin/panel";

export default function AdminPage() {
  const draft = readDraft();
  return <AdminPanel initial={draft} published={draftIsPublished(draft)} images={listImages()} />;
}
