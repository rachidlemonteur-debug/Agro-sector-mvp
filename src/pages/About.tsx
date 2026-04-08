import { useLanguage } from '../i18n/LanguageContext';
import { Target, Eye, Heart, ShieldCheck, Leaf, Users, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const { t } = useLanguage();
  const values = t('about.values') as any[];

  const icons = [Award, Leaf, Users, ShieldCheck];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-stone-900 py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          {t('about.title')}
        </h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto">
          {t('about.subtitle')}
        </p>
      </div>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 p-10 rounded-2xl"
            >
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">
                {t('about.missionTitle')}
              </h2>
              <p className="text-stone-600 leading-relaxed">
                {t('about.missionText')}
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-stone-50 p-10 rounded-2xl"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-amber-600" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">
                {t('about.visionTitle')}
              </h2>
              <p className="text-stone-600 leading-relaxed">
                {t('about.visionText')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-stone-50 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Heart className="h-10 w-10 text-emerald-600 mx-auto mb-4" />
            <h2 className="text-3xl font-serif font-bold text-stone-900">
              {t('about.valuesTitle')}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.isArray(values) && values.map((value: any, index: number) => {
              const Icon = icons[index % icons.length];
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-sm text-center"
                >
                  <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-6 w-6 text-stone-700" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 mb-3">{value.title}</h3>
                  <p className="text-sm text-stone-600">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
