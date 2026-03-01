import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  BarChart3, 
  Settings, 
  Bell, 
  Search, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Calendar,
  LogOut,
  Menu,
  X,
  User,
  Mail,
  Lock,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Moon,
  Sun,
  Shield,
  CreditCard
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Mock Data ---
const salesData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const performanceData = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 52 },
  { name: 'Wed', value: 38 },
  { name: 'Thu', value: 65 },
  { name: 'Fri', value: 48 },
  { name: 'Sat', value: 58 },
  { name: 'Sun', value: 42 },
];

const initialTransactions = [
  { id: '1', user: 'Alex Rivera', email: 'alex@example.com', amount: '$450.00', status: 'Completed', date: 'Mar 01, 2024' },
  { id: '2', user: 'Sarah Chen', email: 'sarah@example.com', amount: '$1,200.00', status: 'Pending', date: 'Feb 28, 2024' },
  { id: '3', user: 'Marcus Wright', email: 'marcus@example.com', amount: '$85.50', status: 'Completed', date: 'Feb 28, 2024' },
  { id: '4', user: 'Elena Gilbert', email: 'elena@example.com', amount: '$210.00', status: 'Cancelled', date: 'Feb 27, 2024' },
  { id: '5', user: 'David Kim', email: 'david@example.com', amount: '$540.00', status: 'Completed', date: 'Feb 26, 2024' },
];

const initialNotifications = [
  { id: 1, title: 'New Order Received', message: 'Order #4529 has been placed.', time: '2 mins ago', read: false, type: 'order' },
  { id: 2, title: 'System Update', message: 'Version 2.4 is now live.', time: '1 hour ago', read: false, type: 'system' },
  { id: 3, title: 'Payment Successful', message: 'Your payout of $1,200 was processed.', time: '5 hours ago', read: true, type: 'payment' },
];

// --- Components ---

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@lumina.com');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin({ name: 'Admin User', email });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 p-4 transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl dark:shadow-none"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-zinc-900 dark:bg-zinc-50 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-zinc-200 dark:shadow-none">
            <TrendingUp className="w-6 h-6 text-white dark:text-zinc-900" />
          </div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Welcome to Lumina</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">Please enter your details to sign in.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5 dark:focus:ring-white/5 focus:border-zinc-900 dark:focus:border-zinc-500 transition-all dark:text-zinc-100"
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5 dark:focus:ring-white/5 focus:border-zinc-900 dark:focus:border-zinc-500 transition-all dark:text-zinc-100"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-xl font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-lg shadow-zinc-200 dark:shadow-none flex items-center justify-center disabled:opacity-70"
          >
            {isLoading ? (
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
              />
            ) : "Sign In"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-zinc-100 text-center">
          <p className="text-zinc-500 text-sm">Don't have an account? <span className="text-zinc-900 font-bold cursor-pointer hover:underline">Sign up for free</span></p>
        </div>
      </motion.div>
    </div>
  );
};

