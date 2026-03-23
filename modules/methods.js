const mongoose = require('mongoose')

module.exports = {
     checkDocId: (req, res, next) => {
    const { id } = req.params;

    const isValid = mongoose.Types.ObjectId.isValid(id);

    if (!isValid) {
      return res.status(400).json({ error: 'Invalid document ID' });
    }

    next(); // continue if valid
  },

  errorMessage: (res, customMessage) => {
    res.status(500).json({error: customMessage || 'An error occured'})
  }
}