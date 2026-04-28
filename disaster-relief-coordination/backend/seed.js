const mongoose = require('mongoose');
const Task = require('./models/Task');
const Volunteer = require('./models/Volunteer');

mongoose.connect('mongodb://127.0.0.1:27017/disaster-relief');

const seedData = async () => {
  await Task.deleteMany();
  await Volunteer.deleteMany();

  const volunteers = await Volunteer.insertMany([
    { name: "Ahmed Khan", email: "ahmed@email.com", skills: ["Medical", "Rescue"], availability: true },
    { name: "Sara Malik", email: "sara@email.com", skills: ["Logistics", "Transport"], availability: true },
    { name: "Bilal Raza", email: "bilal@email.com", skills: ["Rescue", "Medical"], availability: true },
    { name: "Fatima Ali", email: "fatima@email.com", skills: ["First Aid", "Logistics"], availability: false }
  ]);

  await Task.insertMany([
    {
      title: "Evacuate Flooded Area - Sector 7",
      description: "Immediate evacuation required due to rising water levels.",
      priority: "Critical",
      status: "pending",
      minVolunteers: 5,
      requiredSkills: ["Rescue", "Medical"],
      assignedVolunteers: [volunteers[0]._id, volunteers[2]._id]
    },
    {
      title: "Distribute Food Supplies in Zone B",
      description: "Distribute emergency rations to 300 families.",
      priority: "High",
      status: "inprogress",
      minVolunteers: 8,
      requiredSkills: ["Logistics"],
      assignedVolunteers: []
    }
  ]);

  console.log('✅ Seed data inserted successfully!');
  process.exit();
};

seedData();