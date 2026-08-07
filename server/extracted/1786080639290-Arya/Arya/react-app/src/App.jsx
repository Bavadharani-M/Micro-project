import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Menu, X, Shield, Wrench, 
  Snowflake, Flame, Fan, Settings, CheckCircle, Zap, 
  Star, Quote, Facebook, Instagram, Linkedin 
} from 'lucide-react';

// ==========================================
// Reusable UI Components (Inline Replacements)
// ==========================================

const Button = React.forwardRef(({ className = '', variant = 'default', size = 'default', ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
    ghost: "hover:bg-gray-100 hover:text-gray-900"
  };
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10"
  };
  
  return (
    <button
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
});
Button.displayName = "Button";

const Card = ({ className = '', ...props }) => (
  <div className={`rounded-lg border bg-white text-gray-950 shadow-sm ${className}`} {...props} />
);

const CardHeader = ({ className = '', ...props }) => (
  <div className={`flex flex-col space-y-1.5 p-6 ${className}`} {...props} />
);

const CardTitle = ({ className = '', ...props }) => (
  <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`} {...props} />
);

const CardDescription = ({ className = '', ...props }) => (
  <p className={`text-sm text-gray-500 ${className}`} {...props} />
);

const CardContent = ({ className = '', ...props }) => (
  <div className={`p-6 pt-0 ${className}`} {...props} />
);

const Input = React.forwardRef(({ className = '', type, ...props }, ref) => (
  <input
    type={type}
    className={`flex h-10 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

const Textarea = React.forwardRef(({ className = '', ...props }, ref) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

const Label = React.forwardRef(({ className = '', ...props }, ref) => (
  <label
    ref={ref}
    className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
    {...props}
  />
));
Label.displayName = "Label";

const Separator = ({ className = '' }) => (
  <div className={`h-[1px] w-full bg-gray-200 ${className}`} />
);

// ==========================================
// App Sections
// ==========================================

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

export function ImageWithFallback(props) {
  const [didError, setDidError] = useState(false);
  const handleError = () => setDidError(true);
  const { src, alt, style, className, ...rest } = props;

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={src} />
      </div>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="text-2xl font-bold">
              <span className="text-gray-900">AMSUNO</span>
              <span className="text-blue-600 ml-2">HVAC</span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-gray-900 font-medium">
              <Phone className="h-4 w-4 mr-2 text-blue-600" />
              <span>08064206913</span>
            </div>
            <Button>Get Quote</Button>
          </div>

          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t pt-4">
            <nav className="flex flex-col space-y-4">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
              <div className="flex items-center text-gray-900 font-medium pt-2">
                <Phone className="h-4 w-4 mr-2 text-blue-600" />
                <span>08064206913</span>
              </div>
              <Button className="w-fit">Get Quote</Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-50 to-blue-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Professional HVAC Services in <span className="text-blue-600">Abuja</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Keep your home and business comfortable year-round with our expert heating, ventilation, and air conditioning services. Licensed, insured, and trusted by Abuja residents.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a href="#contact">
                <Button size="lg" className="w-full sm:w-auto">Schedule Service</Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white">
                  Emergency Service
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Licensed & Insured</p>
              </div>
              <div className="text-center">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">24/7 Emergency</p>
              </div>
              <div className="text-center">
                <Wrench className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-700">Expert Technicians</p>
              </div>
            </div>
          </div>

          <div className="lg:text-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="HVAC technician working on air conditioning unit"
              className="rounded-xl shadow-2xl w-full h-auto object-cover max-h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const servicesList = [
  {
    icon: Snowflake,
    title: "Air Conditioning",
    description: "Installation, repair, and maintenance of residential and commercial AC systems.",
    features: ["Central AC Installation", "AC Repair & Troubleshooting", "Preventive Maintenance", "Energy Efficiency Upgrades"]
  },
  {
    icon: Flame,
    title: "Heating Services",
    description: "Complete heating solutions to keep your space warm and comfortable.",
    features: ["Furnace Installation", "Heat Pump Services", "Boiler Repair", "Heating System Maintenance"]
  },
  {
    icon: Fan,
    title: "Ventilation",
    description: "Improve your indoor air quality with proper ventilation systems.",
    features: ["Ductwork Installation", "Air Duct Cleaning", "Ventilation Design", "Indoor Air Quality Testing"]
  },
  {
    icon: Settings,
    title: "System Maintenance",
    description: "Regular maintenance to keep your HVAC system running efficiently.",
    features: ["Seasonal Tune-ups", "Filter Replacement", "System Inspection", "Performance Optimization"]
  },
  {
    icon: Zap,
    title: "Emergency Repair",
    description: "24/7 emergency HVAC repair services when you need them most.",
    features: ["24/7 Availability", "Rapid Response", "Same-Day Service", "Emergency Diagnostics"]
  },
  {
    icon: CheckCircle,
    title: "New Installations",
    description: "Complete HVAC system design and installation for new construction.",
    features: ["System Design", "Equipment Selection", "Professional Installation", "Warranty Support"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our HVAC Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From installation to maintenance, we provide comprehensive HVAC solutions for homes and businesses across Abuja.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow duration-300 border-gray-100">
              <CardHeader>
                <service.icon className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact">
                  <Button variant="outline" className="w-full mt-8">
                    Learn More
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonialsData = [
  {
    name: "Adebayo Johnson",
    location: "Maitama, Abuja",
    rating: 5,
    text: "AMSUNO HVAC installed our new central air system last month. The team was professional, punctual, and the installation was flawless. Our home has never been more comfortable!"
  },
  {
    name: "Fatima Hassan",
    location: "Wuse II, Abuja",
    rating: 5,
    text: "When our AC broke down during the peak of dry season, AMSUNO HVAC came to our rescue within hours. Excellent emergency service and very reasonable pricing."
  },
  {
    name: "Michael Okafor",
    location: "Garki, Abuja",
    rating: 5,
    text: "I've been using AMSUNO HVAC for maintenance on our office building for 3 years. They're reliable, knowledgeable, and always deliver quality service. Highly recommended!"
  },
  {
    name: "Sarah Ibrahim",
    location: "Asokoro, Abuja",
    rating: 5,
    text: "The technicians were courteous and explained everything they were doing. The repair was completed quickly and our system is running better than ever. Great customer service!"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers across Abuja have to say about our HVAC services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow border-none">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Quote className="h-10 w-10 text-blue-100 mr-4" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star key={starIndex} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-6 text-lg italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, integrate email service here.
    alert("Thank you for your message! We'll get back to you soon.");
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to improve your comfort? Contact us today for a free consultation and quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-none bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Phone className="h-5 w-5 text-blue-600 mr-3" />
                  Phone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900 font-medium">08064206913</p>
                <p className="text-sm text-gray-600 mt-1">24/7 Emergency Line</p>
              </CardContent>
            </Card>

            <Card className="border-none bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Mail className="h-5 w-5 text-blue-600 mr-3" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900 font-medium">info@amsunohvac.com</p>
                <p className="text-sm text-gray-600 mt-1">We'll respond within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="border-none bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <MapPin className="h-5 w-5 text-blue-600 mr-3" />
                  Service Area
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900 font-medium">107 Gbagalape, Abuja 900103</p>
                <p className="text-sm text-gray-600 mt-1">Federal Capital Territory</p>
              </CardContent>
            </Card>

            <Card className="border-none bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="h-5 w-5 text-blue-600 mr-3" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-gray-700 text-sm">
                  <p className="flex justify-between"><span>Mon - Fri:</span> <span>8:00 AM - 6:00 PM</span></p>
                  <p className="flex justify-between"><span>Saturday:</span> <span>9:00 AM - 4:00 PM</span></p>
                  <p className="flex justify-between font-medium text-blue-600"><span>Sunday:</span> <span>Emergency Only</span></p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Request a Quote</CardTitle>
                <CardDescription className="text-base">
                  Fill out the form below and we'll get back to you with a personalized quote.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Enter your first name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Enter your last name" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="Enter your email" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Needed</Label>
                    <select 
                      id="service" 
                      className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="installation">New Installation</option>
                      <option value="repair">Repair Service</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="emergency">Emergency Service</option>
                      <option value="consultation">Consultation</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Describe your HVAC needs or any specific requirements"
                      className="min-h-[120px]"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold mb-6">
              <span className="text-white">AMSUNO</span>
              <span className="text-blue-500 ml-2">HVAC</span>
            </div>
            <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
              Your trusted HVAC partner in Abuja. We provide professional heating, ventilation, and air conditioning services with a commitment to excellence and customer satisfaction.
            </p>
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-3 text-blue-500" />
                <span>08064206913</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-3 text-blue-500" />
                <span>info@amsunohvac.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-3 text-blue-500" />
                <span>107 Gbagalape, Abuja 900103, FCT</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Air Conditioning</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Heating Services</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Ventilation</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Maintenance</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Emergency Repair</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Installation</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
            
            <h4 className="text-lg font-semibold mt-8 mb-4 text-white">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full text-gray-400 hover:text-white hover:bg-blue-600 transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} AMSUNO HVAC. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ==========================================
// Main Entry App Component
// ==========================================

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white selection:bg-blue-200">
      <Header />
      <main>
        <Hero />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}