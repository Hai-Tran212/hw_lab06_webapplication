import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '60px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
          LAB06 - Next.js Framework
        </h1>
        <p style={{ fontSize: '20px', color: '#666' }}>
          Advanced Next.js exercises demonstrating SSG, SSR, ISR, and App Router
        </p>
      </header>

      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '30px' }}>Student Exercises</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          {/* Exercise 1 */}
          <div style={{
            padding: '30px',
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '2px solid #0070f3'
          }}>
            <h3 style={{ marginBottom: '15px', color: '#0070f3' }}>
              Exercise 1: Dynamic Blog
            </h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              Static Site Generation with dynamic routes and fallback behavior
            </p>
            <div style={{ marginBottom: '15px' }}>
              <strong>Topics:</strong>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li>getStaticProps</li>
                <li>getStaticPaths</li>
                <li>ISR (Incremental Static Regeneration)</li>
              </ul>
            </div>
            <Link 
              href="/blog" 
              style={{ 
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#0070f3',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >
              View Blog Demo →
            </Link>
          </div>

          {/* Exercise 2 */}
          <div style={{
            padding: '30px',
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '2px solid #27ae60'
          }}>
            <h3 style={{ marginBottom: '15px', color: '#27ae60' }}>
              Exercise 2: Dashboard
            </h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              App Router with Server and Client Components
            </p>
            <div style={{ marginBottom: '15px' }}>
              <strong>Topics:</strong>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li>Server Components</li>
                <li>Client Components</li>
                <li>Layout System</li>
              </ul>
            </div>
            <Link 
              href="/dashboard" 
              style={{ 
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#27ae60',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >
              View Dashboard →
            </Link>
          </div>

          {/* Exercise 3 */}
          <div style={{
            padding: '30px',
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '2px solid #ff9800'
          }}>
            <h3 style={{ marginBottom: '15px', color: '#ff9800' }}>
              Exercise 3: API & Security
            </h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              Secure API routes with middleware authentication
            </p>
            <div style={{ marginBottom: '15px' }}>
              <strong>Topics:</strong>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li>API Routes</li>
                <li>Middleware</li>
                <li>Authentication</li>
              </ul>
            </div>
            <Link 
              href="/api-demo" 
              style={{ 
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#ff9800',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >
              View API Demo →
            </Link>
          </div>

          {/* Exercise 4 */}
          <div style={{
            padding: '30px',
            backgroundColor: 'white',
            borderRadius: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            border: '2px solid #9b59b6'
          }}>
            <h3 style={{ marginBottom: '15px', color: '#9b59b6' }}>
              Exercise 4: Optimization
            </h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>
              Image and Font optimization for Core Web Vitals
            </p>
            <div style={{ marginBottom: '15px' }}>
              <strong>Topics:</strong>
              <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
                <li>next/image</li>
                <li>next/font</li>
                <li>Core Web Vitals</li>
              </ul>
            </div>
            <Link 
              href="/optimization" 
              style={{ 
                display: 'inline-block',
                padding: '10px 20px',
                backgroundColor: '#9b59b6',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '5px',
                fontWeight: 'bold'
              }}
            >
              View Optimization →
            </Link>
          </div>
        </div>
      </section>

      <section style={{
        padding: '40px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        marginBottom: '60px'
      }}>
        <h2 style={{ marginBottom: '20px' }}>About This Project</h2>
        <p style={{ lineHeight: '1.8', marginBottom: '15px' }}>
          This project demonstrates advanced Next.js concepts including:
        </p>
        <ul style={{ lineHeight: '1.8', paddingLeft: '30px' }}>
          <li><strong>Rendering Strategies:</strong> CSR, SSR, SSG, and ISR</li>
          <li><strong>App Router:</strong> Server and Client Components</li>
          <li><strong>API Development:</strong> Secure endpoints with middleware</li>
          <li><strong>Performance:</strong> Image and font optimization</li>
        </ul>
      </section>

      <footer style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
        <p>
          <strong>LAB06</strong> - Advanced Next.js Framework | 
          <a 
            href="https://github.com/Hai-Tran212/hw_lab06_webapplication" 
            target="_blank"
            style={{ color: '#0070f3', marginLeft: '10px' }}
          >
            GitHub Repository
          </a>
        </p>
      </footer>
    </div>
  );
}
