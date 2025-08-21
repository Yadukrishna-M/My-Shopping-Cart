import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { myContext } from './context';

const AdminPage = () => {
  const { user, setUser} = useContext(myContext);
  
  const nav = useNavigate();

  const handleBanUser = (id) => {
    const updatedUserList = user.map((regUser) => {
      if (regUser.id === id) {
        return { ...regUser, banned: true };
      }
      return regUser;
    });
    setUser(updatedUserList);
  };
  
  const handleUnbanUser = (id) => {
    const updatedUserList = user.map((regUser) => {
      if (regUser.id === id) {
        return { ...regUser, banned: false };
      }
      return regUser;
    });
    setUser(updatedUserList);
  };
  


  const cartbtn = () => {
    nav('/Cart');
  };

  return (
    <div>
      <h1>Admin Control Panel</h1>
      
      <button onClick={cartbtn}>Cart</button>
      
      <h2>User List</h2>
      {user && user.length > 0 ? (
      <ul>
        {user.map((regUser) => (
          <li key={regUser.id}>
            <p>Email: {regUser.email ? regUser.email : "No email provided"}</p>
            {regUser.banned ? (
              <button onClick={() => handleUnbanUser(regUser.id)}>Unban</button>
            ) : (
              <button onClick={() => handleBanUser(regUser.id)}>Ban</button>
            )}
          </li>
        ))}
      </ul>
      ) : (
        <p>No users found.</p>
      )}

      
    </div>
  );
};

export default AdminPage;