import { Button, Card, CardContent, Input, showToast } from "@/components/UI";
import { useEffect, useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search } from "lucide-react";
import localBooks from "@/data/books";
const Books = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    useEffect(() => {
        setBooks(localBooks);
        setLoading(false);
    }, []);
    const addToCart = (book) => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const item = cart.find((c) => c.id === book.id);
        if (item) {
            item.quantity += 1;
        }
        else {
            cart.push({ id: book.id, title: book.title, price: book.price, image: book.image, quantity: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        showToast("Book added to cart 🛒");
    };
    const filteredBooks = books.filter((book) => {
        const text = search.toLowerCase();
        return (book.title || "").toLowerCase().includes(text) || (book.author || "").toLowerCase().includes(text);
    });
    return (<div className="min-h-screen flex flex-col">
      <Navbar />

      
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            Our{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Book Collection
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover books you’ll love and add them to your cart instantly
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
            <Input className="pl-10" placeholder="Search by title or author..." value={search} onChange={(e) => setSearch(e.target.value)}/>
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="container mx-auto px-4">
          {loading && (<p className="text-center text-muted-foreground">
              Loading books...
            </p>)}

          {!loading && filteredBooks.length === 0 && (<p className="text-center text-muted-foreground">
              No books found
            </p>)}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => (<Card key={book.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"/>
                </div>

                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-semibold">{book.title}</h3>
                  {book.author && <p className="text-sm text-muted-foreground">{book.author}</p>}

                  
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-yellow-500"/>
                    <span className="text-sm text-muted-foreground">
                      4.8
                    </span>
                  </div>

                  
                  <div className="text-lg font-bold">
                    ${Number(book.price).toFixed(2)}
                  </div>

                  
                  <Button className="w-full gap-2" onClick={() => addToCart(book)}>
                    <ShoppingCart className="h-4 w-4"/>
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>))}
          </div>
        </div>
      </section>

      <Footer />
    </div>);
};
export default Books;
