import { useState, useEffect, useMemo, useCallback } from "react";
import { Search, Plus, Minus, ChefHat, LayoutGrid, ClipboardList, BarChart3, Package, Users, Settings, Bell, Wifi, WifiOff, Send, CreditCard, Banknote, Smartphone, Receipt, Check, TrendingUp, IndianRupee, ShoppingBag, UtensilsCrossed, Clock, Star, Filter, Printer, AlertTriangle, CheckCircle2, Activity, Layers, Store, Truck, QrCode, ArrowUpRight, ArrowDownRight, Globe, Zap, Shield, MessageSquare, Coffee, Utensils, Eye, EyeOff, RotateCcw, ChevronRight, X } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Area, AreaChart } from "recharts";

// ============================================================
// APNA POS — Restaurant SaaS Platform Demo v2.0
// Full-featured Petpooja-style POS system
// ============================================================

const BRAND = {
  name: "ApnaPOS",
  tagline: "India's Smartest Restaurant Platform",
  primary: "#E85D2A",
  primaryDark: "#C94D1F",
  primaryLight: "#FFF3EE",
  accent: "#1A1A2E",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
  purple: "#8B5CF6",
};

// --- MOCK DATA (stable, not re-randomized on render) ---
const MENU_CATEGORIES = [
  { id: "starters", name: "Starters", icon: "🍢", items: [
    { id: 1, name: "Paneer Tikka", price: 220, veg: true, popular: true },
    { id: 2, name: "Chicken 65", price: 260, veg: false, popular: true },
    { id: 3, name: "Veg Spring Roll", price: 180, veg: true },
    { id: 4, name: "Fish Fry", price: 290, veg: false },
    { id: 5, name: "Aloo Tikki", price: 150, veg: true },
    { id: 22, name: "Mushroom Chilli", price: 200, veg: true },
  ]},
  { id: "mains", name: "Main Course", icon: "🍛", items: [
    { id: 6, name: "Butter Chicken", price: 320, veg: false, popular: true },
    { id: 7, name: "Dal Makhani", price: 240, veg: true, popular: true },
    { id: 8, name: "Mutton Rogan Josh", price: 380, veg: false },
    { id: 9, name: "Paneer Butter Masala", price: 260, veg: true, popular: true },
    { id: 10, name: "Chicken Biryani", price: 300, veg: false, popular: true },
    { id: 23, name: "Veg Biryani", price: 220, veg: true },
    { id: 24, name: "Fish Curry", price: 340, veg: false },
  ]},
  { id: "breads", name: "Breads", icon: "🫓", items: [
    { id: 11, name: "Butter Naan", price: 60, veg: true, popular: true },
    { id: 12, name: "Garlic Naan", price: 70, veg: true },
    { id: 13, name: "Tandoori Roti", price: 40, veg: true },
    { id: 14, name: "Lachha Paratha", price: 65, veg: true },
    { id: 25, name: "Cheese Naan", price: 90, veg: true },
  ]},
  { id: "beverages", name: "Beverages", icon: "🥤", items: [
    { id: 15, name: "Masala Chai", price: 40, veg: true },
    { id: 16, name: "Fresh Lime Soda", price: 80, veg: true },
    { id: 17, name: "Lassi (Sweet)", price: 90, veg: true },
    { id: 18, name: "Cold Coffee", price: 120, veg: true },
    { id: 26, name: "Mango Shake", price: 130, veg: true },
  ]},
  { id: "desserts", name: "Desserts", icon: "🍮", items: [
    { id: 19, name: "Gulab Jamun", price: 80, veg: true },
    { id: 20, name: "Rasmalai", price: 100, veg: true },
    { id: 21, name: "Brownie Sundae", price: 160, veg: true },
  ]},
];

// Stable table data (seeded, not random on each render)
const INITIAL_TABLES = [
  { id: 1, name: "T1", seats: 2, area: "Ground Floor", status: "occupied", mins: 23, orderTotal: 640, itemCount: 3 },
  { id: 2, name: "T2", seats: 2, area: "Ground Floor", status: "available" },
  { id: 3, name: "T3", seats: 2, area: "Ground Floor", status: "occupied", mins: 45, orderTotal: 1180, itemCount: 5 },
  { id: 4, name: "T4", seats: 2, area: "Ground Floor", status: "available" },
  { id: 5, name: "T5", seats: 2, area: "Ground Floor", status: "occupied", mins: 12, orderTotal: 380, itemCount: 2 },
  { id: 6, name: "T6", seats: 4, area: "Ground Floor", status: "available" },
  { id: 7, name: "T7", seats: 4, area: "Ground Floor", status: "occupied", mins: 58, orderTotal: 1520, itemCount: 7 },
  { id: 8, name: "T8", seats: 4, area: "Ground Floor", status: "available" },
  { id: 9, name: "T9", seats: 4, area: "Ground Floor", status: "available" },
  { id: 10, name: "T10", seats: 4, area: "Ground Floor", status: "occupied", mins: 8, orderTotal: 260, itemCount: 2 },
  { id: 11, name: "T11", seats: 4, area: "First Floor", status: "available" },
  { id: 12, name: "T12", seats: 4, area: "First Floor", status: "occupied", mins: 32, orderTotal: 920, itemCount: 4 },
  { id: 13, name: "T13", seats: 4, area: "First Floor", status: "available" },
  { id: 14, name: "T14", seats: 6, area: "First Floor", status: "occupied", mins: 18, orderTotal: 1860, itemCount: 8 },
  { id: 15, name: "T15", seats: 6, area: "First Floor", status: "available" },
  { id: 16, name: "T16", seats: 6, area: "First Floor", status: "available" },
  { id: 17, name: "T17", seats: 6, area: "Terrace", status: "occupied", mins: 40, orderTotal: 2100, itemCount: 9 },
  { id: 18, name: "T18", seats: 6, area: "Terrace", status: "available" },
  { id: 19, name: "T19", seats: 6, area: "Terrace", status: "available" },
  { id: 20, name: "T20", seats: 8, area: "Terrace", status: "occupied", mins: 5, orderTotal: 320, itemCount: 2 },
];

