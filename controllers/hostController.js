const Home = require("../models/home");

exports.getIndex = (req,res,next) => {
    Home.fetchAll((registered_house) =>
    res.render('store/index', {registered_house, pageTitle: 'Airbnb Home',currentPage:'index'
    })
    );
}

exports.getHostHome = (req,res,next) => {
    Home.fetchAll((registered_house) =>
    res.render('host/host-home-list', {registered_house, pageTitle: 'Host-Homes-List',currentPage:'host-home'
    })
    );
}

exports.getAddHome = (req,res,next) => {
    res.render('host/edit-Home',{
        pageTitle : 'Add home to airbnb',
        currentPage:'Add-home',
        editing : false,
    });
}

exports.getEditHome = (req,res,next) => {
    const homeId = req.params.homeId;
    const editing = req.query.editing === 'true';
    Home.findById(homeId, home => {
        if(!home){
            console.log("Home not found for editing");
            return res.redirect("/host/host-home-list");
        } 
        console.log(homeId,editing,home);
        res.render('host/edit-Home',{
            home : home,
            pageTitle : 'Edit your Home',
            currentPage:'host-home',
            editing : editing,
        });
    });
}

exports.postAddHome = (req,res,next) => {
    console.log(req.body);
    const{houseName,price,location,rating,photoURL} = req.body;
    const home = new Home(houseName,price,location,rating,photoURL);
    home.save();
    res.render('/host/host-home-list');
}

exports.postEditHome = (req,res,next) => {
    console.log(req.body);
    const{id,houseName,price,location,rating,photoURL} = req.body;
    const home = new Home(houseName,price,location,rating,photoURL);
    home.id = id;
    home.save();
    res.redirect('/host/host-home-list');
} 

exports.postDeleteHome = (req,res,next) => {
   const homeId = req.params.homeId;
   console.log('Came to delete',homeId);
   Home.deleteById(homeId , error =>{
    if(error){
        console.log('Error while deleting ',error);
    }
    res.redirect('/host/host-home-list');
   })
}