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

//gets assignments
router.post('/', async(req,res,next)=>{
  try{
    await Assignment.create(req.body)
    res.redirect('/assignments');
  }catch (err){
    next(err);
  }
});

router.get('/:id/edit', async(req,res,next)=>{
  try{
    const assignment=await Assignment.findById(req.params.id);
    res.render('assignments/edit',{title:'Edit assignment',assignment});
  }catch (err){
    next(err);
  }
});
router.post('/:id/edit', async(req,res,next)=>{
  try{
    await Assignment.findByIdAndUpdate(req.params.id, req.body,{runValidators:true});
    res.redirect('/assignments');
  }catch (err){
    next(err);
  }
});

//Removes one assignment
router.post('/:id/delete', async(req,res,next)=>{
  try{
    await Assignment.findByIdAndDelete(req.params.id);
    res.redirect('/assignments');
  }catch(err){
    next(err);
  }
});

module.exports = router;