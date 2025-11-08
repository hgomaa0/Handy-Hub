'use client';

import { motion } from 'framer-motion';
import { Image as ImageIcon, Award } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      category: 'التشطيبات',
      title: 'تشطيب شقة فاخرة',
      description: 'تشطيب كامل لشقة 200 متر بأحدث التصاميم',
      color: 'bg-blue-500'
    },
    {
      category: 'الكهرباء',
      title: 'تركيب نظام إضاءة ذكي',
      description: 'تركيب نظام إضاءة LED ذكي لفيلا',
      color: 'bg-yellow-500'
    },
    {
      category: 'السباكة',
      title: 'تجديد شبكة السباكة',
      description: 'تجديد كامل لشبكة السباكة في مبنى سكني',
      color: 'bg-cyan-500'
    },
    {
      category: 'صيانة IT',
      title: 'تجهيز شبكة شركة',
      description: 'إعداد وتجهيز شبكة كمبيوتر لشركة صغيرة',
      color: 'bg-purple-500'
    },
    {
      category: 'صيانة أجهزة',
      title: 'صيانة مركز خدمة',
      description: 'صيانة دورية لجميع أجهزة مركز خدمة',
      color: 'bg-orange-500'
    },
    {
      category: 'حلول شركات',
      title: 'عقد صيانة سنوي',
      description: 'توفير صيانة شاملة لمقر شركة متوسطة',
      color: 'bg-green-500'
    }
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">أعمالنا السابقة</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              نفتخر بإنجازاتنا ومشاريعنا الناجحة التي حققت رضا عملائنا
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '10000+', label: 'مشروع منجز' },
              { value: '5000+', label: 'عميل سعيد' },
              { value: '98%', label: 'نسبة الرضا' },
              { value: '15+', label: 'سنة خبرة' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              مشاريع مميزة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              بعض من أبرز المشاريع التي قمنا بها
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`${project.color} h-48 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                  <ImageIcon className="h-20 w-20 text-white/80 relative z-10" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              شهادات الجودة
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              نحمل جميع التراخيص والشهادات اللازمة لمزاولة المهنة، ونلتزم بجميع 
              معايير الأمان والجودة المعتمدة محلياً ودولياً.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