const DAILY_STATS = {
  totalRevenue: 47850,
  totalOrders: 68,
  avgOrderValue: 703,
  dineIn: 42,
  delivery: 18,
  pickup: 8,
  topItems: [
    { name: "Butter Chicken", qty: 24, revenue: 7680 },
    { name: "Chicken Biryani", qty: 21, revenue: 6300 },
    { name: "Paneer Butter Masala", qty: 18, revenue: 4680 },
    { name: "Dal Makhani", qty: 15, revenue: 3600 },
    { name: "Butter Naan", qty: 52, revenue: 3120 },
  ],
  hourlyData: [
    { hour: "8am", rev: 120 }, { hour: "9am", rev: 450 }, { hour: "10am", rev: 1800 },
    { hour: "11am", rev: 4200 }, { hour: "12pm", rev: 7800 }, { hour: "1pm", rev: 5400 },
    { hour: "2pm", rev: 2100 }, { hour: "3pm", rev: 1800 }, { hour: "4pm", rev: 3200 },
    { hour: "5pm", rev: 5600 }, { hour: "6pm", rev: 7200 }, { hour: "7pm", rev: 5400 },
    { hour: "8pm", rev: 2100 }, { hour: "9pm", rev: 680 },
  ],
  paymentSplit: [
    { name: "Cash", value: 18200, color: "#22C55E" },
    { name: "UPI", value: 19450, color: "#8B5CF6" },
    { name: "Card", value: 8200, color: "#3B82F6" },
    { name: "Wallet", value: 2000, color: "#F59E0B" },
  ],
  zomato: { orders: 12, revenue: 8400, avgRating: 4.2 },
  swiggy: { orders: 6, revenue: 4200, avgRating: 4.0 },
  weeklyTrend: [
    { day: "Mon", rev: 38200 }, { day: "Tue", rev: 41500 }, { day: "Wed", rev: 39800 },
    { day: "Thu", rev: 44100 }, { day: "Fri", rev: 52300 }, { day: "Sat", rev: 58900 },
    { day: "Sun", rev: 47850 },
  ],
};

const INITIAL_ORDERS = [
  { id: "ORD-1042", table: "T3", type: "dine-in", items: 4, total: 820, time: "2 min ago", status: "preparing", payment: null, captain: "Rahul" },
  { id: "ORD-1041", table: null, type: "delivery", items: 3, total: 650, time: "8 min ago", status: "ready", payment: "upi", platform: "Zomato" },
  { id: "ORD-1040", table: "T12", type: "dine-in", items: 6, total: 1420, time: "15 min ago", status: "served", payment: "card", captain: "Priya" },
  { id: "ORD-1039", table: null, type: "pickup", items: 2, total: 380, time: "22 min ago", status: "completed", payment: "cash" },
  { id: "ORD-1038", table: "T7", type: "dine-in", items: 5, total: 960, time: "35 min ago", status: "completed", payment: "upi", captain: "Rahul" },
  { id: "ORD-1037", table: null, type: "delivery", items: 2, total: 540, time: "40 min ago", status: "completed", payment: "upi", platform: "Swiggy" },
  { id: "ORD-1036", table: "T14", type: "dine-in", items: 8, total: 1860, time: "48 min ago", status: "preparing", payment: null, captain: "Priya" },
  { id: "ORD-1035", table: null, type: "delivery", items: 4, total: 780, time: "55 min ago", status: "ready", payment: "card", platform: "Zomato" },
];

const INVENTORY_ITEMS = [
  { id: "inv-1", name: "Chicken", stock: 12, minLevel: 5, unit: "kg", status: "good", lastUpdated: "2h ago" },
  { id: "inv-2", name: "Paneer", stock: 4, minLevel: 3, unit: "kg", status: "low", lastUpdated: "3h ago" },
  { id: "inv-3", name: "Basmati Rice", stock: 25, minLevel: 10, unit: "kg", status: "good", lastUpdated: "1d ago" },
  { id: "inv-4", name: "Cooking Oil", stock: 8, minLevel: 5, unit: "L", status: "good", lastUpdated: "2d ago" },
  { id: "inv-5", name: "Onions", stock: 2, minLevel: 5, unit: "kg", status: "critical", lastUpdated: "6h ago" },
  { id: "inv-6", name: "Tomatoes", stock: 3, minLevel: 4, unit: "kg", status: "low", lastUpdated: "4h ago" },
  { id: "inv-7", name: "Cream", stock: 6, minLevel: 3, unit: "L", status: "good", lastUpdated: "1d ago" },
  { id: "inv-8", name: "Butter", stock: 1.5, minLevel: 2, unit: "kg", status: "low", lastUpdated: "5h ago" },
  { id: "inv-9", name: "Flour (Maida)", stock: 15, minLevel: 8, unit: "kg", status: "good", lastUpdated: "2d ago" },
  { id: "inv-10", name: "Spice Mix", stock: 3, minLevel: 2, unit: "kg", status: "good", lastUpdated: "3d ago" },
];

