import { isAuthenticated } from "@/lib/auth";
import { getBanner, getPosts } from "@/lib/cmsStore";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Studio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authed = await isAuthenticated();
  const initialBanner = authed ? getBanner() : null;
  const initialPosts = authed ? getPosts() : [];
  return (
    <AdminDashboardClient
      initialAuthenticated={authed}
      initialBanner={initialBanner}
      initialPosts={initialPosts}
    />
  );
}
