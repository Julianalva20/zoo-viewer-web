/*
 * Author: Yassine Ouzzi (000987422)
 * Date: December 8, 2026
 * Description:
 * This page is the members-only area at /favorites.
 * Inputs: the login, which ProtectedPage reads.
 * Processing: ProtectedPage sends visitors to the login page.
 * The list of saved animals goes inside ProtectedPage.
 * Output: the page content for logged-in users.
 */

import ProtectedPage from "@/components/ProtectedPage";

const FavoritesPage = () => {
  return (
    <ProtectedPage>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">My Favorites</h1>
        <p>Your saved animals will appear here.</p>
      </section>
    </ProtectedPage>
  );
};

export default FavoritesPage;
