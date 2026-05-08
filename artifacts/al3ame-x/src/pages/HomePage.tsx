import React from 'react';
import { Link } from 'wouter';
import { Globe, Smartphone, Unlock, Cloud, ChevronLeft, Zap, Shield, Star, Users, Palette, CreditCard } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ServiceCard3D } from '@/components/ServiceCard3D';

const stats = [
  { value: "+50", label: "مشروع مكتمل" },
  { value: "100%", label: "رضا العملاء" },
  { value: "24/7", label: "دعم فني" },
  { value: "+5", label: "سنوات خبرة" },
];

const services = [
  {
    title: "إنشاء مواقع الويب",
    description: "مواقع احترافية وسريعة متجاوبة مع جميع الشاشات تعكس هوية علامتك التجارية.",
    icon: <Globe className="h-6 w-6" />,
    href: "/creation-sites-web",
  },
  {
    title: "تطوير التطبيقات",
    description: "تطبيقات ذكية وسلسة توفر تجربة مستخدم استثنائية على منصات iOS و Android.",
    icon: <Smartphone className="h-6 w-6" />,
    href: "/developpement-applications",
  },
  {
    title: "فتح وحل مشاكل الهواتف",
    description: "خدمات احترافية لفتح الشبكات وحل جميع المشاكل البرمجية للهواتف الذكية.",
    icon: <Unlock className="h-6 w-6" />,
    href: "/flash-deblocage",
  },
  {
    title: "الحلول الرقمية المهنية",
    description: "حلول سحابية وأتمتة للعمليات لرفع كفاءة عملك وتأمين بياناتك.",
    icon: <Cloud className="h-6 w-6" />,
    href: "/solutions-numeriques",
  },
  {
    title: "تصميم الشعارات",
    description: "هوية بصرية فريدة ومخصصة لعلامتك التجارية تميزها وتجعلها لا تُنسى.",
    icon: <Palette className="h-6 w-6" />,
    href: "/logo-design",
  },
  {
    title: "تصميم كارت فيزت",
    description: "بطاقات أعمال رقمية ومطبوعة بتصميم عصري يترك انطباعاً دائماً.",
    icon: <CreditCard className="h-6 w-6" />,
    href: "/carte-visite",
  },
];

const features = [
  {
    title: "تكنولوجيا متقدمة",
    description: "نستخدم أحدث التقنيات لضمان أداء عالٍ ومستقبل مستدام لمشروعك.",
    icon: <Zap className="h-6 w-6 text-primary" />,
  },
  {
    title: "أمان وموثوقية",
    description: "نضع أمان بياناتك على رأس أولوياتنا باستخدام أفضل بروتوكولات الحماية.",
    icon: <Shield className="h-6 w-6 text-primary" />,
  },
  {
    title: "جودة استثنائية",
    description: "نلتزم بتقديم أعلى معايير الجودة في كل سطر برمجي وكل تصميم.",
    icon: <Star className="h-6 w-6 text-primary" />,
  },
  {
    title: "فريق خبير",
    description: "يضم فريقنا نخبة من الخبراء الشغوفين بالابتكار الرقمي.",
    icon: <Users className="h-6 w-6 text-primary" />,
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col pt-16">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container relative z-10 px-4 text-center">
          <AnimatedSection>
            <div className="mb-6 flex flex-wrap justify-center gap-3">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                INNOVATION
              </span>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                TECHNOLOGIE
              </span>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                PROFESSIONNALISME
              </span>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <h1 className="mb-6 text-6xl font-black tracking-tighter text-white sm:text-8xl lg:text-9xl drop-shadow-[0_0_20px_rgba(56,189,248,0.4)]">
              AL3AME-X
            </h1>
          </AnimatedSection>
          
          <AnimatedSection delay={0.4}>
            <p className="mx-auto mb-10 max-w-2xl text-2xl font-light text-muted-foreground sm:text-3xl">
              شريكك الرقمي الموثوق
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.6}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="group relative flex h-14 items-center justify-center overflow-hidden rounded-lg bg-primary px-8 font-bold text-primary-foreground shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(56,189,248,0.5)]">
                <span className="relative z-10">ابدأ مشروعك الآن</span>
                <div className="absolute inset-0 h-full w-full scale-0 rounded-lg bg-white/20 transition-all duration-300 group-hover:scale-100"></div>
              </Link>
              <Link href="#services" className="flex h-14 items-center justify-center rounded-lg border border-border bg-card px-8 font-bold text-foreground transition-colors hover:border-primary/50 hover:bg-muted">
                استكشف خدماتنا
              </Link>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.8} className="mt-16 px-4">
            <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border/50 shadow-[0_0_60px_rgba(56,189,248,0.15)]">
              <img
                src="https://placehold.co/1200x500/0c1526/38bdf8?text=AL3AME-X+|+شريكك+الرقمي+الموثوق"
                alt="AL3AME-X Digital Agency"
                className="w-full object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card/50">
        <div className="container px-4">
          <AnimatedSection className="mb-16 text-center">
            <h2 className="text-3xl font-black text-white sm:text-5xl">خدماتنا المتميزة</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1} className="h-full">
                <Link href={service.href} className="block h-full">
                  <ServiceCard3D
                    title={service.title}
                    description={service.description}
                    icon={service.icon}
                    className="h-full"
                  />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container px-4">
          <AnimatedSection className="mb-16 text-center">
            <h2 className="text-3xl font-black text-white sm:text-5xl">لماذا تختارنا؟</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1} className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-card border border-border shadow-lg">
                  {feature.icon}
                </div>
                <h3 className="mb-4 text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative overflow-hidden py-20 border-y border-border bg-card/80">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container relative z-10 px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1} className="text-center">
                <div className="mb-2 text-5xl font-black text-primary drop-shadow-[0_0_10px_rgba(56,189,248,0.3)]">{stat.value}</div>
                <div className="text-lg font-medium text-muted-foreground">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="container px-4 text-center">
          <AnimatedSection>
            <h2 className="mb-6 text-4xl font-black text-white sm:text-6xl">مستعد للبدء؟</h2>
            <p className="mx-auto mb-10 max-w-2xl text-xl text-muted-foreground">
              دعنا نساعدك في بناء حضورك الرقمي الاحترافي. فريقنا مستعد لتحويل رؤيتك إلى واقع.
            </p>
            <Link href="/contact" className="inline-flex h-16 items-center justify-center rounded-lg bg-primary px-10 text-lg font-bold text-primary-foreground shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(56,189,248,0.6)]">
              تواصل معنا الآن
              <ChevronLeft className="ml-2 h-5 w-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
