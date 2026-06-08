import { useNavigate } from "react-router-dom";
import { Zap, FileText, Laptop } from "lucide-react";
export default function Home() {
  const navigate = useNavigate();
const token = localStorage.getItem("token");
  return (
    <div className="min-h-screen bg-white">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        {/* TEXT */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Create your company in Morocco <br />
            <span className="text-blue-600">
              in 10 minutes
            </span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Generate all legal documents instantly without complexity.
          </p>

          <button
  onClick={() =>
    token
      ? navigate("/create-company")
      : navigate("/login")
  }
  className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg 
  hover:scale-105 transition duration-300"
>
  Start Now 
</button>
        </div>

        {/* IMAGE */}
        <div className="overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"
            alt="business"
            className="rounded-2xl shadow-lg transition duration-500 hover:scale-110"
          />
        </div>

      </section>

      {/* HOW IT WORKS */}
      <section
  className="py-20 bg-cover bg-center relative"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
  }}
>

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-black/50"></div>

  <div className="relative max-w-6xl mx-auto px-6 text-center text-white">

    <h2 className="text-3xl font-bold mb-12">
      How it works
    </h2>

    <div className="grid md:grid-cols-4 gap-6">

      {[
        "Choose company type",
        "Fill your information",
        "Generate documents",
        "Download instantly"
      ].map((step, i) => (
        <div
          key={i}
          className="bg-white/10 backdrop-blur-md p-6 rounded-xl 
          hover:scale-105 hover:bg-white/20 
          transition duration-300"
        >
          <div className="text-blue-400 font-bold text-xl mb-2">
            {i + 1}
          </div>
          <p>{step}</p>
        </div>
      ))}

    </div>
  </div>
</section>

      {/* FEATURES */}
      {/* FEATURES */}
<section className="py-16">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-2xl font-bold mb-10">
      Why choose us
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

      {/* CARD 1 */}
      <div className="p-6 border rounded-xl 
      hover:shadow-lg hover:-translate-y-2 
      transition duration-300">

        <div className="flex justify-center mb-4 text-blue-600">
          <Zap size={28} />
        </div>

        <p className="font-semibold">Fast creation</p>

        <span className="text-gray-500 text-sm">
          Create your company in minutes
        </span>
      </div>

      {/* CARD 2 */}
      <div className="p-6 border rounded-xl 
      hover:shadow-lg hover:-translate-y-2 
      transition duration-300">

        <div className="flex justify-center mb-4 text-blue-600">
          <FileText size={28} />
        </div>

        <p className="font-semibold">Legal documents</p>

        <span className="text-gray-500 text-sm">
          100% compliant with Moroccan law
        </span>
      </div>

      {/* CARD 3 */}
      <div className="p-6 border rounded-xl 
      hover:shadow-lg hover:-translate-y-2 
      transition duration-300">

        <div className="flex justify-center mb-4 text-blue-600">
          <Laptop size={28} />
        </div>

        <p className="font-semibold">Fully online</p>

        <span className="text-gray-500 text-sm">
          No need to visit offices
        </span>
      </div>

    </div>
  </div>
</section>

      {/* IMAGE SECTION */}
      <section className="py-16 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div className="overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
            alt="team"
            className="transition duration-500 hover:scale-105"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            Simplify your business creation
          </h2>

          <p className="mt-4 text-gray-600">
            Everything is automated: legal documents, structure, validation.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="
relative
py-24
min-h-[500px]
bg-gradient-to-r
from-blue-600
to-blue-500
text-white
overflow-hidden
flex
items-center
justify-center
">

      {/* PAPERS BACKGROUND */}
    <div className="
absolute
inset-0
overflow-hidden
pointer-events-none
z-0
">
      {[...Array(20)].map((_, i) => (

  <div
    key={i}
    style={{

      position: "absolute",

      left: `${Math.random() * 100}%`,

      top: `-${Math.random() * 100}px`,

      fontSize: `${
        20 + Math.random() * 20
      }px`,

      opacity: 0.15,

      animation: `
        fall
        ${5 + Math.random() * 8}s
        linear
        infinite
      `,

      animationDelay: `${
        Math.random() * 5
      }s`,

      pointerEvents: "none",

      userSelect: "none",

    }}
  >
    📄
  </div>

))}
        
      </div>

      {/* CONTENT */}
    <div className="
relative
z-10
max-w-4xl
mx-auto
px-6
text-center
">

        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Ready to create your company?
        </h2>

        <p className="mt-4 text-blue-100 text-lg">
          Start your business journey today — simple, fast and 100% online.
        </p>

        <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">

          {/* PRIMARY BUTTON */}
          <button
            onClick={() => navigate("/create-company")}
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold
            hover:scale-105 hover:shadow-xl transition duration-300"
          >
            Start Now
          </button>

          {/* SECONDARY BUTTON */}
          <button
            onClick={() => navigate("/dashboard")}
            className="border border-white px-8 py-3 rounded-full 
            hover:bg-white hover:text-blue-600 transition duration-300"
          >
            View Dashboard
          </button>

        </div>

      </div>
    </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © 2026 CompanyCreator — All rights reserved
      </footer>

    </div>
  );
}