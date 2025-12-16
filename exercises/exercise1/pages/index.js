import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';

export default function Home({ posts }) {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>My Blog</h1>
      <p>Welcome to my Next.js blog demonstrating Static Site Generation (SSG)</p>
      
      <div style={{ marginTop: '30px' }}>
        {posts.map((post) => (
          <div key={post.id} style={{ 
            marginBottom: '20px', 
            padding: '20px', 
            border: '1px solid #ddd',
            borderRadius: '8px' 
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
    </div>
  );
}

export async function getStaticProps() {
  // Read data.json file at build time
  const filePath = join(process.cwd(), 'data.json');
  const fileContent = readFileSync(filePath, 'utf-8');
  const posts = JSON.parse(fileContent);

  return {
    props: {
      posts,
    },
  };
}
