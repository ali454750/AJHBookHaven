import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Textarea, showToast } from "@/components/UI";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        showToast("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setIsSubmitting(false);
    };
    const contactInfo = [
        {
            icon: Mail,
            title: "Email",
            content: "info@bookhaven.com",
            link: "mailto:info@bookhaven.com",
        },
        {
            icon: Phone,
            title: "Phone",
            content: "+961 76 666 888",
            link: "tel:+96176666888",
        },
        {
            icon: MapPin,
            title: "Address",
            content: "Beirut, Lebanon",
            link: "#",
        },
    ];
    return (<div className="min-h-screen flex flex-col">
      <Navbar />

      
      <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold">
              Get in{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (<Card key={index} className="border-border/50 hover:shadow-lg transition-all">
                  <CardContent className="p-6 space-y-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                      <info.icon className="h-6 w-6 text-white"/>
                    </div>
                    <h3 className="font-semibold text-lg">{info.title}</h3>
                    <a href={info.link} className="text-muted-foreground hover:text-primary transition-colors block">
                      {info.content}
                    </a>
                  </CardContent>
                </Card>))}
            </div>

            
            <div className="lg:col-span-2">
              <Card className="border-border/50 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required/>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={handleChange} required/>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" name="subject" placeholder="How can we help?" value={formData.subject} onChange={handleChange} required/>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" name="message" placeholder="Tell us more about your inquiry..." value={formData.message} onChange={handleChange} rows={6} required/>
                    </div>

                    <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-0">
        <div className="container mx-auto px-4">
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-muted flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 mx-auto text-muted-foreground"/>
              <p className="text-muted-foreground">Map placeholder</p>
            </div>
          </div>
        </div>
      </section>

      <div className="py-20"/>

      <Footer />
    </div>);
};
export default Contact;
