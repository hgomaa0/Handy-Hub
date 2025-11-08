'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Phone, Star } from 'lucide-react';

export default function Pricing() {
  const packages = [
    {
      name: 'الباقة الأساسية',
      price: 'حسب الخدمة',
      description: 'مثالية للخدمات الفردية والطارئة',
      features: [
        'خدمة واحدة حسب الطلب',
        'فني مؤهل',
        'ضمان على العمل',
        'استجابة سريعة',
        'أسعار تنافسية'
      ],
      color: 'border-gray-300',
      popular: false
    },
    {
      name: 'الباقة الشهرية',
      price: '1500 جنيه/شهر',
      description: 'للمنازل التي تحتاج صيانة دورية',
      features: [
        '3 زيارات صيانة شهرياً',
        'أولوية في الاستجابة',
        'خصم 15% على قطع الغيار',
        'فحص دوري شامل',
        'دعم فني مستمر',
        'تقرير شهري بالأعمال'
      ],
      color: 'border-primary',
      popular: true
    },
    {
      name: 'باقة الشركات',
      price: 'حسب الاتفاق',
      description: 'حلول متكاملة للشركات والمؤسسات',
      features: [
        'صيانة دورية شاملة',
        'فريق مخصص للشركة',
        'استجابة خلال ساعة',
        'خصم 25% على جميع الخدمات',
        'عقد سنوي مرن',
        'تقارير تفصيلية',
        'دعم على مدار الساعة'
      ],
      color: 'border-green-500',
      popular: false
    }
  ];

  const services = [
    { name: 'تشطيبات', price: 'حسب المساحة والتصميم' },
    { name: 'صيانة جهاز منزلي', price: 'من 200 - 500 جنيه' },
    { name: 'تركيب سباكة', price: 'من 300 - 800 جنيه' },
    { name: 'أعمال كهرباء', price: 'من 250 - 600 جنيه' },
    { name: 'صيانة IT', price: 'من 400 - 1000 جنيه' },
    { name: 'فحص دوري', price: '150 جنيه' }
  ];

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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">الأسعار والباقات</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              اختر الباقة المناسبة لك واستمتع بخدمات عالية الجودة بأفضل الأسعار
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border-2 ${pkg.color} ${
                  pkg.popular ? 'scale-105 shadow-2xl' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 right-1/2 translate-x-1/2">
                    <span className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                      <Star className="h-4 w-4" fill="currentColor" />
                      الأكثر شعبية
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {pkg.description}
                  </p>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {pkg.price}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/booking"
                  className={`block w-full text-center px-6 py-4 rounded-full font-bold transition-all duration-200 ${
                    pkg.popular
                      ? 'bg-primary hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                      : 'bg-slate-100 dark:bg-slate-700 text-gray-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  اختر الباقة
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Prices */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              أسعار الخدمات الفردية
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              الأسعار تقريبية وقد تختلف حسب نوع العمل والمواد المستخدمة
            </p>
          </motion.div>

          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`flex justify-between items-center p-6 ${
                  index !== services.length - 1 ? 'border-b border-gray-200 dark:border-slate-700' : ''
                }`}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {service.name}
                </span>
                <span className="text-lg font-bold text-primary">
                  {service.price}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              * الأسعار شاملة الفحص الأولي. تكلفة قطع الغيار منفصلة.
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Phone className="h-5 w-5" />
              احصل على عرض سعر
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              أسئلة شائعة
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'هل الأسعار تشمل قطع الغيار؟',
                a: 'الأسعار المذكورة هي لخدمة الفحص والصيانة. تكلفة قطع الغيار تُحسب بشكل منفصل حسب الحاجة.'
              },
              {
                q: 'هل هناك رسوم للفحص الأولي؟',
                a: 'الفحص الأولي مجاني في حالة الاشتراك في إحدى الباقات. للخدمات الفردية، رسوم الفحص تُخصم من تكلفة الإصلاح.'
              },
              {
                q: 'هل يمكن إلغاء الاشتراك؟',
                a: 'نعم، يمكن إلغاء الاشتراك في أي وقت مع استرداد المبلغ المتبقي بشكل نسبي.'
              },
              {
                q: 'هل يوجد ضمان على الأعمال؟',
                a: 'نعم، نقدم ضمان لمدة 3-6 أشهر على جميع الأعمال حسب نوع الخدمة.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
