'use client';

import { motion } from 'framer-motion';
import { Users, Target, Award, Shield, Heart, Zap } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'الجودة والاحترافية',
      description: 'نلتزم بأعلى معايير الجودة في كل خدمة نقدمها'
    },
    {
      icon: Heart,
      title: 'رضا العميل',
      description: 'سعادة وراحة عملائنا هي أولويتنا القصوى'
    },
    {
      icon: Zap,
      title: 'السرعة والكفاءة',
      description: 'نقدم خدماتنا بسرعة دون التنازل عن الجودة'
    }
  ];

  const team = [
    { name: 'محمد أحمد', role: 'مدير العمليات', experience: '15 سنة خبرة' },
    { name: 'أحمد علي', role: 'مشرف الصيانة', experience: '12 سنة خبرة' },
    { name: 'خالد محمود', role: 'مسؤول خدمة العملاء', experience: '8 سنوات خبرة' }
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">من نحن</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              نحن فريق متخصص في تقديم جميع خدمات الصيانة والتشطيبات بأعلى جودة واحترافية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              قصتنا
            </h2>
            <div className="prose prose-lg dark:prose-invert mx-auto text-right">
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                بدأت Handy Hub منذ أكثر من 15 عاماً كشركة صغيرة متخصصة في الصيانة المنزلية. 
                مع مرور الوقت، نمت ثقة عملائنا بنا بفضل التزامنا بالجودة والاحترافية.
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                اليوم، نفخر بتقديم مجموعة شاملة من الخدمات تشمل التشطيبات، السباكة، الكهرباء، 
                صيانة الأجهزة، وصيانة IT. نخدم آلاف العملاء سنوياً في جميع أنحاء المدينة.
              </p>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                فريقنا من الفنيين المدربين والمؤهلين جاهز دائماً لخدمتك وحل جميع مشاكلك 
                بأسرع وقت وبأفضل جودة ممكنة.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                رؤيتنا
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                أن نكون الخيار الأول والأفضل لخدمات الصيانة والتشطيبات في المنطقة، 
                ونحقق رضا 100% من عملائنا من خلال تقديم خدمات عالية الجودة بأسعار تنافسية.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                رسالتنا
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                تقديم خدمات صيانة وتشطيبات متكاملة واحترافية تتميز بالجودة العالية والسرعة 
                في الإنجاز، مع الحفاظ على أعلى معايير الأمان ورضا العملاء.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              قيمنا
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              المبادئ التي نلتزم بها في كل ما نقوم به
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              فريق العمل
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              محترفون ذوو خبرة واسعة في مجالهم
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 dark:text-gray-400">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
