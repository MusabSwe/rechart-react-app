import { Bar, BarChart, Rectangle, Tooltip, XAxis, YAxis } from "recharts"

const BarChartComponent = () => {
    const date = [
        { name: "2017", views: 4000, subs: 300 },
        { name: "2018", views: 3000, subs: 200 },
        { name: "2019", views: 2000, subs: 270 },
        { name: "2020", views: 2780, subs: 180 },
        { name: "2021", views: 1890, subs: 230 },
        { name: "2022", views: 2390, subs: 340 },
        { name: "2023", views: 3490, subs: 440 },
        { name: "2024", views: 3490, subs: 449 },
    ]

    return (
        <div>
            <BarChart
                width={600}
                height={300}
                data={date}
            >
                <Bar dataKey="views" fill="#2196f3" activeBar={<Rectangle fill="#1976d2" />} />
                <Bar dataKey="subs" fill="#f50057" activeBar={<Rectangle fill="#d32f2f" />} />
                <XAxis dataKey={'name'} />
                <YAxis />
                <Tooltip cursor={{fill:'transparent'}} />
            </BarChart>
        </div>
    )
}

export default BarChartComponent