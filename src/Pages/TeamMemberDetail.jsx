import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaGraduationCap, FaBriefcase } from "react-icons/fa6";
import { TestimonialsData } from "../SiteData/TestimonialData.js";

const TeamMemberDetail = () => {
  const { id } = useParams();
  const member = TestimonialsData.find((person) => String(person.id) === id);

  if (!member) {
    return (
      <section className="w-full max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold">Profile Not Found</h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold underline hover:opacity-75"
        >
          <FaArrowLeft />
          <span>Back to Home</span>
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-10 md:py-14">
      {/* Back Link */}
      <Link
        to="/"
        className="group inline-flex items-center gap-2 text-xs md:text-sm font-semibold uppercase tracking-wider mb-8 text-[#0e2a5c] opacity-75 hover:opacity-100 transition-opacity"
      >
        <FaArrowLeft className="transition-transform duration-200 group-hover:-translate-x-1" />
        <span>Back</span>
      </Link>

      {/* Top Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center pb-8 border-b-2 border-[#0e2a5c]">



        {/* Left: Portrait with Navy Corner Accent */}
        <div className="md:col-span-5">
          <div className="relative pt-3 pl-3">
            {/* Dark Navy Top-Left L-Bracket */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 w-16 h-24 rounded-tl-xl bg-[#0e2a5c]"
            />
            <div className="relative z-10 w-full aspect-16/10 md:aspect-4/3 rounded-xl overflow-hidden border border-gray-300 bg-white shadow-sm">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover object-top grayscale"
              />
            </div>
          </div>
        </div>

        {/* Right: Name, Role, Education & Key Experience Box */}
        <div className="md:col-span-7 space-y-4">
          {/* Name & Role */}
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0e2a5c] tracking-tight">
              {member.name}
            </h1>
            <p className="text-xl md:text-2xl font-light text-[#1d3b6b] mt-1">
              {member.role}
            </p>
          </div>

          {/* Thin Divider */}
          <hr className="border-t border-[#0e2a5c]/30" />

          {/* Education Row */}
          {member.education && (
            <div className="flex items-center gap-3 text-sm md:text-base text-gray-800">
              <FaGraduationCap className="text-2xl text-[#0e2a5c] shrink-0" />
              <span className="font-medium">{member.education}</span>
            </div>
          )}

          {/* Key Professional Experience Card */}
          {member.experience && (
            <div className="flex items-stretch gap-4 bg-[#eef3f9] rounded-xl px-5 py-4">
              <div className="flex items-center pr-4 border-r border-[#0e2a5c]/30">
                <FaBriefcase className="text-2xl md:text-3xl text-[#0e2a5c] shrink-0" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm md:text-base font-bold text-[#0e2a5c]">
                  Key Professional Experience
                </h3>
                <p className="text-xs md:text-sm text-gray-700 leading-snug">
                  {member.experience}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom: Full-Width Biography Paragraphs */}
      <div className="py-8 space-y-5 text-sm md:text-base leading-relaxed text-gray-800 text-justify border-b-2 border-[#0e2a5c]">
        {Array.isArray(member.bio) ? (
          member.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))
        ) : (
          <p>{member.bio || member.quote}</p>
        )}
      </div>
    </section>
  );
};

export default TeamMemberDetail;