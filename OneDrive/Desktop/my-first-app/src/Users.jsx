import { useState, useEffect } from 'react';

function Users() {
  // 1. State to store our user list
  const [users, setUsers] = useState([]);
  // 2. State to show a loading message while waiting
  const [loading, setLoading] = useState(true);

  // 3. useEffect runs ONCE when the component mounts
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json()) // Convert raw data to JSON
      .then(data => {
        setUsers(data); // Save the data to state
        setLoading(false); // Stop loading
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []); // <--- The empty array [] means "Run this only once"

  if (loading) {
    return <h2>Loading users... ⏳</h2>;
  }

  return (
    <div>
      <h1>User List (From API)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {users.map(user => (
          <div key={user.id} style={{ 
            border: '1px solid #ccc', 
            padding: '10px', 
            borderRadius: '8px', 
            backgroundColor: '#f9f9f9' 
          }}>
            <h3>{user.name}</h3>
            <p>📧 {user.email}</p>
            <p>🌐 {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;