import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  const userId = req.user._id;
  const { search, status, priority, sort } = req.query;

  const filter = { createdBy: userId };

  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }

  if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
    filter.status = status;
  }

  if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
    filter.priority = priority;
  }

  const sortOption = sort === 'asc' ? { dueDate: 1 } : sort === 'desc' ? { dueDate: -1 } : { createdAt: -1 };

  const tasks = await Task.find(filter).sort(sortOption);
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (!title || !dueDate) {
    return res.status(400).json({ message: 'Title and due date are required' });
  }

  const task = await Task.create({
    title,
    description,
    status: status || 'Pending',
    priority: priority || 'Medium',
    dueDate,
    createdBy: req.user._id,
  });

  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, createdBy: req.user._id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, description, status, priority, dueDate } = req.body;

  task.title = title || task.title;
  task.description = description || task.description;
  task.status = status || task.status;
  task.priority = priority || task.priority;
  task.dueDate = dueDate || task.dueDate;

  const updatedTask = await task.save();
  res.json(updatedTask);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, createdBy: req.user._id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  await task.remove();
  res.json({ message: 'Task deleted successfully' });
};
