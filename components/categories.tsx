'use client'

export default function Categories() {
  const categories = [
    {
      id: 1,
      title: 'Interior Design',
      description: 'Desain interior profesional untuk rumah dan ruang komersial',
      icon: '🏠',
    },
    {
      id: 2,
      title: 'Custom Furniture',
      description: 'Furniture custom sesuai dengan kebutuhan dan gaya Anda',
      icon: '🪑',
    },
    {
      id: 3,
      title: 'Wall Decoration',
      description: 'Dekorasi dinding yang unik dan menarik untuk setiap ruangan',
      icon: '🎨',
    },
    {
      id: 4,
      title: 'Project Consultation',
      description: 'Konsultasi mendalam untuk proyek renovasi atau desain baru',
      icon: '💡',
    },
  ]

  return (
    <section className="py-20 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl font-bold text-foreground mb-4">Layanan Kami</h2>
          <p className="text-lg text-foreground/60">
            Akses cepat ke berbagai layanan dekorasi dan desain interior
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <div
              key={category.id}
              className="group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 h-full border border-border hover:border-primary/30">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {category.description}
                </p>
                <div className="mt-6 flex items-center text-primary font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Pelajari lebih</span>
                  <span className="ml-2">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
