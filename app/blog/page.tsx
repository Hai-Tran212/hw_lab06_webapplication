import Link from 'next/link';
import { promises as fs } from 'fs';
import path from 'path';

async function getPosts() {
  const filePath = path.join(process.cwd(), 'data', 'posts.json');
  const fileContent = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(fileContent);
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Home
      </Link>
      
      <h1>My Blog</h1>
      <p>Welcome to my Next.js blog demonstrating Static Site Generation (SSG)</p>
      
      <div style={{ marginTop: '30px' }}>
        {posts.map((post: any) => (
          <div key={post.id} style={{ 
            marginBottom: '20px', 
            padding: '20px', 
            border: '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: 'white'
          }}>
            <h2>
              <Link href={`/blog/${post.id}`} style={{ color: '#0070f3', textDecoration: 'none' }}>
                {post.title}
              </Link>
            </h2>
            <p style={{ color: '#666' }}>
              {post.content.substring(0, 150)}...
            </p>
            <Link href={`/blog/${post.id}`} style={{ color: '#0070f3' }}>
              Read more →
            </Link>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#f0f7ff',
        borderRadius: '8px',
        border: '1px solid #0070f3'
      }}>
        <p style={{ fontSize: '14px', color: '#0070f3', margin: 0 }}>
          💡 This page uses Server Components with async/await data fetching in the App Router.
        </p>
      </div>
    </div>
  );
}
