function CategoryCard({ icon, title, count }) {
  return (
    <div className="group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 hover:border-white/20 transition">
      <div className="text-4xl mb-4">
        {icon}
      </div>

      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="text-sm text-gray-400 mt-1">
        {count} events
      </p>
    </div>
  )
}

export default CategoryCard