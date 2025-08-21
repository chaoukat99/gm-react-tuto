import React from 'react'
import {Chart as Ch } from 'react-google-charts';
function Chart() {

// Data for Chart 
const data = [
    ["Task", "Hours per Day"],
    ["Casa", 12],
    ["Rabat", 7],
    ["Marrakech", 5]
   
  ];
  const options = {
    title: "Nb of developers per city ",
    is3D:true
  };

  return (
    <Ch 
      chartType="PieChart"
      data={data}
      options={options}
      width={"100%"}
      height={"400px"}
    />
  )
}

export default Chart