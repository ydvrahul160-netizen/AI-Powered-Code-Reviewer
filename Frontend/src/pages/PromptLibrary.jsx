import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaArrowLeft, FaCopy, FaMagic } from "react-icons/fa";

const prompts = [
  {
    category: "Debugging",
    title: "Find Bugs",
    prompt:
      "Find all bugs in this code and explain each issue with a solution.",
  },
  {
    category: "Debugging",
    title: "Explain Error",
    prompt: "Explain why this code is not working and how to fix it.",
  },
  {
    category: "Performance",
    title: "Optimize Code",
    prompt:
      "Optimize this code for better performance without changing functionality.",
  },
  {
    category: "Performance",
    title: "Reduce Complexity",
    prompt: "Reduce the time complexity of this code if possible.",
  },
  {
    category: "Clean Code",
    title: "Refactor",
    prompt: "Refactor this code using clean coding principles.",
  },
  {
    category: "Explanation",
    title: "Explain Line by Line",
    prompt: "Explain this code line by line in simple language.",
  },
  {
    category: "Security",
    title: "Security Review",
    prompt: "Find security vulnerabilities and suggest secure alternatives.",
  },
  {
    category: "Interview",
    title: "Interview Questions",
    prompt: "Generate interview questions based on this code.",
  },
];

const PromptLibrary = ({ setPrompt }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = prompts.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()),
  );

  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text);
    alert("Prompt copied!");
  };

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-10 px-5 py-3 rounded-xl bg-white/10 hover:bg-cyan-500 transition"
        >
          <FaArrowLeft />
          Back
        </button>

        <h1 className="text-5xl font-bold mb-3">
          Prompt <span className="text-cyan-400">Library</span>
        </h1>

        <p className="text-gray-400 mb-8">
          Choose a ready-made AI prompt to review your code faster.
        </p>

        {/* Search */}

        <div className="relative mb-10">
          <FaSearch className="absolute left-4 top-4 text-gray-500" />

          <input
            type="text"
            placeholder="Search prompts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-cyan-400"
          />
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400 transition"
            >
              <span className="inline-block text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full mb-4">
                {item.category}
              </span>

              <h2 className="text-2xl font-semibold mb-3">{item.title}</h2>

              <p className="text-gray-400 leading-7 mb-6">{item.prompt}</p>

              <div className="flex gap-3">
                <button
                  onClick={() => copyPrompt(item.prompt)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition"
                >
                  <FaCopy />
                  Copy
                </button>

                <button
                  onClick={() => setPrompt && setPrompt(item.prompt)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 transition"
                >
                  <FaMagic />
                  Use
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromptLibrary;
