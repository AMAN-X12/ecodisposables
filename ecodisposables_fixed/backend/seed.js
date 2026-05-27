require("dotenv").config();
const mongoose = require("mongoose");
//Impproting the schemaa of my prodcuts!
const Product = require("./models/product"); 

 mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MONGO CONNECTION OPEN!!"))
  .catch(err => {
      console.log("OH NO MONGO CONNECTION ERROR!!!!");
      console.log(err);
  });

 const seedProducts = [
    {
        name: "Cups",
        packSize: "25/50 pieces",
        price: 500,
        image: "Glass.jpeg" 
    },
    {
        name: "White Plastic Spoons",
        packSize: "Pack Size 50 pieces",
        price: 350,
        image: "Spoons.jpeg"
    },
    {
        name: "Eco Paper Plate",
        packSize: "Pack Size 50 pieces",
        price: 800,
        image: "Plates.jpeg"
    },
    {
        name: "Compartment Lunch Box",
        packSize: "Pack Size 50 pieces",
        price: 1200,
        image: "Boxes.jpeg"
    },
    {
        name: "Disposable Drinking Straws",
        packSize: "Pack Size 50 pieces",
        price: 150,
        image: "Straw.jpeg"
    },
    {
        name: "Tissue Paper",
        packSize: "Pack Size 50 sheets",
        price: 100,
        image: "Tissue.jpeg"
    }
];

 const seedDB = async () => {
      await Product.deleteMany({}); 
     await Product.insertMany(seedProducts);
    console.log("Data Seeded Successfully!");
};

 seedDB().then(() => {
    mongoose.connection.close();
});