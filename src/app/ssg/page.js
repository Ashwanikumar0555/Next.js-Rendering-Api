// Server Component by default (no "use client")
import React from "react";

// Step 1: Fetch posts at build time
async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60 }, // Optional: revalidate every 60 seconds
  });
  const data = await res.json();
  return data;
}

// Step 2: Page Component
export default async function PostsPage() {
  const posts = await getPosts(); // fetched at build time

  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Blog Posts (SSG Example)</h1>

      <ul className="space-y-4">
        {posts.map((post) => (
          <li
            key={post.id}
            className="p-4 border rounded-lg shadow hover:shadow-md transition"
          >
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-gray-600 text-sm">{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
