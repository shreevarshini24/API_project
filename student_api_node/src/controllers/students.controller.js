const mongoose = require("mongoose");
const Student = require("../models/student.model");
const cloudinary = require("../config/cloudinary");

// Validate MongoDB Object ID
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Upload image to Cloudinary
const upload_to_cloudinary = (file_buffer) => {
    return new Promise((resolve, reject) => {
        const upload_stream = cloudinary.uploader.upload_stream(
            {
                folder: "student_profiles",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );

        upload_stream.end(file_buffer);
    });
};

// GET - Get all students
const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (err) {
        next(err);
    }
};

// GET - Get student by ID
const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID format."
            });
        }

        const student = await Student.findById(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: `Student with id ${id} not found.`
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (err) {
        next(err);
    }
};

// POST - Create student
const createStudent = async (req, res, next) => {
    let image_data = null;

    try {
        const { name, course, year } = req.body;

        if (req.file) {
            image_data = await upload_to_cloudinary(req.file.buffer);
        }

        const newStudent = await Student.create({
            name,
            course,
            year,
            profile_image: image_data?.secure_url || "",
            image_public_id: image_data?.public_id || ""
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });

    } catch (err) {
        if (image_data?.public_id) {
            await cloudinary.uploader.destroy(image_data.public_id)
                .catch(console.error);
        }

        next(err);
    }
};

// PUT - Update student
const updateStudent = async (req, res, next) => {
    let new_image = null;

    try {
        const { id } = req.params;

        // Validate ID
        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        // Find existing student
        const existing_student = await Student.findById(id);

        if (!existing_student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const { name, course, year } = req.body;

        // Upload new image if provided
        if (req.file) {
            new_image = await upload_to_cloudinary(req.file.buffer);
        }

        // Store old image ID
        const old_public_id = existing_student.image_public_id;

        // Update text fields
        existing_student.name = name ?? existing_student.name;
        existing_student.course = course ?? existing_student.course;
        existing_student.year = year ?? existing_student.year;

        // Update image fields
        if (new_image) {
            existing_student.profile_image = new_image.secure_url;
            existing_student.image_public_id = new_image.public_id;
        }

        // Save changes
        await existing_student.save();

        // Delete old image after successful update
        if (new_image && old_public_id) {
            try {
                await cloudinary.uploader.destroy(old_public_id);
            } catch (deleteError) {
                console.error("Old image deletion failed:", deleteError);
            }
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: existing_student
        });

    } catch (err) {
        // Delete newly uploaded image if database update fails
        if (new_image?.public_id) {
            await cloudinary.uploader.destroy(new_image.public_id)
                .catch(console.error);
        }

        next(err);
    }
};

// PATCH - Partially update student
const patchStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID"
            });
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: `Student id ${id} not found.`
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (err) {
        next(err);
    }
};

// DELETE - Delete student
const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID format."
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: `Student id ${id} not found.`
            });
        }

        // Delete associated Cloudinary image
        if (deletedStudent.image_public_id) {
            await cloudinary.uploader.destroy(
                deletedStudent.image_public_id
            ).catch(console.error);
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: deletedStudent
        });

    } catch (err) {
        next(err);
    }
};

// Export all functions
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
};
