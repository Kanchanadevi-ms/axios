import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function Database() {
  // create a state
  const [users, setUsers] = useState([]);

  // To add / edit form values
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newCity, setNewCity] = useState("");

  //To Edit
  const [editingId, setEditingId] = useState(null);

  // Fetch from your local db.json
  useEffect(() => {
    fetch('http://localhost:3001/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Add new user
  function addUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();

    if (name && age && city) {
      fetch('http://localhost:3001/users', {
        method: "POST",
        body: JSON.stringify({ name, age, city }),
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, data]);
          alert("User Added Successfully!");
          setNewName("");
          setNewAge("");
          setNewCity("");
        })
        .catch(() => alert("Add Failed!"));
    }
  }

  // Fill form values of Edit ID
  function startEdit(user) {
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewAge(user.age || "");
    setNewCity(user.city || "");
  }

  // Update (PUT)
  function updateUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();

    if (!editingId || !name || !age || !city) return;

    fetch(`http://localhost:3001/users/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ id: editingId, name, age, city })
    })
      .then((response) => response.json())
      .then((updated) => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingId
              ? { ...u, name, age, city }
              : u
          )
        );
        alert("User Updated Successfully!");
        cancelEdit();
      })
      .catch(() => alert("Update Failed!"));
  }

  // Cancel Edit Mode
  function cancelEdit() {
    setEditingId(null);
    setNewName("");
    setNewAge("");
    setNewCity("");
  }

  // Delete Function
  function deleteUser(id) {
    if (!window.confirm("Do you want to delete?")) return;
    fetch(`http://localhost:3001/users/${id}`, { method: "DELETE" })
      .then(() => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
        alert("User Deleted Successfully!");
      })
      .catch(() => alert("Delete Failed!"));
  }

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>City</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.age}</td>
            <td>{user.city}</td>
            <td>
              <Button variant='info' onClick={() => startEdit(user)}>Edit</Button>{' '}
              <Button variant='danger' onClick={() => deleteUser(user.id)}>Delete</Button>
            </td>
          </tr>
        )}
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td>
            <input
              type='text'
              placeholder='Enter Name'
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </td>
          <td>
            <input
              type='number'
              placeholder='Enter Age'
              value={newAge}
              onChange={(e) => setNewAge(e.target.value)}
            />
          </td>
          <td>
            <input
              type='text'
              placeholder='Enter City'
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            />
          </td>
          <td>
            {editingId ? (
              <>
                <Button variant='success' onClick={updateUser}>Update</Button>{' '}
                <Button variant='secondary' onClick={cancelEdit}>Cancel</Button>
              </>
            ) : (
              <Button variant='success' onClick={addUser}>Add User</Button>
            )}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default Database;