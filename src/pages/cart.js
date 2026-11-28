import { Button, Card, CardContent, showToast } from "@/components/UI";
import { useEffect, useState } from "react";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchCart();
    }, []);
    const saveCart = (items) => {
        localStorage.setItem("cart", JSON.stringify(items));
        setCartItems(items);
    };
    const fetchCart = () => {
        setCartItems(JSON.parse(localStorage.getItem("cart")) || []);
        setLoading(false);
    };
    const updateQty = (id, change) => {
        const items = cartItems.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item);
        saveCart(items);
    };
    const removeItem = (id) => {
        saveCart(cartItems.filter((item) => item.id !== id));
        showToast("Item removed");
    };
    const checkout = () => {
        const orders = JSON.parse(localStorage.getItem("orders")) || [];
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        orders.unshift({ id: orders.length + 1, total, date: new Date().toISOString(), items: cartItems });
        localStorage.setItem("orders", JSON.stringify(orders));
        saveCart([]);
        showToast("Order placed successfully 🎉");
        navigate("/order");
    };
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return (<div className="min-h-screen flex flex-col">
      <Navbar />

      
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            Your{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Cart
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Review your selected books before checkout
          </p>
        </div>
      </section>

      
      <section className="py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            {loading && (<p className="text-center text-muted-foreground">
                Loading cart...
              </p>)}

            {!loading && cartItems.length === 0 && (<Card className="text-center p-10">
                <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground"/>
                <p className="mt-4 text-muted-foreground">
                  Your cart is empty
                </p>
              </Card>)}

            {cartItems.map((item) => (<Card key={item.id}>
                <CardContent className="p-6 flex gap-6 items-center">
                  <img src={`${item.image}`} alt={item.title} className="w-24 h-32 object-cover rounded-lg"/>

                  <div className="flex-1 space-y-2">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <div className="flex items-center gap-3">
                      <Button size="icon" variant="outline" onClick={() => updateQty(item.id, -1)}>
                        <Minus className="h-4 w-4"/>
                      </Button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <Button size="icon" variant="outline" onClick={() => updateQty(item.id, 1)}>
                        <Plus className="h-4 w-4"/>
                      </Button>
                    </div>
                  </div>

                  <div className="text-right space-y-3">
                    <div className="font-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <Button variant="destructive" size="icon" onClick={() => removeItem(item.id)}>
                      <Trash2 className="h-4 w-4"/>
                    </Button>
                  </div>
                </CardContent>
              </Card>))}
          </div>

          
          <Card className="h-fit sticky top-24">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-xl font-semibold">Order Summary</h3>

              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <Button className="w-full text-lg" disabled={cartItems.length === 0} onClick={checkout}>
                Proceed to Checkout
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>);
};
export default Cart;
