"use client";
import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  // const [initialUsers, setInitialUsers] = useState([]);
  console.log(users);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const user = { name, email };
    console.log(user);

    // Create user in the server
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Data after post", data);
        setUsers((prevUsers) => [...prevUsers, data]);
        e.target.reset();
      });
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/users/${id}`, {
      method: "Delete",
    })
      .then((res) => res.json())
      .then((data) => console.log("Deleted", data));
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  return (
    <div>
      <h2>Users:</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" />
        <br />
        <input type="email" name="email" /> <br />
        <input type="submit" />
      </form>
      <ul>
        {users.map((user) => (
          <p key={user.id}>
            {user.name} : {user.email}
            <button onClick={() => handleDelete(user.id)}>❌ Delete</button>
          </p>
        ))}
      </ul>
    </div>
  );
};

export default Users;
