'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PaintBucket, 
  Wrench, 
  Droplets, 
  Zap, 
  Laptop, 
  Building2,
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  FileText,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MessageCircle
} from 'lucide-react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    address: '',
    details: ''
  });

  const services = [
    { id: 'finishing', name: 'التشطيبات والديكور', icon: PaintBucket, color: 'bg-blue-500' },
    { id: 'appliances', name: 'صيانة الأجهزة المنزلية', icon: Wrench, color: 'bg-orange-500' },
    { id: 'plumbing', name: 'السباكة', icon: Droplets, color: 'bg-cyan-500' },
    { id: 'electrical', name: 'الكهرباء', icon: Zap, color: 'bg-yellow-500' },
    { id: 'it', name: 'صيانة IT عن بعد', icon: Laptop, color: 'bg-purple-500' },
    { id: 'business', name: 'حلول الشركات', icon: Building2, color: 'bg-green-500' }
  ];

  const timeSlots = [
    '09:00 - 11:00',
    '11:00 - 13:00',
    '13:00 - 15:00',
    '15:00 - 17:00',
    '17:00 - 19:00'
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    // Prepare WhatsApp message
    const selectedService = services.find(s => s.id === formData.service);
    const message = `
مرحباً، أريد حجز موعد:

📋 الخدمة: ${selectedService?.name}
📅 التاريخ: ${formData.date}
⏰ الوقت: ${formData.time}
👤 الاسم: ${formData.name}
📱 الهاتف: ${formData.phone}
📍 العنوان: ${formData.address}
📝 التفاصيل: ${formData.details}
    `.trim();

    const phoneNumber = '201012345678'; // رقم الواتساب - غيّره برقمك الحقيقي
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.service !== '';
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.name !== '' && formData.phone !== '' && formData.address !== '';
      default:
        return true;
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-blue-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">احجز موعدك الآن</h1>
            <p className="text-xl text-blue-100">
              املأ البيانات التالية وسنتواصل معك فوراً
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-all ${
                step >= item 
                  ? 'bg-primary text-white scale-110' 
                  : 'bg-gray-300 dark:bg-slate-700 text-gray-600 dark:text-gray-400'
              }`}>
                {item}
              </div>
              {item < 4 && (
                <div className={`flex-1 h-1 mx-2 transition-all ${
                  step > item ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-700'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 min-h-[500px]">
          <AnimatePresence mode="wait">
            {/* Step 1: Select Service */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  اختر نوع الخدمة
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <motion.button
                        key={service.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFormData({ ...formData, service: service.id })}
                        className={`p-6 rounded-xl border-2 transition-all text-right ${
                          formData.service === service.id
                            ? 'border-primary bg-primary/5 shadow-lg'
                            : 'border-gray-200 dark:border-slate-700 hover:border-primary/50'
                        }`}
                      >
                        <div className={`${service.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {service.name}
                        </h3>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  اختر التاريخ والوقت
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      التاريخ
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-primary focus:outline-none text-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      الوقت المفضل
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setFormData({ ...formData, time: slot })}
                          className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                            formData.time === slot
                              ? 'border-primary bg-primary text-white'
                              : 'border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white hover:border-primary/50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Personal Info */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  معلومات التواصل
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="أدخل اسمك الكامل"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-primary focus:outline-none text-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Phone className="h-5 w-5 text-primary" />
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-primary focus:outline-none text-lg"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      العنوان
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="المدينة، الحي، الشارع"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-primary focus:outline-none text-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      تفاصيل المشكلة (اختياري)
                    </label>
                    <textarea
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="اكتب تفاصيل المشكلة أو الخدمة المطلوبة..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:border-primary focus:outline-none text-lg resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Review & Confirm */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    مراجعة الحجز
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    تأكد من صحة البيانات قبل الإرسال
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Wrench className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">الخدمة</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {services.find(s => s.id === formData.service)?.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">التاريخ والوقت</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formData.date} | {formData.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">الاسم</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formData.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">رقم الهاتف</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white" dir="ltr">
                        {formData.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">العنوان</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formData.address}
                      </p>
                    </div>
                  </div>

                  {formData.details && (
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">التفاصيل</p>
                        <p className="text-lg text-gray-900 dark:text-white">
                          {formData.details}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-slate-700 transition-all"
              >
                <ArrowLeft className="h-5 w-5" />
                السابق
              </button>
            )}
            
            {step < 4 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all mr-auto ${
                  canProceed()
                    ? 'bg-primary hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 dark:bg-slate-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                التالي
                <ArrowRight className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-8 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl transition-all mr-auto"
              >
                <MessageCircle className="h-5 w-5" />
                إرسال عبر واتساب
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
