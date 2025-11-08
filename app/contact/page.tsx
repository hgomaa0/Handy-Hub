'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'العنوان',
      details: 'القاهرة، مصر - نخدم جميع المحافظات',
      color: 'bg-blue-500'
    },
    {
      icon: Phone,
      title: 'الهاتف',
      details: '+20 101 234 5678',
      link: 'tel:+201012345678',
      color: 'bg-green-500'
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      details: 'contact@handyhub.online',
      link: 'mailto:contact@handyhub.online',
      color: 'bg-red-500'
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      details: 'السبت - الخميس: 9 صباحاً - 8 مساءً',
      color: 'bg-orange-500'
    }
  ];

  const handleWhatsApp = () => {
    const message = `
مرحباً، لدي استفسار:

الاسم: ${formData.name}
البريد: ${formData.email}
الهاتف: ${formData.phone}
الرسالة: ${formData.message}
    `.trim();

    const phoneNumber = '201012345678'; // رقم الواتساب - غيّره برقمك الحقيقي
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const canSubmit = formData.name && formData.phone && formData.message;

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">تواصل معنا</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              نحن هنا للإجابة على جميع استفساراتك وتلبية احتياجاتك
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all"
                >
                  <div className={`${info.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {info.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400" dir={info.link && info.icon === Phone ? 'ltr' : 'rtl'}>
                    {info.details}
                  </p>
                </motion.div>
              );

              return info.link ? (
                <a key={index} href={info.link} className="block">
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                أرسل لنا رسالة
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                املأ النموذج وسنتواصل معك في أقرب وقت ممكن
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="أدخل اسمك"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:border-primary focus:outline-none"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="01XXXXXXXXX"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:border-primary focus:outline-none"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                    رسالتك *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="اكتب رسالتك هنا..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:border-primary focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleWhatsApp}
                    disabled={!canSubmit}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-bold transition-all duration-200 ${
                      canSubmit
                        ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-300 dark:bg-slate-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <MessageCircle className="h-5 w-5" />
                    إرسال عبر واتساب
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Map/Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  لماذا تختارنا؟
                </h3>
                <ul className="space-y-4">
                  {[
                    'استجابة سريعة خلال 24 ساعة',
                    'فريق محترف ومؤهل',
                    'أسعار تنافسية وشفافة',
                    'خدمة عملاء ممتازة',
                    'ضمان على جميع الأعمال'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-primary to-blue-800 p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-4">
                  هل لديك حالة طارئة؟
                </h3>
                <p className="mb-6 text-blue-100">
                  نحن متاحون على مدار الساعة للحالات الطارئة
                </p>
                <a
                  href="tel:+201012345678"
                  className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-primary px-6 py-3 rounded-full font-bold transition-all duration-200 shadow-lg"
                >
                  <Phone className="h-5 w-5" />
                  <span dir="ltr">+20 101 234 5678</span>
                </a>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  تابعنا على وسائل التواصل
                </h3>
                <div className="flex gap-4">
                  {['Facebook', 'Instagram', 'Twitter'].map((platform, index) => (
                    <a
                      key={index}
                      href="#"
                      className="w-12 h-12 bg-primary hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all"
                    >
                      {platform[0]}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
