const db = require("../config/db");

exports.createVendor=(req,res)=>{

    const {name,service_type,contact}=req.body;

    const sql="INSERT INTO vendors(name,service_type,contact) VALUES(?,?,?)";

    db.query(sql,[name,service_type,contact],(err,result)=>{
        if(err) return res.status(500).send(err);

        res.send("Vendor created");
    });

};

exports.getVendors=(req,res)=>{

    db.query("SELECT * FROM vendors",(err,result)=>{
        if(err) return res.status(500).send(err);

        res.json(result);
    });

};

exports.getVendorById=(req,res)=>{

    const id=req.params.id;

    db.query("SELECT * FROM vendors WHERE id=?",[id],(err,result)=>{
        if(err) return res.status(500).send(err);

        res.json(result);
    });

};

exports.updateVendor=(req,res)=>{

    const id=req.params.id;
    const {name,service_type,contact}=req.body;

    const sql="UPDATE vendors SET name=?,service_type=?,contact=? WHERE id=?";

    db.query(sql,[name,service_type,contact,id],(err,result)=>{
        if(err) return res.status(500).send(err);

        res.send("Vendor updated");
    });

};

exports.deleteVendor=(req,res)=>{

    const id=req.params.id;

    db.query("DELETE FROM vendors WHERE id=?",[id],(err,result)=>{
        if(err) return res.status(500).send(err);

        res.send("Vendor deleted");
    });

};