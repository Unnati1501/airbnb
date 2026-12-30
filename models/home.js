//core-module
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const favourite = require('./favourite');

const homeDataPath = path.join(rootDir,'data','homes.json');

module.exports = class Home{
    constructor(houseName,price,location,rating,photoURL){
        this.houseName = houseName;
        this.price = price;
        this.location = location;
        this.rating = rating;
        this.photoURL = photoURL;
    }

    save(){
        Home.fetchAll(registered_house => {
            if(this.id){ //edit-home 
                registered_house = registered_house.map(home =>
                    home.id === this.id ? this : home )
            }
            else{ //add-home
                this.id = Math.random().toString();
                registered_house.push(this);
            }
            fs.writeFile(homeDataPath,JSON.stringify
                (registered_house),error =>{
                console.log("File writing concluded " , error );
            })
        })
    }

    static fetchAll(callback){
        fs.readFile(homeDataPath,(error,data) => {
            callback(!error ? JSON.parse(data) : []);
        })
    }

    static findById(homeId , callback){
        this.fetchAll(homes => {
            const homeFound = homes.find(home => home.id === homeId);
            callback(homeFound);
        })
    }

    static deleteById(homeId , callback){
        this.fetchAll(homes => {
            homes = homes.filter(home => home.id !== homeId);
            fs.writeFile(homeDataPath,JSON.stringify(homes), error =>{
                favourite.deleteById(homeId,callback);
            });
            })
    }
}