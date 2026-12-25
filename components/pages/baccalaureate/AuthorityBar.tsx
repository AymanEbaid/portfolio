import { Briefcase, GraduationCap, MapPin } from "lucide-react";

export function AuthorityBar() {
  return (
    <div className="w-full border-b border-t border-border/60 bg-card/20 backdrop-blur-md mb-12 lg:mb-16">
      <div className="container mx-auto px-4 py-4.5">
        <div className="flex flex-col items-center justify-center gap-5 text-base md:text-[17px] text-muted-foreground md:flex-row md:gap-8 lg:gap-12">
          
          {/* الوظيفة الحالية */}
          <div className="flex items-center gap-2.5 font-medium">
            <Briefcase aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            <span className="text-foreground/90">مهندس برمجيات </span>
          </div>

          {/* الفاصل العمودي على الشاشات الكبيرة */}
          <div className="hidden h-5 w-px bg-border/80 md:block" />

          {/* الخبرة التدريبية الحالية */}
          <div className="flex items-center gap-2.5 text-center md:text-right font-medium">
            <GraduationCap aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            <span>
              Full Stack Instructor في <span className="font-bold text-foreground">AMIT Academy</span>
            </span>
          </div>

          {/* الفاصل العمودي */}
          <div className="hidden h-5 w-px bg-border/80 md:block" />

          {/* طبيعة ومكان الحضور */}
          <div className="flex items-center gap-2.5 font-medium">
            <MapPin aria-hidden="true" className="h-5 w-5 text-primary shrink-0" />
            <span className="text-foreground/95">شرح حضوري لطلاب أولى وتانية ثانوي في إدكو</span>
          </div>

        </div>
      </div>
    </div>
  );
}
