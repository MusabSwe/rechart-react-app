import LineChartComponent from "./charts/LineChartComponent"
import PieChartComponent from "./charts/PieChartComponent"

function App() {

  return (
    <div style={{ padding: '0 10px 0 10px' }}>
      <h3>Line Chart</h3>
      <div style={{display: 'flex', justifyContent: 'center',marginBottom:'20px'}}>
        <LineChartComponent />
      </div>
      <hr />
      <h3>Pie Chart</h3>
      <div style={{display: 'flex', justifyContent: 'center',marginBottom:'20px'}}>
        <PieChartComponent />
      </div>
      <hr />
    </div>
  )
}

export default App
