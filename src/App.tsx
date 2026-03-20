/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Star,
  Users,
  Target,
  BarChart3
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
  >
    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
      <Icon className="text-emerald-600 w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold mb-2 font-display">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const Testimonial = ({ name, role, content, image }: { name: string, role: string, content: string, image: string }) => (
  <div className="p-8 bg-slate-900 text-white rounded-3xl relative overflow-hidden">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-lg mb-6 italic">"{content}"</p>
    <div className="flex items-center gap-4">
      <img 
        src={image} 
        alt={name} 
        className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
        referrerPolicy="no-referrer"
      />
      <div>
        <h4 className="font-bold">{name}</h4>
        <p className="text-slate-400 text-sm">{role}</p>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-bottom border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <span className="text-2xl font-black font-display tracking-tight">FLASH<span className="text-emerald-600">SALES</span></span>
          </div>
          <a 
            href="https://www.kintu.org/product/9edbed58-b409-472f-b35d-1ece9b7d3138"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition-colors"
          >
            Começar Agora
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Clock className="w-4 h-4" />
              RESULTADOS EM ATÉ 24 HORAS
            </div>
            <h1 className="text-5xl md:text-7xl font-black font-display leading-[1.1] mb-6 tracking-tight">
              Venda Mais em <span className="text-emerald-600">Tempo Recorde</span> Gastando Pouco em Anúncios.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Descubra as estratégias validadas que geram picos de vendas imediatos. O método definitivo para quem precisa de caixa rápido e escala sustentável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://www.kintu.org/product/9edbed58-b409-472f-b35d-1ece9b7d3138"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 group"
              >
                Quero Vender em 24h
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-3 px-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-10 h-10 rounded-full border-2 border-white"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-bold">+2.400 Alunos</p>
                  <p className="text-slate-500">Resultados comprovados</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Dashboard de Vendas" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-500 p-2 rounded-lg">
                    <TrendingUp className="text-white w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Vendas Hoje</p>
                    <p className="text-xl font-black text-slate-900">R$ 12.450,00</p>
                  </div>
                </div>
                <div className="text-emerald-600 font-bold text-sm">+342%</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <div className="bg-slate-900 py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale">
          <span className="text-white font-bold text-xl">STRIPE</span>
          <span className="text-white font-bold text-xl">HOTMART</span>
          <span className="text-white font-bold text-xl">KIWIFY</span>
          <span className="text-white font-bold text-xl">EDUZZ</span>
          <span className="text-white font-bold text-xl">SHOPIFY</span>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black font-display mb-6">Por que nossas estratégias funcionam tão rápido?</h2>
            <p className="text-xl text-slate-600">Eliminamos a teoria desnecessária e focamos no que realmente coloca dinheiro no seu bolso hoje.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Target}
              title="Público Ultra-Segmentado"
              description="Aprenda a encontrar as pessoas que já estão com o cartão na mão prontas para comprar de você."
            />
            <FeatureCard 
              icon={BarChart3}
              title="Escala com Baixo Investimento"
              description="Métodos inteligentes que permitem escalar seu faturamento gastando pouco em anúncios."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Método Anti-Crise"
              description="Estratégias que funcionam em qualquer nicho, independente da situação do mercado atual."
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid gap-6">
              <Testimonial 
                name="Ricardo Santos"
                role="Infoprodutor"
                content="Apliquei a estratégia de 'Venda Relâmpago' e em menos de 12 horas bati minha meta mensal. Inacreditável!"
                image="https://picsum.photos/seed/person1/200/200"
              />
              <Testimonial 
                name="Ana Oliveira"
                role="Dona de E-commerce"
                content="O suporte e o conteúdo são direto ao ponto. Fiz minha primeira venda em 4 horas após assistir o primeiro módulo."
                image="https://picsum.photos/seed/person2/200/200"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black font-display mb-8">Resultados Reais de Pessoas Reais.</h2>
              <p className="text-xl text-slate-600 mb-8">
                Não estamos falando de promessas vazias. Nossos alunos estão transformando seus negócios com ações simples que geram impacto imediato.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Acesso vitalício ao conteúdo",
                  "Planilhas de acompanhamento inclusas",
                  "Suporte VIP via WhatsApp",
                  "Atualizações mensais gratuitas"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-semibold text-slate-800">
                    <CheckCircle2 className="text-emerald-500 w-6 h-6" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-800 transition-all">
                Ver Mais Depoimentos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-emerald-600 rounded-[3rem] p-8 md:p-16 text-center text-white shadow-2xl shadow-emerald-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Zap className="w-64 h-64" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black font-display mb-6 relative z-10">Acesso Imediato ao Método FlashSales</h2>
            <p className="text-emerald-100 text-xl mb-10 max-w-2xl mx-auto relative z-10">
              Comece a aplicar as estratégias agora mesmo e veja os resultados nas próximas 24 horas.
            </p>
            
            <div className="bg-white text-slate-900 rounded-3xl p-8 md:p-12 shadow-xl relative z-10">
              <p className="text-slate-500 font-bold line-through text-xl mb-2">De 5.000 Kz</p>
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-6xl md:text-7xl font-black font-display text-emerald-600">2.500 Kz</span>
              </div>
              <p className="text-slate-600 mb-10">Pagamento único e acesso imediato</p>
              
              <a 
                href="https://www.kintu.org/product/9edbed58-b409-472f-b35d-1ece9b7d3138"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 text-white py-6 rounded-2xl text-2xl font-black hover:bg-emerald-700 transition-all shadow-lg mb-6 flex items-center justify-center"
              >
                QUERO MEU ACESSO AGORA
              </a>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-slate-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  7 Dias de Garantia
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-500" />
                  Acesso Vitalício
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Pagamento Seguro
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black font-display text-center mb-16">Perguntas Frequentes</h2>
          <div className="space-y-6">
            {[
              { q: "Preciso ter muitos seguidores?", a: "Não. Nossas estratégias focam em conversão direta, independente do tamanho da sua audiência atual." },
              { q: "Funciona para qualquer nicho?", a: "Sim. O método foi testado em mais de 50 nichos diferentes, desde produtos físicos até serviços e infoprodutos." },
              { q: "Como recebo o acesso?", a: "Imediatamente após a confirmação do pagamento, você receberá os dados de acesso no seu e-mail." },
              { q: "E se eu não tiver resultados?", a: "Oferecemos uma garantia incondicional de 7 dias. Se não gostar, devolvemos 100% do seu dinheiro." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                <h4 className="text-lg font-bold mb-2">{faq.q}</h4>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-emerald-500 w-8 h-8 fill-emerald-500" />
              <span className="text-3xl font-black font-display tracking-tight">FLASH<span className="text-emerald-500">SALES</span></span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Transformando negócios através de estratégias de vendas rápidas e escaláveis.
            </p>
          </div>
          <div className="flex gap-8 text-slate-400 font-bold">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Suporte</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-800 text-center text-slate-500 text-sm">
          © 2026 FlashSales Estratégias Digitais. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
