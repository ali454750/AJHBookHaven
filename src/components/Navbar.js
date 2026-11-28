import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/UI";
import { Menu, X, Activity } from "lucide-react";
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/books", label: "Books" },
        { path: "/about", label: "About" },
        { path: "/features", label: "Features" },
        { path: "/contact", label: "Contact" },
        { path: "/order", label: "Orders" },
        { path: "/cart", label: "Cart" },
    ];
    const authLinks = [];
    return (<nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="rounded-lg bg-gradient-to-r from-primary to-secondary p-2 group-hover:shadow-lg transition-all">
              <Activity className="h-6 w-6 text-white"/>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              BookHaven
            </span>
          </Link>

          
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (<Link key={link.path} to={link.path}>
                <Button variant={isActive(link.path) ? "secondary" : "ghost"} className="font-medium">
                  {link.label}
                </Button>
              </Link>))}
          </div>

          
          <div className="hidden md:flex items-center gap-2">
            {authLinks.map((link) => (<Link key={link.path} to={link.path}>
                <Button variant={isActive(link.path) ? "default" : "outline"} size="sm">
                  {link.label}
                </Button>
              </Link>))}
          </div>

          
          <button className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6"/> : <Menu className="h-6 w-6"/>}
          </button>
        </div>

        
        {isOpen && (<div className="md:hidden py-4 space-y-2 border-t border-border/40">
            {navLinks.map((link) => (<Link key={link.path} to={link.path} onClick={() => setIsOpen(false)}>
                <Button variant={isActive(link.path) ? "secondary" : "ghost"} className="w-full justify-start font-medium">
                  {link.label}
                </Button>
              </Link>))}
            <div className="pt-4 space-y-2 border-t border-border/40">
              {authLinks.map((link) => (<Link key={link.path} to={link.path} onClick={() => setIsOpen(false)}>
                  <Button variant={isActive(link.path) ? "default" : "outline"} className="w-full">
                    {link.label}
                  </Button>
                </Link>))}
            </div>
          </div>)}
      </div>
    </nav>);
};
export default Navbar;
