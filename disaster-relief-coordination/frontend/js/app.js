let tasks = [];
let volunteers = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@email.com", skills: ["Medical", "Rescue"], availability: true },
  { id: 2, name: "Sara Malik", email: "sara@email.com", skills: ["Logistics", "Transport"], availability: true },
  { id: 3, name: "Bilal Raza", email: "bilal@email.com", skills: ["Rescue", "Medical"], availability: false }
];

// Utility
function getPriorityClass(priority) {
  return `priority-${priority}`;
}

function updateStats() {
  const active = tasks.filter(t => t.status !== 'completed').length;
  const critical = tasks.filter(t => t.priority === 'Critical' && t.status !== 'completed').length;
  const completedToday = tasks.filter(t => t.status === 'completed').length; // simplified

  $('#active-count').text(active);
  $('#critical-count').text(critical);
  $('#vol-count').text(volunteers.length);
  $('#completed-today').text(completedToday);
}

function createTaskCard(task) {
  const card = $(`
    <div class="task-card" data-id="${task.id}">
      <button class="delete-btn">×</button>
      
      <span class="priority-badge ${getPriorityClass(task.priority)}">${task.priority}</span>
      
      <h3>${task.title}</h3>
      <p class="task-desc">${task.description.substring(0, 120)}${task.description.length > 120 ? '...' : ''}</p>
      
      <div class="status-badge status-${task.status}" data-id="${task.id}">
        ${task.status.toUpperCase()}
      </div>
      
      <div class="volunteers-assigned">
        <strong>Volunteers:</strong> ${task.assignedVolunteers.length}/${task.minVolunteers}
      </div>
      
      <button class="assign-btn" data-id="${task.id}">+ Assign Volunteers</button>
    </div>
  `);

  // Status cycling
  card.find('.status-badge').on('click', function() {
    const id = parseInt($(this).data('id'));
    const taskObj = tasks.find(t => t.id === id);
    if (!taskObj) return;

    const statuses = ['pending', 'inprogress', 'completed'];
    let currentIndex = statuses.indexOf(taskObj.status);
    taskObj.status = statuses[(currentIndex + 1) % 3];

    renderTasks();
    updateStats();
  });

  // Delete with animation
  card.find('.delete-btn').on('click', function() {
    const id = parseInt($(this).closest('.task-card').data('id'));
    const cardEl = $(this).closest('.task-card');
    
    cardEl.css('transition', 'all 0.4s ease');
    cardEl.css('opacity', '0');
    cardEl.css('transform', 'scale(0.8)');

    setTimeout(() => {
      tasks = tasks.filter(t => t.id !== id);
      renderTasks();
      updateStats();
    }, 400);
  });

  return card;
}

function renderTasks(filteredTasks = null) {
  const grid = $('#tasks-grid');
  grid.empty();

  const toRender = filteredTasks || tasks;

  toRender.forEach(task => {
    grid.append(createTaskCard(task));
  });
}

function filterTasks() {
  const searchTerm = $('#search-input').val().toLowerCase().trim();
  const activePriority = $('.priority-filters .active').data('priority');

  let filtered = tasks;

  // Priority filter
  if (activePriority !== 'all') {
    filtered = filtered.filter(t => t.priority === activePriority);
  }

  // Search filter
  if (searchTerm) {
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(searchTerm) || 
      t.description.toLowerCase().includes(searchTerm)
    );
  }

  renderTasks(filtered);
}

// Event Listeners
$(document).ready(function() {
  // Sample Data
  tasks = [
    {
      id: Date.now() - 100000,
      title: "Evacuate Flooded Area - Sector 7",
      description: "Immediate evacuation required due to rising water levels. Coordinate with local authorities.",
      priority: "Critical",
      status: "pending",
      minVolunteers: 5,
      requiredSkills: ["Rescue", "Medical"],
      assignedVolunteers: [1]
    },
    {
      id: Date.now() - 50000,
      title: "Distribute Food Supplies",
      description: "Distribute emergency food packs to 200 families in affected zone.",
      priority: "High",
      status: "inprogress",
      minVolunteers: 8,
      requiredSkills: ["Logistics"],
      assignedVolunteers: []
    }
  ];

  renderTasks();
  updateStats();

  // New Task Button
  $('#new-task-btn').on('click', () => {
    $('#task-modal').fadeIn(200).css('display', 'flex');
    $('#task-title').focus();
  });

  // Close modal
  $('#cancel-btn').on('click', () => {
    $('#task-modal').fadeOut(200);
    $('#task-form')[0].reset();
  });

  // Modal focus trap
  $(document).on('keydown', function(e) {
    if ($('#task-modal').is(':visible') && e.key === "Tab") {
      const focusable = $('#task-modal').find('input, textarea, select, button').filter(':visible');
      const first = focusable.first();
      const last = focusable.last();

      if (e.shiftKey && document.activeElement === first[0]) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last[0]) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Create Task
  $('#task-form').on('submit', function(e) {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title: $('#task-title').val().trim(),
      description: $('#task-desc').val().trim(),
      priority: $('#task-priority').val(),
      status: 'pending',
      minVolunteers: parseInt($('#task-min-vol').val()) || 1,
      requiredSkills: $('#task-skills').val().split(',').map(s => s.trim()).filter(Boolean),
      assignedVolunteers: []
    };

    tasks.unshift(newTask); // Prepend
    renderTasks();
    updateStats();

    $('#task-modal').fadeOut(200);
    $('#task-form')[0].reset();
  });

  // Priority Filter
  $('.filter-btn').on('click', function() {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    filterTasks();
  });

  // Initial render
  renderTasks();
});