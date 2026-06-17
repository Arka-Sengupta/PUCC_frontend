import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type ChartData = {
  name: string;
  value: number;
};

type BarChartProps = {
  title: string;
  data: ChartData[];
};

const BarChartComponent = ({
  title,
  data,
}: BarChartProps) => {
  return (
    <div className="chart-card">

      <h5 className="chart-title">
        {title}
      </h5>

      <div style={{ width: "100%", height: 320 }}>

        <ResponsiveContainer>

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#4e9c95"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default BarChartComponent;