import { HeartHandshake, Sparkles, Target } from "lucide-react";

const PersonalisedTherapyABA = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#3D8B6E] mb-3">
          Helping Every Child Grow, Learn &amp; Thrive.
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F4C5C] tracking-tight mb-6">
          Personalised Therapy.
        </h2>
        <div className="w-20 h-1 rounded-full bg-gradient-to-r from-[#0F4C5C] via-[#3D8B6E] to-[#D97742] mx-auto mb-8" />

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

        <div className="mt-12 grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto text-left">
          <div className="rounded-2xl bg-[#F4F8F7] border border-[#DCEAE7] p-5">
            <div className="h-10 w-10 rounded-xl bg-[#0F4C5C] text-white flex items-center justify-center mb-3">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="font-heading text-base font-bold text-[#0F4C5C]">
              Empower Children
            </p>
            <p className="text-sm text-[#4C6167] mt-1">
              Communication, learning and everyday living skills.
            </p>
          </div>
          <div className="rounded-2xl bg-[#F2F7F4] border border-[#D8E9DF] p-5">
            <div className="h-10 w-10 rounded-xl bg-[#2F6F56] text-white flex items-center justify-center mb-3">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <p className="font-heading text-base font-bold text-[#2F6F56]">
              Support Families
            </p>
            <p className="text-sm text-[#4C6167] mt-1">
              Collaborative guidance and regular parent consultations.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FDF5EE] border border-[#F1DFD2] p-5">
            <div className="h-10 w-10 rounded-xl bg-[#B85C2A] text-white flex items-center justify-center mb-3">
              <Target className="h-5 w-5" />
            </div>
            <p className="font-heading text-base font-bold text-[#B85C2A]">
              Every Milestone Counts
            </p>
            <p className="text-sm text-[#4C6167] mt-1">
              Individual goals tailored to each child&apos;s pace.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalisedTherapyABA;
