const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());


const SECRET="secret123";


const user={
 username:"admin",
 password:"1234"
};


let notes=[];
let id=1;


app.post("/auth/login",(req,res)=>{

const {username,password}=req.body;


if(username===user.username &&
password===user.password)
{

const token=jwt.sign(
{
 username
},
SECRET,
{
 expiresIn:"1h"
});


return res.json({
 token
});

}


res.status(401)
.json({
message:"Invalid Credentials"
});

});



function verify(req,res,next)
{

const auth=req.headers.authorization;


if(!auth)
return res.sendStatus(401);



const token=auth.split(" ")[1];


jwt.verify(
token,
SECRET,
(err,decoded)=>{

if(err)
return res.sendStatus(401);


req.user=decoded;

next();

});


}




app.get("/notes",
verify,
(req,res)=>{

res.json(notes);

});



app.post("/notes",
verify,
(req,res)=>{


const {title,content}=req.body;


const note={
id:id++,
title,
content
};


notes.push(note);


res.json(note);


});




app.delete("/notes/:id",
verify,
(req,res)=>{


notes=
notes.filter(
n=>n.id!=req.params.id
);


res.json({
message:"Deleted"
});


});




app.listen(5000,()=>{

console.log("Server Running on port 5000");

});