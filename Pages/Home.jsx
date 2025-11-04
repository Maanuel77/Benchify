import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  MapPin, Heart, Star, Eye, Lock, Armchair, Sunrise, 
  Camera, Users, Building2, Calendar, ArrowRight,
  Sparkles, Map as MapIcon
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: Eye,
      title: "Vistas Espectaculares",
      description: "Descubre bancos con las mejores vistas panorámicas, atardeceres inolvidables y paisajes únicos.",
      color: "from-orange-500 to-pink-500"
    },
    {
      icon: Lock,
      title: "Privacidad Perfecta",
      description: "Encuentra lugares íntimos y aislados, perfectos para conversaciones importantes o momentos especiales.",
      color: "from-purple-500 to-blue-500"
    },
    {
      icon: Armchair,
      title: "Máxima Comodidad",
      description: "Bancos ergonómicos con diseño estético, perfectos para disfrutar durante horas.",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Sparkles,
      title: "Atmósfera Mágica",
      description: "Lugares con iluminación perfecta, sonidos naturales y ambiente romántico.",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const targetAudience = [
    {
      icon: Heart,
      title: "Parejas Románticas",
      description: "El lugar perfecto para tu primera cita o aniversario especial"
    },
    {
      icon: Calendar,
      title: "Eventos Especiales",
      description: "Ideal para propuestas de matrimonio y celebraciones íntimas"
    },
    {
      icon: Camera,
      title: "Fotógrafos",
      description: "Las mejores localizaciones para sesiones fotográficas"
    },
    {
      icon: MapIcon,
      title: "Viajeros",
      description: "Descubre los rincones más hermosos de cada ciudad"
    },
    {
      icon: Building2,
      title: "Ayuntamientos",
      description: "Datos para mejorar el mobiliario urbano y turismo"
    },
    {
      icon: Users,
      title: "Organizadores",
      description: "Planifica rutas y eventos con paradas estratégicas"
    }
  ];

  const stats = [
    { value: "10,000+", label: "Bancos Registrados" },
    { value: "50,000+", label: "Reseñas de Usuarios" },
    { value: "4.8", label: "Calificación Promedio" },
    { value: "120+", label: "Ciudades" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with parallax effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1920&q=80')",
            transform: "scale(1.1)"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-white text-sm font-medium">El Google Maps de las Citas Románticas</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Encuentra Tu Vista,<br />
              <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                Encuentra Tu Banco
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transforma "¿Dónde nos sentamos?" en una elección mágica. 
              Descubre los mejores bancos públicos con vistas espectaculares para tus momentos especiales.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl("Explore")}>
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-700 hover:to-orange-700 text-white shadow-2xl text-lg px-8 py-6 rounded-2xl group">
                  <MapPin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Explorar Bancos
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to={createPageUrl("AddBench")}>
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 rounded-2xl">
                  <Heart className="w-5 h-5 mr-2" />
                  Agregar Tu Lugar Favorito
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Sistema de <span className="bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">Benchmarking Social</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Clasificamos cada banco según criterios románticos y estéticos para que encuentres el lugar perfecto
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full hover:shadow-2xl transition-all duration-300 border-none bg-white/80 backdrop-blur-sm group hover:-translate-y-2">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Perfecto Para <span className="bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">Todos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Desde parejas románticas hasta planificadores urbanos, Benchify tiene algo para ti
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudience.map((audience, index) => {
              const Icon = audience.icon;
              return (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all duration-300 border-none bg-white/90 backdrop-blur-sm group hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-2">{audience.title}</h3>
                        <p className="text-gray-600 text-sm">{audience.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-pink-900/90" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para tu próxima aventura?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Únete a miles de personas que ya han descubierto los mejores lugares para crear recuerdos inolvidables
            </p>
            <Link to={createPageUrl("Explore")}>
              <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100 text-lg px-8 py-6 rounded-2xl shadow-2xl group">
                <MapPin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}