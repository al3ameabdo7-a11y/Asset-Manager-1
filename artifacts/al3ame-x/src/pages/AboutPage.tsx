import React from 'react';
import { Rocket, Target, Lightbulb, ShieldCheck } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ServiceCard3D } from '@/components/ServiceCard3D';

const values = [
  {
    title: "الابتكار",
    description: "نبحث دائماً عن حلول خارج الصندوق ونتحدى المألوف لتقديم منتجات رقمية تسبق عصرها.",
    icon: <Lightbulb className="h-6 w-6" />,
  },
  {
    title: "التكنولوجيا",
    description: "نتبنى أحدث التقنيات وأفضل الممارسات البرمجية لضمان أداء استثنائي وموثوقية عالية.",
    icon: <Rocket className="h-6 w-6" />,
  },
  {
    title: "الاحترافية",
    description: "نلتزم بأعلى معايير الجودة والشفافية في كل مرحلة من مراحل المشروع.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
        <div className="container relative z-10 px-4 text-center">
          <AnimatedSection>
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <Rocket className="h-12 w-12" />
            </div>
            <h1 className="mb-6 text-4xl font-black text-white sm:text-6xl">من نحن</h1>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-muted-foreground">
              AL3AME-X هي وكالة رقمية رائدة متخصصة في تقديم حلول تكنولوجية متكاملة. نحن لسنا مجرد مطورين، بل شركاء استراتيجيون نساعدك في بناء حضور رقمي يفرض سيطرته.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container px-4">
          <AnimatedSection className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Target className="h-8 w-8" />
            </div>
            <h2 className="mb-6 text-3xl font-black text-white">رؤيتنا</h2>
            <p className="text-xl leading-relaxed text-muted-foreground">
              نسعى لأن نكون القوة المحركة للتحول الرقمي في المنطقة، من خلال تمكين الأفراد والشركات بأدوات تقنية متطورة، وتحويل التحديات المعقدة إلى حلول رقمية بسيطة وفعالة.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container px-4">
          <AnimatedSection className="mb-16 text-center">
            <h2 className="text-3xl font-black text-white sm:text-5xl">قيمنا الجوهرية</h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]"></div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <ServiceCard3D
                  title={value.title}
                  description={value.description}
                  icon={value.icon}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
