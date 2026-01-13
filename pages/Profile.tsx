
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';
import { 
  User, Package, Heart, LogOut, Calendar, Shield, MapPin, 
  Edit3, Settings, Save, ShoppingBag, Clock, CheckCircle2, 
  CreditCard, LayoutDashboard, Bell, Plus, Trash2 
} from 'lucide-react';
import { useNavigate, Navigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, logout, isAuthenticated, updateUser } = useAuth();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'settings' | 'orders' | 'wallet'>('overview');
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    zip: user?.address?.zip || ''
  });

  if (!isAuthenticated) return <Navigate to="/" />;

  const handleSaveProfile = () => {
    updateUser({
      name: formData.name,
      phone: formData.phone,
      address: {
        street: formData.street,
        city: formData.city,
        zip: formData.zip
      }
    });
    setIsEditing(false);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'delivered': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      case 'processing': return 'text-blue-500 bg-blue-50 dark:bg-blue-900/20';
      default: return 'text-gold-500 bg-gold-50 dark:bg-gold-900/20';
    }
  };

  const getStatusText = (status: string) => {
    switch(status) {
      case 'delivered': return 'تم التوصيل';
      case 'processing': return 'قيد التجهيز';
      case 'shipped': return 'تم الشحن';
      default: return 'قيد المراجعة';
    }
  };

  const SidebarItem = ({ id, icon: Icon, label, count }: { id: any, icon: any, label: string, count?: number }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-300 group ${
        activeTab === id 
          ? 'bg-royal-900 dark:bg-white text-white dark:text-royal-900 shadow-lg translate-x-2' 
          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
      }`}
    >
      <Icon size={20} className={activeTab === id ? 'text-gold-500 dark:text-royal-900' : 'text-slate-400 group-hover:text-gold-500'} />
      <span>{label}</span>
      {count !== undefined && count > 0 && (
        <span className={`mr-auto text-xs py-1 px-2.5 rounded-full ${activeTab === id ? 'bg-gold-500 text-royal-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-royal-950 pt-28 pb-12">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6 animate-in slide-in-from-right duration-500">
            {/* User Card */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 text-center shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-royal-900/10 to-transparent pointer-events-none transition-opacity group-hover:opacity-75" />
              
              <div className="relative inline-block mb-4 mt-2">
                <div className="w-28 h-28 rounded-full border-4 border-white dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto overflow-hidden">
                   {user?.avatar ? (
                     <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                   ) : (
                     <User size={48} className="text-slate-300" />
                   )}
                </div>
                <button className="absolute bottom-0 right-0 bg-gold-500 text-royal-900 p-2 rounded-full border-4 border-white dark:border-slate-900 hover:scale-110 transition-transform">
                  <Edit3 size={14} />
                </button>
              </div>
              
              <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1">{user?.name}</h2>
              <p className="text-slate-400 text-xs mb-6 font-mono bg-slate-100 dark:bg-slate-800 py-1 px-3 rounded-full inline-block">
                {user?.email || user?.phone}
              </p>
              
              <div className="flex flex-col gap-2">
                <SidebarItem id="overview" icon={LayoutDashboard} label="نظرة عامة" />
                <SidebarItem id="orders" icon={Package} label="طلباتي" count={user?.orders?.length} />
                <SidebarItem id="wallet" icon={CreditCard} label="المحفظة" />
                <SidebarItem id="settings" icon={Settings} label="الإعدادات والعنوان" />
              </div>

              <button 
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center justify-center gap-2 mt-8 py-4 bg-red-50 dark:bg-red-900/10 text-red-600 rounded-2xl font-bold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <LogOut size={18} />
                تسجيل الخروج
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 animate-in slide-in-from-bottom duration-700 delay-100">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-6">مرحباً، {user?.name.split(' ')[0]} 👋</h1>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-royal-900 text-white p-6 rounded-[2rem] shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4 text-gold-400">
                        <Package />
                        <span className="font-bold">إجمالي الطلبات</span>
                      </div>
                      <span className="text-4xl font-black">{user?.orders?.length || 0}</span>
                      <p className="text-sm text-slate-300 mt-2">طلب ناجح</p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center gap-3 mb-4 text-red-500">
                      <Heart />
                      <span className="font-bold">المفضلة</span>
                    </div>
                    <span className="text-4xl font-black text-slate-900 dark:text-white">{wishlistCount}</span>
                    <p className="text-sm text-slate-400 mt-2">منتج محفوظ</p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center gap-3 mb-4 text-blue-500">
                      <Calendar />
                      <span className="font-bold">تاريخ الانضمام</span>
                    </div>
                    <span className="text-xl font-black text-slate-900 dark:text-white mt-2 block">{user?.joinedAt}</span>
                    <p className="text-sm text-slate-400 mt-2">عميل مميز</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white">آخر النشاطات</h3>
                     <button onClick={() => setActiveTab('orders')} className="text-sm text-gold-500 font-bold hover:underline">عرض الكل</button>
                  </div>
                  {user?.orders && user.orders.length > 0 ? (
                    <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                       <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl">
                         <ShoppingBag size={24} />
                       </div>
                       <div>
                         <p className="font-bold text-slate-900 dark:text-white">طلب جديد #{user.orders[0].id}</p>
                         <p className="text-xs text-slate-500">{user.orders[0].date}</p>
                       </div>
                       <div className="mr-auto">
                         <span className="font-black text-slate-900 dark:text-gold-500">{user.orders[0].total.toLocaleString()} ج.م</span>
                       </div>
                    </div>
                  ) : (
                    <p className="text-slate-400 text-center py-8">لا توجد نشاطات حديثة</p>
                  )}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-8 border-b dark:border-slate-800 pb-6">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">الإعدادات الشخصية</h3>
                    <p className="text-slate-500 text-sm mt-1">قم بتحديث معلوماتك وعنوان التوصيل</p>
                  </div>
                  <button 
                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                      isEditing 
                        ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/20' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {isEditing ? <><Save size={18} /> حفظ التغييرات</> : <><Edit3 size={18} /> تعديل البيانات</>}
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 dark:text-slate-400">الاسم بالكامل</label>
                      <input 
                        disabled={!isEditing}
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent disabled:opacity-60 focus:border-gold-500 rounded-2xl py-4 px-6 outline-none dark:text-white transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500 dark:text-slate-400">رقم الهاتف</label>
                      <input 
                        disabled={!isEditing}
                        type="text" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent disabled:opacity-60 focus:border-gold-500 rounded-2xl py-4 px-6 outline-none dark:text-white transition-all font-bold"
                      />
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="pt-6 border-t dark:border-slate-800">
                    <h4 className="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                      <MapPin className="text-gold-500" />
                      عنوان التوصيل
                    </h4>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-500 dark:text-slate-400">العنوان (الشارع، الحي)</label>
                        <input 
                          disabled={!isEditing}
                          type="text" 
                          placeholder="مثال: شارع العليا، حي الملك فهد"
                          value={formData.street}
                          onChange={(e) => setFormData({...formData, street: e.target.value})}
                          className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent disabled:opacity-60 focus:border-gold-500 rounded-2xl py-4 px-6 outline-none dark:text-white transition-all font-bold"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-500 dark:text-slate-400">المدينة</label>
                          <input 
                            disabled={!isEditing}
                            type="text" 
                            placeholder="الرياض"
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent disabled:opacity-60 focus:border-gold-500 rounded-2xl py-4 px-6 outline-none dark:text-white transition-all font-bold"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-500 dark:text-slate-400">الرمز البريدي</label>
                          <input 
                            disabled={!isEditing}
                            type="text" 
                            placeholder="12345"
                            value={formData.zip}
                            onChange={(e) => setFormData({...formData, zip: e.target.value})}
                            className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent disabled:opacity-60 focus:border-gold-500 rounded-2xl py-4 px-6 outline-none dark:text-white transition-all font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Notifications Toggle (Mock) */}
                  <div className="pt-6 border-t dark:border-slate-800 flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500">
                         <Bell size={20} />
                       </div>
                       <div>
                         <p className="font-bold text-slate-900 dark:text-white">الإشعارات</p>
                         <p className="text-xs text-slate-500">استقبل تحديثات عن حالة طلباتك</p>
                       </div>
                     </div>
                     <div className="w-12 h-6 bg-gold-500 rounded-full relative cursor-pointer">
                        <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* Wallet Tab */}
            {activeTab === 'wallet' && (
              <div className="space-y-8">
                 <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">المحفظة وطرق الدفع</h2>
                    <button className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-2xl font-bold hover:shadow-lg transition-all">
                       <Plus size={18} />
                       إضافة بطاقة
                    </button>
                 </div>

                 {/* Credit Card Visual */}
                 <div className="w-full md:w-96 h-56 bg-gradient-to-br from-slate-900 via-royal-900 to-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-2xl text-white transform hover:scale-105 transition-transform duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 flex flex-col h-full justify-between">
                       <div className="flex justify-between items-start">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8 brightness-0 invert" />
                          <CreditCard size={24} className="text-white/50" />
                       </div>
                       <div>
                          <p className="text-2xl font-mono tracking-widest mb-1">•••• •••• •••• 4242</p>
                          <div className="flex justify-between items-end mt-4">
                             <div>
                                <p className="text-[10px] text-white/60 uppercase tracking-widest mb-1">Card Holder</p>
                                <p className="font-bold uppercase tracking-wide">{user?.name || 'NAME SURNAME'}</p>
                             </div>
                             <div>
                                <p className="text-[10px] text-white/60 uppercase tracking-widest mb-1">Expires</p>
                                <p className="font-bold">12/25</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-4">البطاقات المحفوظة</h3>
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-8 bg-white rounded flex items-center justify-center">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm">Visa ending in 4242</p>
                            <p className="text-xs text-slate-500">تنتهي في 12/2025</p>
                          </div>
                       </div>
                       <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 size={18} />
                       </button>
                    </div>
                 </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                 <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">سجل الطلبات</h2>
                 
                 {(!user?.orders || user.orders.length === 0) ? (
                   <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-16 text-center border border-slate-100 dark:border-slate-800 flex flex-col items-center">
                      <div className="bg-slate-50 dark:bg-slate-800 w-24 h-24 rounded-full flex items-center justify-center mb-6">
                        <ShoppingBag size={40} className="text-slate-300 dark:text-slate-600" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">لا توجد طلبات سابقة</h4>
                      <p className="text-slate-500 mb-8 max-w-sm mx-auto">لم تقم بشراء أي منتج من الأشراف حتى الآن. تصفح متجرنا للعثور على أفضل الإلكترونيات.</p>
                      <button 
                        onClick={() => navigate('/shop')}
                        className="bg-gold-500 text-royal-900 px-10 py-4 rounded-2xl font-black hover:shadow-xl hover:-translate-y-1 transition-all"
                      >
                        تصفح المتجر الآن
                      </button>
                   </div>
                 ) : (
                   user.orders.map((order) => (
                     <div key={order.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-gold-500/50 transition-all">
                        <div className="flex flex-wrap justify-between items-start gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                               <h4 className="font-black text-xl text-slate-900 dark:text-white">طلب #{order.id}</h4>
                               <span className={`px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-2 ${getStatusColor(order.status)}`}>
                                 {order.status === 'delivered' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                                 {getStatusText(order.status)}
                               </span>
                            </div>
                            <p className="text-sm text-slate-400 font-bold flex items-center gap-2">
                              <Calendar size={14} />
                              {order.date}
                            </p>
                          </div>
                          <div className="text-left">
                            <p className="text-sm text-slate-500 mb-1">الإجمالي الكلي</p>
                            <p className="text-2xl font-black text-gold-600 dark:text-gold-500">{order.total.toLocaleString()} ج.م</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-center bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                               <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-xl p-2 shrink-0 border border-slate-100 dark:border-slate-700">
                                 <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                               </div>
                               <div className="flex-1">
                                 <h5 className="font-bold text-slate-900 dark:text-white text-base mb-1">{item.name}</h5>
                                 <p className="text-xs text-slate-500">الكمية: {item.quantity}</p>
                               </div>
                               <span className="font-bold text-base text-slate-700 dark:text-slate-300">{(item.price * item.quantity).toLocaleString()} ج.م</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-8 flex justify-between items-center pt-6 border-t dark:border-slate-800">
                           <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                             <MapPin size={16} />
                             <span>طريقة الشحن: {order.shippingMethod}</span>
                           </div>
                           <button className="text-gold-500 font-bold hover:underline text-sm">
                             تتبع الشحنة
                           </button>
                        </div>
                     </div>
                   ))
                 )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
