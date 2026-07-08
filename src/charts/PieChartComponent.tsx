import { Cell, Pie, PieChart, Tooltip, type PieLabelRenderProps } from "recharts";

const PieChartComponent = () => {

    const data = [
        { name: 'Group A', value: 400 },
        { name: 'Group B', value: 300 },
        { name: 'Group C', value: 300 },
        { name: 'Group D', value: 200 },
        { name: 'Group E', value: 278 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A'];
    // render Customized label for each slice of the pie chart
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div
                    className="custom-tooltip"
                    style={{ backgroundColor: '#fff', padding: '2px', border: '1px solid #ccc' }}
                >
                    <p className="label">
                        {`${payload[0].name} : ${payload[0].value} $`}
                    </p>
                </div>
            );
        }
        return null;
    }
    // render Customized label for each slice of the pie chart
    const renderCustomizedLabel = ({
        cx, // x coordinate of the center of the pie
        cy, // y coordinate of the center of the pie
        midAngle = 0, // middle angle of the slice
        innerRadius, // inner radius of the slice
        outerRadius, // outer radius of the slice
        percent = 0, // percentage of the slice // index of the slice
    }: PieLabelRenderProps) => {
        const RADIAN = Math.PI / 180; // Radian value to convert degrees to radians
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5; // Calculate the radius of the slice
        const x = cx + radius * Math.cos(-midAngle * RADIAN); // Calculate the x coordinate of the label
        const y = cy + radius * Math.sin(-midAngle * RADIAN); // Calculate the y coordinate of the label
        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={'middle'}  // Align the text horizontally based on the position of the label
                dominantBaseline="central" // Align the text vertically centered
            >
                {/*  Display the percentage value of the slice */}
                {`${(percent * 100).toFixed(0)}%`}
            </text >
        )
    }
    return (
        <div>
            <PieChart
                width={600}
                height={300}
            >
                <Pie
                    data={data}
                    dataKey={"value"}
                    label={renderCustomizedLabel}
                    labelLine={false}
                >
                    {data.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                </Pie>
                <Tooltip content={CustomTooltip} />
            </PieChart>
        </div>
    )
}

export default PieChartComponent