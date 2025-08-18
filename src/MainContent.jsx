import React from 'react'

function MainContent(props) {
  

  return (
    <div>
        Age de l'utilisateur est : {props.val}
        <br />
        Nom d'utilisateur : {props.user}
        <br />
        Profession : {props.objett.profession}
<br />
{props.comp}
<br />

        {props.userconnection?<span style={{color:"green"}}>Online</span>:<span style={{color:"red"}}>OffLine</span>}
        <ul>
          {props.arr.map((el,i)=>{
            return <li key={i}>{el}</li>
          })}
        </ul>
        <button
            onClick={props.fun}
        >
          Show Alert
        </button>
    </div>
  )
}

export default MainContent