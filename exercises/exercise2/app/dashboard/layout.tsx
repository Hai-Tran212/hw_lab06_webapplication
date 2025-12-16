import { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Dashboard - Next.js App Router',
  description: 'A dashboard demonstrating hybrid rendering with Server and Client Components',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          {/* Static Sidebar Navigation */}
          <aside style={{
            width: '250px',
            backgroundColor: '#1a1a1a',
            color: 'white',
            padding: '20px',
            position: 'fixed',
            height: '100vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: '30px' }}>Dashboard</h2>
            
            <nav>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '15px' }}>
                  <Link 
                    href="/dashboard" 
                    style={{ 
                      color: 'white', 
                      textDecoration: 'none',
                      display: 'block',
                      padding: '10px',
                      borderRadius: '5px',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    🏠 Home
                  </Link>
                </li>
                <li style={{ marginBottom: '15px' }}>
                  <Link 
                    href="/dashboard/profile" 
                    style={{ 
                      color: 'white', 
                      textDecoration: 'none',
                      display: 'block',
                      padding: '10px',
                      borderRadius: '5px',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    👤 Profile
                  </Link>
                </li>
                <li style={{ marginBottom: '15px' }}>
                  <Link 
                    href="/dashboard/analytics" 
                    style={{ 
                      color: 'white', 
                      textDecoration: 'none',
                      display: 'block',
                      padding: '10px',
                      borderRadius: '5px',
                      transition: 'background-color 0.2s'
                    }}
                  >
                    📊 Analytics
                  </Link>
                </li>
              </ul>
            </nav>

            <div style={{ 
              marginTop: '40px', 
              padding: '15px', 
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontSize: '12px'
            }}>
              <p style={{ margin: 0 }}>
                This sidebar is a Server Component rendered in the layout.
              </p>
            </div>
          </aside>

          {/* Main Content Area */}
          <main style={{ 
            marginLeft: '250px', 
            flex: 1,
            padding: '40px',
            backgroundColor: '#f5f5f5'
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
