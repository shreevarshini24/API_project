
import React, { useEffect, useState } from 'react'

function Fetch_Api() {
    const [userdata, setuserdata] = useState([])

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((response) => response.json())
            .then((data) => setuserdata(data.products))
    }, [])

    return (
        <div>
            <h2>Fetch API</h2>

            <table border={2}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Brand</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        userdata.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.title}</td>
                                <td>{user.description}</td>
                                <td>{user.price}</td>
                                <td>{user.brand}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Fetch_Api
