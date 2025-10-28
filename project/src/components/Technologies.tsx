const technologies = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Language' },
  { name: 'Node.js', level: 92, category: 'Backend' },
  { name: 'Python', level: 88, category: 'Backend' },
  { name: 'React Native', level: 85, category: 'Mobile' },
  { name: 'Flutter', level: 80, category: 'Mobile' },
  { name: 'PostgreSQL', level: 87, category: 'Database' },
  { name: 'MongoDB', level: 85, category: 'Database' },
  { name: 'AWS', level: 82, category: 'Cloud' },
  { name: 'Docker', level: 88, category: 'DevOps' },
  { name: 'Next.js', level: 93, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
];

const Technologies = () => {
  const categories = [...new Set(technologies.map(t => t.category))];

  return (
    <section id="technologies" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our Tech Stack
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Leveraging cutting-edge technologies to build robust solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-xl p-6 hover:bg-white/10 transition-all border border-white/10"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">{tech.name}</h3>
                <span className="text-sm text-gray-400">{tech.category}</span>
              </div>

              <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                  style={{ width: `${tech.level}%` }}
                ></div>
              </div>

              <div className="mt-2 text-right text-sm text-gray-400">
                {tech.level}% proficiency
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl font-bold text-blue-400 mb-2">10+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
            <div className="text-gray-300">Technologies</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
            <div className="text-gray-300">Quality Code</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="text-4xl font-bold text-pink-400 mb-2">24/7</div>
            <div className="text-gray-300">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
