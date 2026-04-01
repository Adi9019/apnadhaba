import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Search, Plus, Minus, ChefHat, LayoutGrid, ClipboardList,
  BarChart3, Package, Users, Settings, Bell, Wifi, WifiOff,
  CreditCard, Banknote, Smartphone, Receipt, Check,
  IndianRupee, ShoppingBag, UtensilsCrossed, Clock, Star,
  Printer, AlertTriangle, CheckCircle2, Layers, Store, Truck,
  QrCode, ArrowUpRight, ArrowDownRight, Globe, MessageSquare,
  RotateCcw, ChevronRight, X,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid,
} from "recharts";

// ============================================================
// APNA POS — Win2000 Edition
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

const INITIAL_TABLES = [
  { id: 1,  name: "T1",  seats: 2, area: "Ground Floor", status: "occupied",  mins: 23, orderTotal: 640,  itemCount: 3 },
  { id: 2,  name: "T2",  seats: 2, area: "Ground Floor", status: "available" },
  { id: 3,  name: "T3",  seats: 2, area: "Ground Floor", status: "occupied",  mins: 45, orderTotal: 1180, itemCount: 5 },
  { id: 4,  name: "T4",  seats: 2, area: "Ground Floor", status: "available" },
  { id: 5,  name: "T5",  seats: 2, area: "Ground Floor", status: "occupied",  mins: 12, orderTotal: 380,  itemCount: 2 },
  { id: 6,  name: "T6",  seats: 4, area: "Ground Floor", status: "available" },
  { id: 7,  name: "T7",  seats: 4, area: "Ground Floor", status: "occupied",  mins: 58, orderTotal: 1520, itemCount: 7 },
  { id: 8,  name: "T8",  seats: 4, area: "Ground Floor", status: "available" },
  { id: 9,  name: "T9",  seats: 4, area: "Ground Floor", status: "available" },
  { id: 10, name: "T10", seats: 4, area: "Ground Floor", status: "occupied",  mins: 8,  orderTotal: 260,  itemCount: 2 },
  { id: 11, name: "T11", seats: 4, area: "First Floor",  status: "available" },
  { id: 12, name: "T12", seats: 4, area: "First Floor",  status: "occupied",  mins: 32, orderTotal: 920,  itemCount: 4 },
  { id: 13, name: "T13", seats: 4, area: "First Floor",  status: "available" },
  { id: 14, name: "T14", seats: 6, area: "First Floor",  status: "occupied",  mins: 18, orderTotal: 1860, itemCount: 8 },
  { id: 15, name: "T15", seats: 6, area: "First Floor",  status: "available" },
  { id: 16, name: "T16", seats: 6, area: "First Floor",  status: "available" },
  { id: 17, name: "T17", seats: 6, area: "Terrace",      status: "occupied",  mins: 40, orderTotal: 2100, itemCount: 9 },
  { id: 18, name: "T18", seats: 6, area: "Terrace",      status: "available" },
  { id: 19, name: "T19", seats: 6, area: "Terrace",      status: "available" },
  { id: 20, name: "T20", seats: 8, area: "Terrace",      status: "occupied",  mins: 5,  orderTotal: 320,  itemCount: 2 },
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
    { name: "Cash",   value: 18200, color: "#006400" },
    { name: "UPI",    value: 19450, color: "#000080" },
    { name: "Card",   value: 8200,  color: "#8B0000" },
    { name: "Wallet", value: 2000,  color: "#806000" },
  ],
  zomato: { orders: 12, revenue: 8400, avgRating: 4.2 },
  swiggy: { orders: 6,  revenue: 4200, avgRating: 4.0 },
  weeklyTrend: [
    { day: "Mon", rev: 38200 }, { day: "Tue", rev: 41500 }, { day: "Wed", rev: 39800 },
    { day: "Thu", rev: 44100 }, { day: "Fri", rev: 52300 }, { day: "Sat", rev: 58900 },
    { day: "Sun", rev: 47850 },
  ],
};

const INITIAL_ORDERS = [
  { id: "ORD-1042", table: "T3",  type: "dine-in",  items: 4, total: 820,  time: "2 min ago",  status: "preparing", payment: null,   captain: "Rahul" },
  { id: "ORD-1041", table: null,  type: "delivery", items: 3, total: 650,  time: "8 min ago",  status: "ready",     payment: "upi",  platform: "Zomato" },
  { id: "ORD-1040", table: "T12", type: "dine-in",  items: 6, total: 1420, time: "15 min ago", status: "served",    payment: "card", captain: "Priya" },
  { id: "ORD-1039", table: null,  type: "pickup",   items: 2, total: 380,  time: "22 min ago", status: "completed", payment: "cash" },
  { id: "ORD-1038", table: "T7",  type: "dine-in",  items: 5, total: 960,  time: "35 min ago", status: "completed", payment: "upi",  captain: "Rahul" },
  { id: "ORD-1037", table: null,  type: "delivery", items: 2, total: 540,  time: "40 min ago", status: "completed", payment: "upi",  platform: "Swiggy" },
  { id: "ORD-1036", table: "T14", type: "dine-in",  items: 8, total: 1860, time: "48 min ago", status: "preparing", payment: null,   captain: "Priya" },
  { id: "ORD-1035", table: null,  type: "delivery", items: 4, total: 780,  time: "55 min ago", status: "ready",     payment: "card", platform: "Zomato" },
];

