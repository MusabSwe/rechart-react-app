import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'

const data = [
  { name: "2017", react: 32, angular: 37, vue: 60 },
  { name: "2018", react: 62, angular: 47, vue: 70 },
  { name: "2019", react: 82, angular: 57, vue: 80 },
  { name: "2020", react: 92, angular: 67, vue: 90 },
  { name: "2021", react: 102, angular: 77, vue: 100 },
  { name: "2022", react: 112, angular: 87, vue: 110 },
  { name: "2023", react: 122, angular: 97, vue: 120 },
  { name: "2024", react: 132, angular: 107, vue: 130 }
];
const LineChartComponent = () => {
  return (
    <div>
      <LineChart
        width={600}
        height={300}
        data={data}
      >
        <Line
          type={'monotone'} // type of line, 'monotone' creates a smooth curve
          dataKey={'react'} // key in the data to be plotted
          stroke='#2196F3' // color of the line
          strokeWidth={3} // width of the line
        />
        <Line
          type={'monotone'}
          dataKey={'angular'}
          stroke='#FF5722'
          strokeWidth={3}
        />
        <Line
          type={'monotone'}
          dataKey={'vue'}
          stroke='#4CAF50'
          strokeWidth={3}
        />
        {/* used to display grid lines */}
        <CartesianGrid
          strokeDasharray={"3 3"} // creates a dashed line effect, where "3 3" means 3 pixels of line followed by 3 pixels of space
        />
        {/* used to display x-axis */}
        <XAxis dataKey={"name"} />
        {/* used to display y-axis */}
        <YAxis />
        {/* used to display tooltip */}
        <Tooltip />
        <Legend />
      </LineChart>
    </div>
  )
}

export default LineChartComponent