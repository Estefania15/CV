function Contact() {
  try {
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setIsVisible(true);
        },
        { threshold: 0.1 }
      );

      const element = document.getElementById("contacto");
      if (element) observer.observe(element);

      return () => observer.disconnect();
    }, []);

    const contactInfo = [
      {
        icon: "mail",
        label: "Email",
        value: "estefcruz15@gmail.com",
        link: "mailto:estefcruz15@gmail.com",
      },
      {
        icon: "phone",
        label: "Teléfono",
        value: "5540826509",
        link: "tel:5540826509",
      },
      {
        icon: "map-pin",
        label: "Ubicación",
        value: "Ciudad de México",
        link: null,
      },
    ];

    return (
      <section
        id="contacto"
        className="py-20 gradient-bg text-center"
        data-name="contact"
        data-file="components/Contact.js"
      >
        <div className="container mx-auto px-6">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              Contacto
            </h2>
            <div className="w-24 h-1 bg-white mx-auto mb-12 rounded-full"></div>

            {/* Cuadro centrado */}
            <div className="flex justify-center">
              <div className="space-y-8 bg-white/10 p-10 rounded-2xl backdrop-blur-md hover:bg-white/20 transition-all duration-500 shadow-md max-w-lg w-full text-left">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">
                  ¿Buscas una profesional en TI comprometida y creativa?
                </h3>
                <p className="text-white opacity-90 text-lg leading-relaxed text-center">
                  Actualmente me encuentro en búsqueda de nuevas oportunidades
                  laborales donde pueda aplicar mis conocimientos en tecnología,
                  desarrollo de software y gestión de proyectos.  
                  Si estás contratando o deseas conocer más sobre mi perfil,
                  no dudes en contactarme.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 justify-center"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shadow-inner">
                        <div
                          className={`icon-${info.icon} text-2xl text-white`}
                        ></div>
                      </div>
                      <div>
                        <p className="text-white opacity-75 text-sm">
                          {info.label}
                        </p>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-white font-semibold text-lg hover:underline"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold text-lg">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Contact component error:", error);
    return null;
  }
}
