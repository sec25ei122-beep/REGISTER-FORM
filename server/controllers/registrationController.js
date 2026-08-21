const Registration = require('../models/Registration');
const User = require('../models/User');

// Get all registrations with pagination
exports.getAllRegistrations = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalRegistrations = await Registration.countDocuments();
    const registrations = await Registration.find()
      .populate('userId', 'firstName lastName email phone')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      total: totalRegistrations,
      page,
      pages: Math.ceil(totalRegistrations / limit),
      data: registrations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registrations',
      error: error.message,
    });
  }
};

// Get registration by ID
exports.getRegistrationById = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate(
      'userId',
      'firstName lastName email phone'
    );

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found',
      });
    }

    res.status(200).json({
      success: true,
      data: registration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registration',
      error: error.message,
    });
  }
};

// Create registration
exports.createRegistration = async (req, res) => {
  try {
    const {
      userId,
      eventName,
      registrationType,
      numberOfAttendees,
      totalAmount,
      paymentStatus,
      paymentMethod,
      transactionId,
      comments,
      eventDate,
      eventLocation,
    } = req.body;

    // Validation
    if (!userId || !eventName || !numberOfAttendees || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: userId, eventName, numberOfAttendees, totalAmount',
      });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const newRegistration = new Registration({
      userId,
      eventName: eventName.trim(),
      registrationType,
      numberOfAttendees,
      totalAmount,
      paymentStatus,
      paymentMethod,
      transactionId,
      comments,
      eventDate,
      eventLocation,
    });

    const savedRegistration = await newRegistration.save();
    await savedRegistration.populate('userId', 'firstName lastName email phone');

    res.status(201).json({
      success: true,
      message: 'Registration created successfully',
      data: savedRegistration,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating registration',
      error: error.message,
    });
  }
};

// Update registration
exports.updateRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedRegistration = await Registration.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).populate('userId', 'firstName lastName email phone');

    if (!updatedRegistration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Registration updated successfully',
      data: updatedRegistration,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating registration',
      error: error.message,
    });
  }
};

// Delete registration
exports.deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRegistration = await Registration.findByIdAndDelete(id);

    if (!deletedRegistration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Registration deleted successfully',
      data: deletedRegistration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting registration',
      error: error.message,
    });
  }
};

// Get registrations by user ID
exports.getRegistrationsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalRegistrations = await Registration.countDocuments({ userId });
    const registrations = await Registration.find({ userId })
      .populate('userId', 'firstName lastName email phone')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      total: totalRegistrations,
      page,
      pages: Math.ceil(totalRegistrations / limit),
      data: registrations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registrations',
      error: error.message,
    });
  }
};

// Get registrations by status
exports.getRegistrationsByStatus = async (req, res) => {
  try {
    const { status } = req.query;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status parameter is required',
      });
    }

    const registrations = await Registration.find({ registrationStatus: status })
      .populate('userId', 'firstName lastName email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching registrations',
      error: error.message,
    });
  }
};

// Get payment statistics
exports.getPaymentStats = async (req, res) => {
  try {
    const stats = await Registration.aggregate([
      {
        $group: {
          _id: '$paymentStatus',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
          amountPaid: { $sum: '$amountPaid' },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    const totalStats = await Registration.aggregate([
      {
        $group: {
          _id: null,
          totalRegistrations: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          totalPaid: { $sum: '$amountPaid' },
          pendingAmount: { $sum: { $subtract: ['$totalAmount', '$amountPaid'] } },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        byPaymentStatus: stats,
        total: totalStats[0] || {},
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message,
    });
  }
};

// Get event statistics
exports.getEventStats = async (req, res) => {
  try {
    const eventStats = await Registration.aggregate([
      {
        $group: {
          _id: '$eventName',
          totalRegistrations: { $sum: 1 },
          totalAttendees: { $sum: '$numberOfAttendees' },
          totalRevenue: { $sum: '$totalAmount' },
          byType: {
            $push: {
              type: '$registrationType',
              count: 1,
            },
          },
        },
      },
      {
        $sort: { totalRegistrations: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      data: eventStats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event statistics',
      error: error.message,
    });
  }
};

// Search registrations
exports.searchRegistrations = async (req, res) => {
  try {
    const { q, status, startDate, endDate } = req.query;

    let filter = {};

    if (q) {
      filter.$or = [
        { eventName: { $regex: q, $options: 'i' } },
        { comments: { $regex: q, $options: 'i' } },
      ];
    }

    if (status) {
      filter.registrationStatus = status;
    }

    if (startDate || endDate) {
      filter.registeredDate = {};
      if (startDate) filter.registeredDate.$gte = new Date(startDate);
      if (endDate) filter.registeredDate.$lte = new Date(endDate);
    }

    const registrations = await Registration.find(filter)
      .populate('userId', 'firstName lastName email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching registrations',
      error: error.message,
    });
  }
};
