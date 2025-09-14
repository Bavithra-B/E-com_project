import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Eye,
  Download,
  Filter,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 749.98,
    trackingNumber: 'TRK123456789',
    items: [
      {
        id: 1,
        name: 'Premium Wireless Headphones',
        quantity: 1,
        price: 299.99,
        image: '/api/placeholder/80/80'
      },
      {
        id: 2,
        name: 'Ergonomic Office Chair',
        quantity: 1,
        price: 449.99,
        image: '/api/placeholder/80/80'
      }
    ]
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-12',
    status: 'shipped',
    total: 224.98,
    trackingNumber: 'TRK987654321',
    estimatedDelivery: '2024-01-20',
    items: [
      {
        id: 3,
        name: 'Smart Fitness Tracker',
        quantity: 1,
        price: 199.99,
        image: '/api/placeholder/80/80'
      },
      {
        id: 4,
        name: 'Organic Coffee Blend',
        quantity: 1,
        price: 24.99,
        image: '/api/placeholder/80/80'
      }
    ]
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-10',
    status: 'processing',
    total: 129.98,
    items: [
      {
        id: 5,
        name: 'Minimalist Desk Lamp',
        quantity: 1,
        price: 89.99,
        image: '/api/placeholder/80/80'
      },
      {
        id: 6,
        name: 'Wireless Charging Pad',
        quantity: 1,
        price: 39.99,
        image: '/api/placeholder/80/80'
      }
    ]
  },
  {
    id: 'ORD-2024-004',
    date: '2024-01-08',
    status: 'cancelled',
    total: 299.99,
    items: [
      {
        id: 1,
        name: 'Premium Wireless Headphones',
        quantity: 1,
        price: 299.99,
        image: '/api/placeholder/80/80'
      }
    ]
  }
];

const statusConfig = {
  pending: { icon: Package, color: 'bg-warning text-warning-foreground', label: 'Pending' },
  processing: { icon: Package, color: 'bg-primary text-primary-foreground', label: 'Processing' },
  shipped: { icon: Truck, color: 'bg-accent text-accent-foreground', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'bg-success text-success-foreground', label: 'Delivered' },
  cancelled: { icon: XCircle, color: 'bg-destructive text-destructive-foreground', label: 'Cancelled' },
};

export const OrderHistory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const OrderCard = ({ order }: { order: Order }) => {
    const statusInfo = statusConfig[order.status];
    const StatusIcon = statusInfo.icon;

    return (
      <Card className="bg-gradient-card border shadow-card hover:shadow-card-hover transition-smooth">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-lg">{order.id}</h3>
              <p className="text-sm text-muted-foreground">
                Ordered on {new Date(order.date).toLocaleDateString()}
              </p>
            </div>
            <Badge className={statusInfo.color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {statusInfo.label}
            </Badge>
          </div>

          <div className="space-y-3 mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-sm">${item.price}</p>
              </div>
            ))}
          </div>

          <Separator className="mb-4" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedOrder(order)}
              >
                <Eye className="w-4 h-4 mr-2" />
                Details
              </Button>
              {order.status !== 'cancelled' && (
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Invoice
                </Button>
              )}
            </div>
          </div>

          {order.trackingNumber && order.status === 'shipped' && (
            <div className="mt-4 p-3 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm font-medium text-accent-foreground mb-1">
                Tracking: {order.trackingNumber}
              </p>
              {order.estimatedDelivery && (
                <p className="text-xs text-muted-foreground">
                  Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Order History</h2>
          <p className="text-muted-foreground">{filteredOrders.length} orders found</p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="bg-gradient-card border shadow-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search orders or products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
                />
              </div>
            </div>
            
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
              >
                <option value="all">All Orders</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No orders found</h3>
          <p className="text-muted-foreground">
            No orders match your current search criteria.
          </p>
        </div>
      )}

      {/* Order Detail Modal - Simple inline display for now */}
      {selectedOrder && (
        <Card className="bg-gradient-card border shadow-card-hover fixed inset-4 z-50 overflow-auto">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle>Order Details - {selectedOrder.id}</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Order Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Order ID:</span> {selectedOrder.id}</p>
                    <p><span className="font-medium">Date:</span> {new Date(selectedOrder.date).toLocaleDateString()}</p>
                    <p><span className="font-medium">Status:</span> {statusConfig[selectedOrder.status].label}</p>
                    {selectedOrder.trackingNumber && (
                      <p><span className="font-medium">Tracking:</span> {selectedOrder.trackingNumber}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Order Total</h4>
                  <p className="text-2xl font-bold">${selectedOrder.total.toFixed(2)}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">Items Ordered</h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-secondary/20 rounded-lg">
                      <div className="w-16 h-16 bg-secondary rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};