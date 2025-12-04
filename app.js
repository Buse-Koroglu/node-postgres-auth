require('dotenv').config();
const express = require("express")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");
const path = require("path");
const { Pool } = require("pg");
const cookieParser = require("cookie-parser");



const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const pool = new Pool({
    host: process.env.POSTGRES_HOST,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    port:5432 
});

app.use(express.static('public'));

(async()=>{
    await pool.query(`CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY , username VARCHAR(200) UNIQUE NOT NULL ,
        password VARCHAR(255) NOT NULL);`);
})();


 
app.get("/" ,(req,res)=>{
    res.sendFile(path.join(__dirname,'public','home.html'));
});

app.get("/register" ,(req,res)=>{
    res.sendFile(path.join(__dirname,'public','register.html'));
});

app.get("/login" , (req,res)=>{
    res.sendFile(path.join(__dirname,'public','login.html'));
});

app.post("/registerForm" , async (req,res)=>{
    try {
      const { username , password } = req.body;  
      const hashedPassword = await bcrypt.hash(password,12);  

       await pool.query("INSERT INTO users (username,password) VALUES ($1,$2)",[username,hashedPassword]) ;
       res.redirect("/login");
    } catch (error) {
        console.log(error);
        res.redirect("/register");
    }   
});

function verifyToken(req, res, next) {
    const token = req.cookies.token; 
    if (!token) return res.redirect("/login");

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRETKEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.redirect("/login");
    }
}

app.post("/loginForm" , async(req,res)=>{
    try {
       const { username , password } = req.body;
       
       const userDb = await pool.query("SELECT * FROM users WHERE username = $1",[username]);

       if(userDb.rows.length === 0){
          return res.status(500).send("User Couldn't Find!");
       }

       const user = userDb.rows[0];
       const isUserMatch = await bcrypt.compare(password,user.password);

       if(!isUserMatch){
         return res.status(500).send("Wrong Password...");
       }

       const token = jwt.sign({id:user.id , username:user.username},
        process.env.JWT_SECRETKEY,
        {expiresIn:"1h"}
       );

       
        res.cookie("token", token, { httpOnly: true });
        res.redirect("/user");
       
    } catch (error) {
        console.log(error);
        res.redirect("/login");
    }
});

app.get("/user",verifyToken ,(req,res)=>{
    res.sendFile(path.join(__dirname,'public','user.html'))
});

app.get("/api/user",verifyToken,(req,res)=>{
    res.json({username:req.user.username});
});

module.exports = app;