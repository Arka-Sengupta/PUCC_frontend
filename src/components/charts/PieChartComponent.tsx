import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type ChartData = {
  name: string;
  value: number;
};

type PieChartProps = {
  title: string;
  data: ChartData[];
};

const COLORS = [
  "#0088FE",
  "#46cd4f",
  "#FFBB28",
  "#FF8042",
];

const PieChartComponent = ({
  title,
  data,
}: PieChartProps) => {
  return (
    <div className="chart-card">

      <h5 className="chart-title">
        {title}
      </h5>

      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default PieChartComponent;