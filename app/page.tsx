'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Wrench, 
  Zap, 
  Droplets, 
  PaintBucket, 
  Laptop, 
  Building2,
  CheckCircle2,
  Users,
  Award,
  Clock,
  Star,
  ArrowRight,
  Phone
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: PaintBucket,
      title: 'التشطيبات والديكور',
      description: 'تشطيبات كاملة للشقق والمنازل بأحدث التصاميم العصرية',
      color: 'bg-blue-500'
    },
    {
      icon: Wrench,
      title: 'صيانة الأجهزة المنزلية',
      description: 'صيانة وإصلاح جميع الأجهزة الكهربائية والمنزلية',
      color: 'bg-orange-500'
    },
    {
      icon: Droplets,
      title: 'السباكة',
      description: 'خدمات سباكة متكاملة وحل مشاكل التسريبات',
      color: 'bg-cyan-500'
    },
    {
      icon: Zap,
      title: 'الكهرباء',
      description: 'تركيبات كهربائية وصيانة دورية آمنة',
      color: 'bg-yellow-500'
    },
    {
      icon: Laptop,
      title: 'صيانة IT عن بعد',
      description: 'دعم تقني وصيانة للحواسيب والشبكات عن بعد',
      color: 'bg-purple-500'
    },
    {
      icon: Building2,
      title: 'حلول الشركات الصغيرة',
      description: 'خدمات متكاملة للشركات والمكاتب الصغيرة',
      color: 'bg-green-500'
    }
  ];

  const stats = [
    { icon: Users, value: '5000+', label: 'عميل سعيد' },
    { icon: CheckCircle2, value: '10000+', label: 'مشروع منجز' },
    { icon: Award, value: '15+', label: 'سنة خبرة' },
    { icon: Clock, value: '24/7', label: 'دعم متواصل' }
  ];

  const testimonials = [
    {
      name: 'أحمد محمد',
      rating: 5,
      comment: 'خدمة ممتازة واحترافية عالية. تم إنجاز العمل في الوقت المحدد وبجودة فائقة.'
    },
    {
      name: 'سارة علي',
      rating: 5,
      comment: 'فريق محترف جداً وأسعار مناسبة. أنصح الجميع بالتعامل معهم.'
    },
    {
      name: 'محمود حسن',
      rating: 5,
      comment: 'تجربة رائعة! استجابة سريعة وحل المشكلة بشكل نهائي.'
    }
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                حلول متكاملة
                <br />
                <span className="text-yellow-300">لمنزلك وشركتك</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
                نقدم جميع خدمات الصيانة والتشطيبات بجودة عالية واحترافية فائقة
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/booking"
                  className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                >
                  <Phone className="h-5 w-5" />
                  احجز الآن
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  خدماتنا
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full"></div>
                <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    {services.slice(0, 4).map((service, index) => {
                      const Icon = service.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
                        >
                          <Icon className="h-8 w-8 mb-2" />
                          <p className="text-sm font-semibold">{service.title}</p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              خدماتنا المتكاملة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات لتلبية جميع احتياجاتك
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-slate-700 hover:border-primary dark:hover:border-primary"
                >
                  <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    اعرف المزيد
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              عرض جميع الخدمات
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              لماذا تختار Handy Hub؟
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              نقدم أفضل الخدمات بأعلى معايير الجودة والاحترافية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'فريق محترف',
                description: 'فنيون مدربون وذوو خبرة عالية في جميع المجالات',
                icon: Users
              },
              {
                title: 'أسعار تنافسية',
                description: 'نقدم أفضل الأسعار مع ضمان أعلى جودة للخدمة',
                icon: Award
              },
              {
                title: 'خدمة سريعة',
                description: 'استجابة فورية وإنجاز العمل في الوقت المحدد',
                icon: Clock
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center"
                >
                  <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              آراء عملائنا
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              ما يقوله عملاؤنا عن خدماتنا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.comment}"
                </p>
                <p className="font-bold text-gray-900 dark:text-white">
                  {testimonial.name}
                </p>
              </motion.div>
            ))}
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
              هل تحتاج إلى خدماتنا؟
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              احجز الآن واحصل على استشارة مجانية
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
