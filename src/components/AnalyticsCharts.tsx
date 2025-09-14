import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface Metric {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
}

const metrics: Metric[] = [
  {
    title: 'Total Revenue',
    value: '$45,231',
    change: 12.5,
    icon: DollarSign,
  },
  {
    title: 'Orders',
    value: '1,234',
    change: 8.2,
    icon: ShoppingCart,
  },
  {
    title: 'Customers',
    value: '856',
    change: -2.4,
    icon: Users,
  },
  {
    title: 'Products Sold',
    value: '2,847',
    change: 15.3,
    icon: Package,
  },
];

const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Revenue',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      borderColor: 'hsl(236, 62%, 52%)',
      backgroundColor: 'hsla(236, 62%, 52%, 0.1)',
      tension: 0.4,
    },
  ],
};

const ordersData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Orders',
      data: [45, 52, 38, 64, 58, 72, 49],
      backgroundColor: 'hsla(180, 62%, 52%, 0.8)',
      borderColor: 'hsl(180, 62%, 52%)',
      borderWidth: 1,
    },
  ],
};

const categoryData = {
  labels: ['Electronics', 'Furniture', 'Food', 'Home', 'Clothing'],
  datasets: [
    {
      data: [35, 25, 15, 15, 10],
      backgroundColor: [
        'hsl(236, 62%, 52%)',
        'hsl(180, 62%, 52%)',
        'hsl(142, 76%, 36%)',
        'hsl(38, 92%, 50%)',
        'hsl(0, 84%, 60%)',
      ],
      borderWidth: 0,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        padding: 20,
        usePointStyle: true,
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
    },
    y: {
      grid: {
        color: 'hsl(215, 25%, 90%)',
      },
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        padding: 20,
        usePointStyle: true,
      },
    },
  },
  cutout: '70%',
};

export const AnalyticsCharts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Analytics Dashboard</h2>
        <p className="text-muted-foreground">Overview of your store's performance</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const isPositive = metric.change >= 0;
          
          return (
            <Card key={metric.title} className="bg-gradient-card border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-gradient-secondary rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <Badge
                    variant={isPositive ? "default" : "destructive"}
                    className="flex items-center gap-1"
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {Math.abs(metric.change)}%
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{metric.title}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="bg-gradient-card border shadow-card">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <Line data={revenueData} options={chartOptions} />
            </div>
          </CardContent>
        </Card>

        {/* Orders Chart */}
        <Card className="bg-gradient-card border shadow-card">
          <CardHeader>
            <CardTitle>Weekly Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <Bar data={ordersData} options={chartOptions} />
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card className="bg-gradient-card border shadow-card">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <Doughnut data={categoryData} options={doughnutOptions} />
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="bg-gradient-card border shadow-card">
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Premium Wireless Headphones', sales: 847, revenue: '$253,153' },
                { name: 'Ergonomic Office Chair', sales: 623, revenue: '$280,327' },
                { name: 'Smart Fitness Tracker', sales: 456, revenue: '$91,144' },
                { name: 'Organic Coffee Blend', sales: 389, revenue: '$9,723' },
                { name: 'Minimalist Desk Lamp', sales: 234, revenue: '$21,057' },
              ].map((product, index) => (
                <div key={product.name} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{product.revenue}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};