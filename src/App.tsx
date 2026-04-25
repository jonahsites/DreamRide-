import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ChevronRight, Menu, MapPin, Phone, ArrowUpRight, MousePointer2 } from "lucide-react";
import Showcase from "./components/Showcase";
import Inventory from "./components/Inventory";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Collection", type: "page" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Investors", href: "#" },
];

const faqItems = [
  { q: "What are the requirements to book?", a: "You must be at least 21 years old (25 for certain elite models), have a valid driver's license, and provide proof of full coverage insurance." },
  { q: "What if I don't have full coverage insurance?", a: "We offer various rental car damage protection options. Please contact our team for details on opting in." },
  { q: "Do I still need personal car insurance if I opt in for protection?", a: "Rental damage protection is not a substitute for personal liability insurance. Requirements vary, so please confirm with your agent." },
  { q: "Can I add an additional driver to my rental?", a: "Yes, additional drivers can be added for a fee, provided they meet all age and insurance requirements." },
  { q: "What if my insurance deductible is over $2,500?", a: "We may require an additional security deposit or supplemental coverage in certain high-deductible cases." },
  { q: "Do you have any extra hidden fees?", a: "Transparency is key. We detail all costs upfront, including delivery, fuel, and security deposits." },
  { q: "Insurance requirements for business rentals?", a: "Business rentals require commercial insurance coverage or a verified corporate policy. Contact us for specifics." },
  { q: "Do you offer delivery service?", a: "Yes! We offer delivery to Miami International Airport (MIA), Fort Lauderdale (FLL), and custom locations across the Miami area." },
  { q: "How many miles are included with my rental?", a: "Standard rentals typically include 100-150 miles per day. Excess mileage fees apply thereafter." },
  { q: "What is your security deposit policy?", a: "A refundable security deposit is required for all rentals. The amount varies based on the vehicle selected." },
  { q: "What is your cancellation policy?", a: "Cancellations made 72+ hours in advance are eligible for a credit. Late cancellations may incur fees." },
  { q: "Do you offer pick-up or drop-off outside of business hours?", a: "Yes, we offer flexible pick-up and drop-off options. Please coordinate with our team in advance for after-hours service." },
  { q: "Do you offer roadside assistance?", a: "Every rental includes 24/7 roadside assistance for your peace of mind while exploring the Miami area." },
  { q: "Less than 72 hour reservation?", a: "While we prefer advance booking, we can often accommodate last-minute requests. Check availability directly for same-day requests." },
  { q: "Do you offer military discount?", a: "We are proud to support our service members. Please inquire about our military discount program when booking." },
];

const specs = [
  { val: "$715", label: "Starting / Day" },
  { val: "Elite", label: "Collection" },
  { val: "MIAMI", label: "Coverage" },
  { val: "24/7", label: "Support" },
];

