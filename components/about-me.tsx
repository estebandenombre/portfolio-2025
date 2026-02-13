"use client"


import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

import { GraduationCap, Briefcase, Globe, Award, Star, Heart, type LucideIcon } from 'lucide-react'

import { useLanguage } from '@/contexts/LanguageContext'


interface TimelineItem {
  title: string;
  description: string;
  date: string;
  logo: string;
  achievements?: string[];
  details?: string;
  tags?: React.ReactNode;
}

interface TimelineSection {
  id: string;
  icon: LucideIcon;
  title: string;
  items: TimelineItem[];
}

type Timeline = {
  [key: string]: TimelineSection[];
};

const timeline: Timeline = {
  es: [
    {
      id: "education",
      icon: GraduationCap,
      title: "Educación",
      items: [
        {
          title: "Máster en Ingeniería de Telecomunicaciones",
          description: "Universidad Politécnica de Valencia (UPV), España",
          achievements: [
            "Asignaturas seleccionadas: IA para Comunicaciones; Ingeniería RF."
          ],
          date: "2024–Presente",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Grado en Ingeniería de Tecnologías y Servicios de Telecomunicación",
          description: "Universidad Politécnica de Valencia",
          achievements: [
            "Mención de Alto Rendimiento Académico",
            "TFG: Sistema de Localización Híbrido (Calificación 10/10)"
          ],
          date: "2020 - 2024",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Programa Erasmus",
          description: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU), Alemania",
          details: "Especialización en Ingeniería Computacional y Multimedia",
          achievements: [
            "FAU clasificada en el Top 50 mundial en Ingeniería de Telecomunicaciones (Shanghai Subject Ranking 2024)",
            "Reconocida como una de las 10 mejores universidades en Alemania en 17 disciplinas, incluida Telecomunicaciones"
          ],
          date: "2023- 2024",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "experience",
      icon: Briefcase,
      title: "Experiencia Profesional",
      items: [
        {
          title: "Erasmus para Jóvenes Emprendedores",
          description: "Luxemburgo",
          details: "Desarrollo de scripts de Python para adquisición y preprocesamiento de datos que apoyan flujos de trabajo de entrenamiento de ML.",
          date: "Ago 2025–Sep 2025",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Inelcom - Soporte Avanzado/Gestión de Cambios",
          description: "Implementación de soluciones de ciberseguridad y gestión de redes complejas",
          details: "Reducción del tiempo de inactividad en un 20% y garantía de conectividad del 99.9%",
          date: "Actualidad",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Telefónica",
          description: "Diseño y gestión de clúster MySQL, implementación de medidas de seguridad",
          details: "Mejora del 30% en la escalabilidad y optimización de procesos internos",
          date: "Jul 2023 – Oct 2023",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "languages",
      icon: Globe,
      title: "Idiomas y Experiencia Internacional",
      items: [
        {
          title: "Idiomas",
          description: "Inglés (C1), Francés (A2), Alemán (A2)",
          details: "",
          date: "",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "certifications",
      icon: Award,
      title: "Certificaciones",
      items: [
        {
          title: "Certificaciones Profesionales",
          description: "ITIL Foundation, LPIC-1, ISO 20000 Lead Auditor, SCRUM Foundation, PRINCE2 Foundation, CCNA",
          details: "Validación de conocimientos en gestión de IT, sistemas Linux, metodologías ágiles y redes",
          date: "2020 - 2023",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "travel-volunteer",
      icon: Heart,
      title: "Voluntariado",
      items: [
        {
          title: "Conservación Ambiental en la Selva Negra",
          description: "Selva Negra (Schwarzwald), Baden-Württemberg, Alemania",
          details: "Participación en la reforestación y mantenimiento de senderos en uno de los bosques más emblemáticos de Europa.",
          date: "Verano 2022",
          logo: "/placeholder.svg?height=100&width=100",
          achievements: [
            "Monitoreo de especies de fauna y flora locales, con enfoque en especies en peligro de extinción",
            "Colaboración en actividades de sensibilización ambiental y promoción del ecoturismo sostenible",
            "Aprendizaje práctico sobre técnicas de conservación forestal y gestión de áreas protegidas",
            "Organizado por BUND y asociaciones locales de desarrollo sostenible"
          ]
        }
      ]
    }
  ],
  en: [
    {
      id: "education",
      icon: GraduationCap,
      title: "Education",
      items: [
        {
          title: "MSc Telecommunications Engineering",
          description: "Polytechnic University of Valencia (UPV), Spain",
          achievements: [
            "Selected coursework: AI for Communications; RF Engineering."
          ],
          date: "2024–Present",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Degree in Telecommunications Technologies and Services Engineering",
          description: "Polytechnic University of Valencia",
          achievements: [
            "High Academic Performance Distinction",
            "Final Degree Project: Hybrid Location System (Perfect score of 10/10)"
          ],
          date: "2018 - 2022",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Erasmus Program",
          description: "Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU), Germany",
          details: "Specialization in Computational Engineering and Multimedia",
          achievements: [
            "FAU ranked in the Top 50 worldwide in Telecommunications Engineering (Shanghai Subject Ranking 2024)",
            "Recognized as one of the top 10 universities in Germany in 17 disciplines, including Telecommunications"
          ],
          date: "2021",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "experience",
      icon: Briefcase,
      title: "Professional Experience",
      items: [
        {
          title: "Erasmus for Young Entrepreneurs",
          description: "Luxembourg",
          details: "Developed Python data acquisition and preprocessing scripts supporting ML training workflows.",
          date: "Aug 2025–Sep 2025",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Inelcom - Advanced Support/Change Management",
          description: "Implementation of cybersecurity solutions and management of complex networks",
          details: "20% reduction in downtime and 99.9% connectivity guarantee",
          date: "Present",
          logo: "/placeholder.svg?height=100&width=100"
        },
        {
          title: "Telefónica",
          description: "Design and management of MySQL cluster, implementation of security measures",
          details: "30% improvement in scalability and optimization of internal processes",
          date: "Jul 2023 – Oct 2023",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "languages",
      icon: Globe,
      title: "Languages and International Experience",
      items: [
        {
          title: "Languages",
          description: "English (C1), French (A2), German (A2)",
          details: "",
          date: "",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "certifications",
      icon: Award,
      title: "Certifications",
      items: [
        {
          title: "Professional Certifications",
          description: "ITIL Foundation, LPIC-1, ISO 20000 Lead Auditor, SCRUM Foundation, PRINCE2 Foundation, CCNA",
          details: "Validation of knowledge in IT management, Linux systems, agile methodologies, and networks",
          date: "2020 - 2023",
          logo: "/placeholder.svg?height=100&width=100"
        }
      ]
    },
    {
      id: "travel-volunteer",
      icon: Heart,
      title: "Volunteer Work",
      items: [
        {
          title: "Environmental Conservation in the Black Forest",
          description: "Black Forest (Schwarzwald), Baden-Württemberg, Germany",
          details: "Participation in reforestation and trail maintenance in one of Europe's most iconic forests.",
          date: "Summer 2022",
          logo: "/placeholder.svg?height=100&width=100",
          achievements: [
            "Monitoring of local fauna and flora species, focusing on endangered species",
            "Collaboration in environmental awareness activities and promotion of sustainable ecotourism",
            "Practical learning on forest conservation techniques and protected area management",
            "Organized by BUND and local sustainable development associations"
          ]
        }
      ]
    }
  ]
}

export function AboutMe() {
  const { language } = useLanguage();
  const educationData = timeline[language].find(section => section.id === "education");
  const experienceData = timeline[language].find(section => section.id === "experience");
  const certificationsData = timeline[language].find(section => section.id === "certifications");
  const languagesData = timeline[language].find(section => section.id === "languages");
  const volunteerData = timeline[language].find(section => section.id === "travel-volunteer");

  return (
    <section id="about" className="py-12 sm:py-20 bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef] dark:from-[#1a1d1f] dark:to-[#2a2d2f]">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#343a40] dark:text-[#f8f9fa]">
            {language === 'es' ? 'Sobre Mí' : 'About Me'}
          </h2>
          <p className="text-lg text-[#495057] dark:text-[#adb5bd] max-w-2xl mx-auto">
            {language === 'es'
              ? 'Un vistazo a mi trayectoria académica y profesional en ingeniería de telecomunicaciones.'
              : 'A glimpse into my academic and professional journey in telecommunications engineering.'}
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Education Timeline (Left Side - 7 cols) */}
          <div className="md:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white dark:bg-[#2a2d2f] border border-[#e5e7eb] dark:border-[#495057] shadow-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="bg-[#343a40] dark:bg-[#495057] rounded-lg p-2">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#343a40] dark:text-[#f8f9fa]">
                      {educationData?.title || 'Education'}
                    </h3>
                  </div>
                  
                  {educationData && (
                    <div className="space-y-10 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#e9ecef] dark:before:bg-[#495057]">
                      {educationData.items.map((item, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="relative pl-10"
                        >
                          <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white dark:border-[#2a2d2f] z-10 ${
                            index === 0 ? 'bg-[#343a40] dark:bg-[#495057]' : 'bg-[#adb5bd] dark:bg-[#6c757d]'
                          }`}></div>
                          
                          <div className="flex flex-wrap justify-between items-start mb-1 gap-2">
                            <h4 className="font-bold text-lg text-[#343a40] dark:text-[#f8f9fa]">{item.title}</h4>
                            <span className="bg-[#e9ecef] dark:bg-[#495057] px-3 py-1 rounded text-xs font-bold text-[#495057] dark:text-[#adb5bd] whitespace-nowrap">
                              {item.date}
                            </span>
                          </div>
                          
                          <p className="text-[#343a40] dark:text-[#495057] font-semibold text-sm mb-2 underline decoration-2 underline-offset-4 decoration-[#343a40]/30 dark:decoration-[#495057]/30">
                            {item.description}
                          </p>
                          
                          {item.achievements && item.achievements.length > 0 && (
                            <div className="space-y-2">
                              {item.achievements.map((achievement, achIndex) => (
                                <div
                                  key={achIndex}
                                  className="text-[#495057] dark:text-[#adb5bd] text-sm bg-[#f8f9fa] dark:bg-[#343a40] p-3 rounded-lg border-l-4 border-[#343a40] dark:border-[#495057]"
                                >
                                  {achievement.includes("Selected coursework") || achievement.includes("Asignaturas seleccionadas") ? (
                                    <>
                                      <span className="font-bold text-[#343a40] dark:text-[#f8f9fa]">
                                        {language === 'es' ? 'Especialización: ' : 'Specialization: '}
                                      </span>
                                      {achievement.replace(/^(Selected coursework:|Asignaturas seleccionadas:)\s*/i, '')}
                                    </>
                                  ) : achievement.includes("High Academic Performance") || achievement.includes("Mención") ? (
                                    <div className="flex items-center gap-2 text-xs font-bold text-[#343a40] dark:text-[#f8f9fa]">
                                      <Award className="h-4 w-4 text-yellow-500" />
                                      {achievement}
                                    </div>
                                  ) : achievement.includes("Final Degree Project") || achievement.includes("TFG") ? (
                                    <div className="bg-white dark:bg-[#2a2d2f] border border-[#343a40]/20 dark:border-[#495057]/20 p-3 rounded-lg flex items-center justify-between group hover:border-[#343a40] dark:hover:border-[#495057] transition-all">
                                      <div className="text-sm">
                                        <p className="font-bold text-[#343a40] dark:text-[#f8f9fa]">
                                          {language === 'es' ? 'Proyecto Final: Sistema de Localización Híbrido' : 'Final Project: Hybrid Location System'}
                                        </p>
                                        <p className="text-[#495057] dark:text-[#adb5bd] text-xs">
                                          {language === 'es' ? 'Combinando RF Fingerprinting y Sensor Fusion' : 'Combining RF Fingerprinting & Sensor Fusion'}
                                        </p>
                                      </div>
                                      <div className="bg-[#343a40] dark:bg-[#495057] text-white font-black text-xs px-2 py-3 rounded text-center leading-none">
                                        10<br/><span className="text-[8px] opacity-70">/10</span>
                                      </div>
                                    </div>
                                  ) : (
                                    <p>{achievement}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {item.details && (
                            <p className="text-[#495057] dark:text-[#adb5bd] text-sm leading-relaxed mt-2">
                              {item.details}
                            </p>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Volunteer Experience Card */}
            {volunteerData && volunteerData.items.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-gradient-to-br from-[#343a40] to-[#495057] dark:from-[#2a2d2f] dark:to-[#343a40] p-8 rounded-xl text-white overflow-hidden relative group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Heart className="h-[120px] w-[120px]" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Heart className="h-8 w-8 text-[#f8f9fa]" />
                    <h3 className="text-2xl font-bold">{volunteerData.title}</h3>
                  </div>
                  {volunteerData.items.map((item, index) => (
                    <div key={index} className="flex flex-col md:flex-row justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-bold">{item.title}</h4>
                        <p className="text-[#adb5bd] font-medium">{item.description} | {item.date}</p>
                        <p className="mt-3 text-sm text-gray-300 max-w-lg">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Experience & Skills (Right Side - 5 cols) */}
          <div className="md:col-span-5 space-y-6">
            {/* Experience Card */}
            {experienceData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="bg-white dark:bg-[#2a2d2f] border border-[#e5e7eb] dark:border-[#495057] shadow-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="bg-[#343a40] dark:bg-[#495057] rounded-lg p-2">
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#343a40] dark:text-[#f8f9fa]">
                        {experienceData.title}
                      </h3>
                    </div>
                    <div className="space-y-8">
                      {experienceData.items.map((item, index) => (
                        <div key={index} className="group">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            {item.date && item.date !== "Present" && item.date !== "Actualidad" && (
                              <span className="bg-[#e9ecef] dark:bg-[#495057] text-[#495057] dark:text-[#adb5bd] text-[10px] font-black px-2 py-0.5 rounded uppercase">
                                {item.date}
                              </span>
                            )}
                            <h4 className="font-bold group-hover:text-[#343a40] dark:group-hover:text-[#495057] transition-colors text-[#343a40] dark:text-[#f8f9fa]">
                              {item.title}
                            </h4>
                          </div>
                          <p className="text-sm font-semibold text-[#495057] dark:text-[#adb5bd] mb-2">
                            {item.description}
                          </p>
                          {item.details && (
                            <p className="text-xs text-[#495057] dark:text-[#adb5bd] leading-relaxed">
                              {item.details}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Certifications Cloud */}
            {certificationsData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="bg-white dark:bg-[#2a2d2f] border border-[#e5e7eb] dark:border-[#495057] shadow-sm">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-[#343a40] dark:bg-[#495057] rounded-lg p-2">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#343a40] dark:text-[#f8f9fa]">
                        {certificationsData.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {certificationsData.items[0]?.description?.split(', ').map((cert, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-[#e9ecef] dark:bg-[#495057] rounded border border-[#e5e7eb] dark:border-[#6c757d] text-xs font-bold text-[#343a40] dark:text-[#f8f9fa] hover:bg-[#f8f9fa] dark:hover:bg-[#343a40] hover:border-[#343a40] dark:hover:border-[#495057] transition-all"
                        >
                          {cert.trim()}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Languages & Mobility */}
            {languagesData && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-[#343a40] dark:bg-[#495057] p-8 rounded-xl text-white shadow-lg"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="h-8 w-8 text-white" />
                  <h3 className="text-2xl font-bold">
                    {language === 'es' ? 'Idiomas' : 'Languages'}
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-sm font-semibold">English</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">C1</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-sm font-semibold">Spanish</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold opacity-70">NATIVE</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <span className="text-sm font-semibold">German</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold opacity-70">A2</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm font-semibold">French</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold opacity-70">A2</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

