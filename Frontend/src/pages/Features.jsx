import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBug,
  FaBolt,
  FaShieldAlt,
  FaCode,
  FaLightbulb,
  FaChartLine,
} from "react-icons/fa";

const Features = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaBug />,
      title: "Bug Detection",
      desc: "Detect syntax errors, logical issues, and potential bugs instantly.",
    },
    {
      icon: <FaBolt />,
      title: "Performance Optimization",
      desc: "Get AI suggestions to improve speed and optimize your code.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Best Practices",
      desc: "Follow clean coding standards and industry best practices.",
    },
    {
      icon: <FaCode />,
      title: "Multi-Language Support",
      desc: "Review JavaScript, Python, Java, C++, and many more languages.",
    },
    {
      icon: <FaLightbulb />,
      title: "AI Suggestions",
      desc: "Receive detailed explanations and smart code improvements.",
    },
    {
      icon: <FaChartLine />,
      title: "Code Quality",
      desc: "Improve readability, maintainability, and overall code quality.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-10 px-5 py-3 rounded-xl bg-white/10 hover:bg-cyan-500 transition"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold">
            Powerful <span className="text-cyan-400">Features</span>
          </h1>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Enhance your coding experience with AI-powered analysis, bug
            detection, optimization, and intelligent suggestions.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-cyan-400 mb-6">{item.icon}</div>

              <h2 className="text-2xl font-semibold mb-4">{item.title}</h2>

              <p className="text-gray-400 leading-7">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
