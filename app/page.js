import Image from "next/image";
import { posts } from "./data/posts";
import Link from "next/link";

export default function Home() {
  return (
<section>
      <h2 className="text-3xl font-bold mb-6">Latest Posts</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-lg p-4 shadow hover:shadow-lg">
            <Image src={post.image} alt={post.title} width={600} height={200} className="rounded mb-3" />
            <h3 className="text-xl font-semibold">{post.title}</h3>
            <p className="text-gray-600">{post.description}</p>
            <Link href={`/posts/${post.slug}`} className="text-blue-500 hover:underline">
              Read More →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}