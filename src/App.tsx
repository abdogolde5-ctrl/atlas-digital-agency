import { useState, useEffect } from 'react'
import { 
  Menu, X, ArrowLeft, ChevronDown, ChevronUp, 
  Globe, Shield, Zap, BarChart3, Code2, Smartphone,
  Clock, CheckCircle2, Star, MapPin, Phone, Mail,
  Sparkles, TrendingUp, Lock, Award
} from 'lucide-react'

// ─── Navigation ─────────────────────────────────────────────
function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'الرئيسية', href: '#hero' },
    { label: 'الباقات', href: '#packages' },
    { label: 'أعمالنا', href: '#portfolio' },
    { label: 'المراحل', href: '#process' },
    { label: 'الأسئلة', href: '#faq' },
    { label: 'تواصل', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-atlas-dark/90 backdrop-blur-xl border-b border-atlas-gold/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-atlas-gold/10 border border-atlas-gold/30 flex items-center justify-center group-hover:bg-atlas-gold/20 transition-colors">
              <span className="text-atlas-gold font-display font-bold text-lg">AD</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-atlas-gold font-display font-semibold text-lg tracking-wide">Atlas Digital</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-atlas-textMuted hover:text-atlas-gold text-sm font-medium transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 bg-atlas-gold text-atlas-dark text-sm font-semibold rounded-lg hover:bg-atlas-goldLight transition-colors duration-300"
            >
              ابدأ مشروعك
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-atlas-text hover:text-atlas-gold transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-atlas-dark/95 backdrop-blur-xl border-b border-atlas-gold/10">
          <div className="px-6 py-6 space-y-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-atlas-textMuted hover:text-atlas-gold text-base font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-5 py-3 bg-atlas-gold text-atlas-dark font-semibold rounded-lg"
            >
              ابدأ مشروعك
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

// ─── Hero Section ───────────────────────────────────────────
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-atlas-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-atlas-navy/30 rounded-full blur-3xl" />

      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(201,166,89,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,166,89,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-atlas-gold/10 border border-atlas-gold/20 mb-8">
            <Sparkles size={14} className="text-atlas-gold" />
            <span className="text-atlas-gold text-sm font-medium">وكالة رقمية مغربية — خريبكة</span>
          </div>
        </div>

        <h1 className="animate-slide-up font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          <span className="text-atlas-text">نبني</span>
          <span className="text-atlas-gold mx-2">·</span>
          <span className="text-atlas-text">ننمّي</span>
          <span className="text-atlas-gold mx-2">·</span>
          <span className="text-atlas-text">نُوَفِّر</span>
        </h1>

        <p className="animate-slide-up text-atlas-textMuted text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-4 leading-relaxed" style={{ animationDelay: '0.2s' }}>
          مواقع احترافية للفنادق، المطاعم، العيادات، كراء السيارات والعقارات
        </p>

        <p className="animate-slide-up text-atlas-textMuted/60 text-base max-w-2xl mx-auto mb-12" style={{ animationDelay: '0.3s' }}>
          نموذج Player-Manager: نبني وندير مواقع القطاعات بمفردنا من الهاتف، بدون PC
        </p>

        <div className="animate-slide-up flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.4s' }}>
          <a
            href="#packages"
            className="group px-8 py-4 bg-atlas-gold text-atlas-dark font-semibold rounded-lg hover:bg-atlas-goldLight transition-all duration-300 flex items-center gap-2"
          >
            اكتشف باقاتنا
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 border border-atlas-gold/30 text-atlas-gold font-semibold rounded-lg hover:bg-atlas-gold/10 transition-all duration-300"
          >
            شاهد أعمالنا
          </a>
        </div>

        <div className="animate-slide-up mt-20 grid grid-cols-2 md:grid-cols-4 gap-8" style={{ animationDelay: '0.6s' }}>
          {[
            { value: '10+', label: 'عميل نشط' },
            { value: '100%', label: 'ملكية الكود' },
            { value: '0', label: 'اشتراك شهري إجباري' },
            { value: '24h', label: 'تفعيل سريع' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-atlas-gold mb-1">{stat.value}</div>
              <div className="text-atlas-textMuted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={24} className="text-atlas-gold/50" />
      </div>
    </section>
  )
}

// ─── Packages Section ───────────────────────────────────────
function Packages() {
  const packages = [
    {
      name: 'Essential',
      price: '2,900',
      description: 'الانطلاقة المثالية للمشاريع الصغيرة',
      features: [
        '5 صفحات احترافية',
        '12 صورة/أيقونة مخصصة',
        'تصميم Responsive كامل',
        'SEO أساسي',
        'SSL Certificate',
        'تحسين الأداء',
        'تسليم خلال 7 أيام',
      ],
      popular: false,
      icon: <Zap size={24} />,
    },
    {
      name: 'Business Pro',
      price: '4,900',
      description: 'الحل الأمثل للشركات الناشئة',
      features: [
        '16 قسم + صفحات فرعية',
        '13-21 صورة/أيقونة مخصصة',
        'تصميم Responsive كامل',
        'SEO متقدم',
        'Google Business Profile',
        'Analytics مدمج',
        'تسليم خلال 14 يوم',
      ],
      popular: true,
      icon: <Star size={24} />,
    },
    {
      name: 'DBS',
      price: '8,900',
      description: 'التجربة الكاملة للعلامات الرائدة',
      features: [
        '16 قسم + صفحات فرعية',
        '25-35 صورة/أيقونة مخصصة',
        'تصميم Responsive كامل',
        'SEO متقدم + Schema',
        'Google Business Profile',
        'Analytics + Search Console',
        'تسليم خلال 21 يوم',
      ],
      popular: false,
      icon: <Award size={24} />,
    },
  ]

  return (
    <section id="packages" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-atlas-gold text-sm font-semibold tracking-wider uppercase mb-4 block">باقاتنا</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-atlas-text mb-6">
            حلول تناسب كل مرحلة
          </h2>
          <p className="text-atlas-textMuted text-lg max-w-2xl mx-auto">
            ثلاث باقات مصممة لتلبية احتياجات مختلف القطاعات. ملكية 100% للكود، بدون اشتراكات خفية.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl p-8 transition-all duration-500 hover-lift ${
                pkg.popular
                  ? 'bg-atlas-gold/10 border-2 border-atlas-gold/40'
                  : 'bg-atlas-card border border-atlas-grayLight/30'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-atlas-gold text-atlas-dark text-xs font-bold rounded-full">
                  الأكثر طلباً
                </div>
              )}

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                pkg.popular ? 'bg-atlas-gold/20 text-atlas-gold' : 'bg-atlas-gray text-atlas-gold'
              }`}>
                {pkg.icon}
              </div>

              <h3 className="font-display text-2xl font-bold text-atlas-text mb-2">{pkg.name}</h3>
              <p className="text-atlas-textMuted text-sm mb-6">{pkg.description}</p>

              <div className="mb-8">
                <span className="text-4xl font-display font-bold text-atlas-gold">{pkg.price}</span>
                <span className="text-atlas-textMuted mr-2">درهم</span>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-atlas-gold mt-0.5 shrink-0" />
                    <span className="text-atlas-textMuted text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-atlas-gold text-atlas-dark hover:bg-atlas-goldLight'
                    : 'border border-atlas-gold/30 text-atlas-gold hover:bg-atlas-gold/10'
                }`}
              >
                اختر الباقة
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Portfolio Section ──────────────────────────────────────
function Portfolio() {
  const projects = [
    {
      name: 'La Cana',
      category: 'مطعم',
      description: 'موقع إلكتروني أنيق لمطعم يقدم تجربة طعام فاخرة',
      tags: ['تصميم فاخر', 'Responsive', 'SEO'],
      color: 'from-amber-900/40 to-atlas-dark',
    },
    {
      name: 'AZ Restaurant',
      category: 'مطعم',
      description: 'منصة رقمية متكاملة لإدارة قائمة الطعام والحجوزات',
      tags: ['قائمة تفاعلية', 'حجوزات', 'أداء عالي'],
      color: 'from-emerald-900/40 to-atlas-dark',
    },
    {
      name: 'Riad Al Hamama',
      category: 'فندق / رياض',
      description: 'تجربة رقمية فاخرة لرياض تقليدية مغربية',
      tags: ['تصميم سينمائي', 'معرض صور', 'حجوزات'],
      color: 'from-rose-900/40 to-atlas-dark',
    },
    {
      name: 'Atlas Cars',
      category: 'كراء سيارات',
      description: 'منصة حجز سيارات مع نظام عرض ديناميكي',
      tags: ['عرض المركبات', 'نظام حجز', 'SEO محلي'],
      color: 'from-blue-900/40 to-atlas-dark',
    },
  ]

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-atlas-gold text-sm font-semibold tracking-wider uppercase mb-4 block">أعمالنا</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-atlas-text mb-6">
            مشاريع نفتخر بها
          </h2>
          <p className="text-atlas-textMuted text-lg max-w-2xl mx-auto">
            نبني مواقع تترك انطباعاً أولياً لا يُنسى. كل مشروع هو قصة نجاح لعميلنا.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group relative rounded-2xl overflow-hidden bg-atlas-card border border-atlas-grayLight/30 hover-lift"
            >
              <div className={`h-64 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-atlas-dark/40" />
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-atlas-gold/20 border border-atlas-gold/30 flex items-center justify-center">
                    <Code2 size={32} className="text-atlas-gold" />
                  </div>
                  <span className="text-atlas-gold font-display text-2xl font-bold">{project.name}</span>
                </div>
                <div className="absolute inset-0 bg-atlas-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-atlas-gold/10 text-atlas-gold text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-atlas-text mb-2">{project.name}</h3>
                <p className="text-atlas-textMuted text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-atlas-gray text-atlas-textMuted text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Process Section ────────────────────────────────────────
function Process() {
  const steps = [
    { num: '01', title: 'المعاينة', desc: 'نفهم نشاطك، جمهورك الهدف، وأهدافك الرقمية' },
    { num: '02', title: 'المواصفات', desc: 'نكتب Spec Kit واضح يحدد كل صفحة وكل قسم' },
    { num: '03', title: 'المحتوى', desc: 'نجمع الصور، النصوص، والأصول اللازمة للبناء' },
    { num: '04', title: 'التصميم', desc: 'نصمم الواجهة بأسلوب Luxury + Minimal + Cinematic' },
    { num: '05', title: 'البناء', desc: 'React + TypeScript + Tailwind — كود نظيف وقابل للتوسع' },
    { num: '06', title: 'المراجعة', desc: 'نعرض النتيجة ونستقبل ملاحظاتك للتعديل' },
    { num: '07', title: 'الجودة', desc: 'Lighthouse + axe-core: أداء، SEO، accessibility' },
    { num: '08', title: 'النشر', desc: 'GitHub → Vercel: نشر سريع وموثوق' },
    { num: '09', title: 'التسليم', desc: 'نسلم credentials، documentation، وملاحظات الصيانة' },
    { num: '10', title: 'الصيانة', desc: 'دعم مستمر لضمان استمرارية موقعك' },
  ]

  return (
    <section id="process" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-radial opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-atlas-gold text-sm font-semibold tracking-wider uppercase mb-4 block">سير العمل</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-atlas-text mb-6">
            من الفكرة إلى التنفيذ
          </h2>
          <p className="text-atlas-textMuted text-lg max-w-2xl mx-auto">
            Pipeline دقيق من 10 خطوات يضمن تسليماً احترافياً في كل مرة.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="group relative p-6 rounded-xl bg-atlas-card border border-atlas-grayLight/30 hover:border-atlas-gold/30 transition-all duration-500 hover-lift"
            >
              <div className="text-5xl font-display font-bold text-atlas-gold/20 group-hover:text-atlas-gold/40 transition-colors mb-4">
                {step.num}
              </div>
              <h3 className="font-display text-lg font-bold text-atlas-text mb-2">{step.title}</h3>
              <p className="text-atlas-textMuted text-sm leading-relaxed">{step.desc}</p>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 w-6 h-px bg-atlas-gold/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Features/Marquee Section ───────────────────────────────
function Features() {
  const features = [
    { icon: <Globe size={20} />, label: 'مواقع متعددة اللغات' },
    { icon: <Smartphone size={20} />, label: 'Responsive كامل' },
    { icon: <BarChart3 size={20} />, label: 'SEO متقدم' },
    { icon: <Zap size={20} />, label: 'أداء عالي' },
    { icon: <Shield size={20} />, label: 'أمان متكامل' },
    { icon: <Lock size={20} />, label: 'SSL Certificate' },
    { icon: <TrendingUp size={20} />, label: 'Analytics' },
    { icon: <Clock size={20} />, label: 'تسليم سريع' },
  ]

  return (
    <section className="py-16 border-y border-atlas-grayLight/20 overflow-hidden">
      <div className="flex animate-[scroll_30s_linear_infinite] whitespace-nowrap">
        {[...features, ...features, ...features, ...features].map((feat, idx) => (
          <div key={idx} className="flex items-center gap-3 mx-8 text-atlas-textMuted">
            <span className="text-atlas-gold">{feat.icon}</span>
            <span className="text-sm font-medium">{feat.label}</span>
            <span className="text-atlas-gold/30 mx-4">&#10022;</span>
          </div>
        ))}
      </div>

      <style>{`\n        @keyframes scroll {\n          0% { transform: translateX(0); }\n          100% { transform: translateX(-50%); }\n        }\n      `}</style>
    </section>
  )
}

// ─── FAQ Section ────────────────────────────────────────────
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      q: 'كم تستغرق عملية بناء الموقع؟',
      a: ' Essential: 7 أيام، Business Pro: 14 يوم، DBS: 21 يوم. المدة تعتمد على توفر المحتوى والأصول من طرف العميل.',
    },
    {
      q: 'هل الموقع يكون ملكي بنسبة 100%؟',
      a: 'نعم، ملكية 100% للكود. نسلم لك repository كامل على GitHub مع كل الملفات والتوثيق.',
    },
    {
      q: 'هل يمكن تعديل الموقع لاحقاً؟',
      a: 'نعم، الموقع مبني على React + Tailwind وهو قابل للتعديل بسهولة. نوفر لك documentation كامل للصيانة.',
    },
    {
      q: 'هل تقدمون استضافة ودومين؟',
      a: 'الدومين والاستضافة من مسؤولية العميل. نساعدك في اختيار الأفضل وننشر الموقع على Vercel مجاناً.',
    },
    {
      q: 'هل تديرون Google Business Profile؟',
      a: 'نعم، ننشئ ونُحسّن GBP كجزء من باقات Business Pro و DBS. الإدارة المستمرة غير مشمولة.',
    },
    {
      q: 'ما هي قطاعاتكم المستهدفة؟',
      a: 'نتخصص في الفنادق، المطاعم، العيادات، كراء السيارات، والعقارات. نفهم احتياجات كل قطاع.',
    },
  ]

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-atlas-gold text-sm font-semibold tracking-wider uppercase mb-4 block">الأسئلة الشائعة</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-atlas-text mb-6">
            عندك سؤال؟ عندنا الجواب
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-atlas-card border border-atlas-grayLight/30 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-right hover:bg-atlas-grayLight/10 transition-colors"
              >
                <span className="font-display text-lg font-semibold text-atlas-text">{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp size={20} className="text-atlas-gold shrink-0 mr-4" />
                ) : (
                  <ChevronDown size={20} className="text-atlas-textMuted shrink-0 mr-4" />
                )}
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6">
                  <p className="text-atlas-textMuted leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact/CTA Section ────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-atlas-gold/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-atlas-gold text-sm font-semibold tracking-wider uppercase mb-4 block">تواصل معنا</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-atlas-text mb-6">
              نبني شيئاً تفتخر به
            </h2>
            <p className="text-atlas-textMuted text-lg mb-8 leading-relaxed">
              عندك مشروع في بالك؟ سواء كنت باغي موقع جديد، redesign، أو حضور رقمي أقوى، فريق Atlas Digital جاهز يحول أفكارك لواقع.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-atlas-gold/10 border border-atlas-gold/20 flex items-center justify-center">
                  <MapPin size={20} className="text-atlas-gold" />
                </div>
                <div>
                  <div className="text-atlas-text font-semibold">الموقع</div>
                  <div className="text-atlas-textMuted text-sm">خريبكة، المغرب</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-atlas-gold/10 border border-atlas-gold/20 flex items-center justify-center">
                  <Mail size={20} className="text-atlas-gold" />
                </div>
                <div>
                  <div className="text-atlas-text font-semibold">البريد</div>
                  <div className="text-atlas-textMuted text-sm">contact@atlasdigital.ma</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-atlas-gold/10 border border-atlas-gold/20 flex items-center justify-center">
                  <Phone size={20} className="text-atlas-gold" />
                </div>
                <div>
                  <div className="text-atlas-text font-semibold">الهاتف</div>
                  <div className="text-atlas-textMuted text-sm">+212 6XX XXX XXX</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-atlas-textMuted text-sm">تابعنا:</span>
              {['Instagram', 'LinkedIn', 'X'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-3 py-1.5 bg-atlas-gray text-atlas-textMuted text-xs rounded-lg hover:bg-atlas-gold/20 hover:text-atlas-gold transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-atlas-card border border-atlas-grayLight/30 rounded-2xl p-8">
            <h3 className="font-display text-2xl font-bold text-atlas-text mb-6">ابدأ مشروعك</h3>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-atlas-textMuted text-sm mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-atlas-dark border border-atlas-grayLight/30 rounded-lg text-atlas-text placeholder-atlas-textMuted/50 focus:outline-none focus:border-atlas-gold/50 transition-colors"
                  placeholder="اسمك"
                />
              </div>
              <div>
                <label className="block text-atlas-textMuted text-sm mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-atlas-dark border border-atlas-grayLight/30 rounded-lg text-atlas-text placeholder-atlas-textMuted/50 focus:outline-none focus:border-atlas-gold/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-atlas-textMuted text-sm mb-2">نوع النشاط</label>
                <select className="w-full px-4 py-3 bg-atlas-dark border border-atlas-grayLight/30 rounded-lg text-atlas-text focus:outline-none focus:border-atlas-gold/50 transition-colors">
                  <option>فندق / رياض</option>
                  <option>مطعم / مقهى</option>
                  <option>عيادة / صيدلية</option>
                  <option>كراء سيارات</option>
                  <option>عقارات</option>
                  <option>آخر</option>
                </select>
              </div>
              <div>
                <label className="block text-atlas-textMuted text-sm mb-2">وصف المشروع</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-atlas-dark border border-atlas-grayLight/30 rounded-lg text-atlas-text placeholder-atlas-textMuted/50 focus:outline-none focus:border-atlas-gold/50 transition-colors resize-none"
                  placeholder="أخبرنا أكثر عن مشروعك..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-atlas-gold text-atlas-dark font-semibold rounded-lg hover:bg-atlas-goldLight transition-colors duration-300 flex items-center justify-center gap-2"
              >
                أرسل الطلب
                <ArrowLeft size={18} />
              </button>
            </form>

            <p className="text-atlas-textMuted/60 text-xs text-center mt-4">
              ستتواصل معنا خلال يوم عمل واحد
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ─────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-atlas-grayLight/20 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-atlas-gold/10 border border-atlas-gold/30 flex items-center justify-center">
                <span className="text-atlas-gold font-display font-bold text-lg">AD</span>
              </div>
              <span className="text-atlas-gold font-display font-semibold text-xl">Atlas Digital</span>
            </div>
            <p className="text-atlas-textMuted leading-relaxed max-w-md mb-6">
              وكالة رقمية مغربية بخريبكة. نبني مواقع احترافية للفنادق، المطاعم، العيادات، كراء السيارات والعقارات. نموذج Player-Manager: نبني وندير بمفردنا من الهاتف.
            </p>
            <div className="flex items-center gap-2 text-atlas-gold/60">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm">متاحون للمشاريع الجديدة</span>
            </div>
          </div>

          <div>
            <h4 className="text-atlas-text font-semibold mb-4">الروابط</h4>
            <ul className="space-y-3">
              {['الرئيسية', 'الباقات', 'أعمالنا', 'المراحل', 'الأسئلة'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-atlas-textMuted hover:text-atlas-gold text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-atlas-text font-semibold mb-4">القطاعات</h4>
            <ul className="space-y-3">
              {['الفنادق والرياض', 'المطاعم والمقاهي', 'العيادات والصيدليات', 'كراء السيارات', 'العقارات'].map((sector) => (
                <li key={sector}>
                  <span className="text-atlas-textMuted text-sm">{sector}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-atlas-grayLight/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-atlas-textMuted/60 text-sm">
            &copy; 2026 Atlas Digital. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-atlas-textMuted/60 hover:text-atlas-gold text-sm transition-colors">سياسة الخصوصية</a>
            <a href="#" className="text-atlas-textMuted/60 hover:text-atlas-gold text-sm transition-colors">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Main App ───────────────────────────────────────────────
function App() {
  return (
    <div className="min-h-screen bg-atlas-dark">
      <Navbar />
      <Hero />
      <Features />
      <Packages />
      <Portfolio />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
