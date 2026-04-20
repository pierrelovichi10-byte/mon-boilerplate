export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
        <span className="text-xl font-bold text-black">LaunchKit</span>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-gray-500 hover:text-black text-sm">Features</a>
          <a href="#pricing" className="text-gray-500 hover:text-black text-sm">Pricing</a>
          <a href="#" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800">Get started</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-4 pt-24 pb-16">
        <span className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full mb-6">Ship faster. Grow smarter.</span>
        <h1 className="text-5xl font-bold text-black max-w-2xl leading-tight mb-6">
          The Next.js boilerplate for ambitious startups
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mb-10">
          Auth, payments, dashboard and emails — all pre-built. Focus on your product, not the plumbing.
        </p>
        <div className="flex gap-4">
          <a href="#" className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800">Buy now — €99</a>
          <a href="#features" className="border border-gray-200 text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-50">See features</a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-black mb-12">Everything you need to launch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Authentication", desc: "Login, signup, Google OAuth — ready in minutes.", icon: "🔑" },
            { title: "Payments", desc: "LemonSqueezy integrated. Accept payments on day one.", icon: "💳" },
            { title: "Dashboard", desc: "Beautiful user dashboard pre-built and customizable.", icon: "📊" },
            { title: "Emails", desc: "Transactional emails with templates included.", icon: "📧" },
            { title: "Database", desc: "Prisma + PostgreSQL setup out of the box.", icon: "🗄️" },
            { title: "SEO ready", desc: "Meta tags, sitemap and Open Graph pre-configured.", icon: "🚀" },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-black mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-black mb-12">Simple pricing</h2>
        <div className="max-w-sm mx-auto bg-black text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2">Lifetime access</h3>
          <div className="text-5xl font-bold my-6">€99</div>
          <ul className="text-gray-300 text-sm space-y-3 mb-8 text-left">
            {["Full source code", "Auth + Payments included", "Free updates", "Discord community access", "Commercial license"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-green-400">✓</span> {item}
              </li>
            ))}
          </ul>
          <a href="#" className="block bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-100">Buy now</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-100">
        © 2026 LaunchKit. All rights reserved.
      </footer>
    </div>
  )
}