const NotificationDropdown = ({ notifications, onClear, onClose, onMarkAsRead }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 10, scale: 0.95 }}
    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-zinc-200 shadow-2xl z-50 overflow-hidden"
  >
    <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
      <h3 className="font-bold text-zinc-900">Notifications</h3>
      <button 
        onClick={onClear}
        className="text-xs font-medium text-rose-500 hover:text-rose-600 transition-colors"
      >
        Clear All
      </button>
    </div>
    <div className="max-h-96 overflow-y-auto">
      {notifications.length > 0 ? (
        notifications.map((notif) => (
          <div 
            key={notif.id} 
            onClick={() => onMarkAsRead(notif.id)}
            className={cn(
              "p-4 border-b border-zinc-50 hover:bg-zinc-50 transition-colors cursor-pointer relative",
              !notif.read && "bg-zinc-900/[0.02]"
            )}
          >
            {!notif.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-zinc-900 rounded-full" />}
            <div className="flex items-start space-x-3">
              <div className={cn(
                "p-2 rounded-lg",
                notif.type === 'order' ? "bg-emerald-50 text-emerald-600" :
                notif.type === 'system' ? "bg-blue-50 text-blue-600" :
                "bg-amber-50 text-amber-600"
              )}>
                {notif.type === 'order' ? <ShoppingBag className="w-4 h-4" /> :
                 notif.type === 'system' ? <AlertCircle className="w-4 h-4" /> :
                 <CreditCard className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-zinc-900 truncate">{notif.title}</p>
                <p className="text-xs text-zinc-500 line-clamp-2 mt-0.5">{notif.message}</p>
                <p className="text-[10px] text-zinc-400 mt-1 font-medium">{notif.time}</p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="p-8 text-center">
          <Bell className="w-8 h-8 text-zinc-200 mx-auto mb-2" />
          <p className="text-zinc-500 text-sm">No new notifications</p>
        </div>
      )}
    </div>
    <div className="p-3 bg-zinc-50/50 text-center border-t border-zinc-100">
      <button className="text-xs font-bold text-zinc-900 hover:underline">View all activity</button>
    </div>
  </motion.div>
);

const SettingsView = ({ user, onUpdateUser, isDarkMode, onToggleDarkMode }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    theme: isDarkMode ? 'Dark' : 'Light',
    notifications: true
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onUpdateUser(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Profile Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Full Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5 dark:focus:ring-white/5 focus:border-zinc-900 dark:focus:border-zinc-500 dark:text-zinc-100"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5 dark:focus:ring-white/5 focus:border-zinc-900 dark:focus:border-zinc-500 dark:text-zinc-100"
            />
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <p className="text-xs text-zinc-500 italic">Last updated: Today at 10:45 AM</p>
          <button 
            onClick={handleSave}
            className="px-6 py-2.5 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-xl text-sm font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-lg shadow-zinc-200 dark:shadow-none flex items-center space-x-2"
          >
            {isSaved ? <CheckCircle2 className="w-4 h-4" /> : null}
            <span>{isSaved ? "Changes Saved" : "Save Changes"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-6 flex items-center">
            <Sun className="w-5 h-5 mr-2" /> Theme Selection
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onToggleDarkMode(false)}
              className={cn(
                "p-4 rounded-2xl border-2 transition-all text-left group",
                !isDarkMode 
                  ? "border-zinc-900 bg-zinc-50 dark:bg-zinc-800/50" 
                  : "border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              )}
            >
              <div className="w-full aspect-video bg-white border border-zinc-200 rounded-lg mb-3 overflow-hidden p-2">
                <div className="w-full h-2 bg-zinc-100 rounded mb-1" />
                <div className="w-2/3 h-2 bg-zinc-100 rounded mb-2" />
                <div className="grid grid-cols-3 gap-1">
                  <div className="h-4 bg-zinc-50 rounded" />
                  <div className="h-4 bg-zinc-50 rounded" />
                  <div className="h-4 bg-zinc-50 rounded" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold dark:text-zinc-200">Light Mode</span>
                {!isDarkMode && <CheckCircle2 className="w-4 h-4 text-zinc-900 dark:text-zinc-50" />}
              </div>
            </button>

            <button 
              onClick={() => onToggleDarkMode(true)}
              className={cn(
                "p-4 rounded-2xl border-2 transition-all text-left group",
                isDarkMode 
                  ? "border-white bg-zinc-800" 
                  : "border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
              )}
            >
              <div className="w-full aspect-video bg-zinc-900 border border-zinc-800 rounded-lg mb-3 overflow-hidden p-2">
                <div className="w-full h-2 bg-zinc-800 rounded mb-1" />
                <div className="w-2/3 h-2 bg-zinc-800 rounded mb-2" />
                <div className="grid grid-cols-3 gap-1">
                  <div className="h-4 bg-zinc-800 rounded" />
                  <div className="h-4 bg-zinc-800 rounded" />
                  <div className="h-4 bg-zinc-800 rounded" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold dark:text-zinc-200">Dark Mode</span>
                {isDarkMode && <CheckCircle2 className="w-4 h-4 text-zinc-50" />}
              </div>
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-6 flex items-center">
            <Shield className="w-5 h-5 mr-2" /> Security
          </h3>
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center justify-between">
              <span className="text-sm font-medium dark:text-zinc-200">Change Password</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </button>
            <button className="w-full text-left px-4 py-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center justify-between">
              <span className="text-sm font-medium dark:text-zinc-200">Two-Factor Auth</span>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">Enabled</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const StatCard = ({ title, value, change, isPositive, icon }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
        {icon}
      </div>
      <div className={cn(
        "flex items-center text-xs font-medium px-2 py-1 rounded-full",
        isPositive ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400"
      )}>
        {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {change}
      </div>
    </div>
    <div>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">{value}</h3>
    </div>
  </motion.div>
);

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 shadow-lg shadow-zinc-200 dark:shadow-none" 
        : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-white dark:text-zinc-900" : "text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-50")} />
    <span className="font-medium">{label}</span>
  </button>
);

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  }, [isDarkMode]);

  // Auto-close sidebar on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('Dashboard');
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 lg:relative lg:translate-x-0"
          >
            <div className="h-full flex flex-col p-6">
              <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-50 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white dark:text-zinc-900" />
                  </div>
                  <span className="text-xl font-bold tracking-tight dark:text-zinc-50">Lumina</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md">
                  <X className="w-4 h-4 dark:text-zinc-400" />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                <SidebarItem icon={Users} label="Customers" active={activeTab === 'Customers'} onClick={() => setActiveTab('Customers')} />
                <SidebarItem icon={ShoppingBag} label="Orders" active={activeTab === 'Orders'} onClick={() => setActiveTab('Orders')} />
                <SidebarItem icon={BarChart3} label="Analytics" active={activeTab === 'Analytics'} onClick={() => setActiveTab('Analytics')} />
                <SidebarItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
              </nav>

              <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center space-x-3 px-4 py-3 mb-4 bg-zinc-50/50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                  <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden border border-zinc-300 dark:border-zinc-600">
                    <img src="https://picsum.photos/seed/avatar/100/100" alt="User" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-zinc-900 dark:text-zinc-50 truncate">{user.name}</p>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">{user.email}</p>
                  </div>
                </div>
                <SidebarItem icon={LogOut} label="Logout" onClick={handleLogout} />
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center space-x-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
              >
                <Menu className="w-5 h-5 dark:text-zinc-400" />
              </button>
            )}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-10 pr-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/5 dark:focus:ring-white/5 focus:border-zinc-900 dark:focus:border-zinc-500 dark:text-zinc-100 w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={cn(
                  "p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl relative transition-colors",
                  showNotifications ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50" : "text-zinc-500 dark:text-zinc-400"
                )}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900">
                    {unreadCount}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {showNotifications && (
                  <NotificationDropdown 
                    notifications={notifications} 
                    onClear={clearNotifications} 
                    onMarkAsRead={markAsRead}
                    onClose={() => setShowNotifications(false)} 
                  />
                )}
              </AnimatePresence>
            </div>
            <button 
              onClick={() => setActiveTab('Settings')}
              className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden border border-zinc-300 dark:border-zinc-600 hover:ring-2 hover:ring-zinc-900/10 dark:hover:ring-white/10 transition-all"
            >
              <img src="https://picsum.photos/seed/avatar/100/100" alt="User" referrerPolicy="no-referrer" />
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'Dashboard' && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Dashboard Overview</h1>
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm">Welcome back, {user.name.split(' ')[0]}!</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <Calendar className="w-4 h-4" />
                        <span>Last 30 Days</span>
                      </button>
                      <button className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-xl text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-lg shadow-zinc-200 dark:shadow-none">
                        Export Report
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Revenue" value="$128,430" change="+12.5%" isPositive={true} icon={<ShoppingBag className="w-5 h-5" />} />
                    <StatCard title="Active Users" value="2,420" change="+18.2%" isPositive={true} icon={<Users className="w-5 h-5" />} />
                    <StatCard title="Sales Growth" value="+24.5%" change="-2.4%" isPositive={false} icon={<TrendingUp className="w-5 h-5" />} />
                    <StatCard title="Conversion Rate" value="4.2%" change="+0.8%" isPositive={true} icon={<BarChart3 className="w-5 h-5" />} />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Revenue Forecast</h3>
                          <p className="text-zinc-500 dark:text-zinc-400 text-xs">Monthly revenue performance</p>
                        </div>
                        <button className="p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg">
                          <MoreVertical className="w-4 h-4 text-zinc-400" />
                        </button>
                      </div>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={salesData}>
                            <defs>
                              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={isDarkMode ? "#fafafa" : "#18181b"} stopOpacity={0.1}/>
                                <stop offset="95%" stopColor={isDarkMode ? "#fafafa" : "#18181b"} stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#27272a" : "#f4f4f5"} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a1a1aa', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#18181b' : '#fff', borderRadius: '12px', border: isDarkMode ? '1px solid #27272a' : '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', color: isDarkMode ? '#fafafa' : '#18181b' }} />
                            <Area type="monotone" dataKey="value" stroke={isDarkMode ? "#fafafa" : "#18181b"} strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                      <div className="flex items-center justify-between mb-8">
                        <div>
                          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Daily Activity</h3>
                          <p className="text-zinc-500 dark:text-zinc-400 text-xs">User engagement by day</p>
                        </div>
                      </div>
                      <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#27272a" : "#f4f4f5"} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a1a1aa', fontSize: 12 }} dy={10} />
                            <YAxis hide />
                            <Tooltip cursor={{ fill: isDarkMode ? '#27272a' : '#f4f4f5' }} contentStyle={{ backgroundColor: isDarkMode ? '#18181b' : '#fff', borderRadius: '12px', border: isDarkMode ? '1px solid #27272a' : '1px solid #e4e4e7', color: isDarkMode ? '#fafafa' : '#18181b' }} />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                              {performanceData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 3 ? (isDarkMode ? '#fafafa' : '#18181b') : (isDarkMode ? '#27272a' : '#e4e4e7')} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Recent Transactions</h3>
                      <button className="text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-zinc-50/50 dark:bg-zinc-800/50">
                            <th className="px-6 py-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                          {transactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors group">
                              <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-600 dark:text-zinc-400">{tx.user.charAt(0)}</div>
                                  <div>
                                    <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{tx.user}</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{tx.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm font-medium text-zinc-900 dark:text-zinc-50">{tx.amount}</td>
                              <td className="px-6 py-4">
                                <span className={cn(
                                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                                  tx.status === 'Completed' ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" :
                                  tx.status === 'Pending' ? "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" : "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400"
                                )}>{tx.status}</span>
                              </td>
                              <td className="px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">{tx.date}</td>
                              <td className="px-6 py-4 text-right">
                                <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'Settings' && (
                <SettingsView 
                  key="settings" 
                  user={user} 
                  onUpdateUser={setUser} 
                  isDarkMode={isDarkMode}
                  onToggleDarkMode={(val) => setIsDarkMode(val)}
                />
              )}

              {['Customers', 'Orders', 'Analytics'].includes(activeTab) && (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-[60vh] flex flex-col items-center justify-center bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 border-dashed"
                >
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl mb-4">
                    <BarChart3 className="w-8 h-8 text-zinc-300 dark:text-zinc-700" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{activeTab} View</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">This section is currently under development.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
