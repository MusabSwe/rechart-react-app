import { Cell, Label, Pie, PieChart, Tooltip } from "recharts";

const DountChartComponent = () => {
    const chartData = [
        { browser: "chrome", visitors: 275, fill: "purple" },
        { browser: "safari", visitors: 200, fill: "skyblue" },
        { browser: "firefox", visitors: 287, fill: "yellow" },
        { browser: "edge", visitors: 173, fill: "#0000FF" },
        { browser: "other", visitors: 190, fill: "red" },
    ]
    return (
        <div>
            <PieChart
                width={"100%"}
                height={"100%"}
            >
                <Pie
                    data={chartData}
                    dataKey="visitors"
                    nameKey="browser"
                    innerRadius={60}
                    outerRadius={100}
                >
                    <Label value="Browsers" position="center" />
                    <Tooltip />
                </Pie>
            </PieChart>
        </div>
    )
}

export default DountChartComponent;
