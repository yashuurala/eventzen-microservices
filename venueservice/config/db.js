const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123Yashu",
    database: "venue_service"
});

db.connect((err)=>{
    if(err){
        console.log("Database connection failed",err);
    }else{
        console.log("MySQL Connected");
    }
});

module.exports=db;