// Input validation middleware
exports.validateUserInput = (req, res, next) => {
  const { firstName, lastName, email, phone } = req.body;

  if (email && !isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format',
    });
  }

  if (phone && !isValidPhone(phone)) {
    return res.status(400).json({
      success: false,
      message: 'Phone must be 10 digits',
    });
  }

  next();
};

exports.validateRegistrationInput = (req, res, next) => {
  const { numberOfAttendees, totalAmount } = req.body;

  if (numberOfAttendees && (isNaN(numberOfAttendees) || numberOfAttendees < 1)) {
    return res.status(400).json({
      success: false,
      message: 'Number of attendees must be a positive number',
    });
  }

  if (totalAmount && (isNaN(totalAmount) || totalAmount < 0)) {
    return res.status(400).json({
      success: false,
      message: 'Total amount must be a non-negative number',
    });
  }

  next();
};

// Helper functions
function isValidEmail(email) {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}
