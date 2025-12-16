import Image from 'next/image';
import { Inter } from 'next/font/google';

// Configure the font with next/font
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Use font-display: swap for better performance
  variable: '--font-inter', // CSS variable for the font
});

export default function Home() {
  return (
    <div className={inter.className} style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '10px' }}>Next.js Image & Font Optimization</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>
        Demonstrating Core Web Vitals improvements
      </p>

      {/* Section 1: Standard <img> vs next/image comparison */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '20px' }}>1. Image Optimization Comparison</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '40px',
          marginBottom: '30px'
        }}>
          {/* Standard HTML img tag */}
          <div>
            <h3 style={{ marginBottom: '15px', color: '#e74c3c' }}>❌ Standard &lt;img&gt; Tag</h3>
            <div style={{ 
              border: '2px solid #e74c3c',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#fff5f5'
            }}>
              <img 
                src="/sample-image.jpg" 
                alt="Standard image"
                style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
              />
              <div style={{ marginTop: '15px', fontSize: '14px' }}>
                <p><strong>Issues:</strong></p>
                <ul style={{ paddingLeft: '20px', color: '#666' }}>
                  <li>Causes layout shift (CLS)</li>
                  <li>No lazy loading</li>
                  <li>Loads full-size image</li>
                  <li>No format optimization</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Next.js Image component */}
          <div>
            <h3 style={{ marginBottom: '15px', color: '#27ae60' }}>✅ Next.js &lt;Image&gt; Component</h3>
            <div style={{ 
              border: '2px solid #27ae60',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#f0fff4'
            }}>
              <Image
                src="/sample-image.jpg"
                alt="Optimized image"
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto', borderRadius: '4px' }}
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAKAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                priority
              />
              <div style={{ marginTop: '15px', fontSize: '14px' }}>
                <p><strong>Benefits:</strong></p>
                <ul style={{ paddingLeft: '20px', color: '#666' }}>
                  <li>Prevents layout shift</li>
                  <li>Automatic lazy loading</li>
                  <li>Responsive sizing</li>
                  <li>WebP/AVIF conversion</li>
                  <li>Blur placeholder</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Technical comparison */}
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f8f9fa', 
          borderRadius: '8px',
          border: '1px solid #dee2e6'
        }}>
          <h4 style={{ marginBottom: '15px' }}>Technical Details:</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #dee2e6' }}>
                <th style={{ textAlign: 'left', padding: '10px' }}>Feature</th>
                <th style={{ textAlign: 'center', padding: '10px' }}>&lt;img&gt;</th>
                <th style={{ textAlign: 'center', padding: '10px' }}>&lt;Image&gt;</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '10px' }}>Cumulative Layout Shift (CLS)</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#e74c3c' }}>❌ Poor</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#27ae60' }}>✅ Excellent</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '10px' }}>Lazy Loading</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#e74c3c' }}>❌ Manual</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#27ae60' }}>✅ Automatic</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '10px' }}>Format Conversion</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#e74c3c' }}>❌ None</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#27ae60' }}>✅ WebP/AVIF</td>
              </tr>
              <tr>
                <td style={{ padding: '10px' }}>Responsive Images</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#e74c3c' }}>❌ Manual</td>
                <td style={{ textAlign: 'center', padding: '10px', color: '#27ae60' }}>✅ Automatic</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Font Optimization */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '20px' }}>2. Font Optimization</h2>
        
        <div style={{ 
          padding: '30px', 
          backgroundColor: '#f0f7ff',
          borderRadius: '8px',
          border: '2px solid #0070f3'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Google Fonts with next/font</h3>
          <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '20px' }}>
            This text uses the Inter font family, loaded via next/font/google. 
            The font is automatically self-hosted, eliminating external DNS lookups 
            and improving performance.
          </p>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '20px',
            marginTop: '20px'
          }}>
            <div>
              <h4>Traditional Font Loading:</h4>
              <ul style={{ paddingLeft: '20px', color: '#666', fontSize: '14px' }}>
                <li>External Google Fonts request</li>
                <li>Flash of Unstyled Text (FOUT)</li>
                <li>Layout shift as font loads</li>
                <li>Privacy concerns (Google tracking)</li>
              </ul>
            </div>
            
            <div>
              <h4>next/font Optimization:</h4>
              <ul style={{ paddingLeft: '20px', color: '#666', fontSize: '14px' }}>
                <li>Self-hosted at build time</li>
                <li>Zero layout shift (size-adjust)</li>
                <li>Optimal fallback font metrics</li>
                <li>No external requests</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Performance Metrics */}
      <section>
        <h2 style={{ marginBottom: '20px' }}>3. Core Web Vitals Impact</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '20px'
        }}>
          {/* LCP */}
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
              Image optimization ensures fast loading of largest elements
            </p>
          </div>

          {/* CLS */}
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
              width/height prevent layout shifts during image load
            </p>
          </div>

          {/* FID */}
          <div style={{ 
            padding: '25px', 
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>🖱️</div>
            <h3 style={{ marginBottom: '10px', color: '#9b59b6' }}>FID</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>
              First Input Delay
            </p>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
              Lazy loading reduces initial JavaScript execution time
            </p>
          </div>
        </div>
      </section>

      {/* Testing Instructions */}
      <section style={{ 
        marginTop: '60px', 
        padding: '30px', 
        backgroundColor: '#fff9e6',
        borderRadius: '8px',
        border: '2px solid #ffc107'
      }}>
        <h2 style={{ marginBottom: '20px' }}>🧪 How to Test</h2>
        
        <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>
            <strong>Open Chrome DevTools:</strong> Press F12 or right-click → Inspect
          </li>
          <li>
            <strong>Check Network Tab:</strong>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li>Look for image requests - should be optimized WebP format</li>
              <li>Verify no requests to fonts.googleapis.com (self-hosted)</li>
            </ul>
          </li>
          <li>
            <strong>Measure Performance:</strong>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li>Open Lighthouse tab in DevTools</li>
              <li>Run performance audit</li>
              <li>Check Core Web Vitals scores (should be green)</li>
            </ul>
          </li>
          <li>
            <strong>Test Layout Shift:</strong>
            <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
              <li>Open DevTools → Performance tab</li>
              <li>Record page load</li>
              <li>Look for "Layout Shift" events (should be minimal)</li>
            </ul>
          </li>
        </ol>
      </section>
    </div>
  );
}
