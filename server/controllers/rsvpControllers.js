const rsvpModel = require('../models/rsvpModel');

// POST /api/events/:event_id/rsvps
const createRsvp = async (req, res, next) => {
  try {
    const user_id = req.session.userId;
    const { event_id } = req.params;

    if (!user_id) {
      return res.status(401).send({ message: 'Not logged in' });
    }

    const rsvp = await rsvpModel.create(user_id, event_id);

    // spec: return 201 or null if already exists
    res.status(201).send(rsvp);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/events/:event_id/rsvps
const deleteRsvp = async (req, res, next) => {
  try {
    const user_id = req.session.userId;
    const { event_id } = req.params;

    if (!user_id) {
      return res.status(401).send({ message: 'Not logged in' });
    }

    const deleted = await rsvpModel.destroy(user_id, event_id);

    res.send(deleted);
  } catch (err) {
    next(err);
  }
};

// GET /api/users/:user_id/rsvps
const listUserRsvps = async (req, res, next) => {
  try {
    const { user_id } = req.params;

    const rsvps = await rsvpModel.listByUser(user_id);

    res.send(rsvps);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createRsvp,
  deleteRsvp,
  listUserRsvps
};