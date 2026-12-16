import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import '../App.css';

const netWorthData = [
  { month: 'Jul', netWorth: 365000 },
  { month: 'Aug', netWorth: 390000 },
  { month: 'Sep', netWorth: 412000 },
  { month: 'Oct', netWorth: 440000 },
  { month: 'Nov', netWorth: 462000 },
  { month: 'Dec', netWorth: 485000 },
];

const incomeExpenseData = [
  { month: 'Jul', income: 60000, expenses: 41000 },
  { month: 'Aug', income: 60000, expenses: 36000 },
  { month: 'Sep', income: 62000, expenses: 40000 },
  { month: 'Oct', income: 62000, expenses: 34000 },
  { month: 'Nov', income: 62000, expenses: 40000 },
  { month: 'Dec', income: 62000, expenses: 38500 },
];

const categoryData = [
  { name: 'Rent', value: 15000 },
  { name: 'Food', value: 9500 },
  { name: 'Transport', value: 3500 },
  { name: 'Bills', value: 4500 },
  { name: 'Shopping', value: 3500 },
  { name: 'Other', value: 2500 },
];

const colors = ['#2e7d32', '#66bb6a', '#ffa726', '#42a5f5', '#ab47bc', '#bdbdbd'];

function Analytics() {
  return (
    <div className="dashboard">
      <h1>Wealth analytics</h1>

      <div className="panel chart-panel">
        <h2>Net worth over time</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={netWorthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="netWorth" stroke="#2e7d32" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="section-row">
        <div className="panel">
          <h2>Income vs expenses</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={incomeExpenseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#2e7d32" />
              <Bar dataKey="expenses" fill="#ef5350" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <h2>This month's spending</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90} label>
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;