const INVENTORY_ITEMS = [
  { id: "inv-1",  name: "Chicken",       stock: 12,  minLevel: 5,  unit: "kg", status: "good",     lastUpdated: "2h ago" },
  { id: "inv-2",  name: "Paneer",        stock: 4,   minLevel: 3,  unit: "kg", status: "low",      lastUpdated: "3h ago" },
  { id: "inv-3",  name: "Basmati Rice",  stock: 25,  minLevel: 10, unit: "kg", status: "good",     lastUpdated: "1d ago" },
  { id: "inv-4",  name: "Cooking Oil",   stock: 8,   minLevel: 5,  unit: "L",  status: "good",     lastUpdated: "2d ago" },
  { id: "inv-5",  name: "Onions",        stock: 2,   minLevel: 5,  unit: "kg", status: "critical", lastUpdated: "6h ago" },
  { id: "inv-6",  name: "Tomatoes",      stock: 3,   minLevel: 4,  unit: "kg", status: "low",      lastUpdated: "4h ago" },
  { id: "inv-7",  name: "Cream",         stock: 6,   minLevel: 3,  unit: "L",  status: "good",     lastUpdated: "1d ago" },
  { id: "inv-8",  name: "Butter",        stock: 1.5, minLevel: 2,  unit: "kg", status: "low",      lastUpdated: "5h ago" },
  { id: "inv-9",  name: "Flour (Maida)", stock: 15,  minLevel: 8,  unit: "kg", status: "good",     lastUpdated: "2d ago" },
  { id: "inv-10", name: "Spice Mix",     stock: 3,   minLevel: 2,  unit: "kg", status: "good",     lastUpdated: "3d ago" },
];

const STAFF = [
  { id: "s1", name: "Rahul Kumar",   role: "Captain", status: "active", tables: ["T1","T3","T5","T7"], shift: "Morning",  ordersToday: 18 },
  { id: "s2", name: "Priya Singh",   role: "Captain", status: "active", tables: ["T12","T14","T17"],   shift: "Morning",  ordersToday: 14 },
  { id: "s3", name: "Arjun Das",     role: "Biller",  status: "active", tables: [],                    shift: "Morning",  ordersToday: 36 },
  { id: "s4", name: "Suman Mondal",  role: "Chef",    status: "active", tables: [],                    shift: "Morning",  ordersToday: 0  },
  { id: "s5", name: "Amit Ghosh",    role: "Captain", status: "break",  tables: [],                    shift: "Evening",  ordersToday: 0  },
  { id: "s6", name: "Meera Patel",   role: "Manager", status: "active", tables: [],                    shift: "Full Day", ordersToday: 0  },
];

// ============================================================
// UTILITY COMPONENTS — Win2000 styled
// ============================================================

function WinBadge({ children, color = "gray" }) {
  return (
    <span className={`win-badge win-badge-${color}`}>{children}</span>
  );
}

