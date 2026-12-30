const favourite = require("../models/favourite");
const Home = require("../models/home");

exports.getIndex = (req,res,next) => {
    Home.fetchAll((registered_house) =>
    res.render('store/index', {registered_house, pageTitle: 'Airbnb Home',currentPage:'index'
    })
    );
}

exports.getHome = (req,res,next) => {
    Home.fetchAll((registered_house) =>
    res.render('store/home-list', {registered_house, pageTitle: 'Homes-List',currentPage:'home'
    })
    );
}

exports.getBookings = (req,res,next) => {
    res.render('store/bookings', {pageTitle: 'My Bookings',currentPage:'bookings'
    });
}

exports.getFavouriteList = (req,res,next) => {
    favourite.getFavourites(favourites => {
         Home.fetchAll((homes) => {
            const favouriteHomes = homes.filter(home => favourites.includes(home.id));
            res.render('store/favourite-list', {
                favouriteHomes : favouriteHomes,
                pageTitle: 'My Favourites',
                currentPage: 'favourites'
            });
        });
    });
}

exports.postAddToFavorite = (req,res,next) => {
    console.log("Came to add Favourite" , req.body);
    favourite.addToFavourites(req.body.id, error => {
        if(error){
            return next(error);
        }
        res.redirect("/store/favourite-list");
    })
}

exports.postRemoveFromFavourite = (req,res,next) => {
    const homeId = req.params.homeId;
    favourite.deleteById(homeId,error => {
        if(error){
            console.log('Error while removing from favourite',error);
        }
        res.redirect('/store/favourite-list');
    })
}

exports.getHomeDetails = (req,res,next) => {
   const homeId = req.params.homeId;
   console.log("At home details page",homeId);
   Home.findById(homeId , home =>{
    if(!home){
        console.log("Home Not Found");
        return res.redirect("/homes");
    } else {
        console.log("Home Details Found ",home);
        return res.render('store/home-detail', {
            home : home,
            pageTitle:'Home-Detail',
            currentPage: 'Home-Detail'
        });
    }
   })
}