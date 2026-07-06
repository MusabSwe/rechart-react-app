import { Cell, Pie, PieChart, Tooltip } from "recharts";

const PieChartComponent = () => {

    const data = [
        { name: 'Group A', value: 400 },
        { name: 'Group B', value: 300 },
        { name: 'Group C', value: 300 },
        { name: 'Group D', value: 200 },
        { name: 'Group E', value: 278 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A'];
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div
                    className="custom-tooltip"
                    style={{backgroundColor:'#fff', padding: '2px', border: '1px solid #ccc'}}
                >
                    <p className="label">
                        {`${payload[0].name} : ${payload[0].value} $`}
                    </p>
                </div>
            );
        }
        return null;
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
                    label
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                </Pie>
                <Tooltip content={CustomTooltip} />
            </PieChart>
        </div>
    )
}

export default PieChartComponent