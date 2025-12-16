import Link from 'next/link';
import { promises as fs } from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

async function getPost(id: string) {
  const filePath = path.join(process.cwd(), 'data', 'posts.json');
  const fileContent = await fs.readFile(filePath, 'utf-8');
  const posts = JSON.parse(fileContent);
  return posts.find((p: any) => p.id === id);
}

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'data', 'posts.json');
  const fileContent = await fs.readFile(filePath, 'utf-8');
  const posts = JSON.parse(fileContent);
  
  return posts.map((post: any) => ({
    id: post.id,
  }));
}

export default async function BlogPost({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/blog" style={{ color: '#0070f3', textDecoration: 'none' }}>
        ← Back to blog
      </Link>
      
      <article style={{ marginTop: '30px' }}>
        <h1>{post.title}</h1>
        <div style={{ 
          marginTop: '20px', 
          lineHeight: '1.6',
          fontSize: '18px',
          color: '#333',
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px'
        }}>
          {post.content}
        </div>
      </article>

      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <p style={{ fontSize: '14px', color: '#666' }}>
          Post ID: {post.id}
        </p>
        <p style={{ fontSize: '14px', color: '#666' }}>
          This page was statically generated using generateStaticParams() in the App Router.
        </p>
      </div>
    </div>
  );
}

export const revalidate = 60; // ISR: Revalidate every 60 seconds
