// ---------- LOGIN ----------
function checkRole(){
let user = JSON.parse(localStorage.getItem("user")||"{}");

if(user.role !== "admin"){
let adminBtn = document.querySelector("button[onclick=\"show('admin')\"]");
if(adminBtn) adminBtn.style.display="none";
}
}
function login(){
fetch("http://localhost:3000/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
username:document.getElementById("u").value,
password:document.getElementById("p").value
})
})
.then(res=>res.json())
.then(user=>{
localStorage.setItem("user", JSON.stringify(user));
window.location="dashboard.html";
});
}

// ---------- PAGE SWITCH ----------
function show(page){
document.querySelectorAll(".page").forEach(p=>p.style.display="none");
document.getElementById(page).style.display="block";

if(page==="history") loadHistory();
if(page==="home") loadTrains();
if(page==="admin") loadTrains();
}

// ---------- SEATS ----------
let selectedSeat = null;

function createSeats(){
let grid = document.getElementById("seatGrid");
if(!grid) return;

grid.innerHTML="";
for(let i=1;i<=12;i++){
let div = document.createElement("div");
div.className="seat";
div.innerText=i;

div.onclick=()=>{
document.querySelectorAll(".seat").forEach(s=>s.classList.remove("selected"));
div.classList.add("selected");
selectedSeat=i;
};

grid.appendChild(div);
}
}

// ---------- BOOK ----------
function pay(){
if(!selectedSeat){
alert("Select seat first");
return;
}

let trainNo = document.getElementById("trainNo").value;

alert("Payment Successful 💳");

fetch("http://localhost:3000/book",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({trainNo})
})
.then(res=>res.text())
.then(data=>{
document.getElementById("result").innerText=data;
loadStats();
});
}

// ---------- HISTORY ----------
function loadHistory(){
fetch("http://localhost:3000/history")
.then(res=>res.json())
.then(data=>{
let container = document.getElementById("historyList");
container.innerHTML="";

data.forEach(b=>{
let div=document.createElement("div");
div.className="historyItem";
div.innerText=`Train: ${b.trainNo} | Status: ${b.status}`;
container.appendChild(div);
});
});
}

// ---------- TRAIN LIST (NEW) ----------
function loadTrains(){
fetch("http://localhost:3000/trains")
.then(res=>res.json())
.then(data=>{

// USER VIEW
let container = document.getElementById("trainList");
if(container){
container.innerHTML="";
data.forEach(t=>{
let div=document.createElement("div");
div.className="card glass";
div.innerHTML=`
<h3>${t.name}</h3>
<p>No: ${t.trainNo}</p>
<p>Seats: ${t.seats}</p>
`;
container.appendChild(div);
});
}

// ADMIN VIEW
let adminContainer = document.getElementById("adminTrainList");
if(adminContainer){
adminContainer.innerHTML="";
data.forEach(t=>{
let div=document.createElement("div");
div.className="card glass";
div.innerHTML=`
<h3>${t.name}</h3>
<p>No: ${t.trainNo}</p>
<p>Seats: ${t.seats}</p>
`;
adminContainer.appendChild(div);
});
}

});
}

// ---------- ADMIN ADD TRAIN (NEW) ----------
function addTrain(){
let trainNo=document.getElementById("trainId").value;
let name=document.getElementById("trainName").value;
let seats=document.getElementById("trainSeats").value;

// 🔹 ADD THIS LINE
let user = JSON.parse(localStorage.getItem("user"));

fetch("http://localhost:3000/addTrain",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({trainNo,name,seats,user})
})
.then(res=>res.text())
.then(msg=>{
document.getElementById("adminMsg").innerText=msg;
loadTrains();
});
}
// ---------- STATS ----------
function loadStats(){
fetch("http://localhost:3000/history")
.then(res=>res.json())
.then(data=>{
document.getElementById("statBookings").innerText=data.length;
let user = JSON.parse(localStorage.getItem("user")||"{}");
if(document.getElementById("statUser")){
document.getElementById("statUser").innerText=user.username||"-";
}
});
}

// INIT
if(document.getElementById("seatGrid")) createSeats();
checkRole();