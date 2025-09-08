export default function LandingPage() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-32 px-4 min-h-screen">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://www.pexels.com/download/video/16476271/" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 whitespace-nowrap">
            Seja um <span className="text-red-500">Cafajeste Nato</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            O cara que não pede licença pra ser quem é.
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 text-lg rounded-lg">
            QUERO ME TORNAR UM CAFAJESTE
          </button>
        </div>
      </section>

      {/* Seção 1 */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Quem é o Cafajeste Nato?</h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          Não é sobre ser bonitinho. Não é sobre ser certinho. É sobre atitude.
          Presença. Confiança.
        </p>
      </section>

      {/* Seção 2 */}
      <section className="py-20 px-6 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">O que você vai aprender</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            { title: "Postura e estilo de vida", desc: "Como se vestir e se portar." },
            { title: "Conversas afiadas", desc: "Frases, atitudes e timing." },
            { title: "Mindset cafajeste", desc: "Autoconfiança e desapego." },
            { title: "Cenas reais", desc: "Exemplos práticos em vídeo." },
          ].map((item, idx) => (
            <div key={idx} className="bg-black/50 border border-gray-700 p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Seção 3 */}
      <section className="py-20 px-6 text-center max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">O que estão dizendo</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <blockquote className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            “Depois que aprendi o método, nunca mais fui o mesmo.”
          </blockquote>
          <blockquote className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            “Mudou minha forma de me ver e de ser visto.”
          </blockquote>
        </div>
      </section>

      {/* Seção 4 */}
      <section className="py-20 px-6 bg-gray-900 text-center">
        <h2 className="text-3xl font-bold mb-6">Oferta Especial</h2>
        <p className="text-xl mb-6 text-gray-300">Curso completo por apenas:</p>
        <p className="text-5xl font-bold text-red-500 mb-10">R$ 29,90</p>
        <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 text-lg rounded-lg">
          GARANTIR MEU ACESSO AGORA
        </button>
      </section>

      {/* Seção 5 */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Sobre o criador</h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          Meu nome é <span className="text-white font-semibold">Dante Moreau</span>.
          Eu não sou coach, não sou psicólogo. Eu sou o cara que vive o que ensino.
          E agora, vou te mostrar como ser um Cafajeste Nato.
        </p>
      </section>

      {/* Rodapé */}
      <footer className="bg-black py-10 text-center text-gray-500 text-sm">
        <p>© 2025 Cafajeste Nato. Todos os direitos reservados.</p>
        <div className="mt-4 space-x-4">
          <a href="#" className="hover:text-white">Política de Privacidade</a>
          <a href="#" className="hover:text-white">Termos de Uso</a>
          <a href="#" className="hover:text-white">Suporte</a>
        </div>
      </footer>
    </div>
  );
}
