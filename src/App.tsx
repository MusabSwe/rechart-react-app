import BarChartComponent from "./charts/BarChartComponent";
import LineChartComponent from "./charts/LineChartComponent"
import PieChartComponent from "./charts/PieChartComponent"
import DountChartComponent from "./DountChartComponent";

interface ISectionProps {
  title: string;
  children: React.ReactNode;
}
function App() {

  const Section = ({ title, children }: ISectionProps) => (
    <>
      <h3>{title}</h3>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        {children}
      </div>
      <hr />
    </>
  )
  return (
    // for modern samples visit https://ui.shadcn.com/charts/pie#charts
    <div style={{ padding: '0 10px 0 10px' }}>
      <Section title="Line Chart">
        <LineChartComponent />
      </Section>
      <Section title="Pie Chart">
        <PieChartComponent />
      </Section>
      <Section title="Bar Chart">
        <BarChartComponent />
      </Section>
      <Section title="Dount Chart">
        <DountChartComponent />
      </Section>
    </div>
  )
}

export default App
