import Task from '../models/Task.js';

const buildTaskQuery = (userId, query) => {
  const filters = { userId };

  if (query.status && ['pending', 'completed'].includes(query.status)) {
    filters.status = query.status;
  }

  if (query.priority && ['low', 'medium', 'high'].includes(query.priority)) {
    filters.priority = query.priority;
  }

  if (query.search) {
    const pattern = new RegExp(query.search.trim(), 'i');
    filters.$or = [{ title: pattern }, { description: pattern }];
  }

  return filters;
};

export const getTasks = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 6, 1), 20);
    const skip = (page - 1) * limit;
    const filters = buildTaskQuery(req.user._id, req.query);

    const [tasks, total, stats] = await Promise.all([
      Task.find(filters).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Task.countDocuments(filters),
      Task.aggregate([
        { $match: { userId: req.user._id } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    const summary = stats.reduce(
      (acc, item) => {
        acc[item._id] = item.count;
        acc.total += item.count;
        return acc;
      },
      { total: 0, pending: 0, completed: 0 }
    );

    res.json({
      tasks,
      pagination: {
        page,
        pages: Math.ceil(total / limit) || 1,
        total,
        limit
      },
      summary
    });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      res.status(400);
      throw new Error('Task title is required.');
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null,
      userId: req.user._id
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      res.status(404);
      throw new Error('Task not found.');
    }

    const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];
    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        task[field] = req.body[field] || (field === 'dueDate' ? null : req.body[field]);
      }
    });

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      res.status(404);
      throw new Error('Task not found.');
    }

    res.json({ message: 'Task deleted successfully.', id: req.params.id });
  } catch (error) {
    next(error);
  }
};
