import { Smartphone, Globe, Palette, Cloud, Database, Shield } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.',
    features: ['React Native', 'Flutter', 'Swift/Kotlin', 'Progressive Web Apps'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, responsive web applications built with the latest technologies and best practices.',
    features: ['React/Next.js', 'Vue/Nuxt', 'Node.js', 'TypeScript'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that prioritize user experience and drive engagement.',
    features: ['Figma/Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and deployment strategies for modern applications.',
    features: ['AWS/Azure', 'Docker/K8s', 'CI/CD Pipelines', 'Serverless'],
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Robust, scalable backend systems that power your applications with reliability.',
    features: ['RESTful APIs', 'GraphQL', 'Microservices', 'Database Design'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Shield,
    title: 'Security & DevOps',
    description: 'Comprehensive security solutions and DevOps practices to keep your applications safe.',
    features: ['Security Audits', 'Monitoring', 'Automation', 'Performance'],
    color: 'from-yellow-500 to-orange-500',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to bring your digital vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-700">
                    <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.color} rounded-full mr-2`}></div>
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
