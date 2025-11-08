'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  PaintBucket, 
  Wrench, 
  Droplets, 
  Zap, 
  Laptop, 
  Building2,
  CheckCircle2,
  ArrowRight,
  Phone
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'finishing',
      icon: PaintBucket,
      title: 'التشطيبات والديكور',
      description: 'نقدم خدمات تشطيب متكاملة للشقق والمنازل والمكاتب',
      color: 'bg-blue-500',
      features: [
        'تشطيب كامل للشقق والمنازل',
        'أعمال الدهانات والجبس',
        'تركيب السيراميك والبورسلين',
        'تصميم ديكورات عصرية',
        'أعمال الباركيه والأرضيات',
        'تركيب الأبواب والشبابيك'
      ]
    },
    {
      id: 'appliances',
      icon: Wrench,
      title: 'صيانة الأجهزة المنزلية',
      description: 'صيانة وإصلاح جميع أنواع الأجهزة الكهربائية والمنزلية',
      color: 'bg-orange-500',
      features: [
        'صيانة الثلاجات والفريزرات',
        'إصلاح الغسالات والنشافات',
        'صيانة البوتاجازات والأفران',
        'إصلاح التكييفات والمراوح',
        'صيانة السخانات',
        'إصلاح الميكروويف والخلاطات'
      ]
    },
    {
      id: 'plumbing',
      icon: Droplets,
      title: 'السباكة',
      description: 'خدمات سباكة شاملة لحل جميع المشاكل',
      color: 'bg-cyan-500',
      features: [
        'كشف وإصلاح التسريبات',
        'تركيب وصيانة المواسير',
        'تركيب أدوات صحية',
        'تسليك البالوعات والمجاري',
        'تركيب الفلاتر والخلاطات',
        'صيانة الخزانات'
      ]
    },
    {
      id: 'electrical',
      icon: Zap,
      title: 'الكهرباء',
      description: 'تركيبات كهربائية آمنة وصيانة دورية',
      color: 'bg-yellow-500',
      features: [
        'تركيب لوحات كهربائية',
        'صيانة الأعطال الكهربائية',
        'تركيب الإنارة والكشافات',
        'تمديد الكابلات',
        'تركيب أنظمة الحماية',
        'فحص الشبكة الكهربائية'
      ]
    },
    {
      id: 'it',
      icon: Laptop,
      title: 'صيانة IT عن بعد',
      description: 'دعم تقني متخصص للحواسيب والشبكات',
      color: 'bg-purple-500',
      features: [
        'صيانة أجهزة الكمبيوتر',
        'حل مشاكل الشبكات',
        'تثبيت البرامج والأنظمة',
        'حماية من الفيروسات',
        'استعادة البيانات',
        'استشارات تقنية متخصصة'
      ]
    },
    {
      id: 'business',
      icon: Building2,
      title: 'حلول الشركات الصغيرة',
      description: 'خدمات متكاملة للشركات والمكاتب',
      color: 'bg-green-500',
      features: [
        'صيانة دورية شاملة',
        'عقود صيانة مخصصة',
        'أولوية في الاستجابة',
        'فريق مخصص للشركة',
        'تقارير دورية',
        'خصومات خاصة'
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              خدماتنا المتكاملة
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              نقدم مجموعة شاملة من خدمات الصيانة والتشطيبات بأعلى معايير الجودة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className={`grid md:grid-cols-2 gap-8 items-center ${!isEven ? 'md:grid-flow-dense' : ''}`}
                >
                  <div className={!isEven ? 'md:col-start-2' : ''}>
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
                      <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        {service.title}
                      </h2>
                      <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <Link
                        href="/booking"
                        className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold transition-all duration-200 shadow-lg hover:shadow-xl"
                      >
                        <Phone className="h-4 w-4" />
                        احجز الآن
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className={!isEven ? 'md:col-start-1 md:row-start-1' : ''}>
                    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        ما نقدمه:
                      </h3>
                      <ul className="space-y-4">
                        {service.features.map((feature, featureIndex) => (
                          <motion.li
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: featureIndex * 0.05 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 dark:text-gray-300 text-lg">
                              {feature}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              جاهزون لخدمتك
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              احجز الآن واحصل على خدمة احترافية بأفضل الأسعار
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/booking"
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
              >
                <Phone className="h-5 w-5" />
                احجز موعد
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 inline-flex items-center justify-center gap-2"
              >
                تواصل معنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
