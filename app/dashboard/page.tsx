import SettingsToggle from './SettingsToggle';

// Simulate API delay
async function fetchUserProfile() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Administrator',
    joinedDate: '2024-01-15',
    stats: {
      projects: 12,
      tasks: 45,
      completedTasks: 38
    }
  };
}

export default async function DashboardPage() {
  // This is a Server Component - it can fetch data directly
  const userProfile = await fetchUserProfile();

  return (
    <div>
      <h1 style={{ marginBottom: '30px' }}>Dashboard Home</h1>

      {/* Server Component Section - User Profile */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        marginBottom: '30px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px' }}>User Profile</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '5px' }}>Name</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{userProfile.name}</p>
          </div>
          
          <div>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '5px' }}>Email</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{userProfile.email}</p>
          </div>
          
          <div>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '5px' }}>Role</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{userProfile.role}</p>
          </div>
          
          <div>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '5px' }}>Joined Date</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
              {new Date(userProfile.joinedDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          backgroundColor: '#f9f9f9',
          borderRadius: '8px'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Statistics</h3>
          <div style={{ display: 'flex', gap: '30px' }}>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#0070f3' }}>
                {userProfile.stats.projects}
              </p>
              <p style={{ color: '#666', fontSize: '14px' }}>Projects</p>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#0070f3' }}>
                {userProfile.stats.tasks}
              </p>
              <p style={{ color: '#666', fontSize: '14px' }}>Total Tasks</p>
            </div>
            <div>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#0070f3' }}>
                {userProfile.stats.completedTasks}
              </p>
              <p style={{ color: '#666', fontSize: '14px' }}>Completed</p>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#e3f2fd',
          borderLeft: '4px solid #2196f3',
          fontSize: '14px',
          color: '#1976d2'
        }}>
          ℹ️ This data was fetched server-side. The component executed on the server,
          fetched the data, and sent the fully rendered HTML to the client.
        </div>
      </div>

      {/* Client Component Section - Settings Toggle */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px' }}>Settings</h2>
        
        {/* Embedding Client Component inside Server Component */}
        <SettingsToggle />
        
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#fff3e0',
          borderLeft: '4px solid #ff9800',
          fontSize: '14px',
          color: '#e65100'
        }}>
          ℹ️ The settings toggle above is a Client Component (marked with 'use client').
          It uses useState for interactivity while being embedded in this Server Component.
        </div>
      </div>
    </div>
  );
}
