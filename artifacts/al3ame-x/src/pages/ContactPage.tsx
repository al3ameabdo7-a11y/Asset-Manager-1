import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, Mail, Instagram, Send, Loader2 } from 'lucide-react';
import { AnimatedSection } from '@/components/AnimatedSection';

const contactSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يحتوي على حرفين على الأقل'),
  email: z.string().email('البريد الإلكتروني غير صالح'),
  phone: z.string().min(8, 'رقم الهاتف غير صالح'),
  service: z.string().min(1, 'الرجاء اختيار الخدمة'),
  message: z.string().min(10, 'الرسالة يجب أن تحتوي على 10 أحرف على الأقل'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY', // Placeholder
          subject: `رسالة جديدة من ${data.name} - ${data.service}`,
          from_name: data.name,
          email: data.email,
          phone: data.phone,
          service: data.service,
          message: data.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col pt-16">
      <section className="relative py-20">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
        <div className="container relative z-10 px-4">
          <AnimatedSection className="mb-16 text-center">
            <h1 className="mb-4 text-4xl font-black text-white sm:text-6xl">اتصل بنا</h1>
            <p className="text-xl text-muted-foreground">نحن هنا للإجابة على استفساراتك وتحويل أفكارك إلى واقع</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 mb-16">
            <AnimatedSection delay={0.1} className="flex flex-col items-center rounded-xl border border-border bg-card p-8 text-center shadow-lg">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold">رقم الهاتف</h3>
              <a href="tel:0671785012" className="text-lg text-muted-foreground hover:text-primary transition-colors" dir="ltr">0671785012</a>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="flex flex-col items-center rounded-xl border border-border bg-card p-8 text-center shadow-lg">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold">البريد الإلكتروني</h3>
              <a href="mailto:alaamedeveloper@outlook.sa" className="text-lg text-muted-foreground hover:text-primary transition-colors">alaamedeveloper@outlook.sa</a>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="flex flex-col items-center rounded-xl border border-border bg-card p-8 text-center shadow-lg">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Instagram className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-bold">إنستغرام</h3>
              <a href="https://instagram.com/AL3AME-X" target="_blank" rel="noreferrer" className="text-lg text-muted-foreground hover:text-primary transition-colors" dir="ltr">@AL3AME-X</a>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.4} className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/80 p-8 backdrop-blur-sm shadow-xl">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {submitStatus === 'success' && (
                <div className="rounded-lg bg-green-500/10 border border-green-500/20 p-4 text-center text-green-400">
                  تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-center text-destructive-foreground">
                  حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">الاسم الكامل</label>
                  <input
                    {...register('name')}
                    id="name"
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="أدخل اسمك الكامل"
                  />
                  {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">البريد الإلكتروني</label>
                  <input
                    {...register('email')}
                    id="email"
                    type="email"
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="example@domain.com"
                    dir="ltr"
                  />
                  {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">رقم الهاتف</label>
                  <input
                    {...register('phone')}
                    id="phone"
                    type="tel"
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="06XXXXXXXX"
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-foreground">اختيار الخدمة</label>
                  <select
                    {...register('service')}
                    id="service"
                    className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">اختر خدمة...</option>
                    <option value="إنشاء مواقع الويب">إنشاء مواقع الويب</option>
                    <option value="تطوير التطبيقات">تطوير التطبيقات</option>
                    <option value="فتح وحل مشاكل الهواتف">فتح وحل مشاكل الهواتف</option>
                    <option value="الحلول الرقمية المهنية">الحلول الرقمية المهنية</option>
                    <option value="أخرى">أخرى</option>
                  </select>
                  {errors.service && <p className="text-sm text-destructive">{errors.service.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">الرسالة</label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={5}
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="كيف يمكننا مساعدتك؟"
                ></textarea>
                {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center rounded-lg bg-primary h-14 px-8 text-lg font-bold text-primary-foreground shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-6 w-6 animate-spin ml-2" />
                ) : (
                  <Send className="mr-2 h-5 w-5 ml-2" />
                )}
                إرسال الرسالة
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
