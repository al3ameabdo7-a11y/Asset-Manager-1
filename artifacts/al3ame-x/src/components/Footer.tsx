import React from 'react';
import { Link } from 'wouter';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-black text-primary tracking-tighter">
              AL3AME-X
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              شريكك الرقمي الموثوق
            </p>
            <div className="mt-6 flex space-x-4 space-x-reverse">
              <a href="https://instagram.com/AL3AME-X" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:alaamedeveloper@outlook.sa" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="tel:0671785012" className="text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-foreground">خدماتنا</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/creation-sites-web" className="text-sm text-muted-foreground hover:text-primary">إنشاء مواقع الويب</Link></li>
              <li><Link href="/developpement-applications" className="text-sm text-muted-foreground hover:text-primary">تطوير التطبيقات</Link></li>
              <li><Link href="/flash-deblocage" className="text-sm text-muted-foreground hover:text-primary">فتح وحل مشاكل الهواتف</Link></li>
              <li><Link href="/solutions-numeriques" className="text-sm text-muted-foreground hover:text-primary">الحلول الرقمية المهنية</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-foreground">روابط سريعة</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">من نحن</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">اتصل بنا</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-foreground">تواصل معنا</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center text-sm text-muted-foreground">
                <Phone className="mr-2 h-4 w-4 ml-2" />
                <span dir="ltr">0671785012</span>
              </li>
              <li className="flex items-center text-sm text-muted-foreground">
                <Mail className="mr-2 h-4 w-4 ml-2" />
                <span>alaamedeveloper@outlook.sa</span>
              </li>
              <li className="flex items-center text-sm text-muted-foreground">
                <Instagram className="mr-2 h-4 w-4 ml-2" />
                <span dir="ltr">@AL3AME-X</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center md:flex md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 AL3AME-X جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
