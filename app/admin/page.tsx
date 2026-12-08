/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This page is the admin-only area at /admin.
 * Inputs: the login and role, which ProtectedPage reads.
 * Processing: ProtectedPage blocks visitors and regular users.
 * The tools for managing animals go inside ProtectedPage.
 * Output: the page content for admins.
 */

import ProtectedPage from "@/components/ProtectedPage";

const AdminPage = () => {
  return (
    <ProtectedPage adminOnly>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
        <p>Animal management will appear here.</p>
      </section>
    </ProtectedPage>
  );
};

export default AdminPage;
