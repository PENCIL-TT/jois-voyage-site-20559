import { Users, Baby } from "lucide-react";

export const ProgramsSection = () => {
  const programs = [
    {
      title: "Preschool",
      bgColor: "bg-yellow-50",
      titleColor: "text-red-500",
      age: "1.6 - 6 Years",
      ratio: "Ratio - 1:10",
      iconBg: "bg-red-100",
      iconColor: "text-red-500",
      description:
        "A preschool with a UK-based EYFS curriculum that focuses on 7 key areas of learning, observations, anecdotes, and a safe environment for children to blossom.",
      image:
        "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "Daycare",
      bgColor: "bg-red-50",
      titleColor: "text-red-500",
      age: "0.6 Months - 10 Years",
      ratio: "Ratio - 1:04",
      iconBg: "bg-red-100",
      iconColor: "text-red-500",
      description:
        "Our aesthetically designed daycare centres blend development with free play, engaging activities, and daily routines, providing a nurturing environment for growth and exploration.",
      image:
        "https://images.unsplash.com/photo-1566004100631-35d015d6a491?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "After School Care",
      bgColor: "bg-blue-50",
      titleColor: "text-blue-600",
      age: "1.8 - 10 Years",
      ratio: "Ratio - 1:08",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      description:
        "Our after-school program transforms the hours following school into productive time, focusing on homework, peer connections, and developing essential life skills.",
      image:
        "https://images.unsplash.com/photo-1544776193-352d25ca82cd?q=80&w=400&auto=format&fit=crop",
    },
    {
      title: "Parent Toddler Program",
      bgColor: "bg-green-50",
      titleColor: "text-green-600",
      age: "1.3 - 1.6 Years",
      ratio: "Ratio - 1:05",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      description:
        "Our Parent-Toddler Program strengthens the bond between you and your child through engaging, educational activities. Enjoy hands-on learning experiences that support your child's growth and foster meaningful connections.",
      image:
        "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=400&auto=format&fit=crop",
    },
  ];

  return (
    <section className="w-full bg-white px-6 lg:px-16 py-12 lg:py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold mb-3 text-gray-900">
          <span className="text-red-500">WE ARE PIONEERS IN</span>
        </h2>
        <div className="w-32 h-1 bg-red-500 mx-auto mb-4"></div>
        <p className="font-body text-sm md:text-base lg:text-lg text-gray-600 max-w-4xl mx-auto">
          At Petals Preschool & Daycare, we offer a diverse range of programs
          meticulously designed to cater to the distinct needs of young
          children. These tailored programs help to foster holistic development,
          focusing on cognitive, emotional, and social growth.
        </p>
      </div>

      {/* Programs Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((program, idx) => (
          <div
            key={idx}
            className={`${program.bgColor} rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300`}
          >
            <div className="p-6 sm:p-8">
              {/* Title */}
              <h3
                className={`${program.titleColor} font-heading text-2xl sm:text-3xl font-bold mb-6`}
              >
                {program.title}
              </h3>

              {/* Info Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div
                    className={`${program.iconBg} ${program.iconColor} p-2 rounded-full`}
                  >
                    <Baby className="w-5 h-5" />
                  </div>
                  <span className={`${program.titleColor} font-semibold text-sm`}>
                    {program.age}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`${program.iconBg} ${program.iconColor} p-2 rounded-full`}
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <span className={`${program.titleColor} font-semibold text-sm`}>
                    {program.ratio}
                  </span>
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-[1fr_auto] gap-6 items-center">
                {/* Description */}
                <div>
                  <p className="font-body text-gray-700 text-[15px] leading-relaxed">
                    {program.description}
                  </p>
                </div>

                {/* Image */}
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProgramsSection;
