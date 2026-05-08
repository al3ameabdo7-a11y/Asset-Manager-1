import { Link } from 'wouter';
import { Palette, Sparkles, Layers, FileImage, Zap, ShieldCheck, RefreshCw, ChevronLeft } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ServiceCard3D } from '@/components/ServiceCard3D';

const features = [
  {
    title: "تصميم فريد ومخصص",
    description: "شعارات حصرية مصممة خصيصاً لعلامتك التجارية تعكس هويتها وتميزها عن المنافسين.",
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    title: "هوية بصرية متكاملة",
    description: "لوغو + ألوان + خطوط + دليل هوية بصري شامل لاستخدامه في جميع المنصات.",
    icon: <Layers className="h-6 w-6" />,
  },
  {
    title: "صيغ متعددة",
    description: "ملفات PNG, SVG, PDF وAI جاهزة للطباعة والاستخدام الرقمي بجودة عالية.",
    icon: <FileImage className="h-6 w-6" />,
  },
  {
    title: "تسليم خلال 3 أيام",
    description: "ضمان التسليم السريع خلال 3 أيام عمل مع إمكانية التسليم الاستعجالي.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "حق استخدام كامل",
    description: "تملك شعارك بالكامل مع حق الاستخدام التجاري الحصري وبدون قيود.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "تعديلات مجانية",
    description: "إعادة تصميم مجانية حتى تصل لرضاك التام، رضاك هو هدفنا الأول.",
    icon: <RefreshCw className="h-6 w-6" />,
  },
];

export default function LogoDesignPage() {
  return (
    <div className="flex min-h-screen flex-col pt-16">
      <section className="relative flex flex-col items-center justify-center overflow-hidden py-24 bg-card/30 border-b border-border">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="container relative z-10 px-4 text-center">
          <AnimatedSection className="flex flex-col items-center">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <Palette className="h-12 w-12" />
            </div>
            <h1 className="mb-6 text-4xl font-black text-white sm:text-6xl drop-shadow-lg">
              تصميم الشعارات
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-muted-foreground">
              هوية بصرية فريدة ومخصصة لعلامتك التجارية تميزها وتجعلها لا تُنسى.
            </p>
            
            <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-border shadow-[0_0_40px_rgba(56,189,248,0.15)]">
              <img
                src="https://placehold.co/800x400/0f172a/38bdf8?text=تصميم+شعارات+احترافية"
                alt="تصميم الشعارات"
                className="w-full object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {features.map((feature, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <ServiceCard3D
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.4} className="mt-20 text-center">
            <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-lg bg-primary px-8 text-lg font-bold text-primary-foreground shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.5)]">
              اطلب شعارك الآن
              <ChevronLeft className="ml-2 h-5 w-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}