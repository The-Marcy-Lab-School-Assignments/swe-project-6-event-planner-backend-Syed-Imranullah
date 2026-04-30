const eventModel = require('../models/eventModel');

// ============================
// GET /api/events (public feed)
// ============================
const listEvents = async (req, res, next) => {
  try {
    const events = await eventModel.list();
    res.send(events);
  } catch (err) {
    next(err);
  }
};

// ============================
// POST /api/events
// ============================
const createEvent = async (req, res, next) => {
  try {
    const userId = req.session.userId;

    const {
      title,
      description,
      date,
      location,
      event_type,
      max_capacity
    } = req.body;

    if (!title || !description ||!date || !location || !event_type || !max_capacity) {
      return res.status(400).send({ message: 'Missing required fields' });
    }

 const newEvent = await eventModel.create(
  {
    title,
    description,
    date,
    location,
    event_type,
    max_capacity
  },
  userId
);

    res.status(201).send(newEvent);
  } catch (err) {
    next(err);
  }
};

// ============================
// PATCH /api/events/:event_id
// ============================
const updateEvent = async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const { event_id } = req.params;

    const event = await eventModel.find(event_id);

    if (!event) {
      return res.status(404).send({ message: 'Event not found' });
    }

    if (event.user_id !== userId) {
      return res.status(403).send({ message: 'Not authorized' });
    }

    const updated = await eventModel.update(event_id, req.body);

    res.send(updated);
  } catch (err) {
    next(err);
  }
};

// ============================
// DELETE /api/events/:event_id
// ============================
const deleteEvent = async (req, res, next) => {
  try {
    const userId = req.session.userId;
    const { event_id } = req.params;

    const event = await eventModel.find(event_id);

    if (!event) {
      return res.status(404).send({ message: 'Event not found' });
    }

    if (event.user_id !== userId) {
      return res.status(403).send({ message: 'Not authorized' });
    }

    const deleted = await eventModel.destroy(event_id);

    res.send(deleted);
  } catch (err) {
    next(err);
  }
};

// ============================
// GET /api/users/:user_id/events
// ============================
const listUserEvents = async (req, res, next) => {
  try {
    const { user_id } = req.params;

    const events = await eventModel.listByUser(user_id);

    res.send(events);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  listUserEvents
};