const STAFF = [
  { id: "s1", name: "Rahul Kumar", role: "Captain", status: "active", tables: ["T1","T3","T5","T7"], shift: "Morning", ordersToday: 18 },
  { id: "s2", name: "Priya Singh", role: "Captain", status: "active", tables: ["T12","T14","T17"], shift: "Morning", ordersToday: 14 },
  { id: "s3", name: "Arjun Das", role: "Biller", status: "active", tables: [], shift: "Morning", ordersToday: 36 },
  { id: "s4", name: "Suman Mondal", role: "Chef", status: "active", tables: [], shift: "Morning", ordersToday: 0 },
  { id: "s5", name: "Amit Ghosh", role: "Captain", status: "break", tables: [], shift: "Evening", ordersToday: 0 },
  { id: "s6", name: "Meera Patel", role: "Manager", status: "active", tables: [], shift: "Full Day", ordersToday: 0 },
];

// --- UTILITY COMPONENTS ---

function Badge({ children, color = "gray" }) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-700",
    orange: "bg-orange-100 text-orange-700",
    blue: "bg-blue-100 text-blue-700",
    gray: "bg-gray-100 text-gray-600",
    purple: "bg-purple-100 text-purple-700",
    yellow: "bg-amber-100 text-amber-700",
  };
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colors[color] || colors.gray}`}>{children}</span>;
}

function StatCard({ icon, label, value, subtext, trend, color = BRAND.primary }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}18` }}>
          {icon}
        </div>
        <span className="text-xs text-gray-500 font-medium">{label}</span>
      </div>
      <div className="text-xl font-bold text-gray-900">{value}</div>
      {subtext && (
        <div className="flex items-center gap-1 mt-1">
          {trend === "up" && <ArrowUpRight size={12} className="text-emerald-500" />}
          {trend === "down" && <ArrowDownRight size={12} className="text-red-500" />}
          <span className={`text-xs ${trend === "up" ? "text-emerald-600" : trend === "down" ? "text-red-600" : "text-gray-500"}`}>{subtext}</span>
        </div>
      )}
    </div>
  );
}

function VegIndicator({ veg }) {
  return (
    <span className={`inline-flex w-3.5 h-3.5 rounded-sm border-2 items-center justify-center flex-shrink-0 ${veg ? "border-green-600" : "border-red-600"}`}>
      <span className={`block w-1.5 h-1.5 rounded-full ${veg ? "bg-green-600" : "bg-red-600"}`} />
    </span>
  );
}

function SectionBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${active ? "text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
      style={active ? { background: BRAND.primary } : {}}>
      {children}
    </button>
  );
}

// Custom tooltip for recharts
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs shadow-lg">
      <p className="font-medium">{label}</p>
      <p className="text-emerald-300">₹{payload[0].value.toLocaleString("en-IN")}</p>
    </div>
  );
}

