'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Rocket, Star, Brain, Heart, Zap, Shield,
  ChevronRight, Play, Award, Users, BookOpen, Sparkles
} from 'lucide-react';

const professions = [
  { icon: '🚀', name: 'Kosmonavt', color: 'from-indigo-500 to-purple-600' },
  { icon: '🎨', name: 'Dizayner', color: 'from-pink-500 to-rose-600' },
  { icon: '🧬', name: 'Biolog', color: 'from-green-500 to-emerald-600' },
  { icon: '💻', name: 'Dasturchi', color: 'from-blue-500 to-cyan-600' },
  { icon: '🎵', name: 'Musiqachi', color: 'from-amber-500 to-orange-600' },
  { icon: '⚙️', name: 'Muhandis', color: 'from-slate-500 to-gray-700' },
];

const features = [
  {
    icon: Brain,
    title: 'AI Tahlil',
    desc: 'Sun\'iy intellekt bolaning qobiliyatlarini 100+ parametr bo\'yicha o\'rganadi',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Zap,
    title: 'O\'yin Orqali',
    desc: '20+ interaktiv o\'yin va vazifalar orqali qiziqishlarni aniqlash',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Star,
    title: 'Gamifikatsiya',
    desc: 'Yutuqlar, darajalar va mukofotlar orqali motivatsiya',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Xavfsiz',
    desc: 'COPPA va GDPR standartlari asosida bolalar ma\'lumotlari himoyasi',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Heart,
    title: 'Ota-onalar uchun',
    desc: 'Real vaqtda hisobotlar va farzandingiz rivojlanishi tahlili',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Users,
    title: 'Mentorlar',
    desc: '500+ kasbdagi real mentorlar bilan bog\'laning',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
];

const stats = [
  { value: '500+', label: 'Kasblar' },
  { value: '20+', label: 'O\'yinlar' },
  { value: '50K+', label: 'Foydalanuvchilar' },
  { value: '95%', label: 'Mamnunlik' },
];

export default function HomePage() {
  const [currentProf, setCurrentProf] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setCurrentProf((prev) => (prev + 1) % professions.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Rocket size={18} className="text-white" />
            </div>
            <span className="font-extrabold text-lg text-gray-800">
              PROFESSION<span className="text-indigo-600">: NEXT</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600">
            <Link href="#features" className="hover:text-indigo-600 transition-colors">Imkoniyatlar</Link>
            <Link href="#professions" className="hover:text-indigo-600 transition-colors">Kasblar</Link>
            <Link href="/parent" className="hover:text-indigo-600 transition-colors">Ota-onalar</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors px-4 py-2"
            >
              Kirish
            </Link>
            <Link
              href="/auth/register"
              className="text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-200"
            >
              Boshlash →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-indigo-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Floating emoji */}
        {['🚀', '⭐', '🎯', '💡', '🌟', '🔬'].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl select-none pointer-events-none"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
            }}
            animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
          >
            {emoji}
          </motion.div>
        ))}

        <div className="max-w-6xl mx-auto px-6 py-20 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white border border-indigo-100 rounded-full px-4 py-2 mb-6 shadow-sm">
              <Sparkles size={16} className="text-indigo-500" />
              <span className="text-sm font-semibold text-indigo-700">
                AI-powered karera yo'naltiruvchi platforma
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-4 leading-tight">
              Farzandingizning
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Kelajak Kasbi
              </span>
            </h1>

            <div className="text-3xl md:text-4xl font-bold text-gray-600 mb-8 h-14">
              bu{' '}
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentProf}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${professions[currentProf].color} bg-clip-text text-transparent`}
                >
                  {professions[currentProf].icon} {professions[currentProf].name}?
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              O'yin orqali bolaning tug'ma qobiliyatlarini aniqlaymiz va unga eng mos keladigan kasb 
              sari yo'naltiramiz. 7-16 yoshdagi bolalar uchun.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:shadow-xl transition-all"
              >
                <Rocket size={22} />
                Bepul Boshlash
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo"
                className="flex items-center justify-center gap-3 bg-white text-gray-700 font-bold text-lg px-8 py-4 rounded-2xl border-2 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 transition-all"
              >
                <Play size={22} />
                Demo Ko'rish
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-sm border border-white">
                <div className="text-3xl font-black text-indigo-600">{stat.value}</div>
                <div className="text-sm font-semibold text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Nima uchun <span className="text-indigo-600">PROFESSION: NEXT</span>?
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Faqat test emas — bola shaxsiyatini chuqur tahlil qiluvchi, rivojlantiruvchi tizim
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all group"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon size={24} className={f.color} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professions showcase */}
      <section id="professions" className="py-24 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">500+ Kasbni Kashf Qiling</h2>
            <p className="text-indigo-200 text-lg">
              Har bir kasb uchun 3D areal tajriba va real mentor bilan uchrashing
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: '🚀', name: 'Kosmonavt', field: 'Ilm-fan' },
              { icon: '💻', name: 'Dasturchi', field: 'Texnologiya' },
              { icon: '🎨', name: 'Dizayner', field: 'San\'at' },
              { icon: '🧬', name: 'Biolog', field: 'Tibbiyot' },
              { icon: '⚙️', name: 'Muhandis', field: 'Muhandislik' },
              { icon: '📊', name: 'Tadbirkor', field: 'Biznes' },
              { icon: '🎵', name: 'Musiqachi', field: 'San\'at' },
              { icon: '🏗️', name: 'Arxitektor', field: 'Qurilish' },
              { icon: '✈️', name: 'Uchuvchi', field: 'Aviatsiya' },
            ].map((prof, i) => (
              <motion.div
                key={prof.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center cursor-pointer hover:bg-white/20 transition-all"
              >
                <div className="text-4xl mb-3">{prof.icon}</div>
                <div className="text-white font-bold">{prof.name}</div>
                <div className="text-indigo-300 text-xs mt-1">{prof.field}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/professions"
              className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-colors shadow-xl"
            >
              <BookOpen size={20} />
              Barcha kasblarni ko'rish
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-6xl mb-6">🌟</div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Farzandingizning Yo'lini Bugun Boshlang
            </h2>
            <p className="text-gray-500 text-lg mb-8">
              Ro'yxatdan o'tish bepul. 10 daqiqada birinchi kasb tavsiyasini oling.
            </p>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg px-10 py-5 rounded-2xl shadow-xl shadow-indigo-200 hover:opacity-90 transition-opacity"
            >
              <Award size={24} />
              Bepul Ro'yxatdan O'tish
              <ChevronRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Rocket size={16} className="text-white" />
              </div>
              <span className="font-bold text-white">PROFESSION: NEXT</span>
            </div>
            <div className="text-sm">
              © 2024 PROFESSION: NEXT. Barcha huquqlar himoyalangan.
            </div>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="hover:text-white transition-colors">Maxfiylik</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Shartlar</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Aloqa</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
