const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High', 'Critical'],
    required: true 
  },
  status: { 
    type: String, 
    enum: ['pending', 'inprogress', 'completed'],
    default: 'pending' 
  },
  minVolunteers: { type: Number, default: 1 },
  requiredSkills: [String],
  assignedVolunteers: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Volunteer' 
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', taskSchema);