export default function App() {
  const [showInventory, setShowInventory] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  return (
    <div className="relative bg-black font-sans selection:bg-accent selection:text-black overflow-x-hidden" id="home">
      {/* Background Soft Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      {/* Elegant Floating Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-100 flex items-center gap-8 px-8 py-4 bg-black/60 backdrop-blur-2xl border border-white/5 rounded-full pointer-events-auto lux-shadow">
        <div className="flex items-center gap-4">
          <span className="text-xl font-serif text-gold-gradient tracking-tight">DreamRide</span>
          <span className="text-[10px] font-cursive text-accent/60 -rotate-12 translate-y-1">Luxuries</span>
        </div>
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.type === "page") {
                  e.preventDefault();
                  setShowInventory(true);
                }
              }}
              className="px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 hover:text-accent transition-editorial"
            >
              {link.name}
            </motion.a>
          ))}
        </div>
        <button 
          onClick={() => setShowInventory(true)}
          className="bg-accent text-black px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-editorial lux-shadow"
        >
          Concierge
        </button>
      </nav>

      {/* HERO SECTION: EDITORIAL LUXURY */}
      <motion.section 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 min-h-screen flex flex-col justify-center items-center px-10 md:px-24 pt-40"
      >
        <div className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-20 items-center">
          {/* Left: Refined Typography */}
          <div className="relative z-20">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-[1px] bg-accent/40" />
                <span className="text-[11px] font-medium uppercase tracking-[0.6em] text-accent">The Royal Collection</span>
              </div>
              <h1 className="text-7xl md:text-8xl lg:text-[110px] font-serif font-light leading-[1] mb-12">
                Unrivaled <br/> 
                <span className="italic font-serif text-accent/90">Elegance.</span>
              </h1>
              <p className="text-xl md:text-2xl font-serif italic text-white/40 max-w-lg mb-16 leading-relaxed">
                Experience absolute distinction with our curated fleet of the world&apos;s most prestigious motorcars.
              </p>
              
              <div className="flex items-center gap-8">
                <button 
                  onClick={() => setShowInventory(true)}
                  className="px-12 py-5 bg-white text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-accent transition-editorial"
                >
                  Explore Fleet
                </button>
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest text-white/30 mb-1">Miami Luxury</span>
                  <span className="text-xs font-serif italic text-accent">Est. 2024</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Elegant Portrait */}
          <div className="relative group">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1.5 }}
              className="relative aspect-4/5 w-full bg-luxury-grey overflow-hidden gold-border lux-shadow"
            >
              <img 
                src="https://static.wixstatic.com/media/dfb3c4_0fd7d8ad30e046cd8149d8b77cd62c79~mv2.jpeg/v1/fill/w_590,h_514,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Roller%20Pics_JPEG.jpeg" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-editorial"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent group-hover:opacity-40 transition-editorial" />
              
              <div className="absolute bottom-12 left-12 right-12">
                <span className="text-[3vw] lg:text-[2vw] font-serif italic text-white/90">DreamRide</span>
                <div className="h-px w-full bg-accent/20 my-4" />
                <p className="text-[10px] uppercase tracking-[0.5em] text-accent font-medium">Bespoke Journeys</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Global Specs - Elegant Strips */}
        <div className="w-full max-w-[1600px] mt-32 border-t border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-white/5">
          {specs.map((spec, i) => (
            <div key={i} className="px-12 py-16 flex flex-col gap-3 group hover:bg-white/[0.02] transition-editorial">
              <span className="text-[10px] font-medium text-accent/40 tracking-[0.4em] uppercase">{spec.label}</span>
              <span className="text-4xl font-serif font-light tracking-tight group-hover:text-accent transition-editorial">{spec.val}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* SHOWCASE SECTION */}
      <div id="fleet" className="relative z-10">
        <Showcase />
      </div>

      {/* SERVICES: BENTO LUXURY GRID */}
      <section id="services" className="relative z-20 py-40 bg-black px-10 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-2xl">
              <span className="text-[11px] font-medium uppercase tracking-[0.6em] text-accent mb-6 block">Our Expertise</span>
              <h2 className="text-6xl md:text-8xl font-serif font-light tracking-tight leading-[1]">Bespoke <br/> <span className="text-outline-gold">Assistance.</span></h2>
            </div>
            <div className="flex flex-col items-end text-right">
              <p className="text-white/40 text-lg font-serif italic max-w-xs mb-8">
                White-glove logistics curated for the world&apos;s most discerning clientele.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-accent/40" />)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px] md:auto-rows-[450px]">
            {/* Featured Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey overflow-hidden gold-border lux-shadow"
            >
              <img src="https://static.wixstatic.com/media/dfb3c4_c0a36ab317df453aa2e9e293710567a1~mv2.jpg" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-editorial grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent h-full" />
              <div className="absolute bottom-12 left-12">
                <span className="text-[10px] font-medium text-accent mb-4 block uppercase tracking-[0.4em]">Heritage Collection</span>
                <h3 className="text-4xl font-serif font-light mb-4">Elegant Portraits</h3>
                <p className="text-white/40 text-sm italic font-serif max-w-xs leading-relaxed">High-fidelity documentation of our most prestigious marques.</p>
              </div>
              <div className="absolute top-12 right-12 text-5xl font-serif italic text-white/5 group-hover:text-accent/20 transition-editorial">01</div>
            </motion.div>

            {/* Accent Bento Item */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="md:col-span-4 group bg-accent p-12 flex flex-col justify-between hover:bg-accent-soft transition-editorial cursor-pointer lux-shadow"
            >
              <div className="text-black">
                <span className="text-[10px] font-bold text-black/40 mb-4 block uppercase tracking-[0.3em]">Signature Package</span>
                <h3 className="text-4xl font-serif font-medium leading-tight italic">Goldline<br/>Journey</h3>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-black/70 text-sm font-medium leading-relaxed italic">Elevate your presence with bespoke livery and private entry concierge services.</p>
                <ArrowUpRight size={48} className="text-black/20 group-hover:text-black transition-editorial transform group-hover:translate-x-2 group-hover:-translate-y-2" />
              </div>
            </motion.div>

            {/* Small Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-4 bg-luxury-grey p-10 border border-white/5 hover:border-accent/40 transition-editorial lux-shadow"
            >
              <div className="flex flex-col h-full justify-between">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-sm">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-serif italic mb-2">24/7 Logistics</h4>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest leading-relaxed">Round-the-clock technical and logistical support for all clients.</p>
                </div>
              </div>
            </motion.div>

            {/* Horizontal Bento Item */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="md:col-span-8 group relative bg-luxury-grey overflow-hidden border border-white/5 flex items-center p-12 lux-shadow"
            >
              <div className="flex flex-col md:flex-row gap-12 items-center w-full">
                <div className="w-24 h-24 border border-accent/40 flex items-center justify-center rounded-full shrink-0">
                  <div className="w-16 h-16 border border-accent/10 rounded-full animate-pulse shadow-[0_0_15px_rgba(212,175,55,0.1)]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-serif font-light mb-4">Bespoke Valet Delivery</h3>
                  <p className="text-white/40 text-sm italic font-serif leading-loose">Seamless door-to-door transit and personalized handover at any of our destinations.</p>
                </div>
                <button className="px-10 py-4 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-black transition-editorial shrink-0">Inquire</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HERITAGE: ELEGANT STORY */}
      <section id="about" className="relative z-20 py-48 bg-black">
        <div className="max-w-[1400px] mx-auto px-10 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-20 h-[1px] bg-accent/40" />
                <span className="text-[11px] font-medium uppercase tracking-[0.5em] text-accent">The Foundation</span>
              </div>
              <h2 className="text-7xl md:text-9xl font-serif font-light tracking-tighter leading-[1] mb-12">Absolute <br/> <span className="text-outline-gold">Distinction.</span></h2>
              <div className="space-y-8 text-white/40 text-2xl font-serif italic leading-relaxed">
                <p>
                  &ldquo;DreamRide Luxuries is more than a service. It is an invitation to experience automotive perfection.&rdquo;
                </p>
                <p className="text-base text-white/30 tracking-widest leading-loose uppercase font-sans not-italic">
                  Our fleet is a curated selection of history&apos;s most defining motorcars. We provide the key to the most exclusive destinations, maintained to obsessive standards of excellence and delivered with unfailing discretion.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-12 border-t border-white/5 pt-16">
                <div>
                  <p className="text-5xl font-serif font-light text-accent mb-2">04</p>
                  <p className="text-[10px] uppercase tracking-[0.4em] font-medium text-white/40">Luxe Hubs</p>
                </div>
                <div>
                  <p className="text-5xl font-serif font-light text-accent mb-2">100%</p>
                  <p className="text-[10px] uppercase tracking-[0.4em] font-medium text-white/40">Reliability</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative aspect-3/4 bg-white/[0.01] flex items-center justify-center p-12 gold-border lux-shadow">
              <div className="absolute inset-0 opacity-10 blur-3xl bg-accent/20" />
              <img 
                src="https://static.wixstatic.com/media/dfb3c4_b6f26321e375441caaf70f3e26f8cef5~mv2.jpg" 
                className="w-full h-full object-cover transition-editorial"
                referrerPolicy="no-referrer"
              />
              {/* Elegant Accent */}
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-accent/10" />
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-accent/10" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER: GOLDEN DARK */}
      <footer id="contact" className="relative z-20 bg-luxury-black border-t border-white/5 px-10 pt-40 pb-20 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex flex-col gap-6 mb-12">
              <span className="text-3xl font-serif text-gold-gradient tracking-tight">DreamRide</span>
              <span className="text-[11px] font-medium tracking-[0.6em] text-accent font-sans uppercase">Luxuries</span>
            </div>
            <div className="flex flex-col gap-4 text-[10px] font-sans uppercase tracking-[0.3em] text-white/20">
              <p>Region: Miami & NY Colonies</p>
              <p>Service: Unrivaled Luxury</p>
              <p>Established: MMXXIV</p>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.6em] mb-12 text-accent">The Vault</h4>
            <div className="flex flex-col gap-8 text-[12px] font-serif italic text-white/50">
              {["Heritage Collection", "Concierge Suite", "VIP Portal", "Inquiry"].map(label => (
                <a key={label} href="#" className="hover:text-accent transition-editorial w-fit font-serif">{label}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.6em] mb-12 text-accent">Connectivity</h4>
            <div className="flex flex-col gap-8 text-[12px] font-sans uppercase tracking-[0.2em] text-white/30">
              <p>Miami Hub</p>
              <p>Tampa Bay Suite</p>
              <p>Manhattan Registry</p>
            </div>
          </div>

          <div className="relative p-12 bg-white/[0.01] border border-white/5 lux-shadow overflow-hidden group">
            <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
            <h4 className="relative text-[11px] font-medium uppercase tracking-[0.6em] mb-8 text-white">Private Request</h4>
            <button className="relative w-full py-5 bg-accent text-black text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-editorial lux-shadow">
              Initiate Booking
            </button>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto border-t border-white/5 pt-10 flex justify-between items-center">
          <p className="text-[9px] font-sans tracking-[0.4em] text-white/10 uppercase">© 2026 DreamRide_Luxuries // ALL_RIGHTS_RESERVED.</p>
          <div className="hidden md:flex gap-10">
            {["Terms", "Privacy", "Legal"].map(link => (
              <a key={link} href="#" className="text-[9px] font-sans tracking-[0.4em] text-white/10 hover:text-accent transition-editorial uppercase">{link}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* Grid Lines Global Overlay */}
      <div className="fixed inset-0 z-10 pointer-events-none border-x border-white opacity-[0.03] mx-auto max-w-[1400px]" />

      {/* Fleet Overlay Component */}
      <AnimatePresence>
        {showInventory && (
          <Inventory onClose={() => setShowInventory(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}



