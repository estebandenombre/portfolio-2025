"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from '@/contexts/LanguageContext'
import { MapPin, Radio, Cpu, Zap, Target, BookOpen } from 'lucide-react'
import Image from "next/image"

export function HybridLocalization() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: "Sistema de Localización Híbrido",
      subtitle: "Proyecto Final de Grado - Calificación 10/10",
      description: "Un prototipo híbrido de seguimiento de activos que combina balizas Bluetooth Low Energy (BLE) y mioty (LPWAN) para mejorar la cobertura y robustez en entornos tipo industrial.",
      overview: "Desarrollado como mi Trabajo Final de Grado (UPV/FAU). Implementé transmisión de balizas en C++ en un Semtech SX1280 (2.4 GHz) y validé el comportamiento mediante pruebas repetibles, incluyendo una línea de tiempo de programación de paquetes/señales para transmisiones BLE y mioty.",
      technologies: {
        title: "Tecnologías Implementadas",
        items: [
          {
            icon: Cpu,
            title: "Raspberry Pi Pico",
            description: "Microcontrolador utilizado para el procesamiento central del sistema"
          },
          {
            icon: Radio,
            title: "Semtech SX1280 (2.4 GHz)",
            description: "Implementación de transmisión de balizas en C++ con tecnología mioty (LPWAN)"
          },
          {
            icon: MapPin,
            title: "Bluetooth Low Energy (BLE)",
            description: "Balizas BLE para localización de corto alcance y seguimiento preciso"
          },
          {
            icon: Zap,
            title: "Optimización Energética",
            description: "Algoritmos de gestión de energía para máxima duración de batería"
          }
        ]
      },
      features: {
        title: "Características Principales",
        items: [
          "Arquitectura híbrida que combina balizas BLE y mioty (LPWAN)",
          "Implementación en C++ para transmisión de balizas en Semtech SX1280",
          "Línea de tiempo de programación de paquetes/señales para transmisiones BLE y mioty",
          "Comportamiento validado mediante pruebas repetibles",
          "Mejora de cobertura y robustez en entornos tipo industrial",
          "Operación en banda de frecuencia de 2.4 GHz"
        ]
      },
      achievements: {
        title: "Logros y Resultados",
        items: [
          "Calificación perfecta de 10/10 en el Trabajo Final de Grado (UPV/FAU)",
          "Implementación exitosa de comunicación híbrida BLE y mioty",
          "Validación del comportamiento del sistema mediante pruebas repetibles exhaustivas",
          "Desarrollo de línea de tiempo de programación de paquetes/señales para operación dual",
          "Mejora de cobertura y robustez en entornos tipo industrial"
        ]
      },
      documentation: {
        title: "Documentación",
        description: "Accede a la documentación completa del proyecto.",
        viewThesis: "Ver Tesis"
      }
    },
    en: {
      title: "Hybrid Localization System",
      subtitle: "Final Degree Project - Perfect Score of 10/10",
      description: "A hybrid asset-tracking prototype combining Bluetooth Low Energy (BLE) beacons and mioty (LPWAN) to improve coverage and robustness in industrial-like environments.",
      overview: "Developed as my Final Degree Project (UPV/FAU). Implemented C++ beacon transmission on a Semtech SX1280 (2.4 GHz) and validated behavior through repeatable tests, including a packet/signal scheduling timeline for BLE and mioty transmissions.",
      technologies: {
        title: "Implemented Technologies",
        items: [
          {
            icon: Cpu,
            title: "Raspberry Pi Pico",
            description: "Microcontroller used for central processing of the system"
          },
          {
            icon: Radio,
            title: "Semtech SX1280 (2.4 GHz)",
            description: "C++ beacon transmission implementation with mioty (LPWAN) technology"
          },
          {
            icon: MapPin,
            title: "Bluetooth Low Energy (BLE)",
            description: "BLE beacons for short-range localization and precision tracking"
          },
          {
            icon: Zap,
            title: "Energy Optimization",
            description: "Energy management algorithms for maximum battery life"
          }
        ]
      },
      features: {
        title: "Key Features",
        items: [
          "Hybrid architecture combining BLE beacons and mioty (LPWAN)",
          "C++ implementation for beacon transmission on Semtech SX1280",
          "Packet/signal scheduling timeline for BLE and mioty transmissions",
          "Validated behavior through repeatable tests",
          "Improved coverage and robustness in industrial-like environments",
          "2.4 GHz frequency band operation"
        ]
      },
      achievements: {
        title: "Achievements and Results",
        items: [
          "Perfect score of 10/10 in the Final Degree Project (UPV/FAU)",
          "Successfully implemented hybrid BLE and mioty communication",
          "Validated system behavior through comprehensive repeatable tests",
          "Developed packet/signal scheduling timeline for dual-technology operation",
          "Improved coverage and robustness in industrial-like environments"
        ]
      },
      documentation: {
        title: "Documentation",
        description: "Access the complete project documentation.",
        viewThesis: "View Thesis"
      }
    }
  }

  const currentContent = content[language]

  const openInNewTab = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="hybrid-localization" className="py-20 bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef] dark:from-[#1a1d1f] dark:to-[#2a2d2f]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#f8f9fa] dark:to-[#ced4da] text-white dark:text-[#343a40] px-4 py-1">
            {currentContent.subtitle}
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#f8f9fa] dark:to-[#ced4da]">
            {currentContent.title}
          </h2>
          <p className="text-xl text-[#495057] dark:text-[#adb5bd] max-w-3xl mx-auto mb-6">
            {currentContent.description}
          </p>
          <p className="text-lg text-[#6c757d] dark:text-[#6c757d] max-w-4xl mx-auto">
            {currentContent.overview}
          </p>
        </motion.div>

        {/* Project Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <Card className="bg-[#ffffff]/30 dark:bg-[#2a2d2f]/30 border-0 overflow-hidden shadow-xl backdrop-blur-sm">
            <div className="relative h-64 sm:h-96 w-full">
              <Image
                src="/location.jpg"
                alt={currentContent.title}
                fill
                className="object-cover"
              />
            </div>
          </Card>
        </motion.div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-[#343a40] dark:text-[#f8f9fa]">
            {currentContent.technologies.title}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentContent.technologies.items.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <Card className="bg-[#ffffff]/30 dark:bg-[#2a2d2f]/30 border-0 shadow-lg backdrop-blur-sm h-full hover:bg-[#f8f9fa]/50 dark:hover:bg-[#343a40]/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#f8f9fa] dark:to-[#ced4da] rounded-full p-4">
                        <tech.icon className="h-8 w-8 text-white dark:text-[#343a40]" />
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-[#343a40] dark:text-[#f8f9fa]">
                      {tech.title}
                    </h4>
                    <p className="text-sm text-[#495057] dark:text-[#adb5bd]">
                      {tech.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features and Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="bg-[#ffffff]/30 dark:bg-[#2a2d2f]/30 border-0 shadow-lg backdrop-blur-sm h-full">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-[#343a40] dark:text-[#f8f9fa] flex items-center">
                  <Target className="mr-2 h-6 w-6" />
                  {currentContent.features.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {currentContent.features.items.map((feature, index) => (
                    <li key={index} className="flex items-start text-[#495057] dark:text-[#adb5bd]">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#f8f9fa] dark:to-[#ced4da] mt-2 mr-3"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="bg-[#ffffff]/30 dark:bg-[#2a2d2f]/30 border-0 shadow-lg backdrop-blur-sm h-full">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-[#343a40] dark:text-[#f8f9fa] flex items-center">
                  <Zap className="mr-2 h-6 w-6" />
                  {currentContent.achievements.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {currentContent.achievements.items.map((achievement, index) => (
                    <li key={index} className="flex items-start text-[#495057] dark:text-[#adb5bd]">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#f8f9fa] dark:to-[#ced4da] mt-2 mr-3"></div>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Documentation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card className="bg-gradient-to-r from-[#343a40] to-[#495057] dark:from-[#2a2d2f] dark:to-[#343a40] border-0 shadow-xl backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-white dark:text-[#f8f9fa]" />
              <h3 className="text-2xl font-bold mb-4 text-white dark:text-[#f8f9fa]">
                {currentContent.documentation.title}
              </h3>
              <p className="text-lg mb-6 text-gray-200 dark:text-[#ced4da] max-w-2xl mx-auto">
                {currentContent.documentation.description}
              </p>
              <div className="flex justify-center">
                <Button
                  onClick={() => openInNewTab("https://riunet.upv.es/handle/10251/211586")}
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-[#343a40] dark:border-[#f8f9fa] dark:text-[#f8f9fa] dark:hover:bg-[#f8f9fa] dark:hover:text-[#343a40] px-6 py-3 text-lg [&>svg]:text-white [&>svg]:dark:text-[#f8f9fa] hover:[&>svg]:text-[#343a40] dark:hover:[&>svg]:text-[#343a40]"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  {currentContent.documentation.viewThesis}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
