import Link from "next/link"

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json()
}

export default async function Home() {
  const posts = await getPosts()

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Latest Posts</h2>
      <div className="grid gap-4">
        {posts.slice(0, 10).map((post) => (
          <div key={post.id} className="p-4 bg-white shadow rounded">
            <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
            <p className="text-gray-700">{post.body.substring(0, 80)}...</p>
            <Link
              href={`/blog/${post.id}`}
              className="text-blue-500 hover:underline"
            >
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}