// // pages/ssr-posts.js

// import React from "react";

// export default function SSRPosts({ posts }) {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Latest Posts (SSR Example)</h1>
//       <ul>
//         {posts.map((post) => (
//           <li key={post.id} style={{ marginBottom: "10px" }}>
//             <strong>{post.title}</strong>
//             <p>{post.body}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // Server-Side Rendering with getServerSideProps
// export async function getServerSideProps() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const posts = await res.json();

//   return {
//     props: {
//       posts: posts.slice(0, 5), // Display only first 5 posts
//     },
//   };
// }

// src/app/ssr/page.js
export default async function SSRPage() {
  // 🔥 Always SSR: no caching
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  const posts = await res.json();
  const time = new Date().toLocaleTimeString();

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>SSR Example (App Router)</h1>
      <p>Page rendered at: {time}</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id} style={{ marginBottom: "15px" }}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
