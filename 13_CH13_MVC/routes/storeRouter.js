// Core Modules
const path = require('path');

// External Module
const express = require('express');
const storeRouter = express.Router();

const storeController = require("../controllers/storeController")
storeRouter.get("/homes", storeController.getHomes);
storeRouter.get("/bookings", storeController.getBookings);
storeRouter.get("/favourite-list", storeController.getFavouriteList);
storeRouter.get("/", storeController.getIndex);

module.exports = storeRouter;