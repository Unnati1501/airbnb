//Core Module
const express = require('express')

const storeRouter = express.Router();

const storeController = require('../controllers/storeController')

storeRouter.get('/homes' , storeController.getHome);

storeRouter.get('/store/bookings' , storeController.getBookings);

storeRouter.get('/' , storeController.getIndex);

storeRouter.get('/store/favourite-list' , storeController.getFavouriteList);

storeRouter.post('/store/favourite-list' , storeController.postAddToFavorite);

storeRouter.get('/homes/:homeId' , storeController.getHomeDetails);

storeRouter.post('/favourites/delete/:homeId' , storeController.postRemoveFromFavourite);

module.exports = storeRouter;