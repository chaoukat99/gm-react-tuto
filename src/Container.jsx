import React from 'react'
import MainContent from './MainContent'

function Container() {

     function Local(){
        return <>
        <span style={{color:"orange"}}>This is local component</span>
       <h3>Hello</h3> 
        </>
     }

    let age=20
    
   let  ourUser="Karim";
   let is_connected=false;

   let tableau=["hi","guys"];
   let obj={
    profession:"Web developer"
   }


   function DisplayAlert(){
         alert("Hello guys ");
   }
  return (
    <div>
        <MainContent val={age} user={ourUser} arr={tableau} userconnection={is_connected}  objett={obj}  fun={DisplayAlert}   comp={<Local/>} />
    </div>
  )
}

export default Container