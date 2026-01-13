
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Order } from '../types';
import { 
  Truck, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Phone, 
  User as UserIcon, 
  ShieldCheck, 
  Loader2,
  Package,
  ArrowLeft
} from 'lucide-react';

type CheckoutStep = 'shipping' | 'payment' | 'success';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, cartTotal, selectedShipping, clearCart } = useCart();
  const { user, isAuthenticated, addOrder } = useAuth();

  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [orderId, setOrderId] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    zip: user?.address?.zip || ''
  });

  // Update form data if user data changes (e.g. initial load)
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name,
        phone: user.phone || prev.phone,
        address: user.address?.street || prev.address,
        city: user.address?.city || prev.city,
        zip: user.address?.zip || prev.zip
      }));
    }
  }, [user]);

  const totalWithShipping = cartTotal + (items.length > 0 ? selectedShipping.price : 0);
  const finalTotal = totalWithShipping + (paymentMethod === 'cod' ? 15 : 0);

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <Package size={64} className="text-gray-200 mb-6" />
        <h2 className="text-2xl font-black text-royal-900 dark:text-white mb-4">سلتك فارغة</h2>
        <p className="text-gray-500 mb-8">ابدأ بإضافة بعض المنتجات الفاخرة لتتمكن من الشراء.</p>
        <button 
          onClick={() => navigate('/shop')}
          className="bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 px-8 py-3 rounded-xl font-bold"
        >
          تصفح المتجر
        </button>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = () => {
    setIsLoading(true);
    const newOrderId = `ASH-${Math.floor(Math.random() * 90000) + 10000}`;
    
    // Create Order Object
    const newOrder: Order = {
      id: newOrderId,
      date: new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: [...items],
      total: finalTotal,
      status: 'processing',
      shippingMethod: selectedShipping.name
    };

    // Simulate API call
    setTimeout(() => {
      if (isAuthenticated) {
        addOrder(newOrder);
      }
      setOrderId(newOrderId);
      setIsLoading(false);
      setStep('success');
      clearCart();
      window.scrollTo(0, 0);
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white dark:bg-gray-900 p-12 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-800 animate-in zoom-in duration-500">
          <div className="bg-green-50 dark:bg-green-900/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={56} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-black text-royal-900 dark:text-white mb-4">تم الطلب بنجاح!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
            شكراً لثقتك بمتجر الأشراف. تم استلام طلبك رقم <span className="font-bold text-royal-900 dark:text-gold-500">#{orderId}</span> وهو الآن قيد المعالجة.
            {isAuthenticated && <br/><span className="text-xs mt-2 block">يمكنك متابعة حالة الطلب من ملفك الشخصي.</span>}
          </p>
          <div className="space-y-4">
            {isAuthenticated && (
              <button 
                onClick={() => navigate('/profile')}
                className="w-full bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-bold hover:shadow-xl transition-all"
              >
                متابعة الطلب في الملف الشخصي
              </button>
            )}
            <button 
              onClick={() => navigate('/')}
              className={`w-full ${isAuthenticated ? 'bg-gray-50 dark:bg-gray-800 text-gray-500' : 'bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900'} py-4 rounded-2xl font-bold hover:opacity-90 transition-all`}
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header & Steps */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-royal-900 dark:text-white mb-6">إتمام عملية الشراء</h1>
        <div className="flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-gold-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step === 'shipping' ? 'border-gold-500 bg-gold-50' : 'border-gray-200'}`}>1</div>
            <span className="text-sm font-bold">الشحن</span>
          </div>
          <div className="w-12 h-0.5 bg-gray-200" />
          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-gold-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 ${step === 'payment' ? 'border-gold-500 bg-gold-50' : 'border-gray-200'}`}>2</div>
            <span className="text-sm font-bold">الدفع</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Forms */}
        <div className="lg:col-span-7">
          {step === 'shipping' ? (
            <form onSubmit={handleShippingSubmit} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 space-y-6">
              <h2 className="text-xl font-black text-royal-900 dark:text-white flex items-center gap-2 mb-6">
                <Truck className="text-gold-600" />
                معلومات الشحن والتوصيل
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 mr-1 uppercase">الاسم الكامل</label>
                  <div className="relative">
                    <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      required
                      type="text" 
                      placeholder="أحمد علي"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 mr-1 uppercase">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      required
                      type="tel" 
                      placeholder="05XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 mr-1 uppercase">العنوان بالتفصيل</label>
                <div className="relative">
                  <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    required
                    type="text" 
                    placeholder="شارع العليا، حي الياسمين، رقم المبنى..."
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 mr-1 uppercase">المدينة</label>
                  <input 
                    required
                    type="text" 
                    placeholder="الرياض"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 px-6 outline-none transition-all dark:text-white text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 mr-1 uppercase">الرمز البريدي</label>
                  <input 
                    required
                    type="text" 
                    placeholder="12345"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 px-6 outline-none transition-all dark:text-white text-sm"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 mt-8 hover:shadow-2xl transition-all group"
              >
                <span>الاستمرار لخيارات الدفع</span>
                <ArrowLeft size={22} className="group-hover:-translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            <div className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 space-y-8 animate-in slide-in-from-right duration-300">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-royal-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="text-gold-600" />
                  طريقة الدفع
                </h2>
                <button 
                  onClick={() => setStep('shipping')}
                  className="text-sm font-bold text-royal-400 hover:text-royal-600"
                >
                  تعديل الشحن
                </button>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-6 rounded-3xl border-2 text-right transition-all flex items-center justify-between ${paymentMethod === 'card' ? 'border-royal-900 dark:border-gold-500 bg-royal-50/50 dark:bg-royal-900/20' : 'border-gray-100 dark:border-gray-800'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${paymentMethod === 'card' ? 'bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <p className="font-bold dark:text-white">بطاقة ائتمان / مدى</p>
                      <p className="text-xs text-gray-500">دفع آمن وسريع عبر مزودي الخدمة</p>
                    </div>
                  </div>
                  {paymentMethod === 'card' && <CheckCircle2 className="text-gold-500" />}
                </button>

                <button 
                  onClick={() => setPaymentMethod('cod')}
                  className={`w-full p-6 rounded-3xl border-2 text-right transition-all flex items-center justify-between ${paymentMethod === 'cod' ? 'border-royal-900 dark:border-gold-500 bg-royal-50/50 dark:bg-royal-900/20' : 'border-gray-100 dark:border-gray-800'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${paymentMethod === 'cod' ? 'bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                      <Truck size={24} />
                    </div>
                    <div>
                      <p className="font-bold dark:text-white">الدفع عند الاستلام</p>
                      <p className="text-xs text-gray-500">رسوم إضافية قد تنطبق (15 ج.م)</p>
                    </div>
                  </div>
                  {paymentMethod === 'cod' && <CheckCircle2 className="text-gold-500" />}
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-3xl space-y-4 animate-in fade-in duration-300">
                   <input type="text" placeholder="رقم البطاقة" className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl py-3 px-4 outline-none dark:text-white text-sm" />
                   <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM / YY" className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl py-3 px-4 outline-none dark:text-white text-sm" />
                      <input type="text" placeholder="CVV" className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl py-3 px-4 outline-none dark:text-white text-sm" />
                   </div>
                </div>
              )}

              <div className="pt-6 border-t dark:border-gray-800 space-y-4 text-center">
                <div className="flex items-center justify-center gap-2 text-green-600 text-sm font-bold">
                  <ShieldCheck size={18} />
                  <span>تشفير 256 بت آمن تماماً</span>
                </div>
                <button 
                  disabled={isLoading}
                  onClick={handlePlaceOrder}
                  className="w-full bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:shadow-2xl transition-all"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : (
                    <>
                      <span>تأكيد الطلب والدفع</span>
                      <ArrowRight size={24} className="rotate-180" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
           <div className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              <h2 className="text-xl font-black text-royal-900 dark:text-white mb-6">ملخص الطلب</h2>
              
              <div className="max-h-64 overflow-y-auto space-y-4 mb-8 pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-xl p-2 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 truncate">{item.name}</h3>
                      <p className="text-xs text-gray-400">الكمية: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-royal-900 dark:text-gold-500">{(item.price * item.quantity).toLocaleString()} ج.م</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t dark:border-gray-800">
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>المجموع الفرعي</span>
                  <span>{cartTotal.toLocaleString()} ج.م</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>الشحن ({selectedShipping.name})</span>
                  <span>{selectedShipping.price} ج.م</span>
                </div>
                {paymentMethod === 'cod' && (
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>رسوم الدفع عند الاستلام</span>
                    <span>15 ج.م</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-4 border-t dark:border-gray-800">
                  <span className="text-lg font-black text-royal-900 dark:text-white">الإجمالي النهائي</span>
                  <span className="text-2xl font-black text-gold-600 dark:text-gold-400">
                    {finalTotal.toLocaleString()} ج.م
                  </span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-royal-50 dark:bg-royal-900/20 rounded-2xl flex items-center gap-4 border border-royal-100 dark:border-royal-900/30">
                 <Truck size={24} className="text-royal-600 dark:text-royal-400 flex-shrink-0" />
                 <div>
                    <p className="text-xs font-bold text-royal-900 dark:text-white uppercase">تاريخ التوصيل المتوقع</p>
                    <p className="text-sm text-royal-600 dark:text-royal-300 font-bold">{selectedShipping.estimatedDays}</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
