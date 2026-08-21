const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');

// GET all registrations with pagination
router.get('/', registrationController.getAllRegistrations);

// GET payment statistics
router.get('/stats/payment', registrationController.getPaymentStats);

// GET event statistics
router.get('/stats/events', registrationController.getEventStats);

// GET search registrations
router.get('/search', registrationController.searchRegistrations);

// GET registrations by status
router.get('/status', registrationController.getRegistrationsByStatus);

// GET registrations by user ID
router.get('/user/:userId', registrationController.getRegistrationsByUserId);

// GET registration by ID
router.get('/:id', registrationController.getRegistrationById);

// POST create registration
router.post('/', registrationController.createRegistration);

// PUT update registration
router.put('/:id', registrationController.updateRegistration);

// DELETE registration
router.delete('/:id', registrationController.deleteRegistration);

module.exports = router;
