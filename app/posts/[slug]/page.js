import { posts } from "../../data/posts"
import Image from "next/image"

export default function PostPage({ params }) {
  const post = posts.find((p) => p.slug === params.slug)

  if (!post) {
    return <h2>Post not found</h2>
  }

  return (
    <div className="container mx-auto p-4">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-100 hover:text-black transition-shadow duration-300">
            <article className="prose lg:prose-xl mx-auto">
                <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
                <Image src={post.image} alt={post.title} width={800} height={400} className="rounded mb-6" />
                <p className="text-gray-600 mb-6"> <span className="font-bold"> Short Description:</span> {post.description}</p>
                <p className="text-gray-600 mb-6">{post.content}</p>
            </article>

        </div>
    </div>
  )
}