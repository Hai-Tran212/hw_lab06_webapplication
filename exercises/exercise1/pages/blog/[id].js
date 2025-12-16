import { useRouter } from 'next/router';
import Link from 'next/link';
import { readFileSync } from 'fs';
import { join } from 'path';

export default function BlogPost({ post }) {
  const router = useRouter();

  // Display loading state when fallback is true
  if (router.isFallback) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Loading...</h2>
        <p>Generating page for this blog post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Post not found</h2>
        <Link href="/">← Back to home</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none' }}>
        ← Back to home
      </Link>
      
      <article style={{ marginTop: '30px' }}>
        <h1>{post.title}</h1>
        <div style={{ 
          marginTop: '20px', 
          lineHeight: '1.6',
          fontSize: '18px',
          color: '#333'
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
          This page was statically generated at build time using getStaticProps and getStaticPaths.
        </p>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  // Read all posts to generate paths
  const filePath = join(process.cwd(), 'data.json');
  const fileContent = readFileSync(filePath, 'utf-8');
  const posts = JSON.parse(fileContent);

  // Generate paths for all posts
  const paths = posts.map((post) => ({
    params: { id: post.id },
  }));

  return {
    paths,
    // fallback: true enables fallback behavior for new posts added manually
    // Try adding a post with id "6" to data.json and visit /blog/6
    fallback: true,
  };
}

export async function getStaticProps({ params }) {
  try {
    // Fetch specific post data based on id
    const filePath = join(process.cwd(), 'data.json');
    const fileContent = readFileSync(filePath, 'utf-8');
    const posts = JSON.parse(fileContent);
    
    const post = posts.find((p) => p.id === params.id);

    if (!post) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        post,
      },
      // Enable ISR with 60 second revalidation
      revalidate: 60,
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
}
