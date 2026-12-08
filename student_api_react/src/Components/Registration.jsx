
import React, { useState } from 'react'

function Registration() {
    

    const [formdata, setformdata] = useState({
        username: '',
        email: '',
        phone: '',
        password: '',
        gender: ''
    })

    const [users, setUsers] = useState([])
    const [editIndex, setEditIndex] = useState(null)

    function handleChange(e) {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()

        if (editIndex === null) {
            setUsers([...users, formdata])
            console.log("Registration Successful!", formdata)
            alert("Registration Successful!")
        } else {
            const updatedUsers = [...users]
            updatedUsers[editIndex] = formdata
            setUsers(updatedUsers)

            console.log("User Updated:", formdata)
            alert("User Updated Successfully!")

            setEditIndex(null)
        }

        setformdata({
            username: '',
            email: '',
            phone: '',
            password: '',
            gender: ''
        })
    }

    function handleEdit(index) {
        setformdata({ ...users[index] })
        setEditIndex(index)
    }

    function handleDelete(index) {
        const updatedUsers = users.filter((user, i) => i !== index)
        setUsers(updatedUsers)

        console.log("User Deleted:", users[index])

        if (editIndex === index) {
            setEditIndex(null)
            setformdata({
                username: '',
                email: '',
                phone: '',
                password: '',
                gender: ''
            })
        } else if (editIndex !== null && index < editIndex) {
            setEditIndex(editIndex - 1)
        }

        alert("User Deleted Successfully!")
    }

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">

            <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">

                <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
                    Registration Form
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        placeholder="Enter your name"
                        name="username"
                        value={formdata.username}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="email"
                        placeholder="Enter your Gmail"
                        name="email"
                        value={formdata.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="tel"
                        placeholder="Enter your phone number"
                        name="phone"
                        value={formdata.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        name="password"
                        value={formdata.password}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <select
                        name="gender"
                        value={formdata.gender}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editIndex === null ? "Register" : "Update"}
                    </button>

                </form>

            </div>

            <div className="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-xl shadow-lg">

                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Registered Users
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border border-gray-300">

                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="p-3 border">Name</th>
                                <th className="p-3 border">Gmail</th>
                                <th className="p-3 border">Phone</th>
                                <th className="p-3 border">Gender</th>
                                <th className="p-3 border">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user, index) => (
                                <tr key={index} className="text-center hover:bg-gray-100">
 
                                    <td className="p-3 border">{user.username}</td>
                                    <td className="p-3 border">{user.email}</td>
                                    <td className="p-3 border">{user.phone}</td>
                                    <td className="p-3 border">{user.gender}</td>

                                    <td className="p-3 border whitespace-nowrap">

                                        <button
                                            type="button"
                                            onClick={() => handleEdit(index)}
                                            className="bg-green-500 text-white px-4 py-2 rounded mr-2 hover:bg-green-600"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(index)}
                                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                                        >
                                            Delete
                                        </button>

                                    </td>
                                </tr>
                            ))}

                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center p-5 text-gray-500">
                                        No users registered yet.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default Registration
