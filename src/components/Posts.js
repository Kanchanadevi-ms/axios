import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Users() {
  // create a state
  const[posts,setPost]=useState([]);
  // create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response)=>response.json())
    .then((data)=>setPost(data))
  },[])
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>title</th>
          <th>body</th>
        
        </tr>
      </thead>
      <tbody>
        {posts.map((post)=> 
        <tr key={post.id}>
        <td>{post.id}</td>
        <td>{post.title}</td>
        <td>{post.body}</td>
       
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