// ============================================================
// 1. BILLING / POS MODULE
// ============================================================
function BillingModule() {
  const [activeCategory, setActiveCategory] = useState("starters");
  const [cart, setCart] = useState([]);
  const [serviceType, setServiceType] = useState("dine-in");
  const [selectedTable, setSelectedTable] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderNumber] = useState(() => 1043 + Math.floor(Math.random() * 100));

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPaymentDone(false);
    setShowPayment(false);
    setSelectedTable("");
    setSelectedPayment(null);
    setCustomerPhone("");
  }, []);

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  const filteredItems = useMemo(() => {
    if (searchQuery.trim()) {
      return MENU_CATEGORIES.flatMap(c => c.items).filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    const category = MENU_CATEGORIES.find(c => c.id === activeCategory);
    return category ? category.items : [];
  }, [searchQuery, activeCategory]);

  // Payment success screen
  if (paymentDone) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-sm w-full mx-4">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-emerald-50">
            <CheckCircle2 size={36} className="text-emerald-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Payment Received!</h3>
          <p className="text-gray-500 text-sm mb-1">Order #ORD-{orderNumber}</p>
          {selectedTable && <p className="text-gray-400 text-xs mb-2">Table {selectedTable}</p>}
          <p className="text-3xl font-bold mb-1" style={{ color: BRAND.primary }}>₹{total.toLocaleString("en-IN")}</p>
          <p className="text-xs text-gray-400 mb-5">via {selectedPayment || "Cash"} | {totalItems} items</p>
          <div className="flex gap-2 justify-center mb-4">
            <button className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-200 bg-white hover:bg-gray-50 flex items-center gap-1.5 transition-all active:scale-95"><Printer size={14} /> Print Bill</button>
            <button className="px-4 py-2.5 rounded-lg text-sm font-medium text-white flex items-center gap-1.5 transition-all active:scale-95" style={{ background: "#25D366" }}><MessageSquare size={14} /> WhatsApp</button>
          </div>
          <button onClick={clearCart} className="text-sm font-semibold transition-all hover:opacity-80" style={{ color: BRAND.primary }}>Start New Order →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Left: Menu */}
      <div className="flex-1 flex flex-col bg-gray-50 min-w-0">
        {/* Service Type + Search */}
        <div className="p-3 bg-white border-b border-gray-100">
          <div className="flex gap-1.5 mb-2.5">
            {[{ key: "dine-in", icon: <UtensilsCrossed size={13} />, label: "Dine-in" }, { key: "delivery", icon: <Truck size={13} />, label: "Delivery" }, { key: "pickup", icon: <ShoppingBag size={13} />, label: "Pickup" }].map(s => (
              <SectionBtn key={s.key} active={serviceType === s.key} onClick={() => setServiceType(s.key)}>
                <span className="flex items-center gap-1">{s.icon} {s.label}</span>
              </SectionBtn>
            ))}
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search menu items..."
              className="w-full pl-8 pr-8 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100 transition-all" />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Categories */}
        {!searchQuery && (
          <div className="flex gap-1 p-2 overflow-x-auto bg-white border-b border-gray-100" style={{ scrollbarWidth: "none" }}>
            {MENU_CATEGORIES.map(c => (
              <SectionBtn key={c.id} active={activeCategory === c.id} onClick={() => setActiveCategory(c.id)}>
                <span className="flex items-center gap-1"><span>{c.icon}</span> {c.name}</span>
              </SectionBtn>
            ))}
          </div>
        )}

        {/* Search results label */}
        {searchQuery && (
          <div className="px-3 pt-2 pb-1 bg-gray-50">
            <p className="text-xs text-gray-500">{filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""} for "{searchQuery}"</p>
          </div>
        )}

        {/* Items Grid */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400">
              <Search size={24} className="mb-2 opacity-40" />
              <p className="text-sm">No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {filteredItems.map(item => {
                const inCart = cart.find(c => c.id === item.id);
                return (
                  <button key={item.id} onClick={() => addToCart(item)}
                    className={`bg-white rounded-xl p-3 text-left border-2 transition-all relative active:scale-98 ${inCart ? "border-orange-200 bg-orange-50" : "border-gray-100 hover:border-orange-200 hover:shadow-sm"}`}>
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <VegIndicator veg={item.veg} />
                          <span className="text-sm font-medium text-gray-900 leading-tight">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold" style={{ color: BRAND.primary }}>₹{item.price}</span>
                          {item.popular && <span className="text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-medium">Popular</span>}
                        </div>
                      </div>
                      {inCart ? (
                        <span className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold flex-shrink-0 shadow-sm" style={{ background: BRAND.primary }}>{inCart.qty}</span>
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 text-xs flex items-center justify-center flex-shrink-0">
                          <Plus size={12} />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Cart / Bill */}
      <div className="w-72 flex flex-col bg-white border-l border-gray-200 flex-shrink-0">
        <div className="p-3 border-b border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-gray-900 text-sm">Current Order</h3>
            {cart.length > 0 && (
              <button onClick={clearCart} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
                <RotateCcw size={11} /> Clear
              </button>
            )}
          </div>
          {serviceType === "dine-in" && (
            <select value={selectedTable} onChange={e => setSelectedTable(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-orange-300 bg-gray-50">
              <option value="">Select Table</option>
              {INITIAL_TABLES.filter(t => t.status === "available").map(t => (
                <option key={t.id} value={t.name}>{t.name} — {t.seats} seats ({t.area})</option>
              ))}
            </select>
          )}
          {serviceType !== "dine-in" && (
            <input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)}
              placeholder="Customer phone (optional)"
              className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-orange-300 bg-gray-50" />
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 px-4">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <Receipt size={20} className="opacity-40" />
              </div>
              <p className="text-xs text-center">Tap items from the menu to add them here</p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <VegIndicator veg={item.veg} />
                      <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                    </div>
                    <p className="text-xs text-gray-500 ml-5">₹{item.price} x {item.qty}</p>
                  </div>
                  <div className="flex items-center gap-0.5 bg-white rounded-lg border border-gray-200 p-0.5">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors active:scale-90"><Minus size={11} /></button>
                    <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-colors active:scale-90"><Plus size={11} /></button>
                  </div>
                  <span className="text-xs font-bold text-gray-900 w-14 text-right">₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-3 border-t border-gray-200 bg-gray-50">
            <div className="space-y-1 text-xs mb-3">
              <div className="flex justify-between text-gray-500"><span>Subtotal ({totalItems} items)</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between text-gray-500"><span>GST @ 5%</span><span>₹{gst.toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-1.5 border-t border-gray-300"><span>Total</span><span style={{ color: BRAND.primary }}>₹{total.toLocaleString("en-IN")}</span></div>
            </div>

            {!showPayment ? (
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 rounded-lg text-xs font-medium border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center gap-1.5 transition-all active:scale-95">
                  <Printer size={13} /> KOT
                </button>
                <button onClick={() => setShowPayment(true)}
                  className="flex-1 py-2.5 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95 hover:opacity-90"
                  style={{ background: BRAND.primary }}>
                  <CreditCard size={13} /> Settle Bill
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-700">Payment method:</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {[{ icon: <Banknote size={14} />, label: "Cash", color: "#22C55E" }, { icon: <Smartphone size={14} />, label: "UPI", color: "#8B5CF6" }, { icon: <CreditCard size={14} />, label: "Card", color: "#3B82F6" }, { icon: <Globe size={14} />, label: "Wallet", color: "#F59E0B" }].map(p => (
                    <button key={p.label} onClick={() => { setSelectedPayment(p.label); setPaymentDone(true); }}
                      className="flex items-center gap-1.5 p-2.5 rounded-lg border-2 border-gray-200 bg-white hover:border-orange-300 hover:shadow-sm text-xs font-medium transition-all active:scale-95"
                      style={{ "--hover-color": p.color }}>
                      <span style={{ color: p.color }}>{p.icon}</span> {p.label}
                    </button>
                  ))}
                </div>
                <button onClick={() => setShowPayment(false)} className="w-full text-xs text-gray-500 hover:text-gray-700 py-1 transition-colors">← Back to order</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// 2. TABLE MANAGEMENT
// ============================================================
function TableModule() {
  const [filter, setFilter] = useState("all");
  const areas = useMemo(() => [...new Set(INITIAL_TABLES.map(t => t.area))], []);
  const filtered = filter === "all" ? INITIAL_TABLES : INITIAL_TABLES.filter(t => t.area === filter);
  const occupied = INITIAL_TABLES.filter(t => t.status === "occupied").length;
  const totalSeats = INITIAL_TABLES.reduce((s, t) => s + t.seats, 0);
  const occupiedSeats = INITIAL_TABLES.filter(t => t.status === "occupied").reduce((s, t) => s + t.seats, 0);

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Table Management</h2>
          <p className="text-xs text-gray-500">{occupied} of {INITIAL_TABLES.length} tables occupied · {occupiedSeats}/{totalSeats} seats filled</p>
        </div>
        <div className="flex gap-1">
          <SectionBtn active={filter === "all"} onClick={() => setFilter("all")}>All ({INITIAL_TABLES.length})</SectionBtn>
          {areas.map(a => {
            const count = INITIAL_TABLES.filter(t => t.area === a).length;
            return <SectionBtn key={a} active={filter === a} onClick={() => setFilter(a)}>{a} ({count})</SectionBtn>;
          })}
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-400" /> <span className="text-xs text-gray-600">Available</span></div>
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" style={{ background: BRAND.primary }} /> <span className="text-xs text-gray-600">Occupied</span></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {filtered.map(t => (
          <div key={t.id} className={`rounded-xl p-3.5 border-2 transition-all cursor-pointer hover:shadow-md ${t.status === "occupied" ? "border-orange-200 bg-orange-50" : "border-gray-200 bg-white hover:border-emerald-300"}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-base text-gray-900">{t.name}</span>
              <span className={`w-2.5 h-2.5 rounded-full ${t.status === "occupied" ? "" : "bg-emerald-400"}`} style={t.status === "occupied" ? { background: BRAND.primary } : {}} />
            </div>
            <p className="text-xs text-gray-500 mb-0.5">{t.seats} seats · {t.area}</p>
            {t.status === "occupied" && (
              <div className="mt-2 pt-2 border-t border-orange-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs" style={{ color: BRAND.primary }}><Clock size={10} /> {t.mins}m</div>
                  <span className="text-xs font-bold" style={{ color: BRAND.primary }}>₹{(t.orderTotal || 0).toLocaleString("en-IN")}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{t.itemCount || 0} items</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 3. ORDERS / KOT
// ============================================================
function OrdersModule() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") return INITIAL_ORDERS;
    return INITIAL_ORDERS.filter(o => o.status === activeFilter);
  }, [activeFilter]);

  const statusConfig = {
    preparing: { label: "Preparing", color: "yellow", dot: "bg-amber-400" },
    ready: { label: "Ready", color: "orange", dot: "bg-orange-400" },
    served: { label: "Served", color: "blue", dot: "bg-blue-400" },
    completed: { label: "Completed", color: "green", dot: "bg-emerald-400" },
  };

  const filterCounts = useMemo(() => ({
    all: INITIAL_ORDERS.length,
    preparing: INITIAL_ORDERS.filter(o => o.status === "preparing").length,
    ready: INITIAL_ORDERS.filter(o => o.status === "ready").length,
    served: INITIAL_ORDERS.filter(o => o.status === "served").length,
    completed: INITIAL_ORDERS.filter(o => o.status === "completed").length,
  }), []);

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Live Orders</h2>
          <p className="text-xs text-gray-500">{filterCounts.preparing + filterCounts.ready} active orders</p>
        </div>
        <div className="flex gap-1">
          {[{ key: "all", label: "All" }, { key: "preparing", label: "Preparing" }, { key: "ready", label: "Ready" }, { key: "served", label: "Served" }, { key: "completed", label: "Done" }].map(f => (
            <SectionBtn key={f.key} active={activeFilter === f.key} onClick={() => setActiveFilter(f.key)}>
              {f.label} ({filterCounts[f.key]})
            </SectionBtn>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-40 text-gray-400">
          <CheckCircle2 size={24} className="mb-2 opacity-40" />
          <p className="text-sm">No {activeFilter} orders</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredOrders.map(order => {
            const sc = statusConfig[order.status] || statusConfig.completed;
            return (
              <div key={order.id} className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-sm transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-gray-900">{order.id}</span>
                    <Badge color={order.type === "dine-in" ? "blue" : order.type === "delivery" ? "purple" : "orange"}>
                      {order.type === "dine-in" && <><UtensilsCrossed size={10} /> {order.table}</>}
                      {order.type === "delivery" && <><Truck size={10} /> {order.platform || "Direct"}</>}
                      {order.type === "pickup" && <><ShoppingBag size={10} /> Pickup</>}
                    </Badge>
                    {order.captain && <span className="text-xs text-gray-400">by {order.captain}</span>}
                  </div>
                  <Badge color={sc.color}>
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} /> {sc.label}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{order.items} items</span>
                  {order.payment && <Badge color="gray">{order.payment.toUpperCase()}</Badge>}
                  <span className="font-bold text-sm text-gray-900">₹{order.total.toLocaleString("en-IN")}</span>
                  <span className="text-gray-400">{order.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================
// 4. DASHBOARD / ANALYTICS (with recharts)
// ============================================================
function DashboardModule() {
  const s = DAILY_STATS;

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Dashboard</h2>
          <p className="text-xs text-gray-500">Today's performance — Sunday</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live</div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <StatCard icon={<IndianRupee size={16} style={{ color: BRAND.primary }} />} label="Revenue" value={`₹${s.totalRevenue.toLocaleString("en-IN")}`} subtext="+12.5% vs yesterday" trend="up" />
        <StatCard icon={<ClipboardList size={16} style={{ color: BRAND.info }} />} label="Orders" value={s.totalOrders} subtext="+8 vs yesterday" trend="up" color={BRAND.info} />
        <StatCard icon={<Receipt size={16} style={{ color: BRAND.purple }} />} label="Avg Order" value={`₹${s.avgOrderValue}`} subtext="-₹21 vs yesterday" trend="down" color={BRAND.purple} />
        <StatCard icon={<Users size={16} style={{ color: BRAND.success }} />} label="Dine-in" value={s.dineIn} subtext={`${s.delivery} delivery · ${s.pickup} pickup`} color={BRAND.success} />
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Hourly Revenue Chart */}
        <div className="col-span-2 bg-white rounded-xl p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-gray-900">Hourly Revenue</h3>
            <span className="text-xs text-gray-400">Peak: 12pm (₹7,800)</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={s.hourlyData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={BRAND.primary} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={BRAND.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="rev" stroke={BRAND.primary} strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Payment Split Pie */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-2">Payment Split</h3>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={s.paymentSplit} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value" paddingAngle={3}>
                {s.paymentSplit.map((entry, i) => <Cell key={entry.name} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(val) => `₹${val.toLocaleString("en-IN")}`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-1">
            {s.paymentSplit.map(p => (
              <div key={p.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <span className="text-xs text-gray-600">{p.name}</span>
                <span className="text-xs font-medium text-gray-900 ml-auto">₹{(p.value / 1000).toFixed(1)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Weekly Trend */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-2">Weekly Trend</h3>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={s.weeklyTrend}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="rev" fill={BRAND.primary} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Items */}
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Top Selling</h3>
          <div className="space-y-2.5">
            {s.topItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={i === 0 ? { background: BRAND.primary + "20", color: BRAND.primary } : { background: "#f3f4f6", color: "#6b7280" }}>{i+1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                  <div className="h-1 bg-gray-100 rounded-full overflow-hidden mt-0.5">
                    <div className="h-full rounded-full transition-all" style={{ width: `${(item.revenue / s.topItems[0].revenue) * 100}%`, background: BRAND.primary, opacity: 1 - (i * 0.15) }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-gray-900">₹{(item.revenue / 1000).toFixed(1)}k</p>
                  <p className="text-xs text-gray-400">{item.qty} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Aggregator Stats */}
        <div className="space-y-3">
          {[{ key: "zomato", data: s.zomato, color: "#E23744", label: "Zomato" }, { key: "swiggy", data: s.swiggy, color: "#FC8019", label: "Swiggy" }].map(agg => (
            <div key={agg.key} className="bg-white rounded-xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: agg.color }}>{agg.label[0]}</div>
                <div className="flex-1">
                  <span className="text-sm font-bold text-gray-900">{agg.label}</span>
                  <div className="flex items-center gap-1"><Star size={10} className="text-yellow-500 fill-yellow-500" /><span className="text-xs font-medium">{agg.data.avgRating}</span></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{agg.data.orders} orders</span>
                <span className="font-bold text-sm text-gray-900">₹{agg.data.revenue.toLocaleString("en-IN")}</span>
              </div>
            </div>
          ))}
          {/* Quick KPI */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-4 text-white">
            <p className="text-xs text-gray-400 mb-1">Online vs Offline</p>
            <div className="flex items-end gap-2">
              <span className="text-lg font-bold">{Math.round(((s.zomato.orders + s.swiggy.orders) / s.totalOrders) * 100)}%</span>
              <span className="text-xs text-gray-400 pb-0.5">orders online</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 5. INVENTORY
// ============================================================
function InventoryModule() {
  const criticalCount = INVENTORY_ITEMS.filter(i => i.status === "critical").length;
  const lowCount = INVENTORY_ITEMS.filter(i => i.status === "low").length;

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Inventory</h2>
          <p className="text-xs text-gray-500">{criticalCount + lowCount} items need attention</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 bg-white hover:bg-gray-50 flex items-center gap-1 transition-all"><QrCode size={12} /> Scan Invoice</button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white flex items-center gap-1 transition-all" style={{ background: BRAND.primary }}><Plus size={12} /> Add Stock</button>
        </div>
      </div>

      {/* Alerts */}
      {criticalCount > 0 && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2">
          <AlertTriangle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-800">Critical Stock Alert</p>
            <p className="text-xs text-red-600 mt-0.5">{INVENTORY_ITEMS.filter(i => i.status === "critical").map(i => i.name).join(", ")} — below minimum level. Restock immediately.</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Item</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Stock Level</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Min Level</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 px-4 py-3">Updated</th>
                <th className="text-right text-xs font-medium text-gray-500 px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {INVENTORY_ITEMS.map(item => {
                const pct = Math.min((item.stock / (item.minLevel * 3)) * 100, 100);
                const barColor = item.status === "critical" ? BRAND.danger : item.status === "low" ? BRAND.warning : BRAND.success;
                return (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-gray-900">{item.name}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-900 font-medium w-12">{item.stock} {item.unit}</span>
                        <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: barColor }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.minLevel} {item.unit}</td>
                    <td className="px-4 py-3">
                      <Badge color={item.status === "good" ? "green" : item.status === "low" ? "yellow" : "red"}>
                        {item.status === "good" ? "In Stock" : item.status === "low" ? "Low" : "Critical"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">{item.lastUpdated}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-orange-50 transition-all active:scale-95" style={{ color: BRAND.primary }}>
                        Restock
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 6. STAFF
// ============================================================
function StaffModule() {
  const activeCount = STAFF.filter(s => s.status === "active").length;

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">Staff Management</h2>
        <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white flex items-center gap-1 transition-all" style={{ background: BRAND.primary }}><Plus size={12} /> Add Staff</button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <StatCard icon={<Users size={16} style={{ color: BRAND.success }} />} label="On Duty" value={activeCount} subtext={`of ${STAFF.length} total`} color={BRAND.success} />
        <StatCard icon={<Clock size={16} style={{ color: BRAND.warning }} />} label="On Break" value={STAFF.filter(s => s.status === "break").length} color={BRAND.warning} />
        <StatCard icon={<ClipboardList size={16} style={{ color: BRAND.info }} />} label="Orders Handled" value={STAFF.reduce((s, st) => s + st.ordersToday, 0)} subtext="today" color={BRAND.info} />
      </div>

      <div className="space-y-2">
        {STAFF.map(member => (
          <div key={member.id} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-4 hover:shadow-sm transition-all">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: member.status === "active" ? BRAND.primary : "#9CA3AF" }}>
              {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="font-medium text-sm text-gray-900">{member.name}</span>
                <Badge color={member.status === "active" ? "green" : "yellow"}>{member.status === "active" ? "Active" : "On Break"}</Badge>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="font-medium">{member.role}</span>
                <span>{member.shift} Shift</span>
                {member.tables.length > 0 && <span>Tables: {member.tables.join(", ")}</span>}
                {member.ordersToday > 0 && <span>{member.ordersToday} orders today</span>}
              </div>
            </div>
            <button className="text-xs text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-all">
              <Settings size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 7. INTEGRATIONS
// ============================================================
function IntegrationsModule() {
  const integrations = [
    { id: "zomato", name: "Zomato", desc: "Online ordering, delivery & table reservations", status: "connected", color: "#E23744", icon: "Z" },
    { id: "swiggy", name: "Swiggy", desc: "Online ordering & delivery integration", status: "connected", color: "#FC8019", icon: "S" },
    { id: "tally", name: "Tally", desc: "Accounting, GST filing & financial reports", status: "available", color: "#264796", icon: "T" },
    { id: "whatsapp", name: "WhatsApp Business", desc: "E-bills, order updates & customer communication", status: "connected", color: "#25D366", icon: "W" },
    { id: "razorpay", name: "Razorpay", desc: "UPI, cards & payment gateway", status: "connected", color: "#0C2451", icon: "R" },
    { id: "gmb", name: "Google Business", desc: "Reviews, visibility & search presence", status: "available", color: "#4285F4", icon: "G" },
    { id: "dineout", name: "Dineout", desc: "Table reservations & offers", status: "available", color: "#D4213D", icon: "D" },
    { id: "loyalty", name: "EasyRewardz", desc: "Loyalty programs & reward points", status: "available", color: "#FF6B35", icon: "E" },
  ];

  const connected = integrations.filter(i => i.status === "connected").length;

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">Integrations</h2>
        <p className="text-xs text-gray-500">{connected} of {integrations.length} connected</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {integrations.map(ig => (
          <div key={ig.id} className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-sm transition-all">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: ig.color }}>{ig.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-gray-900">{ig.name}</span>
                  <Badge color={ig.status === "connected" ? "green" : "gray"}>
                    {ig.status === "connected" ? "Connected" : "Available"}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{ig.desc}</p>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-gray-100 flex justify-end">
              <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${ig.status === "connected" ? "bg-gray-100 text-gray-600 hover:bg-gray-200" : "text-white hover:opacity-90"}`}
                style={ig.status !== "connected" ? { background: BRAND.primary } : {}}>
                {ig.status === "connected" ? "Configure" : "Connect"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// 8. SETTINGS
// ============================================================
function SettingsModule() {
  const [editSection, setEditSection] = useState(null);

  const sections = [
    { key: "outlet", icon: <Store size={16} />, title: "Outlet Details", fields: [
      { label: "Name", value: "Apna Dhaba" }, { label: "Type", value: "Dine-in + Delivery + Pickup" },
      { label: "Location", value: "Kolkata — 700064" }, { label: "Seating", value: "80 Covers" },
      { label: "Area", value: "3,000 sq ft (carpet)" }, { label: "FSSAI", value: "1019XXXXXXXXXX" },
    ]},
    { key: "tax", icon: <Receipt size={16} />, title: "Tax & Billing", fields: [
      { label: "GST Rate", value: "5% (Restaurant — no ITC)" }, { label: "GSTIN", value: "19XXXXX1234X1ZX" },
      { label: "Service Charge", value: "Disabled" }, { label: "Bill Prefix", value: "AD-" },
      { label: "WhatsApp E-Bill", value: "Enabled", badge: "green" }, { label: "Print KOT", value: "Enabled", badge: "green" },
    ]},
    { key: "hardware", icon: <Printer size={16} />, title: "Hardware", fields: [
      { label: "Bill Printer", value: "Connected", badge: "green" }, { label: "KOT Printer (Kitchen)", value: "Connected", badge: "green" },
      { label: "Cash Drawer", value: "Not Setup", badge: "gray" }, { label: "Weighing Scale", value: "Not Setup", badge: "gray" },
    ]},
    { key: "online", icon: <Globe size={16} />, title: "Online Ordering", fields: [
      { label: "Zomato", value: "Active — synced", badge: "green" }, { label: "Swiggy", value: "Active — synced", badge: "green" },
      { label: "Own Website", value: "Not Setup", badge: "gray" }, { label: "QR Menu", value: "Active", badge: "green" },
    ]},
  ];

  return (
    <div className="p-4 overflow-y-auto h-full">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Settings</h2>
      <div className="max-w-2xl space-y-3">
        {sections.map(section => (
          <div key={section.key} className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">{section.icon} {section.title}</h3>
              <button onClick={() => setEditSection(editSection === section.key ? null : section.key)}
                className="text-xs font-medium transition-all hover:opacity-80" style={{ color: BRAND.primary }}>
                {editSection === section.key ? "Done" : "Edit"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {section.fields.map(f => (
                <div key={f.label} className="flex items-center justify-between py-1">
                  <span className="text-xs text-gray-500">{f.label}</span>
                  {f.badge ? <Badge color={f.badge}>{f.value}</Badge> : <span className="text-sm font-medium text-gray-900">{f.value}</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP SHELL
// ============================================================
const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: <BarChart3 size={18} /> },
  { key: "billing", label: "Billing", icon: <Receipt size={18} /> },
  { key: "tables", label: "Tables", icon: <LayoutGrid size={18} /> },
  { key: "orders", label: "Orders", icon: <ClipboardList size={18} /> },
  { key: "inventory", label: "Inventory", icon: <Package size={18} /> },
  { key: "staff", label: "Staff", icon: <Users size={18} /> },
  { key: "integrations", label: "Integrations", icon: <Layers size={18} /> },
  { key: "settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function ApnaPOS() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [time, setTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const isOnline = true;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 30000); // update every 30s, not every second
    return () => clearInterval(timer);
  }, []);

  const activeOrders = INITIAL_ORDERS.filter(o => o.status === "preparing" || o.status === "ready").length;
  const criticalInventory = INVENTORY_ITEMS.filter(i => i.status === "critical").length;

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard": return <DashboardModule />;
      case "billing": return <BillingModule />;
      case "tables": return <TableModule />;
      case "orders": return <OrdersModule />;
      case "inventory": return <InventoryModule />;
      case "staff": return <StaffModule />;
      case "integrations": return <IntegrationsModule />;
      case "settings": return <SettingsModule />;
      default: return <DashboardModule />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden" style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      {/* Sidebar */}
      <div className="w-56 flex flex-col border-r border-gray-200 bg-white flex-shrink-0">
        {/* Brand */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.primaryDark})` }}>
              <ChefHat size={18} />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight" style={{ color: BRAND.accent }}>{BRAND.name}</h1>
              <p className="text-xs text-gray-400 leading-tight">{BRAND.tagline}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2 px-2 overflow-y-auto">
          {NAV_ITEMS.map(item => (
            <button key={item.key} onClick={() => setActiveModule(item.key)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-all ${activeModule === item.key ? "text-white shadow-sm" : "text-gray-600 hover:bg-gray-100"}`}
              style={activeModule === item.key ? { background: BRAND.primary } : {}}>
              {item.icon}
              <span className="flex-1 text-left">{item.label}</span>
              {item.key === "orders" && activeOrders > 0 && (
                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">{activeOrders}</span>
              )}
              {item.key === "inventory" && criticalInventory > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-bold">{criticalInventory}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom: Outlet Info */}
        <div className="p-3 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: BRAND.accent }}>AD</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-gray-900">Apna Dhaba</p>
              <p className="text-xs text-gray-500">Kolkata · 700064</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {isOnline ? <Wifi size={11} className="text-emerald-500" /> : <WifiOff size={11} className="text-red-500" />}
            <span className={`text-xs font-medium ${isOnline ? "text-emerald-600" : "text-red-600"}`}>{isOnline ? "Online" : "Offline (syncing later)"}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-12 flex items-center justify-between px-4 bg-white border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-gray-900">{NAV_ITEMS.find(n => n.key === activeModule)?.label}</h2>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-xs text-gray-400">Apna Dhaba</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 font-mono tabular-nums">
              {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
            </span>
            <button className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => setNotifications(0)}>
              <Bell size={16} className="text-gray-500" />
              {notifications > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center font-bold" style={{ fontSize: 9 }}>{notifications}</span>}
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:opacity-90 transition-all" style={{ background: BRAND.primary }}>VL</div>
          </div>
        </header>

        {/* Module Content */}
        <main className="flex-1 overflow-hidden">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}