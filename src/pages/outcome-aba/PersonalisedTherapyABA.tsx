import { HeartHandshake, Sparkles, Target } from "lucide-react";

const PILLARS = [
  {
    title: "Empower Children",
    description: "Communication, learning and everyday living skills.",
    icon: Sparkles,
    surface: "bg-[#F4F9FA] border-[#D4E6EA]",
    bar: "bg-[#0F4C5C]",
    iconBg: "bg-[#0F4C5C] text-white",
    titleColor: "text-[#0F4C5C]",
  },
  {
    title: "Support Families",
    description: "Collaborative guidance and regular parent consultations.",
    icon: HeartHandshake,
    surface: "bg-[#F2F8F5] border-[#D1E5DA]",
    bar: "bg-[#2F6F56]",
    iconBg: "bg-[#2F6F56] text-white",
    titleColor: "text-[#2F6F56]",
  },
  {
    title: "Every Milestone Counts",
    description: "Individual goals tailored to each child's pace.",
    icon: Target,
    surface: "bg-[#FEF6F0] border-[#F2D9C7]",
    bar: "bg-[#B85C2A]",
    iconBg: "bg-[#B85C2A] text-white",
    titleColor: "text-[#B85C2A]",
  },
];

const PersonalisedTherapyABA = () => {
  return (
    <section className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] bg-white border border-[#E3DDD0] shadow-[0_20px_50px_-28px_rgba(15,76,92,0.18)] px-6 sm:px-10 lg:px-16 py-14 sm:py-20 lg:py-24">
      {/* Subtle top gradient bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742]"
      />

      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF4EF] border border-[#CFE2D8] px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#2F6F56] mb-5">
          Helping Every Child Grow, Learn &amp; Thrive.
        </span>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F4C5C] tracking-tight mb-5">
          Personalised Therapy.
        </h2>

        <div className="w-24 h-1.5 rounded-full bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742] mx-auto mb-8" />

        <div className="space-y-5 text-lg sm:text-xl leading-relaxed text-[#3F5359] max-w-3xl mx-auto">
          <p>
            Every child is unique, and every child&apos;s developmental journey
            is different. We provide personalised, evidence-informed therapy
            programmes that help children build communication, social,
            behavioural, sensory and everyday living skills.
          </p>
          <p className="font-semibold text-[#0F4C5C]">
            Our goal is to empower children, support families and make every
            little milestone count.
          </p>
        </div>

        <div className="mt-12 sm:mt-14 grid sm:grid-cols-3 gap-6 text-left">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`relative overflow-hidden rounded-3xl border ${pillar.surface} p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-1 ${pillar.bar}`}
                />
                <div
                  className={`h-12 w-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center mb-4 shadow-sm`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p
                  className={`font-heading text-xl font-bold ${pillar.titleColor}`}
                >
                  {pillar.title}
                </p>
                <p className="text-[15px] leading-relaxed text-[#4C6167] mt-2">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PersonalisedTherapyABA;
