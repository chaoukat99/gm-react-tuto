import React from "react"
import Tableau from "./Tableau"
import Button from "./Button"
import Card from "./Card"
import Menu from "./Menu"
import { useState } from "react"
import Chart from "./Chart"
import Chart2 from "./Chart2"
import Chart3 from "./Chart3"

import { driver } from "driver.js"
import "driver.js/dist/driver.css"
import "./css/driver.css";
import C1 from "./components/C1"
import C2 from "./components/C2"
import C3 from "./components/C3"
import Mycontext from "./Mycontext"
import AuthContext from "./AuthContext"
import Welcome from "./Welcome"

import FruitsContext from "./FruitsContext"
import Fruit from "./Fruit"
import Mui from "./Mui"

function App() {

// let schoolName="Gomycode";

// Create State variable 

let [schoolname,setSchoolName]=useState("Gomycode");


let [user,setUser]=useState("karim");


// let [email,setEmail]=useState("email@gmail.com")


let [count,setCount]=useState(0);

const users=["hassan","karim","salim","sara","bouchra","amine"]

const [display,setDisplay]=useState("none");


let [nom,setNom]=useState("");
let [age,setAge]=useState("");
let [email,setEmail]=useState("");

let [password,setPassword]=useState("");
let [msg,setMsg]=useState("");


function CheckLogin(inputUser,inputPass){
  if(inputUser=="salim@test.com" && inputPass=="test123"){
   
    // console.log(inputUser=="salim@test.com" && inputPass=="test123")
    setMsg("Bienvenue "+inputUser)
  }else{
    setMsg("Invalid Credentials");
    // console.log(inputUser=="salim@test.com" && inputPass=="test123")
    //  console.log(inputUser)
    // console.log(inputPass)

  }
}



function StartTuto(){
 if(localStorage.getItem("first-visit")==null){
   const driverObj = driver({
  showProgress: true,
  steps: [
    { element: '#guide-home', popover: { title: 'Home link', description: 'this section present the entire activity of the web app .', side: "left", align: 'start' }},
    { element: '#guide-shop', popover: { title: 'Shop link', description: 'this section present the shop of the web app .', side: "left", align: 'start' }},
   
    { element: '#guide-chart', popover: { title: 'Chart Section', description: 'this section present statistics .', side: "left", align: 'start' }},
    { element: '#main-title', popover: { title: 'Titre Important', description: 'this is the main title of the page  .', side: "left", align: 'start' }},
   
    { popover: { title: 'Happy Coding', description: 'And that is all, go ahead and start adding tours to your applications.' } }
  ]
});

driverObj.drive();


localStorage.setItem("first-visit",false);
localStorage.setItem("email",btoa("salim@gmail.com"));

 }else{
  alert("Impossible de revoir le tuto it's not the first time ")
 }


}

const userConnected={
  name:"Hassan",
  email:"hassan@gmail.com",
  password:"hassan123"
}

  return (
    
      
<>
   {/* <Menu/>
     <h1 className="cls"   
     style={{color:"red",backgroundColor:"black"}}
     >Hello {schoolName} </h1>
     <Card/> */}
     {/* <div className="cls"></div>
     <h1>Hello this is State  {schoolname}</h1>
     <h2>Bonsoir : {user}</h2>

     <h3>Counter : {count}  {schoolname}</h3>
     <span
     
     onClick={()=>{
      setEmail("example@yahoo.com")
     }}
     >{email}</span>
     <br /> */}
     {/* <button
     onClick={()=>{
      setCount(count+1)
     }}
     
     >
      Incrémenter ++
     </button>
     <button
     
      onClick={()=>{
      setCount(count-1)
     }}
     
     >
      Décrementer --
     </button>
     <br />
     <button
  onClick={()=>{
    setSchoolName("UMP6")
    
  }}
     
     >Change schoolname
     </button>
     <button
  onClick={()=>{
    setUser(users[Math.floor(Math.random()*users.length)])
  }}
     
     >Change to next user
     </button> */}


     {/* <div className="cls" style={{display:display}}>
      hello this my message
     </div>
     <button
      onClick={()=>{
        setDisplay("block");
      }}
     
     >
      Afficher L'alerte 
     </button> */}
     {/* <input type="text" name="" id="" value={nom} placeholder="saisir votre username"   onChange={(ev)=>setNom(ev.target.value)}      />
     <br />
     <input type="password" name="" value={password} placeholder="Saisir votre mot de passe " onChange={(ev)=>setPassword(ev.target.value)}  id="" />
     <br>
     </br>

     <button 
     onClick={()=>CheckLogin(nom,password)}
     >Se connecter</button>
     <h3>{msg}</h3> */}
     {/* <input type="number" name="" value={age}   onChange={(event)=>setAge(event.target.value)} id="" />
     <br>
     </br>
     <input type="text" name="" value={email} onChange={(event)=>setEmail(event.target.value)}  id="" /> */}
     {/* <button
     
     onClick={()=>{
      alert("Valeur Récupérer : "+nom+"\nage : "+age+"\nemail :"+email)
     }}
     
     >Click to display the value </button>
     {/* <button */}
     {/* onClick={()=>{
      setNom("")
      setAge("")
      setEmail("")
     }}
     
     >Vider les champs</button> */} 

{/* <Chart/>
<hr/>
<Chart2/> */}
{/*
<Menu/>
<h1 className="text-center"
 id="main-title">Hello this is Main title </h1>

<hr />
<Chart3/>
<br/>
<button onClick={StartTuto}>Start Tuto</button>
*/}

{/* <Mycontext.Provider value={"Salim"}>
     <C1/>
  <C2/>
     <C3/>
   
</Mycontext.Provider> */}

<Menu/>
{/* <AuthContext.Provider value={userConnected}>
  
      <Welcome/>
      

</AuthContext.Provider> */}



{/* <FruitsContext.Provider value={["orange","banana"]}>
       <Fruit/>
</FruitsContext.Provider> */}


<Mui/>


</>
   
 
  )
}

export default App
