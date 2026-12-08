import React from 'react'

import { useState, useEffect } from 'react';

function User() {
    const[data,setData] = useState([]);
    useEffect(() => {
        console.log("Component is rendering");
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {console.log(data);
             setData(data)});
    }, []);
  return (
    <div>
    <h2>Display User</h2>
    <table border={2}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>username</th>
          <th>email</th>
          <th>website</th>
        </tr>
      </thead>
      <tbody>
        {
          data.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.website}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
      <h2>User Component</h2>
      {data.map(user => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default User