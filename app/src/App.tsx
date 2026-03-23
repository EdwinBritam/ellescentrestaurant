import { useEffect, useRef, useState } from 'react'
import { 
  Coffee, 
  MapPin, 
  Phone, 
  Clock, 
  Calendar, 
  ChevronRight, 
  Star,
  Instagram,
  Facebook,
  Twitter,
  Menu,
  X,
  Utensils,
  CupSoda,
  ChefHat,
  Wifi
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import './App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())

  const sectionRefs = {
    home: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    menu: useRef<HTMLElement>(null),
    gallery: useRef<HTMLElement>(null),
    testimonials: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const scrollPosition = window.scrollY + 100
      Object.entries(sectionRefs).forEach(([key, ref]) => {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(key)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ]

  // Menu items from Ellescent PDF
  const menuItems = [
    {
      category: 'Snacks & Fast Food',
      icon: <Utensils className="w-5 h-5" />,
      items: [
        { name: 'Mandazi', description: 'Traditional Kenyan fried bread', price: 'KSH 20' },
        { name: 'Waffles x 2', description: 'Golden crispy waffles', price: 'KSH 100' },
        { name: 'Samosa', description: 'Crispy pastry with savory filling', price: 'KSH 50' },
        { name: 'Pancakes x 2', description: 'Fluffy breakfast pancakes', price: 'KSH 100' },
        { name: 'Smokie', description: 'Grilled sausage snack', price: 'KSH 50' },
        { name: 'Meat Pie', description: 'Savory pastry with meat filling', price: 'KSH 50' },
        { name: 'Toasted Bread with Eggs', description: 'Fresh toast with eggs', price: 'KSH 200' },
        { name: 'Toasted Bread (No Eggs)', description: 'Fresh buttered toast', price: 'KSH 150' },
      ]
    },
    {
      category: 'Desserts & Bakery',
      icon: <Coffee className="w-5 h-5" />,
      items: [
        { name: 'Cake (Slice)', description: 'Delicious cake slice', price: 'KSH 200' },
        { name: 'Full Cake', description: 'Whole cake for any occasion', price: 'KSH 1,600' },
        { name: 'Queen Cake (6 Pack)', description: 'Soft sponge cakes', price: 'KSH 180' },
        { name: 'Cinnamon Roll (6 Pack)', description: 'Sweet cinnamon pastries', price: 'KSH 300' },
        { name: 'Birthday Cake', description: 'Custom celebration cake', price: 'KSH 1,600' },
        { name: 'Wedding Cake', description: 'Elegant wedding centerpiece', price: 'KSH 1,600' },
      ]
    },
    {
      category: 'Traditional Dishes',
      icon: <ChefHat className="w-5 h-5" />,
      items: [
        { name: 'Ugali with Greens', description: 'Classic Kenyan staple', price: 'KSH 150' },
        { name: 'Ugali with Beef', description: 'With tender beef stew', price: 'KSH 250' },
        { name: 'Ugali with Fish', description: 'With fresh tilapia', price: 'KSH 300' },
        { name: 'Chapati Plain', description: 'Soft layered flatbread', price: 'KSH 150' },
        { name: 'Chapati with Beef', description: 'With savory beef curry', price: 'KSH 250' },
        { name: 'Githeri', description: 'Beans and corn medley', price: 'KSH 150' },
        { name: 'Mukimo', description: 'Mashed greens and potatoes', price: 'KSH 150' },
        { name: 'Pilau Rice with Beef', description: 'Aromatic spiced rice', price: 'KSH 300' },
        { name: 'Biryani Chicken', description: 'Fragrant chicken biryani', price: 'KSH 350' },
      ]
    },
    {
      category: 'Grill Corner',
      icon: <Utensils className="w-5 h-5" />,
      items: [
        { name: '1/4 Beef (Nyama Choma)', description: 'Grilled with ugali/rice/greens', price: 'KSH 250' },
        { name: '1/2 Beef (Nyama Choma)', description: 'Grilled with sides', price: 'KSH 500' },
        { name: '1KG Beef', description: 'Family size grilled beef', price: 'KSH 1,000' },
        { name: 'Usumbuko (Boiled)', description: 'Traditional boiled meat', price: 'KSH 200' },
        { name: 'Fish Tilapia (Portion)', description: 'Fresh grilled tilapia', price: 'KSH 250' },
        { name: 'Fish Tilapia (Full)', description: 'Whole grilled fish', price: 'KSH 500' },
        { name: '1/2 Chicken (Broiler)', description: 'Grilled chicken with sides', price: 'KSH 350' },
        { name: 'Full Chicken (Broiler)', description: 'Whole grilled chicken', price: 'KSH 1,200' },
        { name: '1/4 Kienyeji Chicken', description: 'Free-range chicken', price: 'KSH 600' },
        { name: 'Full Kienyeji Chicken', description: 'Whole free-range chicken', price: 'KSH 2,200' },
      ]
    },
    {
      category: 'Family Platters',
      icon: <Utensils className="w-5 h-5" />,
      items: [
        { name: 'Pilau Platter (4 Persons)', description: 'Rice feast for family', price: 'KSH 1,500' },
        { name: 'Biryani Platter (4 Persons)', description: 'Chicken biryani feast', price: 'KSH 1,500' },
        { name: 'Meat Platter (4 Persons)', description: 'Mixed grill selection', price: 'KSH 2,500' },
      ]
    },
    {
      category: 'Hot Beverages',
      icon: <Coffee className="w-5 h-5" />,
      items: [
        { name: 'Tea', description: 'Classic Kenyan tea', price: 'KSH 30' },
        { name: 'Black Tea', description: 'Strong and refreshing', price: 'KSH 50' },
        { name: 'Lemon Tea', description: 'Tea with fresh lemon', price: 'KSH 50' },
        { name: 'Special Tea', description: 'House special blend', price: 'KSH 50' },
        { name: 'Milk (Glass)', description: 'Fresh dairy milk', price: 'KSH 70' },
        { name: 'Uji Power', description: 'Nutritious porridge', price: 'KSH 100' },
        { name: 'Soup', description: 'Hot savory soup', price: 'KSH 100' },
      ]
    },
    {
      category: 'Coffee',
      icon: <Coffee className="w-5 h-5" />,
      items: [
        { name: 'Black Coffee', description: 'Rich aromatic coffee', price: 'KSH 70' },
        { name: 'White Coffee', description: 'Coffee with milk', price: 'KSH 70' },
        { name: 'Cappuccino', description: 'Espresso with frothy milk', price: 'KSH 200' },
        { name: 'Espresso', description: 'Strong Italian coffee', price: 'KSH 150' },
      ]
    },
    {
      category: 'Fresh Juices & Drinks',
      icon: <CupSoda className="w-5 h-5" />,
      items: [
        { name: 'Soda', description: 'Assorted soft drinks', price: 'KSH 80' },
        { name: 'Mango Juice', description: 'Fresh mango blend', price: 'KSH 150' },
        { name: 'Orange Juice', description: 'Freshly squeezed oranges', price: 'KSH 150' },
        { name: 'Pineapple Juice', description: 'Tropical pineapple', price: 'KSH 150' },
        { name: 'Passion Juice', description: 'Sweet passion fruit', price: 'KSH 150' },
        { name: 'Cocktail Juice', description: 'Mixed fruit blend', price: 'KSH 150' },
        { name: 'Lemonade', description: 'Refreshing lemon drink', price: 'KSH 150' },
      ]
    },
  ]

  const galleryImages = [
    { src: '/menu-mandazi.jpg', alt: 'Mandazi' },
    { src: '/menu-coffee.jpg', alt: 'Cappuccino' },
    { src: '/menu-grill.jpg', alt: 'Nyama Choma' },
    { src: '/menu-juice.jpg', alt: 'Fresh Juice' },
    { src: '/gallery-chapati.jpg', alt: 'Chapati with Beef' },
    { src: '/gallery-cake.jpg', alt: 'Cake Slice' },
  ]

  const testimonials = [
    {
      name: 'Grace Wanjiku',
      role: 'Regular Customer',
      content: 'The best nyama choma in town! Ellescent has become our family\'s favorite spot for Sunday lunch. The kienyeji chicken is absolutely delicious.',
      rating: 5,
    },
    {
      name: 'John Kamau',
      role: 'Food Enthusiast',
      content: 'Authentic Kenyan flavors with great ambiance. Their pilau is perfectly spiced and the coffee is always fresh. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Mary Ochieng',
      role: 'Local Resident',
      content: 'Love the cozy atmosphere and friendly staff. The mandazi and tea combo is my go-to breakfast. Free WiFi is a bonus for working remotely!',
      rating: 5,
    },
  ]

  const isVisible = (sectionId: string) => visibleSections.has(sectionId)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md shadow-lg py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
                <span className="text-primary font-bold text-lg font-['Playfair_Display']">E</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-semibold tracking-wide transition-colors duration-300 font-['Playfair_Display'] ${
                  isScrolled ? 'text-foreground' : 'text-foreground'
                }`}>
                  ELLESCENT
                </span>
                <span className="text-[10px] tracking-[0.2em] text-primary uppercase">
                  Coffee House & Kitchen
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                  className={`text-sm font-medium transition-all duration-300 hover:text-primary relative ${
                    activeSection === link.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </a>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Order Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-md border-t border-border animate-fade-in">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                  className={`block text-lg font-medium transition-colors ${
                    activeSection === link.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4"
              >
                Order Now
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={sectionRefs.home}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img 
            src="/hero-coffee.jpg" 
            alt="Ellescent Coffee House" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`mb-6 transition-all duration-700 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <div className="w-20 h-20 mx-auto rounded-full border-2 border-primary flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-4xl font-['Playfair_Display']">E</span>
            </div>
          </div>
          <p className={`text-primary text-sm tracking-[0.3em] uppercase mb-4 transition-all duration-700 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            Coffee House & Kitchen
          </p>
          <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight transition-all duration-700 delay-100 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            ELLESCENT
          </h1>
          <p className={`text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 transition-all duration-700 delay-200 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            Experience authentic Kenyan flavors in an elegant setting. 
            From traditional nyama choma to freshly brewed coffee, 
            we bring you the taste of home.
          </p>
          
          {/* WiFi Info */}
          <div className={`inline-flex items-center gap-4 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-primary/30 transition-all duration-700 delay-300 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <Wifi className="w-5 h-5 text-primary" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Free WiFi</p>
              <p className="text-sm text-foreground font-medium">Password: inspire@2025</p>
            </div>
          </div>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-400 ${
            isVisible('home') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <Button 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              Place Order
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('menu')}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
            >
              View Menu
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 text-primary rotate-90" />
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={sectionRefs.about}
        className="py-24 lg:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className={`transition-all duration-700 ${
              isVisible('about') ? 'animate-slide-in-left' : 'opacity-0'
            }`}>
              <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Our Story</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                Authentic Kenyan Flavors, 
                <span className="text-primary"> Modern Elegance</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Ellescent Coffee House & Kitchen was born from a passion for bringing people 
                together over great food. We celebrate Kenya&apos;s rich culinary heritage while 
                providing a warm, welcoming space for friends, families, and professionals alike.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                From our signature nyama choma to freshly brewed Kenyan coffee, every dish 
                is prepared with love and the finest local ingredients. Whether you&apos;re here 
                for a quick breakfast, a business lunch, or a family dinner, Ellescent is 
                your home away from home.
              </p>
              
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                <div>
                  <p className="text-3xl font-bold text-primary">50+</p>
                  <p className="text-sm text-muted-foreground">Menu Items</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">Free</p>
                  <p className="text-sm text-muted-foreground">WiFi</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">Daily</p>
                  <p className="text-sm text-muted-foreground">Fresh Food</p>
                </div>
              </div>
            </div>
            
            <div className={`relative transition-all duration-700 delay-200 ${
              isVisible('about') ? 'animate-slide-in-right' : 'opacity-0'
            }`}>
              <div className="relative rounded-lg overflow-hidden border border-primary/20">
                <img 
                  src="/interior-cafe.jpg" 
                  alt="Ellescent Interior" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-lg shadow-xl border border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-primary fill-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-semibold">Customer Favorite</p>
                    <p className="text-sm text-muted-foreground">Best Local Cuisine</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section 
        id="menu" 
        ref={sectionRefs.menu}
        className="py-24 lg:py-32 bg-secondary/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${
            isVisible('menu') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Our Menu</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Something for <span className="text-primary">Everyone</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From traditional Kenyan dishes to fresh coffee and desserts, 
              explore our diverse menu crafted with love.
            </p>
          </div>

          {/* Featured Menu Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {menuItems.slice(0, 4).map((category, idx) => (
              <div 
                key={category.category}
                className={`bg-card rounded-lg p-6 border border-border transition-all duration-700 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 ${
                  isVisible('menu') ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <span className="text-primary">{category.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{category.category}</h3>
                </div>
                
                <div className="space-y-3">
                  {category.items.slice(0, 4).map((item) => (
                    <div key={item.name} className="group">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-sm text-foreground group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-primary text-sm font-semibold">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Full Menu Dialog */}
          <div className={`text-center transition-all duration-700 delay-500 ${
            isVisible('menu') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                  View Full Menu
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto bg-card border-primary/20">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-['Playfair_Display'] text-center text-foreground">
                    ELLESCENT <span className="text-primary">Menu</span>
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-8 py-4">
                  {menuItems.map((category) => (
                    <div key={category.category}>
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2 border-b border-primary/30 pb-2">
                        {category.icon} {category.category}
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {category.items.map((item) => (
                          <div key={item.name} className="flex justify-between items-start pb-2 border-b border-border/50">
                            <div>
                              <h4 className="font-medium text-foreground text-sm">{item.name}</h4>
                              <p className="text-xs text-muted-foreground">{item.description}</p>
                            </div>
                            <span className="text-primary font-semibold whitespace-nowrap ml-4 text-sm">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Featured Dishes Images */}
          <div className={`mt-16 grid sm:grid-cols-4 gap-4 transition-all duration-700 delay-600 ${
            isVisible('menu') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/menu-mandazi.jpg" 
                alt="Mandazi" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-primary text-xs">Popular</p>
                <p className="text-foreground font-semibold text-sm">Mandazi</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/menu-coffee.jpg" 
                alt="Coffee" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-primary text-xs">Barista Special</p>
                <p className="text-foreground font-semibold text-sm">Cappuccino</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/menu-grill.jpg" 
                alt="Nyama Choma" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-primary text-xs">Signature</p>
                <p className="text-foreground font-semibold text-sm">Nyama Choma</p>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group">
              <img 
                src="/menu-juice.jpg" 
                alt="Fresh Juice" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-primary text-xs">Refreshing</p>
                <p className="text-foreground font-semibold text-sm">Fresh Juice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section 
        id="gallery" 
        ref={sectionRefs.gallery}
        className="py-24 lg:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${
            isVisible('gallery') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Gallery</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Culinary <span className="text-primary">Moments</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A taste of what awaits you at Ellescent.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, idx) => (
              <div 
                key={image.src}
                className={`relative overflow-hidden rounded-lg group cursor-pointer transition-all duration-700 ${
                  idx === 0 || idx === 4 ? 'row-span-2' : ''
                } ${isVisible('gallery') ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                    idx === 0 || idx === 4 ? 'h-full' : 'h-48 md:h-64'
                  }`}
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-foreground font-medium bg-background/80 px-4 py-2 rounded-full text-sm">
                    {image.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible('gallery') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <a 
              href="https://www.instagram.com/ellescentcoffeehouse/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow us @ellescentcoffeehouse</span>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials" 
        ref={sectionRefs.testimonials}
        className="py-24 lg:py-32 bg-secondary/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${
            isVisible('testimonials') ? 'animate-fade-in-up' : 'opacity-0'
          }`}>
            <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Testimonials</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              What Our <span className="text-primary">Guests Say</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The experiences shared by our valued customers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={testimonial.name}
                className={`bg-card rounded-lg p-8 border border-border transition-all duration-700 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 ${
                  isVisible('testimonials') ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-foreground text-lg mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Order Section */}
      <section 
        id="contact" 
        ref={sectionRefs.contact}
        className="py-24 lg:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div className={`transition-all duration-700 ${
              isVisible('contact') ? 'animate-slide-in-left' : 'opacity-0'
            }`}>
              <p className="text-primary text-sm tracking-[0.2em] uppercase mb-4">Get in Touch</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
                Visit or <span className="text-primary">Order</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10">
                Come dine with us or place an order for pickup. 
                We&apos;re here to serve you the best Kenyan cuisine.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Location</h4>
                    <p className="text-muted-foreground">First Floor, Summerland Building</p>
                    <p className="text-muted-foreground">Opposite Cooperative Bank, Engineer Town</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Order Line</h4>
                    <p className="text-primary font-semibold">0118 442 955</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Hours</h4>
                    <p className="text-muted-foreground">Open Daily: 7:00 AM - 10:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Wifi className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Free WiFi</h4>
                    <p className="text-muted-foreground">Password: inspire@2025</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/ellescentcoffeehouse/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/20 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Order Form */}
            <div className={`bg-card rounded-lg p-8 border border-primary/20 transition-all duration-700 delay-200 ${
              isVisible('contact') ? 'animate-slide-in-right' : 'opacity-0'
            }`}>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Place Your Order</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <Input 
                      placeholder="Your name" 
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <Input 
                      placeholder="Your phone number" 
                      className="bg-background border-border"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Order Details</label>
                  <Textarea 
                    placeholder="What would you like to order? (e.g., 2x Mandazi, 1x Nyama Choma 1/4, 1x Cappuccino)" 
                    className="bg-background border-border min-h-[120px]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Pickup Date
                    </label>
                    <Input 
                      type="date"
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Pickup Time</label>
                    <Select>
                      <SelectTrigger className="bg-background border-border">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="08:00">8:00 AM</SelectItem>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                        <SelectItem value="18:00">6:00 PM</SelectItem>
                        <SelectItem value="19:00">7:00 PM</SelectItem>
                        <SelectItem value="20:00">8:00 PM</SelectItem>
                        <SelectItem value="21:00">9:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Special Instructions</label>
                  <Textarea 
                    placeholder="Any special requests or dietary requirements?" 
                    className="bg-background border-border"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6"
                >
                  Submit Order
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/50 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
                  <span className="text-primary font-bold text-lg font-['Playfair_Display']">E</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-semibold text-foreground font-['Playfair_Display']">
                    ELLESCENT
                  </span>
                  <span className="text-[10px] tracking-[0.2em] text-primary uppercase">
                    Coffee House & Kitchen
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground max-w-sm">
                Authentic Kenyan flavors in an elegant setting. 
                From traditional nyama choma to freshly brewed coffee, 
                we bring you the taste of home.
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Wifi className="w-4 h-4 text-primary" />
                <span>Free WiFi: inspire@2025</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a 
                      href={`#${link.id}`}
                      onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>First Floor, Summerland Building</li>
                <li>Opposite Cooperative Bank</li>
                <li>Engineer Town</li>
                <li className="text-primary">0118 442 955</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Ellescent Coffee House & Kitchen. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
