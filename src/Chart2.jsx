import React from 'react'
import { Chart } from "react-google-charts";

function Chart2() {
    const data = [
  ["Year", "Sales", "Expenses"],
  ["2013", 1000, 400],
  ["2014", 1170, 460],
  ["2015", 660, 1120],
  ["2016", 1030, 540],
  ["2025",300,600]
];


const options = {
  chart: {
    title: "Company Performance",
    subtitle: "Sales and Expenses over the Years",
  },
};


  return (
       <Chart
      chartType="Line"
      width="500px"
      height="400px"
      data={data}
      options={options}
    />

  )
}

export default Chart2