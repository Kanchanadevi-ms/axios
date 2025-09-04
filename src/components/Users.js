import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Users() {
  // create a state
  const[users,setUsers]=useState([]);
  // create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=>response.json())
    .then((data)=>setUsers(data))
  },[])
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user)=> 
        <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.website}</td>
        <td>{user.address.street},{user.address.city}</td>
        <td>
        <Button variant='info'>Edit</Button>
        <Button variant='secondary'>Delete</Button>
        </td>
        </tr>
      )
      }
       
      </tbody>
    </table>
    
  );
}

export default Users;