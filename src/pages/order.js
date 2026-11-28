import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShoppingBag } from "lucide-react";
const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchOrders();
    }, []);
    const fetchOrders = () => {
        setOrders(JSON.parse(localStorage.getItem("orders")) || []);
        setLoading(false);
    };
    return (<div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-16 container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-10">
          My{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Orders
          </span>
        </h1>

        {loading && <p>Loading orders...</p>}

        {!loading && orders.length === 0 && (<Card className="text-center p-10">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground"/>
            <p className="mt-4 text-muted-foreground">No orders yet</p>
          </Card>)}

        <div className="space-y-8">
          {orders.map((order) => (<Card key={order.id}>
              <CardHeader>
                <CardTitle>
                  Order #{order.id} — $
                  {order.total.toFixed(2)}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.date).toLocaleDateString()}
                </p>
              </CardHeader>

              <CardContent className="space-y-4">
                {order.items.map((item, i) => (<div key={i} className="flex gap-4 items-center border-b pb-3">
                    <img src={item.image} className="w-16 h-20 object-cover rounded"/>
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>))}
              </CardContent>
            </Card>))}
        </div>
      </main>

      <Footer />
    </div>);
};
export default Orders;
