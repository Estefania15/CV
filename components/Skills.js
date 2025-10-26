function Skills() {
  try {
    const [isVisible, setIsVisible] = React.useState(false);
    const [animatedBars, setAnimatedBars] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTimeout(() => setAnimatedBars(true), 500);
          }
        },
        { threshold: 0.1 }
      );

      const element = document.getElementById('habilidades');
      if (element) observer.observe(element);

      return () => observer.disconnect();
    }, []);

    const technicalSkills = [
      { name: 'Python', level: 80, color: 'from-blue-500 to-blue-600' },
      { name: 'JavaScript', level: 75, color: 'from-yellow-500 to-yellow-600' },
      { name: 'HTML/CSS', level: 80, color: 'from-orange-500 to-red-500' },
      { name: 'SQL', level: 45, color: 'from-green-500 to-green-600' },
      { name: 'C Programming', level: 80, color: 'from-purple-500 to-purple-600' },
      { name: 'Arduino', level: 85, color: 'from-teal-500 to-teal-600' }
    ];

    const tools = [
      { name: 'Git', icon: 'git-branch' },
      { name: 'Visual Studio Code', icon: 'code' },
      { name: 'ProjectLibre', icon: 'calendar' },
      { name: 'Cisco Packet Tracer', icon: 'network' },
      { name: 'Autodesk Eagle', icon: 'cpu' },
      { name: 'Microsoft Office 365 ', icon: 'file-text' },
      { name: 'Modelos de IA y Análisis Predictivo', icon: 'activity' },
      { name: 'Inteligencia Artificial y Machine Learning', icon: 'brain-circuit' }


    ];

    const softSkills = [
      { 
        name: 'Comunicación Efectiva', 
        icon: 'message-circle', 
        description: 'Tengo la habilidad de comunicar ideas complejas de forma clara y comprensible, facilitando la colaboración en equipos multidisciplinarios y la presentación de resultados técnicos ante distintas audiencias.'
      },
      { 
        name: 'Liderazgo Colaborativo', 
        icon: 'users', 
        description: 'Me gusta guiar y motivar equipos de trabajo, promoviendo un ambiente de confianza, colaboración y crecimiento conjunto para alcanzar los objetivos organizacionales.'
      },
      { 
        name: 'Pensamiento Crítico', 
        icon: 'brain', 
        description: 'Analizo los problemas desde diferentes perspectivas, buscando siempre desarrollar soluciones innovadoras, efectivas y sustentadas en un razonamiento lógico y estratégico.'
      },
      { 
        name: 'Adaptabilidad Tecnológica', 
        icon: 'refresh-cw', 
        description: 'Me adapto con facilidad a nuevas tecnologías, metodologías y entornos de trabajo, manteniendo un alto nivel de desempeño y aprendizaje continuo.'
      }
    ];

    // NUEVO: Compromisos Profesionales y Responsabilidad Social (va antes de Competencias)
    const professionalCommitments = [
      {
        name: 'Compromiso Ético y Social',
        icon: 'heart-handshake',
        description: 'Estoy comprometida con ejercer mi profesión de manera ética, contribuyendo al bienestar social y promoviendo prácticas responsables en el uso de la tecnología y los datos.'
      },
      {
        name: 'Impulso a la Educación STEAM',
        icon: 'graduation-cap',
        description: 'Creo en el poder transformador de la educación en ciencia, tecnología, ingeniería, arte y matemáticas. Promuevo la participación de más jóvenes, especialmente mujeres, en estas áreas.'
      },
      {
        name: 'Aplicación Responsable de la IA',
        icon: 'cpu',
        description: 'Mantengo un compromiso integral con aplicar IA en gestión política, empresarial y ambiental para abordar desafíos complejos bajo principios de ética, transparencia y sostenibilidad.'
      },
      {
        name: 'Sostenibilidad y Toma de Decisiones Conscientes',
        icon: 'leaf',
        description: 'Busco integrar soluciones tecnológicas que impulsen eficiencia operativa y responsabilidad ambiental, contribuyendo a objetivos de sostenibilidad.'
      }
    ];

    return (
      <section id="habilidades" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" data-name="skills" data-file="components/Skills.js">
        <div className="container mx-auto px-6">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gradient">
              Habilidades
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] mx-auto mb-16"></div>

            {/* Habilidades Técnicas */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">Lenguajes de Programación</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {technicalSkills.map((skill, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg card-hover">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
                      <span className="text-sm text-[var(--text-secondary)]">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: animatedBars ? `${skill.level}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Herramientas */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">Herramientas</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 text-center card-hover shadow-lg">
                    <div className={`icon-${tool.icon} text-3xl text-[var(--primary-color)] mb-4`}></div>
                    <p className="font-medium text-[var(--text-primary)]">{tool.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* NUEVO: Compromisos Profesionales y Responsabilidad Social */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">
                Compromisos Profesionales y Responsabilidad Social
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {professionalCommitments.map((item, index) => (
                  <div key={index} className="bg-white rounded-2xl p-8 card-hover shadow-lg">
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--secondary-color)] to-[var(--primary-color)] flex items-center justify-center flex-shrink-0">
                        <div className={`icon-${item.icon} text-2xl text-white`}></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-[var(--text-primary)] mb-3 text-lg">{item.name}</h4>
                        <p className="text-base text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Habilidades Blandas / Competencias Profesionales */}
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">Competencias Profesionales</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {softSkills.map((skill, index) => (
                  <div key={index} className="bg-white rounded-2xl p-8 card-hover shadow-lg">
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--secondary-color)] to-[var(--primary-color)] flex items-center justify-center flex-shrink-0">
                        <div className={`icon-${skill.icon} text-2xl text-white`}></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-[var(--text-primary)] mb-3 text-lg">{skill.name}</h4>
                        <p className="text-base text-[var(--text-secondary)] leading-relaxed">{skill.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Skills component error:', error);
    return null;
  }
}