function WinBtn({ children, onClick, primary, className = "", style = {} }) {
  return (
    <button
      onClick={onClick}
      className={`win-btn ${primary ? "win-btn-primary" : ""} ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}

function WinPanel({ title, children, className = "" }) {
  return (
    <div className={`win-window ${className}`} style={{ marginBottom: 6 }}>
      <div className="win-titlebar" style={{ fontSize: 11 }}>
        <span style={{ fontSize: 12 }}>📋</span> {title}
      </div>
      <div style={{ padding: 8, background: "#d4d0c8" }}>{children}</div>
    </div>
  );
}

function StatCard({ icon, label, value, subtext, trend }) {
  return (
    <div className="win-inset" style={{ padding: "6px 10px", background: "#fff", flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
        <span style={{ fontSize: 14 }}>{icon}</span>
        <span style={{ fontSize: 10, color: "#666", fontWeight: "bold", textTransform: "uppercase" }}>{label}</span>
      </div>
      <div style={{ fontSize: 16, fontWeight: "bold", color: "#000080" }}>{value}</div>
      {subtext && (
        <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 1 }}>
          {trend === "up" && <ArrowUpRight size={10} style={{ color: "#006400" }} />}
          {trend === "down" && <ArrowDownRight size={10} style={{ color: "#8b0000" }} />}
          <span style={{ fontSize: 10, color: trend === "up" ? "#006400" : trend === "down" ? "#8b0000" : "#666" }}>
            {subtext}
          </span>
        </div>
      )}
    </div>
  );
}

function VegIndicator({ veg }) {
  return (
    <span style={{
      display: "inline-flex", width: 12, height: 12, border: `2px solid ${veg ? "#006400" : "#8b0000"}`,
      alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>
      <span style={{ display: "block", width: 6, height: 6, borderRadius: "50%", background: veg ? "#006400" : "#8b0000" }} />
    </span>
  );
}

function SectionBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`win-btn ${active ? "" : ""}`}
      style={active ? {
        borderTop:    "1px solid #808080",
        borderLeft:   "1px solid #808080",
        borderRight:  "1px solid #fff",
        borderBottom: "1px solid #fff",
        background:   "#b8d4f8",
        fontWeight:   "bold",
        color:        "#000080",
      } : {}}
    >
      {children}
    </button>
  );
}

function WinChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="win-inset" style={{ background: "#ffffcc", padding: "3px 8px", fontSize: 11, border: "1px solid #808080" }}>
      <p style={{ fontWeight: "bold" }}>{label}</p>
      <p style={{ color: "#000080" }}>₹{payload[0].value.toLocaleString("en-IN")}</p>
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

  if (paymentDone) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", background: "#d4d0c8" }}>
        <div className="win-window" style={{ width: 320, textAlign: "center" }}>
          <div className="win-titlebar">
            <span>✅</span> Payment Successful
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ fontSize: 32 }}>✅</div>
            <h3 style={{ fontSize: 14, fontWeight: "bold", margin: "8px 0 4px" }}>Payment Received!</h3>
            <p style={{ fontSize: 11, color: "#444", margin: "2px 0" }}>Order #ORD-{orderNumber}</p>
            {selectedTable && <p style={{ fontSize: 11, color: "#666" }}>Table {selectedTable}</p>}
            <p style={{ fontSize: 22, fontWeight: "bold", color: "#000080", margin: "8px 0 2px" }}>₹{total.toLocaleString("en-IN")}</p>
            <p style={{ fontSize: 10, color: "#666", marginBottom: 16 }}>via {selectedPayment || "Cash"} | {totalItems} items</p>
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 10 }}>
              <WinBtn><Printer size={12} /> Print Bill</WinBtn>
              <WinBtn><MessageSquare size={12} /> WhatsApp</WinBtn>
            </div>
            <WinBtn primary onClick={clearCart} style={{ width: "100%" }}>Start New Order</WinBtn>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100%", background: "#d4d0c8" }}>
      {/* Left: Menu */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Toolbar */}
        <div className="win-toolbar" style={{ flexWrap: "wrap", gap: 4, padding: "4px 6px", borderBottom: "2px solid" }}>
          <span style={{ fontSize: 11, fontWeight: "bold", marginRight: 4 }}>Type:</span>
          {[{ key: "dine-in", label: "Dine-in" }, { key: "delivery", label: "Delivery" }, { key: "pickup", label: "Pickup" }].map(s => (
            <SectionBtn key={s.key} active={serviceType === s.key} onClick={() => setServiceType(s.key)}>
              {s.label}
            </SectionBtn>
          ))}
          <div className="win-sep" />
          <div style={{ position: "relative", flex: 1, minWidth: 120 }}>
            <Search size={11} style={{ position: "absolute", left: 4, top: "50%", transform: "translateY(-50%)", color: "#666" }} />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search menu..."
              className="win-input"
              style={{ paddingLeft: 20, paddingRight: searchQuery ? 20 : 4 }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")}
                style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#666", padding: 0 }}>
                <X size={11} />
              </button>
            )}
          </div>
        </div>

        {/* Category tabs */}
        {!searchQuery && (
          <div className="win-toolbar" style={{ gap: 2, overflowX: "auto" }}>
            {MENU_CATEGORIES.map(c => (
              <SectionBtn key={c.id} active={activeCategory === c.id} onClick={() => setActiveCategory(c.id)}>
                {c.icon} {c.name}
              </SectionBtn>
            ))}
          </div>
        )}

        {searchQuery && (
          <div style={{ padding: "3px 8px", fontSize: 11, color: "#444", background: "#c8c4bc", borderBottom: "1px solid #808080" }}>
            {filteredItems.length} result(s) for &quot;{searchQuery}&quot;
          </div>
        )}

        {/* Items Grid */}
        <div style={{ flex: 1, overflowY: "auto", padding: 6 }}>
          {filteredItems.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 120, color: "#666" }}>
              <Search size={20} style={{ marginBottom: 6, opacity: 0.4 }} />
              <span style={{ fontSize: 11 }}>No items found</span>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 4 }}>
              {filteredItems.map(item => {
                const inCart = cart.find(c => c.id === item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="win-btn"
                    style={{
                      textAlign: "left",
                      padding: "6px 8px",
                      display: "block",
                      height: "auto",
                      minWidth: 0,
                      width: "100%",
                      background: inCart ? "#b8d4f8" : "#d4d0c8",
                      borderColor: inCart ? "#000080 #fff #fff #000080" : undefined,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 6 }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
                          <VegIndicator veg={item.veg} />
                          <span style={{ fontSize: 11, fontWeight: "bold", color: "#000" }}>{item.name}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{ fontSize: 11, fontWeight: "bold", color: "#000080" }}>₹{item.price}</span>
                          {item.popular && <span className="win-badge win-badge-yellow">★ Popular</span>}
                        </div>
                      </div>
                      {inCart ? (
                        <span style={{ width: 20, height: 20, background: "#000080", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: "bold", flexShrink: 0 }}>{inCart.qty}</span>
                      ) : (
                        <span style={{ width: 20, height: 20, border: "1px solid #808080", background: "#d4d0c8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Plus size={11} />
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

      {/* Right: Cart */}
      <div style={{ width: 240, display: "flex", flexDirection: "column", borderLeft: "2px solid #808080", background: "#d4d0c8", flexShrink: 0 }}>
        {/* Cart header */}
        <div className="win-titlebar" style={{ fontSize: 11 }}>
          <Receipt size={12} /> Current Order
          {cart.length > 0 && (
            <button onClick={clearCart} style={{ marginLeft: "auto", background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 10, display: "flex", alignItems: "center", gap: 2 }}>
              <RotateCcw size={10} /> Clear
            </button>
          )}
        </div>

        {/* Table/Phone selector */}
        <div style={{ padding: "4px 6px", borderBottom: "1px solid #808080" }}>
          {serviceType === "dine-in" ? (
            <select
              value={selectedTable}
              onChange={e => setSelectedTable(e.target.value)}
              className="win-input win-select"
            >
              <option value="">-- Select Table --</option>
              {INITIAL_TABLES.filter(t => t.status === "available").map(t => (
                <option key={t.id} value={t.name}>{t.name} — {t.seats} seats ({t.area})</option>
              ))}
            </select>
          ) : (
            <input
              value={customerPhone}
              onChange={e => setCustomerPhone(e.target.value)}
              placeholder="Customer phone (optional)"
              className="win-input"
            />
          )}
        </div>

        {/* Cart items */}
        <div style={{ flex: 1, overflowY: "auto", padding: 4 }}>
          {cart.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "#666", padding: "0 12px" }}>
              <Receipt size={18} style={{ opacity: 0.3, marginBottom: 6 }} />
              <span style={{ fontSize: 10, textAlign: "center" }}>Tap menu items to add</span>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {cart.map(item => (
                <div key={item.id} className="win-inset" style={{ padding: "3px 5px", display: "flex", alignItems: "center", gap: 4 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                      <VegIndicator veg={item.veg} />
                      <span style={{ fontSize: 10, fontWeight: "bold", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</span>
                    </div>
                    <span style={{ fontSize: 10, color: "#666", marginLeft: 15 }}>₹{item.price} x {item.qty}</span>
                  </div>
                  <div className="bevel-raised" style={{ display: "flex", alignItems: "center", background: "#d4d0c8" }}>
                    <button onClick={() => updateQty(item.id, -1)} className="win-btn" style={{ padding: "1px 5px", minWidth: 0 }}><Minus size={10} /></button>
                    <span style={{ fontSize: 10, fontWeight: "bold", width: 16, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="win-btn" style={{ padding: "1px 5px", minWidth: 0 }}><Plus size={10} /></button>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: "bold", width: 42, textAlign: "right", color: "#000080" }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bill summary + payment */}
        {cart.length > 0 && (
          <div style={{ padding: 6, borderTop: "2px solid #808080" }}>
            <div className="win-inset" style={{ padding: "4px 8px", marginBottom: 6, fontSize: 11 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, color: "#666" }}>
                <span>GST @ 5%</span>
                <span>₹{gst.toLocaleString("en-IN")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: 13, borderTop: "1px solid #808080", paddingTop: 3, color: "#000080" }}>
                <span>TOTAL</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {!showPayment ? (
              <div style={{ display: "flex", gap: 4 }}>
                <WinBtn style={{ flex: 1 }}><Printer size={11} /> KOT</WinBtn>
                <WinBtn primary onClick={() => setShowPayment(true)} style={{ flex: 1, color: "#000080" }}>
                  <CreditCard size={11} /> Settle
                </WinBtn>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: 10, fontWeight: "bold", marginBottom: 4 }}>Select Payment Method:</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, marginBottom: 4 }}>
                  {[
                    { icon: <Banknote size={12} />, label: "Cash" },
                    { icon: <Smartphone size={12} />, label: "UPI" },
                    { icon: <CreditCard size={12} />, label: "Card" },
                    { icon: <Globe size={12} />, label: "Wallet" },
                  ].map(p => (
                    <WinBtn key={p.label} onClick={() => { setSelectedPayment(p.label); setPaymentDone(true); }} style={{ fontSize: 10, padding: "3px 4px" }}>
                      {p.icon} {p.label}
                    </WinBtn>
                  ))}
                </div>
                <button onClick={() => setShowPayment(false)} style={{ background: "none", border: "none", fontSize: 10, cursor: "pointer", color: "#444", textDecoration: "underline" }}>
                  ← Back
                </button>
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
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      {/* Toolbar */}
      <div className="win-toolbar" style={{ marginBottom: 6 }}>
        <span style={{ fontWeight: "bold", fontSize: 11, marginRight: 6 }}>View:</span>
        <SectionBtn active={filter === "all"} onClick={() => setFilter("all")}>All ({INITIAL_TABLES.length})</SectionBtn>
        {areas.map(a => (
          <SectionBtn key={a} active={filter === a} onClick={() => setFilter(a)}>
            {a} ({INITIAL_TABLES.filter(t => t.area === a).length})
          </SectionBtn>
        ))}
        <div className="win-sep" />
        <span style={{ fontSize: 10, color: "#444" }}>
          {occupied}/{INITIAL_TABLES.length} occupied · {occupiedSeats}/{totalSeats} seats
        </span>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 12, marginBottom: 8, padding: "2px 4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 12, height: 12, background: "#006400", display: "inline-block", border: "1px solid #000" }} />
          <span style={{ fontSize: 11 }}>Available</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 12, height: 12, background: "#000080", display: "inline-block", border: "1px solid #000" }} />
          <span style={{ fontSize: 11 }}>Occupied</span>
        </div>
      </div>

      {/* Tables Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 6 }}>
        {filtered.map(t => (
          <div
            key={t.id}
            className="win-window"
            style={{ cursor: "pointer", background: t.status === "occupied" ? "#e8f0ff" : "#d4d0c8" }}
          >
            <div
              className="win-titlebar"
              style={{
                background: t.status === "occupied"
                  ? "linear-gradient(90deg, #000080 0%, #4169e1 100%)"
                  : "linear-gradient(90deg, #006400 0%, #228b22 100%)",
                fontSize: 10, padding: "2px 5px",
              }}
            >
              {t.name}
              <span style={{ marginLeft: "auto", opacity: 0.8, fontSize: 9 }}>
                {t.seats}p
              </span>
            </div>
            <div style={{ padding: "5px 7px" }}>
              <div style={{ fontSize: 10, color: "#444", marginBottom: 2 }}>{t.area}</div>
              {t.status === "occupied" && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10 }}>
                    <span style={{ color: "#444" }}>{t.mins}min</span>
                    <span style={{ fontWeight: "bold", color: "#000080" }}>₹{(t.orderTotal || 0).toLocaleString("en-IN")}</span>
                  </div>
                  <div style={{ fontSize: 10, color: "#666" }}>{t.itemCount} items</div>
                </>
              )}
              {t.status === "available" && (
                <div style={{ fontSize: 10, color: "#006400", fontWeight: "bold" }}>Available</div>
              )}
            </div>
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
    preparing: { label: "Preparing", color: "yellow" },
    ready:     { label: "Ready",     color: "orange" },
    served:    { label: "Served",    color: "blue"   },
    completed: { label: "Completed", color: "green"  },
  };

  const filterCounts = useMemo(() => ({
    all: INITIAL_ORDERS.length,
    preparing: INITIAL_ORDERS.filter(o => o.status === "preparing").length,
    ready:     INITIAL_ORDERS.filter(o => o.status === "ready").length,
    served:    INITIAL_ORDERS.filter(o => o.status === "served").length,
    completed: INITIAL_ORDERS.filter(o => o.status === "completed").length,
  }), []);

  return (
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      <div className="win-toolbar" style={{ marginBottom: 6 }}>
        <span style={{ fontWeight: "bold", fontSize: 11, marginRight: 6 }}>Filter:</span>
        {[
          { key: "all",       label: "All"       },
          { key: "preparing", label: "Preparing" },
          { key: "ready",     label: "Ready"     },
          { key: "served",    label: "Served"    },
          { key: "completed", label: "Done"      },
        ].map(f => (
          <SectionBtn key={f.key} active={activeFilter === f.key} onClick={() => setActiveFilter(f.key)}>
            {f.label} ({filterCounts[f.key]})
          </SectionBtn>
        ))}
        <div className="win-sep" />
        <span style={{ fontSize: 10, color: "#444" }}>
          {filterCounts.preparing + filterCounts.ready} active
        </span>
      </div>

      {filteredOrders.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 120, color: "#666" }}>
          <CheckCircle2 size={20} style={{ opacity: 0.3, marginBottom: 6 }} />
          <span style={{ fontSize: 11 }}>No {activeFilter} orders</span>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {filteredOrders.map(order => {
            const sc = statusConfig[order.status] || statusConfig.completed;
            return (
              <div key={order.id} className="win-window" style={{ background: "#fff" }}>
                <div className="win-titlebar" style={{ fontSize: 10 }}>
                  <span>{order.id}</span>
                  <WinBadge color={order.type === "dine-in" ? "blue" : order.type === "delivery" ? "purple" : "orange"}>
                    {order.type === "dine-in" ? `Table ${order.table}` : order.type === "delivery" ? `🚚 ${order.platform || "Direct"}` : "Pickup"}
                  </WinBadge>
                  {order.captain && <span style={{ marginLeft: 4, opacity: 0.8, fontSize: 9 }}>by {order.captain}</span>}
                  <WinBadge color={sc.color} style={{ marginLeft: "auto" }}>{sc.label}</WinBadge>
                </div>
                <div style={{ padding: "4px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11 }}>{order.items} items</span>
                  {order.payment && <WinBadge color="gray">{order.payment.toUpperCase()}</WinBadge>}
                  <span style={{ fontSize: 12, fontWeight: "bold", color: "#000080" }}>₹{order.total.toLocaleString("en-IN")}</span>
                  <span style={{ fontSize: 10, color: "#666" }}>{order.time}</span>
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
// 4. DASHBOARD
// ============================================================
function DashboardModule() {
  const s = DAILY_STATS;

  return (
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      {/* Header */}
      <div className="win-toolbar" style={{ marginBottom: 6, justifyContent: "space-between" }}>
        <span style={{ fontWeight: "bold" }}>Dashboard — Today (Sunday)</span>
        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#006400", display: "inline-block" }} className="animate-pulse-dot" />
          <span style={{ color: "#006400", fontWeight: "bold" }}>LIVE</span>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, marginBottom: 6 }}>
        <StatCard icon={<IndianRupee size={14} />} label="Revenue" value={`₹${s.totalRevenue.toLocaleString("en-IN")}`} subtext="+12.5% vs yesterday" trend="up" />
        <StatCard icon={<ClipboardList size={14} />} label="Orders" value={s.totalOrders} subtext="+8 vs yesterday" trend="up" />
        <StatCard icon={<Receipt size={14} />} label="Avg Order" value={`₹${s.avgOrderValue}`} subtext="-₹21 vs yesterday" trend="down" />
        <StatCard icon={<Users size={14} />} label="Dine-in" value={s.dineIn} subtext={`${s.delivery} delivery · ${s.pickup} pickup`} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 6, marginBottom: 6 }}>
        {/* Hourly Revenue */}
        <div className="win-window">
          <div className="win-titlebar" style={{ fontSize: 10 }}>
            📊 Hourly Revenue — Peak: 12pm (₹7,800)
          </div>
          <div style={{ padding: 8 }}>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={s.hourlyData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#000080" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#000080" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#b8b4ac" />
                <XAxis dataKey="hour" tick={{ fontSize: 9, fill: "#444" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#444" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<WinChartTooltip />} />
                <Area type="monotone" dataKey="rev" stroke="#000080" strokeWidth={1} fill="url(#revGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Split */}
        <div className="win-window">
          <div className="win-titlebar" style={{ fontSize: 10 }}>💳 Payment Split</div>
          <div style={{ padding: 8 }}>
            <ResponsiveContainer width="100%" height={100}>
              <PieChart>
                <Pie data={s.paymentSplit} cx="50%" cy="50%" innerRadius={25} outerRadius={42} dataKey="value" paddingAngle={2}>
                  {s.paymentSplit.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(val) => `₹${val.toLocaleString("en-IN")}`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginTop: 4 }}>
              {s.paymentSplit.map(p => (
                <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10 }}>
                  <span style={{ width: 8, height: 8, background: p.color, display: "inline-block", border: "1px solid #000", flexShrink: 0 }} />
                  <span>{p.name}</span>
                  <span style={{ marginLeft: "auto", fontWeight: "bold" }}>₹{(p.value/1000).toFixed(1)}k</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
        {/* Weekly Trend */}
        <div className="win-window">
          <div className="win-titlebar" style={{ fontSize: 10 }}>📈 Weekly Trend</div>
          <div style={{ padding: 8 }}>
            <ResponsiveContainer width="100%" height={110}>
              <BarChart data={s.weeklyTrend}>
                <XAxis dataKey="day" tick={{ fontSize: 9, fill: "#444" }} axisLine={false} tickLine={false} />
                <Tooltip content={<WinChartTooltip />} />
                <Bar dataKey="rev" fill="#000080" radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Items */}
        <div className="win-window">
          <div className="win-titlebar" style={{ fontSize: 10 }}>🏆 Top Selling Items</div>
          <div style={{ padding: 8 }}>
            {s.topItems.map((item, i) => (
              <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                <span style={{ width: 16, height: 16, background: i === 0 ? "#000080" : "#d4d0c8", color: i === 0 ? "#fff" : "#444", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: "bold", border: "1px solid #808080", flexShrink: 0 }}>{i+1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: "bold", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</div>
                  <div className="win-progress" style={{ marginTop: 2 }}>
                    <div className="win-progress-fill" style={{ width: `${(item.revenue / s.topItems[0].revenue) * 100}%` }} />
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: "bold", color: "#000080" }}>₹{(item.revenue/1000).toFixed(1)}k</div>
                  <div style={{ fontSize: 9, color: "#666" }}>{item.qty} sold</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Aggregators */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {[{ key: "zomato", data: s.zomato, color: "#8b0000", label: "Zomato" }, { key: "swiggy", data: s.swiggy, color: "#804000", label: "Swiggy" }].map(agg => (
            <div key={agg.key} className="win-window" style={{ flex: 1 }}>
              <div className="win-titlebar" style={{ fontSize: 10, background: `linear-gradient(90deg, ${agg.color} 0%, ${agg.color}aa 100%)` }}>
                {agg.label[0]} {agg.label}
                <span style={{ marginLeft: 4, fontSize: 9 }}>⭐ {agg.data.avgRating}</span>
              </div>
              <div style={{ padding: "4px 8px", display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                <span style={{ color: "#444" }}>{agg.data.orders} orders</span>
                <span style={{ fontWeight: "bold", color: "#000080" }}>₹{agg.data.revenue.toLocaleString("en-IN")}</span>
              </div>
            </div>
          ))}
          <div className="win-window" style={{ flex: 1 }}>
            <div className="win-titlebar" style={{ fontSize: 10, background: "linear-gradient(90deg, #333 0%, #666 100%)" }}>
              🌐 Online vs Offline
            </div>
            <div style={{ padding: "6px 8px", textAlign: "center" }}>
              <span style={{ fontSize: 18, fontWeight: "bold", color: "#000080" }}>
                {Math.round(((s.zomato.orders + s.swiggy.orders) / s.totalOrders) * 100)}%
              </span>
              <div style={{ fontSize: 10, color: "#444" }}>orders online</div>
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
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      <div className="win-toolbar" style={{ marginBottom: 6, justifyContent: "space-between" }}>
        <span style={{ fontWeight: "bold" }}>Inventory — {criticalCount + lowCount} items need attention</span>
        <div style={{ display: "flex", gap: 4 }}>
          <WinBtn><QrCode size={11} /> Scan Invoice</WinBtn>
          <WinBtn primary><Plus size={11} /> Add Stock</WinBtn>
        </div>
      </div>

      {criticalCount > 0 && (
        <div className="win-inset" style={{ padding: "6px 10px", marginBottom: 8, background: "#ffe0e0", borderColor: "#8b0000", display: "flex", alignItems: "flex-start", gap: 8 }}>
          <AlertTriangle size={14} style={{ color: "#8b0000", flexShrink: 0, marginTop: 1 }} />
          <div>
            <div style={{ fontSize: 11, fontWeight: "bold", color: "#8b0000" }}>⚠ Critical Stock Alert</div>
            <div style={{ fontSize: 10, color: "#8b0000" }}>
              {INVENTORY_ITEMS.filter(i => i.status === "critical").map(i => i.name).join(", ")} — below minimum level!
            </div>
          </div>
        </div>
      )}

      <div className="win-window">
        <div className="win-titlebar" style={{ fontSize: 10 }}>📦 Stock Levels</div>
        <div style={{ overflowX: "auto" }}>
          <table className="win-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Stock</th>
                <th>Min Level</th>
                <th>Status</th>
                <th>Updated</th>
                <th style={{ textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {INVENTORY_ITEMS.map(item => {
                const pct = Math.min((item.stock / (item.minLevel * 3)) * 100, 100);
                const barColor = item.status === "critical" ? "#8b0000" : item.status === "low" ? "#806000" : "#006400";
                return (
                  <tr key={item.id}>
                    <td style={{ fontWeight: "bold" }}>{item.name}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 44 }}>{item.stock} {item.unit}</span>
                        <div className="win-progress" style={{ width: 60 }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: barColor }} />
                        </div>
                      </div>
                    </td>
                    <td>{item.minLevel} {item.unit}</td>
                    <td>
                      <WinBadge color={item.status === "good" ? "green" : item.status === "low" ? "yellow" : "red"}>
                        {item.status === "good" ? "In Stock" : item.status === "low" ? "Low" : "Critical"}
                      </WinBadge>
                    </td>
                    <td style={{ color: "#666" }}>{item.lastUpdated}</td>
                    <td style={{ textAlign: "right" }}>
                      <WinBtn style={{ fontSize: 10, padding: "2px 8px" }}>Restock</WinBtn>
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
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      <div className="win-toolbar" style={{ marginBottom: 6, justifyContent: "space-between" }}>
        <span style={{ fontWeight: "bold" }}>Staff Management</span>
        <WinBtn primary><Plus size={11} /> Add Staff</WinBtn>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 8 }}>
        <StatCard icon={<Users size={14} />} label="On Duty" value={activeCount} subtext={`of ${STAFF.length} total`} />
        <StatCard icon={<Clock size={14} />} label="On Break" value={STAFF.filter(s => s.status === "break").length} />
        <StatCard icon={<ClipboardList size={14} />} label="Orders Handled" value={STAFF.reduce((s, st) => s + st.ordersToday, 0)} subtext="today" />
      </div>

      <div className="win-window">
        <div className="win-titlebar" style={{ fontSize: 10 }}>👥 Staff on Shift</div>
        <table className="win-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Shift</th>
              <th>Tables</th>
              <th>Orders Today</th>
              <th style={{ textAlign: "right" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {STAFF.map(member => (
              <tr key={member.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 22, height: 22, background: member.status === "active" ? "#000080" : "#808080", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: "bold", flexShrink: 0 }}>
                      {member.name.split(" ").map(n => n[0]).join("").slice(0,2)}
                    </span>
                    <span style={{ fontWeight: "bold" }}>{member.name}</span>
                  </div>
                </td>
                <td>{member.role}</td>
                <td><WinBadge color={member.status === "active" ? "green" : "yellow"}>{member.status === "active" ? "Active" : "On Break"}</WinBadge></td>
                <td>{member.shift}</td>
                <td>{member.tables.length > 0 ? member.tables.join(", ") : "—"}</td>
                <td style={{ textAlign: "center" }}>{member.ordersToday || "—"}</td>
                <td style={{ textAlign: "right" }}><WinBtn style={{ fontSize: 10, padding: "2px 8px" }}><Settings size={11} /></WinBtn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// 7. INTEGRATIONS
// ============================================================
function IntegrationsModule() {
  const integrations = [
    { id: "zomato",    name: "Zomato",           desc: "Online ordering, delivery & reservations",  status: "connected", color: "#8b0000", icon: "Z" },
    { id: "swiggy",    name: "Swiggy",            desc: "Online ordering & delivery integration",    status: "connected", color: "#804000", icon: "S" },
    { id: "tally",     name: "Tally",             desc: "Accounting, GST filing & reports",          status: "available", color: "#003366", icon: "T" },
    { id: "whatsapp",  name: "WhatsApp Business", desc: "E-bills, order updates & communication",    status: "connected", color: "#006400", icon: "W" },
    { id: "razorpay",  name: "Razorpay",          desc: "UPI, cards & payment gateway",              status: "connected", color: "#000080", icon: "R" },
    { id: "gmb",       name: "Google Business",   desc: "Reviews, visibility & search presence",     status: "available", color: "#333",    icon: "G" },
    { id: "dineout",   name: "Dineout",           desc: "Table reservations & offers",               status: "available", color: "#8b0000", icon: "D" },
    { id: "loyalty",   name: "EasyRewardz",       desc: "Loyalty programs & reward points",          status: "available", color: "#804000", icon: "E" },
  ];

  const connected = integrations.filter(i => i.status === "connected").length;

  return (
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      <div className="win-toolbar" style={{ marginBottom: 6 }}>
        <span style={{ fontWeight: "bold" }}>Integrations — {connected} of {integrations.length} connected</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
        {integrations.map(ig => (
          <div key={ig.id} className="win-window">
            <div className="win-titlebar" style={{ fontSize: 10, background: `linear-gradient(90deg, ${ig.color} 0%, ${ig.color}99 100%)` }}>
              <span style={{ width: 16, height: 16, background: ig.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: "bold", border: "1px solid rgba(255,255,255,0.4)", flexShrink: 0 }}>{ig.icon}</span>
              {ig.name}
              <WinBadge color={ig.status === "connected" ? "green" : "gray"} style={{ marginLeft: "auto" }}>
                {ig.status === "connected" ? "Connected" : "Available"}
              </WinBadge>
            </div>
            <div style={{ padding: "6px 8px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8 }}>
              <p style={{ fontSize: 10, color: "#444", margin: 0, flex: 1 }}>{ig.desc}</p>
              <WinBtn primary={ig.status !== "connected"} style={{ fontSize: 10, padding: "2px 8px", flexShrink: 0 }}>
                {ig.status === "connected" ? "Configure" : "Connect"}
              </WinBtn>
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
    { key: "outlet", icon: "🏪", title: "Outlet Details", fields: [
      { label: "Name",       value: "Apna Dhaba" },
      { label: "Type",       value: "Dine-in + Delivery + Pickup" },
      { label: "Location",   value: "Kolkata — 700064" },
      { label: "Seating",    value: "80 Covers" },
      { label: "Area",       value: "3,000 sq ft (carpet)" },
      { label: "FSSAI",      value: "1019XXXXXXXXXX" },
    ]},
    { key: "tax", icon: "🧾", title: "Tax & Billing", fields: [
      { label: "GST Rate",         value: "5% (Restaurant — no ITC)" },
      { label: "GSTIN",            value: "19XXXXX1234X1ZX" },
      { label: "Service Charge",   value: "Disabled",   badge: "gray"  },
      { label: "Bill Prefix",      value: "AD-" },
      { label: "WhatsApp E-Bill",  value: "Enabled",    badge: "green" },
      { label: "Print KOT",        value: "Enabled",    badge: "green" },
    ]},
    { key: "hardware", icon: "🖨", title: "Hardware", fields: [
      { label: "Bill Printer",        value: "Connected",  badge: "green" },
      { label: "KOT Printer",         value: "Connected",  badge: "green" },
      { label: "Cash Drawer",         value: "Not Setup",  badge: "gray"  },
      { label: "Weighing Scale",      value: "Not Setup",  badge: "gray"  },
    ]},
    { key: "online", icon: "🌐", title: "Online Ordering", fields: [
      { label: "Zomato",      value: "Active — synced", badge: "green" },
      { label: "Swiggy",      value: "Active — synced", badge: "green" },
      { label: "Own Website", value: "Not Setup",        badge: "gray"  },
      { label: "QR Menu",     value: "Active",           badge: "green" },
    ]},
  ];

  return (
    <div style={{ padding: 8, overflowY: "auto", height: "100%", background: "#d4d0c8" }}>
      <div className="win-toolbar" style={{ marginBottom: 8 }}>
        <span style={{ fontWeight: "bold" }}>⚙ Settings — Apna Dhaba</span>
      </div>
      <div style={{ maxWidth: 600, display: "flex", flexDirection: "column", gap: 8 }}>
        {sections.map(section => (
          <div key={section.key} className="win-window">
            <div className="win-titlebar" style={{ fontSize: 11 }}>
              {section.icon} {section.title}
              <button
                onClick={() => setEditSection(editSection === section.key ? null : section.key)}
                className="win-btn"
                style={{ marginLeft: "auto", fontSize: 10, padding: "0 6px", minWidth: 0, height: 18 }}
              >
                {editSection === section.key ? "Done" : "Edit"}
              </button>
            </div>
            <div style={{ padding: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px 24px" }}>
                {section.fields.map(f => (
                  <div key={f.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "3px 0", borderBottom: "1px dotted #b8b4ac" }}>
                    <span style={{ fontSize: 11, color: "#444" }}>{f.label}</span>
                    {f.badge ? (
                      <WinBadge color={f.badge}>{f.value}</WinBadge>
                    ) : (
                      <span style={{ fontSize: 11, fontWeight: "bold" }}>{f.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP SHELL — Windows 2000 Edition
// ============================================================
const NAV_ITEMS = [
  { key: "dashboard",    label: "Dashboard",    icon: <BarChart3 size={14} />    },
  { key: "billing",      label: "Billing",      icon: <Receipt size={14} />      },
  { key: "tables",       label: "Tables",       icon: <LayoutGrid size={14} />   },
  { key: "orders",       label: "Orders",       icon: <ClipboardList size={14} />},
  { key: "inventory",    label: "Inventory",    icon: <Package size={14} />      },
  { key: "staff",        label: "Staff",        icon: <Users size={14} />        },
  { key: "integrations", label: "Integrations", icon: <Layers size={14} />       },
  { key: "settings",     label: "Settings",     icon: <Settings size={14} />     },
];

export default function ApnaPOS() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [time, setTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const isOnline = true;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const activeOrders     = INITIAL_ORDERS.filter(o => o.status === "preparing" || o.status === "ready").length;
  const criticalInventory = INVENTORY_ITEMS.filter(i => i.status === "critical").length;

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":    return <DashboardModule />;
      case "billing":      return <BillingModule />;
      case "tables":       return <TableModule />;
      case "orders":       return <OrdersModule />;
      case "inventory":    return <InventoryModule />;
      case "staff":        return <StaffModule />;
      case "integrations": return <IntegrationsModule />;
      case "settings":     return <SettingsModule />;
      default:             return <DashboardModule />;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#d4d0c8", overflow: "hidden", fontFamily: "'Tahoma', 'MS Sans Serif', Arial, sans-serif" }}>

      {/* Window Title Bar */}
      <div className="win-titlebar" style={{ fontSize: 12, padding: "4px 8px", flexShrink: 0, userSelect: "none" }}>
        <ChefHat size={14} />
        <span style={{ fontWeight: "bold" }}>ApnaPOS — Apna Dhaba, Kolkata</span>
        <span style={{ marginLeft: 12, opacity: 0.7, fontSize: 10 }}>Restaurant Management System v2.0</span>
        {/* Win2k title-bar buttons */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
          <button className="win-btn" style={{ width: 18, height: 16, minWidth: 0, padding: 0, fontSize: 10, lineHeight: 1 }}>—</button>
          <button className="win-btn" style={{ width: 18, height: 16, minWidth: 0, padding: 0, fontSize: 10, lineHeight: 1 }}>□</button>
          <button className="win-btn" style={{ width: 18, height: 16, minWidth: 0, padding: 0, fontSize: 10, lineHeight: 1, color: "#8b0000", fontWeight: "bold" }}>✕</button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="win-toolbar" style={{ borderBottom: "2px solid #808080", padding: "2px 4px", gap: 0 }}>
        {["File", "View", "Orders", "Reports", "Tools", "Help"].map(m => (
          <button key={m} className="win-btn" style={{ minWidth: 0, padding: "2px 10px", border: "1px solid transparent", fontSize: 11 }}>
            {m}
          </button>
        ))}
        <div className="win-sep" />
        <div style={{ position: "relative" }}>
          <button className="win-btn" style={{ minWidth: 0, padding: "2px 8px", fontSize: 11, position: "relative" }} onClick={() => setNotifications(0)}>
            <Bell size={12} />
            {notifications > 0 && (
              <span style={{ position: "absolute", top: -2, right: -2, width: 12, height: 12, borderRadius: "50%", background: "#8b0000", color: "#fff", fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>{notifications}</span>
            )}
          </button>
        </div>
        <span style={{ marginLeft: "auto", fontSize: 11, paddingRight: 8, display: "flex", alignItems: "center", gap: 4 }}>
          {isOnline ? <Wifi size={12} style={{ color: "#006400" }} /> : <WifiOff size={12} style={{ color: "#8b0000" }} />}
          <span style={{ color: isOnline ? "#006400" : "#8b0000", fontWeight: "bold" }}>{isOnline ? "Online" : "Offline"}</span>
          <div className="win-sep" />
          <span style={{ fontFamily: "monospace", fontSize: 11 }}>
            {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
          </span>
        </span>
      </div>

      {/* Main Layout */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* Sidebar */}
        <div style={{ width: 160, display: "flex", flexDirection: "column", borderRight: "2px solid", borderRightColor: "#808080 #fff", background: "#d4d0c8", flexShrink: 0 }}>
          {/* Outlet info */}
          <div className="win-inset" style={{ margin: 6, padding: "6px 8px", background: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
              <span style={{ width: 24, height: 24, background: "#000080", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: "bold", flexShrink: 0 }}>AD</span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: "bold", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Apna Dhaba</div>
                <div style={{ fontSize: 9, color: "#666" }}>Kolkata · 700064</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, overflowY: "auto", padding: "2px 4px" }}>
            <div style={{ fontSize: 9, fontWeight: "bold", color: "#666", textTransform: "uppercase", padding: "4px 6px 2px", letterSpacing: 1 }}>Navigation</div>
            {NAV_ITEMS.map(item => (
              <button
                key={item.key}
                onClick={() => setActiveModule(item.key)}
                className={`win-nav-btn ${activeModule === item.key ? "active" : ""}`}
                style={{ marginBottom: 1 }}
              >
                {item.icon}
                <span style={{ flex: 1, textAlign: "left", fontSize: 11 }}>{item.label}</span>
                {item.key === "orders" && activeOrders > 0 && (
                  <span style={{ minWidth: 16, height: 16, borderRadius: "50%", background: "#8b0000", color: "#fff", fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", padding: "0 3px" }}>{activeOrders}</span>
                )}
                {item.key === "inventory" && criticalInventory > 0 && (
                  <span style={{ minWidth: 16, height: 16, borderRadius: "50%", background: "#806000", color: "#fff", fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", padding: "0 3px" }}>{criticalInventory}</span>
                )}
              </button>
            ))}
          </nav>

          {/* Bottom info */}
          <div style={{ padding: "4px 6px", borderTop: "2px solid", borderTopColor: "#808080", fontSize: 10, color: "#444" }}>
            <div style={{ fontWeight: "bold" }}>v2.0.0 Build 2000</div>
            <div style={{ color: "#666" }}>© ApnaPOS Systems</div>
          </div>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Address bar */}
          <div className="win-toolbar" style={{ borderBottom: "1px solid #808080", padding: "2px 6px", gap: 4 }}>
            <span style={{ fontSize: 11, color: "#444" }}>Location:</span>
            <div className="win-inset" style={{ flex: 1, padding: "1px 6px", background: "#fff", fontSize: 11, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ color: "#666" }}>apnapos://</span>
              <span style={{ fontWeight: "bold" }}>apna-dhaba</span>
              <ChevronRight size={10} style={{ color: "#aaa" }} />
              <span>{NAV_ITEMS.find(n => n.key === activeModule)?.label}</span>
            </div>
            <WinBtn style={{ padding: "1px 8px", fontSize: 11 }}>Go</WinBtn>
          </div>

          {/* Module Content */}
          <main style={{ flex: 1, overflow: "hidden" }}>
            {renderModule()}
          </main>
        </div>
      </div>

      {/* Status Bar */}
      <div className="win-statusbar" style={{ flexShrink: 0 }}>
        <div className="win-statusbar-cell" style={{ flex: 2 }}>
          {NAV_ITEMS.find(n => n.key === activeModule)?.label} — Apna Dhaba POS
        </div>
        <div className="win-statusbar-cell" style={{ flex: 1 }}>
          {INITIAL_TABLES.filter(t => t.status === "occupied").length} tables occupied
        </div>
        <div className="win-statusbar-cell" style={{ flex: 1 }}>
          {activeOrders} active order{activeOrders !== 1 ? "s" : ""}
        </div>
        <div className="win-statusbar-cell" style={{ flex: 1 }}>
          {isOnline ? "● Online" : "○ Offline"}
        </div>
        <div className="win-statusbar-cell">
          {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
        </div>
      </div>
    </div>
  );
}
