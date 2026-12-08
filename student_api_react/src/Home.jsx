import React, { useEffect, useState } from 'react';

import {
    get_students,
    add_student,
    update_student,
    delete_student
} from '../Services/student_api';

function Home() {

    const [students, setStudents] = useState([]);

    const [formdata, setFormdata] = useState({
        name: '',
        course: '',
        year: ''
    });

    const [image, setImage] = useState(null);
    const [editId, setEditId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);

    // Fetch all students
    const fetchStudents = async () => {
        try {
            setLoading(true);

            const response = await get_students();

            // Supports common API response formats
            const result = response.data;

            const studentList = Array.isArray(result)
                ? result
                : result.students || result.data || [];

            setStudents(studentList);

        } catch (error) {
            console.error('Error fetching students:', error);
            alert('Unable to fetch student records');
        } finally {
            setLoading(false);
        }
    };

    // Load students when page opens
    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata({
            ...formdata,
            [name]: value
        });
    };

    // Reset form
    const resetForm = () => {
        setFormdata({
            name: '',
            course: '',
            year: ''
        });

        setImage(null);
        setEditId(null);
        setShowForm(false);
    };

    // Open Add Student form
    const handleAdd = () => {
        resetForm();
        setShowForm(true);
    };

    // Add or Update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append('name', formdata.name);
            data.append('course', formdata.course);
            data.append('year', formdata.year);

            if (image) {
                data.append('profile_image', image);
            }

            if (editId) {
                await update_student(editId, data);
                alert('Student updated successfully');
            } else {
                await add_student(data);
                alert('Student added successfully');
            }

            resetForm();
            fetchStudents();

        } catch (error) {
            console.error('Error saving student:', error);

            alert(
                error.response?.data?.message ||
                'Unable to save student'
            );
        }
    };

    // Open Edit form
    const handleEdit = (student) => {
        setFormdata({
            name: student.name,
            course: student.course,
            year: student.year
        });

        setImage(null);
        setEditId(student._id);
        setShowForm(true);
    };

    // Delete student
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmDelete) return;

        try {
            await delete_student(id);

            alert('Student deleted successfully');

            fetchStudents();

        } catch (error) {
            console.error('Error deleting student:', error);
            alert('Unable to delete student');
        }
    };

    // Search students
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.course.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="dashboard">

            {/* Sidebar */}
            <aside className="sidebar">

                <h2>Student Hub</h2>

                <nav>
                    <a className="active">Dashboard</a>
                    <a onClick={handleAdd}>Add Student</a>
                </nav>

                <div className="sidebar-bottom">
                    Student Management System
                </div>

            </aside>

            {/* Main Content */}
            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h2>Dashboard</h2>
                        <p>Welcome to Student Management System</p>
                    </div>

                    <span className="admin-badge">Admin</span>
                </header>

                {/* Statistics */}
                <section className="stats">

                    <div className="stat-card blue">
                        <h3>Total Students</h3>
                        <h1>{students.length}</h1>
                    </div>

                    <div className="stat-card green">
                        <h3>Courses</h3>
                        <h1>
                            {new Set(students.map(s => s.course)).size}
                        </h1>
                    </div>

                    <div className="stat-card orange">
                        <h3>First Year Students</h3>
                        <h1>
                            {students.filter(s => s.year === 1).length}
                        </h1>
                    </div>

                </section>

                {/* Student Records */}
                <section className="records">

                    <div className="records-header">
                        <div>
                            <h2>Student Records</h2>
                            <p>Manage your student information</p>
                        </div>

                        <button className="add-btn" onClick={handleAdd}>
                            + Add Student
                        </button>
                    </div>

                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search by name or course..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {/* Student Form */}
                    {showForm && (

                        <form className="student-form" onSubmit={handleSubmit}>

                            <h3>
                                {editId ? 'Update Student' : 'Add New Student'}
                            </h3>

                            <label>Student Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formdata.name}
                                onChange={handleChange}
                                placeholder="Enter student name"
                                minLength="2"
                                required
                            />

                            <label>Course</label>
                            <input
                                type="text"
                                name="course"
                                value={formdata.course}
                                onChange={handleChange}
                                placeholder="Enter course"
                                required
                            />

                            <label>Year</label>
                            <select
                                name="year"
                                value={formdata.year}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select year</option>
                                <option value="1">First Year</option>
                                <option value="2">Second Year</option>
                                <option value="3">Third Year</option>
                                <option value="4">Fourth Year</option>
                            </select>

                            <label>Profile Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                            />

                            <div className="form-actions">

                                <button type="submit" className="save-btn">
                                    {editId ? 'Update Student' : 'Save Student'}
                                </button>

                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>
                    )}

                    {/* Student Table */}
                    <div className="table-container">

                        <table>

                            <thead>
                                <tr>
                                    <th>Profile</th>
                                    <th>Name</th>
                                    <th>Course</th>
                                    <th>Year</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="5">Loading students...</td>
                                    </tr>

                                ) : filteredStudents.length === 0 ? (

                                    <tr>
                                        <td colSpan="5">No students found</td>
                                    </tr>

                                ) : (

                                    filteredStudents.map((student) => (

                                        <tr key={student._id}>

                                            <td>
                                                {student.profile_image ? (
                                                    <img
                                                        src={student.profile_image}
                                                        alt={student.name}
                                                        className="student-image"
                                                    />
                                                ) : (
                                                    <div className="image-placeholder">
                                                        {student.name.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                            </td>

                                            <td>{student.name}</td>
                                            <td>{student.course}</td>
                                            <td>{student.year}</td>

                                            <td>
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(student)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(student._id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Home;