
const projects = [
  {
    number: '01',
    title: 'E-Commerce Platform',
    category: 'WEB APPLICATION',
    description:
      'A modern shopping experience featuring product discovery, filtering, cart management and responsive layouts.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    color: 'from-purple-500/20 to-pink-500/5',
  },
  {
    number: '02',
    title: 'Financial Dashboard',
    category: 'DATA VISUALISATION',
    description:
      'An interactive financial management interface for monitoring income, expenses, budgets and financial performance.',
    technologies: ['React', 'TypeScript', 'Charts'],
    color: 'from-blue-500/20 to-purple-500/5',
  },
  {
    number: '03',
    title: 'Project Management',
    category: 'PRODUCTIVITY',
    description:
      'A project management application featuring task organisation, deadlines and progress tracking.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    color: 'from-pink-500/20 to-orange-500/5',
  },
]

function Projects() {
  return (
    <section id="projects" className="px-6 py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto">

        <p className="text-purple-400 text-sm font-semibold uppercase tracking-[0.25em] mb-6">
          03 / Selected work
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
            Things I've
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              been building.
            </span>
          </h2>

          <p className="text-gray-500 max-w-xs leading-relaxed">
            A collection of applications exploring modern web development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group border border-white/10 rounded-2xl overflow-hidden hover:border-purple-400/40 transition-all duration-300"
            >

              <div className={`h-56 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <span className="text-8xl font-bold text-white/[0.07] group-hover:scale-110 transition-transform duration-500">
                  {project.number}
                </span>

                <span className="absolute top-6 left-6 text-xs tracking-widest text-gray-300">
                  {project.category}
                </span>
              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-2 rounded-full border border-white/10 text-gray-400 text-xs"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
