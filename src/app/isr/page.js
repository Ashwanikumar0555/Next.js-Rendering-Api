// import React from "react";

// export default function Blogs({ posts, time }) {
//   return (
//     <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
//       <h1>Blog List (ISR Example)</h1>
//       <p>Page generated at: {time}</p>
//       <ul>
//         {posts.slice(0, 5).map((post) => (
//           <li key={post.id}>
//             <strong>{post.title}</strong>
//           </li>
//         ))}
//       </ul>
//       <p>
//         (This page will revalidate every <strong>30 seconds</strong>)
//       </p>
//     </div>
//   );
// }

// export async function getStaticProps() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const posts = await res.json();

//   return {
//     props: {
//       posts,
//       time: new Date().toLocaleTimeString(),
//     },
//     revalidate: 30, // ISR interval
//   };
// }

// app/page.js
import React from "react";

export default async function Blogs() {
  // ISR in App Router -> use fetch with { next: { revalidate: 30 } }
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 30 }, // Revalidate every 30 sec
  });
  const posts = await res.json();

  const time = new Date().toLocaleTimeString();

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>Blog List (ISR Example)</h1>
      <p>Page generated at: {time}</p>
      <ul>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
          </li>
        ))}
      </ul>
      <p>
        (This page will revalidate every <strong>30 seconds</strong>)
      </p>
    </div>
  );
}
