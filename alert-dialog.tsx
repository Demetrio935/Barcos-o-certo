import { Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F3F] shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-2xl font-serif text-white">
              Oceanic Dreams
            </div>

            {/* Menu Central */}
            <div className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Quem Somos', id: 'quem-somos' },
                { label: 'Nossos Barcos', id: 'barcos' },
                { label: 'Serviços', id: 'servicos' },
                { label: 'Fale Conosco', id: 'contato' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm transition-all hover:text-[#D4AF37] ${
                    activeSection === item.id ? 'text-[#D4AF37]' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2 text-white">
              <Phone className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm">+351 21 123 4567</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1747073396150-b30733fcd2ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMG9jZWFuJTIwYWVyaWFsfGVufDF8fHx8MTc2OTM4MzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080')`,
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-6xl md:text-7xl font-serif mb-6">
            Oceanic Dreams
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Navegue seus sonhos com elegância e sofisticação
          </p>
          <button
            onClick={() => scrollToSection('quem-somos')}
            className="bg-[#D4AF37] text-[#0B1F3F] px-8 py-4 text-lg hover:bg-[#C19B2E] transition-all"
          >
            Descubra Mais
          </button>
        </div>
      </section>

      {/* Quem Somos */}
      <section id="quem-somos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1752606303090-80ba56879ae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMG1hcmluYSUyMHRlYW18ZW58MXx8fHwxNzY5MzgzNjczfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Nossa equipa"
                className="w-full h-[500px] object-cover shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-5xl font-serif text-[#0B1F3F] mb-6">
                Quem Somos
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                A Oceanic Dreams é líder no mercado de embarcações de luxo, oferecendo
                uma experiência incomparável na compra e venda de iates premium.
                Com duas décadas de excelência, conectamos sonhos a realidades no mundo náutico.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Nossa equipa de especialistas dedicados garante que cada cliente
                encontre a embarcação perfeita, combinando sofisticação, performance
                e exclusividade em cada detalhe.
              </p>

              {/* Métricas */}
              <div className="grid grid-cols-2 gap-8 max-w-md">
                <div className="text-center">
                  <div className="text-4xl font-serif text-[#D4AF37] mb-2">20+</div>
                  <div className="text-sm text-gray-600">Anos de Experiência</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-serif text-[#D4AF37] mb-2">500+</div>
                  <div className="text-sm text-gray-600">Barcos Vendidos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Princess Yachts - Barcos Usados */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif text-[#0B1F3F] mb-2">
              Princess Yachts
            </h2>
            <p className="text-lg text-[#D4AF37]">Barcos Usados</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Barco 1 - Princess F50 (Mais pequeno - primeiro) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1569282066844-679ec34e3416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMG1hcmluYSUyMHJlYWxpc3RpYyUyMGFuZ2xlfGVufDF8fHx8MTc3MDkxODkwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Princess F50"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  Princess F50
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Iate compacto e elegante que oferece o equilíbrio perfeito entre desempenho, conforto e design sofisticado. Ideal para cruzeiros costeiros com excelente manobrabilidade, interiores bem iluminados e acabamentos premium.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>

            {/* Barco 2 - Princess V58 (Mais luxuoso - segundo) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1693812496961-f690665a5d16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQcmluY2VzcyUyMHlhY2h0JTIwbHV4dXJ5JTIwc3BvcnR8ZW58MXx8fHwxNzcwOTE4ODk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Princess V58"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  Princess V58
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Iate desportivo de luxo com linhas elegantes, amplos espaços sociais e desempenho excecional. Combina potência, conforto e requinte para quem procura uma experiência de navegação exclusiva.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* De Antonio Yachts - Barcos Usados */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif text-[#0B1F3F] mb-2">
              De Antonio Yachts
            </h2>
            <p className="text-lg text-[#D4AF37]">Barcos Usados</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Barco 1 - De Antonio D34 (Mais pequeno - primeiro) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1764877106174-ba187736df32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB5YWNodCUyMGNvYXN0YWwlMjBlbGVnYW50fGVufDF8fHx8MTc3MDkxODg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="De Antonio D34"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  De Antonio D34
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Embarcação moderna e minimalista, perfeita para navegação costeira com estilo e eficiência. Design funcional, excelente estabilidade e soluções inteligentes que garantem conforto e prazer a bordo.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>

            {/* Barco 2 - De Antonio D46 (Mais luxuoso - segundo) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621499901409-cfc9598bf28a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXJnZSUyMHlhY2h0JTIwc29waGlzdGljYXRlZCUyMHByZW1pdW18ZW58MXx8fHwxNzcwOTE4ODk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="De Antonio D46"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  De Antonio D46
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Iate sofisticado com arquitetura inovadora e elevado desempenho. Espaços amplos, acabamentos de alta qualidade e tecnologia avançada tornam este modelo ideal para experiências premium no mar.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sanlorenzo - Barcos Usados */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif text-[#0B1F3F] mb-2">
              Sanlorenzo
            </h2>
            <p className="text-lg text-[#D4AF37]">Barcos Usados</p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Barco 1 - Sanlorenzo SX76 (Mais pequeno - primeiro) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1692636561035-2251d3f37869?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYWN0JTIweWFjaHQlMjBzbGVlayUyMGRlc2lnbnxlbnwxfHx8fDE3NzA5MTg4OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Sanlorenzo SX76"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  Sanlorenzo SX76
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Iate elegante e versátil que combina design italiano refinado com excelente funcionalidade. Ideal para quem procura conforto, estilo e desempenho num formato mais compacto e exclusivo.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>

            {/* Barco 2 - Sanlorenzo SL96 (Mais luxuoso - segundo) */}
            <div className="bg-white border border-gray-200 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1759001186046-8953f3899d7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMEl0YWxpYW4lMjBkZXNpZ258ZW58MXx8fHwxNzcwOTE4ODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Sanlorenzo SL96"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-[#0B1F3F] mb-4">
                  Sanlorenzo SL96
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Iate de luxo de alto padrão com interiores amplos, acabamentos artesanais e tecnologia de navegação de última geração. Um verdadeiro ícone de sofisticação e exclusividade no mundo náutico.
                </p>
                <button className="bg-[#D4AF37] text-white px-8 py-3 hover:bg-[#C19B2E] transition-all w-full md:w-auto">
                  Mais Detalhes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif text-[#0B1F3F] mb-4">
              Nossos Serviços
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 hover:bg-gray-50 transition-all rounded-lg">
              <div className="w-16 h-16 bg-[#0B1F3F] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[#D4AF37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-[#0B1F3F] mb-3">
                Consultoria Personalizada
              </h3>
              <p className="text-gray-600 text-sm">
                Especialistas dedicados a encontrar o barco perfeito para você
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 transition-all rounded-lg">
              <div className="w-16 h-16 bg-[#0B1F3F] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[#D4AF37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-[#0B1F3F] mb-3">
                Financiamento e Leasing
              </h3>
              <p className="text-gray-600 text-sm">
                Soluções financeiras flexíveis adaptadas às suas necessidades
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 transition-all rounded-lg">
              <div className="w-16 h-16 bg-[#0B1F3F] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[#D4AF37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-[#0B1F3F] mb-3">
                Manutenção e Cuidados
              </h3>
              <p className="text-gray-600 text-sm">
                Serviços completos de manutenção para manter seu iate impecável
              </p>
            </div>

            <div className="text-center p-6 hover:bg-gray-50 transition-all rounded-lg">
              <div className="w-16 h-16 bg-[#0B1F3F] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[#D4AF37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-serif text-[#0B1F3F] mb-3">
                Transferência de Propriedade
              </h3>
              <p className="text-gray-600 text-sm">
                Processo simplificado e seguro para toda a documentação legal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contato / Formulário */}
      <section id="contato" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Esquerda */}
            <div>
              <h2 className="text-5xl font-serif text-[#0B1F3F] mb-6">
                Pronto para Encontrar o Seu Barco dos Sonhos?
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Entre em contato connosco e deixe a nossa equipa de especialistas
                guiá-lo na escolha da embarcação perfeita.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B1F3F] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Telefone</div>
                    <div className="text-lg text-[#0B1F3F]">+351 21 123 4567</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B1F3F] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-[#D4AF37]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Email</div>
                    <div className="text-lg text-[#0B1F3F]">contacto@oceanicdreams.pt</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0B1F3F] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6 text-[#D4AF37]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Localização</div>
                    <div className="text-lg text-[#0B1F3F]">
                      Marina de Cascais, Portugal
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direita - Formulário */}
            <div className="bg-white p-8 shadow-xl">
              <form className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm text-gray-700 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="nome"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    placeholder="O seu nome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    placeholder="o.seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    placeholder="Como podemos ajudá-lo?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] text-[#0B1F3F] py-4 hover:bg-[#C19B2E] transition-all"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1F3F] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Logo e Texto */}
            <div className="md:col-span-2">
              <div className="text-3xl font-serif mb-4">Oceanic Dreams</div>
              <p className="text-gray-400 text-sm leading-relaxed">
                A sua referência em iates de luxo. Transformamos sonhos náuticos
                em realidade com excelência e sofisticação.
              </p>
            </div>

            {/* Links Rápidos */}
            <div>
              <h3 className="text-lg mb-4">Links Rápidos</h3>
              <div className="space-y-2">
                {['Quem Somos', 'Nossos Barcos', 'Serviços', 'Fale Conosco'].map(
                  (link) => (
                    <button
                      key={link}
                      className="block text-gray-400 hover:text-[#D4AF37] transition-colors text-sm"
                    >
                      {link}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Contacto */}
            <div>
              <h3 className="text-lg mb-4">Contacto</h3>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>+351 21 123 4567</p>
                <p>contacto@oceanicdreams.pt</p>
                <p>Marina de Cascais</p>
              </div>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 Oceanic Dreams. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'LinkedIn'].map((social) => (
                <button
                  key={social}
                  className="w-10 h-10 bg-gray-800 hover:bg-[#D4AF37] rounded-full flex items-center justify-center transition-all"
                  aria-label={social}
                >
                  <span className="text-xs">{social[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}