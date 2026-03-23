const express=require("express");
const bodyParser=require("body-parser");
const cors=require("cors");

const venueRoutes=require("./routes/venueRoutes");
const vendorRoutes=require("./routes/vendorRoutes");

const app=express(); //Creates your Express application (server)

app.use(cors());
app.use(bodyParser.json());

app.use("/api",venueRoutes);  //This connects your routes to the app
app.use("/api",vendorRoutes);

app.listen(8082,()=>{
    console.log("Venue Service running on port 8082");  //Starts server on port 8082
});