const express = require('express')
const router = express.Router()
const Student = require("../models/Student")

//Add new student
router.post('/', async (req, res) => {
    try {
        const student = new Student(req.body)
        await student.save()
        res.status(201).json(student)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
});

// Get student by ID
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
        if (!student) return res.status(404).json({ error: "not found" })
        res.json(student)

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
});

module.exports = router