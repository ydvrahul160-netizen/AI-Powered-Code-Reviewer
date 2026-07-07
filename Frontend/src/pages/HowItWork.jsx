import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaPaste,
  FaRobot,
  FaSearch,
  FaCheckCircle,
  FaCode,
  FaArrowRight,
} from "react-icons/fa";

const HowItWorks = () => {
  const navigate = useNavigate();

  const steps = [
    {
      icon: <FaPaste />,
      title: "Paste Your Code",
      desc: "Paste your source code into the editor or upload a code file to begin the review process.",
    },
    {
      icon: <FaRobot />,
      title: "AI Analyzes Code",
      desc: "Our AI scans your code to detect bugs, security issues, performance bottlenecks, and coding mistakes.",
    },
    {
      icon: <FaSearch />,
      title: "Detailed Review",
      desc: "Receive clear explanations, issue highlights, and suggestions to improve readability and maintainability.",
    },
    {
      icon: <FaCode />,
      title: "Optimized Solution",
      desc: "Get optimized code snippets and recommendations that follow modern development best practices.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Apply Changes",
      desc: "Implement the suggested improvements to make your application cleaner, faster, and more reliable.",
    },
    {
      icon: <FaArrowRight />,
      title: "Continue Coding",
      desc: "Review the updated code and continue building your project with confidence.",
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
            How <span className="text-cyan-400">It Works</span>
          </h1>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Review your code in just a few simple steps using our AI-powered
            code reviewer.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-3xl text-cyan-400 mb-6">
                {step.icon}
              </div>

              <div className="text-sm text-cyan-400 font-semibold mb-2">
                Step {index + 1}
              </div>

              <h2 className="text-2xl font-semibold mb-4">{step.title}</h2>

              <p className="text-gray-400 leading-7">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
