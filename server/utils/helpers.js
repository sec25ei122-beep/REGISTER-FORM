// Utility functions for API responses
exports.successResponse = (res, message, data, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

exports.errorResponse = (res, message, error = null, statusCode = 400) => {
  res.status(statusCode).json({
    success: false,
    message,
    error: error?.message || error,
  });
};

exports.paginationHelper = (page = 1, limit = 10) => {
  const skip = (parseInt(page) - 1) * parseInt(limit);
  return { page: parseInt(page), limit: parseInt(limit), skip };
};

// Format response data
exports.formatUserResponse = (user) => {
  return {
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    gender: user.gender,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

exports.formatRegistrationResponse = (registration) => {
  return {
    id: registration._id,
    userId: registration.userId,
    eventName: registration.eventName,
    registrationType: registration.registrationType,
    numberOfAttendees: registration.numberOfAttendees,
    totalAmount: registration.totalAmount,
    amountPaid: registration.amountPaid,
    paymentStatus: registration.paymentStatus,
    registrationStatus: registration.registrationStatus,
    paymentMethod: registration.paymentMethod,
    transactionId: registration.transactionId,
    comments: registration.comments,
    eventDate: registration.eventDate,
    eventLocation: registration.eventLocation,
    createdAt: registration.createdAt,
    updatedAt: registration.updatedAt,
  };
};
