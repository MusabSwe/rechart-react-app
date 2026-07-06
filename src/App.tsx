import LineChartComponent from "./charts/LineChartComponent"

function App() {

  return (
    <div style={{ padding: '0 10px 0 10px' }}>
      <h3>Line Chart</h3>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <LineChartComponent />
      </div>
      <hr />
    </div>
  )
}

export default App
