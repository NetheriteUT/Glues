
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Users, Heart, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { lumi } from '../lib/lumi';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [featuredResources, setFeaturedResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedResources = async () => {
      try {
        const { list } = await lumi.entities.resources.list();
        const featured = list?.filter((resource: any) => resource.featured) || [];
        setFeaturedResources(featured.slice(0, 3));
      } catch (error) {
        console.error('Error fetching featured resources:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedResources();
  }, []);

  const FloatingShape = ({ children, className, delay = 0 }: any) => (
    <motion.div
      className={`absolute ${className}`}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
        rotate: [0, 5, -5, 0]
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  );

  const stats = [
    { icon: Users, value: '500+', label: t('stats.members') },
    { icon: Heart, value: '50+', label: t('stats.resources') },
    { icon: Zap, value: '24/7', label: t('stats.support') }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <section className="relative min-h-screen overflow-hidden flex items-center pt-20">
        <FloatingShape className="top-32 right-20" delay={0}>
          <div className="w-24 h-24 bg-cyan-400 rounded-full opacity-80"></div>
        </FloatingShape>

        <FloatingShape className="top-40 right-80" delay={1}>
          <div className="w-16 h-16 bg-pink-500" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
        </FloatingShape>

        <FloatingShape className="top-60 right-40" delay={2}>
          <div className="w-20 h-20 bg-yellow-400" style={{ clipPath: 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)' }}></div>
        </FloatingShape>

        <FloatingShape className="bottom-40 right-20" delay={0.5}>
          <div className="w-32 h-32 bg-pink-500 rounded-full opacity-90"></div>
        </FloatingShape>

        <FloatingShape className="bottom-60 right-60" delay={1.5}>
          <div className="w-12 h-12 bg-cyan-400" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
        </FloatingShape>

        <FloatingShape className="top-80 right-96" delay={2.5}>
          <div className="w-28 h-28 bg-yellow-400 rounded-full opacity-70"></div>
        </FloatingShape>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <span className="inline-block px-4 py-2 bg-slate-800 text-yellow-400 rounded-full text-sm font-medium mb-8 uppercase tracking-wider">
                {t('hero.tagline')}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl lg:text-8xl font-bold mb-8 leading-tight"
            >
              <span className="text-cyan-400">{t('hero.title')}</span>
              <span className="text-pink-500">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-16"
            >
              <p className="text-gray-400 mb-4 text-lg">{t('hero.trustedPartners')}</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-gray-500 font-semibold">Community Health</div>
                <div className="text-gray-500 font-semibold">Food Bank Network</div>
                <div className="text-gray-500 font-semibold">Housing Support</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link
                to="/directory"
                className="group bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition-all duration-300 flex items-center space-x-3 transform hover:scale-105"
              >
                <span>{t('hero.exploreBtn')}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/submit"
                className="group border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
              >
                {t('hero.submitBtn')}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-white mb-6">{t('featured.title')}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the most impactful resources in our community, carefully selected to provide 
              essential support and services to residents.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-700 rounded-2xl p-8 animate-pulse">
                  <div className="h-6 bg-slate-600 rounded mb-4"></div>
                  <div className="h-4 bg-slate-600 rounded mb-2"></div>
                  <div className="h-4 bg-slate-600 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {featuredResources.map((resource, index) => (
                <motion.div
                  key={resource._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-slate-700 rounded-2xl p-8 hover:bg-slate-600 transition-all duration-300"
                >
                  <div className="flex items-center mb-6">
                    <Star className="w-6 h-6 text-yellow-400 mr-3" />
                    <span className="text-sm font-medium text-yellow-400 bg-yellow-400/20 px-3 py-1 rounded-full">
                      {t('featured.badge')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{resource.name}</h3>
                  <p className="text-gray-300 mb-6 line-clamp-3">{resource.description}</p>
                  <div className="space-y-2 text-sm text-gray-400">
                    {resource.contact?.phone && (
                      <div>📞 {resource.contact.phone}</div>
                    )}
                    {resource.hours && (
                      <div>🕒 {resource.hours}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link
              to="/directory"
              className="inline-flex items-center space-x-3 bg-cyan-400 text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-300 transition-all duration-300 transform hover:scale-105"
            >
              <span>{t('featured.viewAll')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700"
              >
                <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
                <div className="text-4xl font-bold text-white mb-4">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
