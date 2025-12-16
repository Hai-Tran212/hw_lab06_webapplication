import Link from 'next/link';
import Image from 'next/image';

export default function OptimizationPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Home
      </Link>

      <h1 style={{ marginBottom: '10px' }}>Image & Font Optimization</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>
        Demonstrating Core Web Vitals improvements with next/image and next/font
      </p>

      {/* Image Optimization Demo */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '20px' }}>Image Optimization</h2>
        
        <div style={{ 
          padding: '30px', 
          backgroundColor: 'white',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ marginBottom: '15px', color: '#27ae60' }}>✅ Next.js Image Component</h3>
          <p style={{ marginBottom: '20px', color: '#666' }}>
            The image below uses the next/image component with automatic optimization:
          </p>
          
          <div style={{ position: 'relative', width: '100%', height: '400px', marginBottom: '20px' }}>
            <Image
              src="https://picsum.photos/1200/600"
              alt="Optimized image"
              fill
              style={{ objectFit: 'cover', borderRadius: '8px' }}
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>

          <div style={{ 
            padding: '15px', 
            backgroundColor: '#f0fff4',
            borderLeft: '4px solid #27ae60',
            borderRadius: '5px'
          }}>
            <strong>Benefits:</strong>
            <ul style={{ paddingLeft: '20px', marginTop: '10px', color: '#666' }}>
              <li>Prevents layout shift (CLS)</li>
              <li>Automatic lazy loading</li>
              <li>Responsive sizing</li>
              <li>WebP/AVIF conversion</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core Web Vitals */}
      <section>
        <h2 style={{ marginBottom: '20px' }}>Core Web Vitals Impact</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '20px'
        }}>
          <div style={{ 
            padding: '25px', 
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>⚡</div>
            <h3 style={{ marginBottom: '10px', color: '#0070f3' }}>LCP</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Largest Contentful Paint
            </p>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
              Image optimization ensures fast loading
            </p>
          </div>

          <div style={{ 
            padding: '25px', 
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>📐</div>
            <h3 style={{ marginBottom: '10px', color: '#27ae60' }}>CLS</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Cumulative Layout Shift
            </p>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
              Prevents layout shifts during load
            </p>
          </div>

          <div style={{ 
            padding: '25px', 
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>🖱️</div>
            <h3 style={{ marginBottom: '10px', color: '#9b59b6' }}>INP</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              Interaction to Next Paint
            </p>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
              Lazy loading reduces initial JS
            </p>
          </div>
        </div>
      </section>

      <section style={{ 
        marginTop: '60px', 
        padding: '30px', 
        backgroundColor: '#fff9e6',
        borderRadius: '8px',
        border: '2px solid #ffc107'
      }}>
        <h2 style={{ marginBottom: '20px' }}>🧪 Testing Instructions</h2>
        
        <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Open Chrome DevTools (F12)</li>
          <li>Go to Lighthouse tab</li>
          <li>Run performance audit</li>
          <li>Check Core Web Vitals scores</li>
        </ol>
      </section>
    </div>
  );
}
