import React, { useState } from 'react';
import { X, Mail, Phone, ArrowRight, Loader2, ShieldCheck, Lock, Key, CheckCircle2, Globe } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthStep = 'options' | 'phone' | 'email' | 'forgot_password';
type EmailMode = 'login' | 'signup';

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login } = useAuth();
  const [step, setStep] = useState<AuthStep>('options');
  const [emailMode, setEmailMode] = useState<EmailMode>('login');
  const [isResetSent, setIsResetSent] = useState(false);
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setStep('options');
    setEmailMode('login');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setPhoneNumber('');
    setError(null);
    setIsResetSent(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await login('google', 'user@gmail.com');
      handleClose();
    } catch (err) {
      setError('حدث خطأ أثناء تسجيل الدخول عبر جوجل');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 8) return;
    setIsLoading(true);
    try {
      await login('phone', phoneNumber);
      handleClose();
    } catch (err) {
      setError('رقم الهاتف غير صحيح');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (emailMode === 'signup' && password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setIsLoading(true);
    try {
      await login('email', email, password);
      handleClose();
    } catch (err: any) {
      setError(err.message || 'حدث خطأ في المصادقة');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('يرجى إدخال البريد الإلكتروني');
      return;
    }
    setIsLoading(true);
    setError(null);
    // Simulate API call to send reset link
    setTimeout(() => {
      setIsLoading(false);
      setIsResetSent(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-royal-900/60 backdrop-blur-md" onClick={handleClose} />
      
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header Branding */}
        <div className="relative h-40 bg-royal-900 flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-30">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-500 rounded-full blur-[80px]" />
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-royal-400 rounded-full blur-[80px]" />
          </div>
          <div className="relative z-10 text-center">
            <h2 className="text-3xl font-black text-white mb-2">الأشراف</h2>
            <p className="text-gold-400 text-xs tracking-[0.2em] uppercase">Al-Ashraf Technology</p>
          </div>
          <button onClick={handleClose} className="absolute top-6 right-6 text-white/50 hover:text-white p-2 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 pt-10">
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-2xl border border-red-100 dark:border-red-900/30 text-center animate-shake">
              {error}
            </div>
          )}

          {step === 'options' ? (
            <div className="space-y-4">
              <button 
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 py-4 rounded-2xl font-bold text-gray-700 dark:text-white hover:border-royal-900 dark:hover:border-gold-500 transition-all group"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : (
                  <Globe className="w-5 h-5 text-gray-500 group-hover:text-royal-900 dark:group-hover:text-gold-500 transition-colors" />
                )}
                <span>الاستمرار باستخدام جوجل</span>
              </button>

              <button 
                onClick={() => setStep('email')}
                className="w-full flex items-center justify-center gap-3 bg-gray-50 dark:bg-gray-800 py-4 rounded-2xl font-bold text-royal-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                <Mail size={20} className="text-gold-600" />
                <span>البريد الإلكتروني وكلمة المرور</span>
              </button>

              <button 
                onClick={() => setStep('phone')}
                className="w-full flex items-center justify-center gap-3 bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-bold hover:shadow-xl transition-all"
              >
                <Phone size={20} />
                <span>رقم الهاتف</span>
              </button>

              <p className="text-center text-[10px] text-gray-400 mt-8 flex items-center justify-center gap-1 uppercase tracking-widest">
                <ShieldCheck size={12} />
                نظام تشفير عسكري لحماية بياناتك
              </p>
            </div>
          ) : step === 'email' ? (
            <form onSubmit={handleEmailAuth} className="space-y-5">
              <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-2xl mb-4">
                <button 
                  type="button"
                  onClick={() => setEmailMode('login')}
                  className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${emailMode === 'login' ? 'bg-white dark:bg-gray-700 shadow-sm text-royal-900 dark:text-gold-400' : 'text-gray-500'}`}
                >
                  تسجيل دخول
                </button>
                <button 
                  type="button"
                  onClick={() => setEmailMode('signup')}
                  className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${emailMode === 'signup' ? 'bg-white dark:bg-gray-700 shadow-sm text-royal-900 dark:text-gold-400' : 'text-gray-500'}`}
                >
                  إنشاء حساب
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    required
                    type="email" 
                    placeholder="البريد الإلكتروني"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    required
                    type="password" 
                    placeholder="كلمة المرور"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                  />
                </div>

                {emailMode === 'login' && (
                  <div className="flex justify-end pr-1">
                    <button 
                      type="button"
                      onClick={() => setStep('forgot_password')}
                      className="text-xs text-gray-500 hover:text-gold-600 font-bold transition-colors"
                    >
                      نسيت كلمة المرور؟
                    </button>
                  </div>
                )}

                {emailMode === 'signup' && (
                  <div className="relative animate-in slide-in-from-top-2 duration-200">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      required
                      type="password" 
                      placeholder="تأكيد كلمة المرور"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setStep('options')}
                  className="flex-1 py-4 text-gray-500 font-bold hover:text-royal-900 dark:hover:text-white transition-colors text-sm"
                >
                  رجوع
                </button>
                <button 
                  disabled={isLoading}
                  className="flex-[2] bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all text-sm shadow-lg shadow-royal-900/10 dark:shadow-gold-500/10"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : (
                    <>
                      <span>{emailMode === 'login' ? 'دخول' : 'تسجيل'}</span>
                      <ArrowRight size={18} className="rotate-180" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : step === 'forgot_password' ? (
            <div className="space-y-6">
              {!isResetSent ? (
                <>
                  <div className="text-center space-y-2 mb-2">
                    <div className="bg-gold-50 dark:bg-gold-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Key className="text-gold-600" size={32} />
                    </div>
                    <h3 className="font-bold text-gray-800 dark:text-white">استعادة كلمة المرور</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.</p>
                  </div>

                  <form onSubmit={handleForgotPassword} className="space-y-6">
                    <div className="relative">
                      <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        required
                        type="email" 
                        placeholder="البريد الإلكتروني"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                      />
                    </div>

                    <div className="flex gap-3">
                      <button 
                        type="button"
                        onClick={() => setStep('email')}
                        className="flex-1 py-4 text-gray-500 font-bold hover:text-royal-900 dark:hover:text-white transition-colors text-sm"
                      >
                        رجوع
                      </button>
                      <button 
                        disabled={isLoading}
                        className="flex-[2] bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all text-sm shadow-lg"
                      >
                        {isLoading ? <Loader2 className="animate-spin" /> : <span>إرسال الرابط</span>}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center space-y-6 py-4 animate-in fade-in zoom-in duration-300">
                  <div className="bg-green-50 dark:bg-green-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="text-green-500" size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">تم الإرسال بنجاح!</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed px-4">
                      لقد أرسلنا تعليمات استعادة كلمة المرور إلى <strong>{email}</strong>. يرجى فحص بريدك الإلكتروني.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsResetSent(false);
                      setStep('email');
                      setEmailMode('login');
                    }}
                    className="w-full bg-gray-100 dark:bg-gray-800 py-4 rounded-2xl font-bold text-royal-900 dark:text-white hover:bg-gray-200 transition-all"
                  >
                    العودة لتسجيل الدخول
                  </button>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handlePhoneLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 mr-1 uppercase tracking-wider">رقم الهاتف</label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    autoFocus
                    required
                    type="tel" 
                    placeholder="05XXXXXXXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-royal-900 dark:focus:border-gold-500 rounded-2xl py-4 pr-12 pl-4 outline-none transition-all dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setStep('options')}
                  className="flex-1 py-4 text-gray-500 font-bold hover:text-royal-900 transition-colors text-sm"
                >
                  رجوع
                </button>
                <button 
                  disabled={isLoading || phoneNumber.length < 8}
                  className="flex-[2] bg-royal-900 dark:bg-gold-500 text-white dark:text-royal-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all text-sm shadow-lg"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : (
                    <>
                      <span>دخول</span>
                      <ArrowRight size={18} className="rotate-180" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;