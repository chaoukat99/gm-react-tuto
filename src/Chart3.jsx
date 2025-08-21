
import React from 'react'
import Chart from 'react-google-charts';
function Chart3() {
const data = [
  ["day", "a", "b", "c", "d"],
  ["Mon", 20, 28, 38, 45],
  ["Tue", 31, 38, 55, 66],
  ["Wed", 50, 55, 77, 80],
  ["Thu", 50, 77, 66, 77],
  ["Fri", 15, 66, 22, 68],
];

const options = {
  legend: "none",
};
  return (
    <div id='guide-chart'>

        <Chart
        
         chartType="CandlestickChart"
         width="400px"
         height="500px"
         data={data}
         options={options}
       />
    </div>
  )
}

export default Chart3