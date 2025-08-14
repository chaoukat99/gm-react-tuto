import React from 'react'
import "./test.css"
import Swal from 'sweetalert2';
import Test from './Test';
function JSX() {
    let note=5;
    let message="Hello guys "


    




 
    // UPPERCASE
    // lowercase
    // camelCase   
   function DisplayAlert() {
    
    Swal.fire({
  title: "The Internet?",
  text: "That thing is still around?",
  icon: "question"
});

   }

  return (
   <>
      <div className="cls">Decison : {note>=10?"Admis":"Non Admis"} </div>
      <button className='btn btn-primary' onFocus={DisplayAlert}  >Click to see the  message</button>
      <Test/>
   </>
  )
}

export default JSX



/*

il faut créer 3 components 
-Decision component qui contient le message Vous etes : ...
-Adulte component qui continet un h2 en vert
-Mineur  component qui continet un h2 en rouge 


*/