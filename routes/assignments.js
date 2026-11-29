// routes/assignments.js
const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// GET /assignments: list all assignments, soonest due date first
router.get('/', async (req, res, next) => {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });
    res.render('assignments/list', { title: 'Assignments', assignments });
  } catch (err) {
    next(err);
  }
});

//Get /assignments/new and empty form
router.get('/new', (req, res)=>{
    res.render('assignments/new',{title:'Add Assignment'})
});

router.post('/', async(req,res,next)=>{
  try{
    await Assignment.create(req.body)
    res.redirect('/assignments');
  }catch (err){
    next(err);
  }
});

module.exports = router;