import { Calendar, Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Future of Web Development in 2024',
    excerpt: 'Exploring emerging trends and technologies shaping the future of web development, from AI integration to edge computing.',
    author: 'Sarah Johnson',
    category: 'Web Development',
    date: '2024-03-15',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Building Scalable Mobile Apps with React Native',
    excerpt: 'Best practices and architectural patterns for creating performant, maintainable cross-platform mobile applications.',
    author: 'Michael Chen',
    category: 'Mobile Development',
    date: '2024-03-12',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'UI/UX Design Principles That Never Get Old',
    excerpt: 'Timeless design principles that create intuitive, beautiful user experiences across all digital platforms.',
    author: 'Emily Rodriguez',
    category: 'Design',
    date: '2024-03-10',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Microservices Architecture: A Complete Guide',
    excerpt: 'Understanding microservices architecture, when to use it, and how to implement it effectively in your projects.',
    author: 'David Kumar',
    category: 'Backend',
    date: '2024-03-08',
    readTime: '10 min read',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Cloud Security Best Practices',
    excerpt: 'Essential security measures to protect your cloud infrastructure and sensitive data from modern threats.',
    author: 'Lisa Thompson',
    category: 'Security',
    date: '2024-03-05',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'The Rise of AI in Software Development',
    excerpt: 'How artificial intelligence is transforming the software development lifecycle and boosting developer productivity.',
    author: 'James Wilson',
    category: 'AI & ML',
    date: '2024-03-01',
    readTime: '9 min read',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Latest Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert perspectives on technology, development, and digital innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-700">{post.author}</span>
                  <button className="flex items-center space-x-1 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
