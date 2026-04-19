const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.static("../frontend"));


let users = [
  {username:"admin",password:"123",role:"admin"},
  {username:"user",password:"123",role:"user"}
];

// ✅ NEW: Train data
let trains = [
  {trainNo:101,name:"Rajdhani",seats:2},
  {trainNo:102,name:"Shatabdi",seats:1}
];

let bookings = [];

// LOGIN
app.post("/login",(req,res)=>{
  let {username,password} = req.body;

  let user = users.find(u => u.username==username && u.password==password);

  if(user) res.json(user);
  else res.status(401).send("Invalid");
});

// ✅ NEW: GET ALL TRAINS
app.get("/trains",(req,res)=>{
  res.json(trains);
});

// ✅ NEW: ADD TRAIN (ADMIN)
app.post("/addTrain",(req,res)=>{
  let user = req.body.user;

  if(!user || user.role !== "admin"){
    res.status(403).send("Unauthorized");
    return;
  }  let {trainNo,name,seats} = req.body;

  // check duplicate
  let exists = trains.find(t => t.trainNo == trainNo);

  if(exists){
    res.send("Train already exists");
    return;
  }

  trains.push({
    trainNo: Number(trainNo),
    name,
    seats: Number(seats)
  });

  res.send("Train Added Successfully");
});

// BOOK
app.post("/book",(req,res)=>{
  let trainNo = req.body.trainNo;

  // ✅ NEW: validate train exists
  let train = trains.find(t => t.trainNo == trainNo);

  if(!train){
    res.send("TRAIN NOT FOUND");
    return;
  }

 let result = Math.random() > 0.5 ? "BOOKED" : "WAITING";

  bookings.push({
    trainNo,
    status: result
  });

  res.send(result);
});
// HISTORY
app.get("/history",(req,res)=>{
  res.json(bookings);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
  console.log("Server running on port " + PORT);
});