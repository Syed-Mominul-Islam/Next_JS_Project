async function getPost(id) {
    const res = await fetch(https://jsonplaceholder.typicode.com/posts/${id})
    return res.json()
  }
  
  export default async function PostPage({ params }) {
    const post = await getPost(params.id)
  
    return (
      <article className="bg-white p-6 rounded shadow">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-700">{post.body}</p>
      </article>
    )
  }