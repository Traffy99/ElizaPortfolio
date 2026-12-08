import { listImages, readSite } from "@/lib/content";
import { AdminPanel } from "@/app/admin/panel";

export default function AdminPage() {
  return <AdminPanel initial={readSite()} images={listImages()} />;
}
