import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, Award, BookOpen, BriefcaseBusiness,
  ChevronRight, Download, ExternalLink, GraduationCap,
  Mail, Menu, X, Cpu, Trophy, CalendarDays,
} from 'lucide-react'
import './App.css'

const projects = [
  { title: 'ORVEXA', subtitle: 'Accident Detection & Evidence Management', category: 'AI / Computer Vision', status: 'Final Year Project – Ongoing', description: 'A system designed to detect road accidents, identify vehicles, and manage digital evidence using computer vision and AI technologies.', technologies: ['Python','YOLOv8','OpenCV','ANPR / OCR','FastAPI','PostgreSQL'], features: ['Accident detection','Vehicle identification','Automated evidence management','ANPR verification'], contribution: ['System design','Accident detection','Vehicle identification','ANPR integration','Verification','Evidence management'], problem: 'Road accident evidence is often fragmented and difficult to verify quickly.' },
  { title: 'METROFLOW', subtitle: 'Metro Analytics & Crowd Management', category: 'Data Analytics', status: 'Completed', description: 'A data analytics project focused on understanding metro passenger trends and supporting improved scheduling and crowd management.', technologies: ['Python','Pandas','NumPy','Matplotlib','VS Code','Git','GitHub'], features: ['Passenger trend analysis','Scheduling insights','Exploratory visualization','Crowd management support'], contribution: ['Data collection','Data preprocessing','Exploratory data analysis','Data visualization','Documentation','Backend planning'], problem: 'Metro operators need clearer passenger trend insights for scheduling and crowd planning.' },
  { title: 'AI Medical Detection', subtitle: 'Brain Tumor & Fracture Detection', category: 'Deep Learning', status: 'Completed', description: 'A CNN-based medical image classification project designed to identify tumor and fracture-related patterns in medical images.', technologies: ['Python','TensorFlow','Keras','OpenCV','NumPy','Matplotlib'], features: ['Medical image preprocessing','CNN classification','Model evaluation','Result visualization'], contribution: ['Dataset preparation','Image preprocessing','Model training','Evaluation and visualization'], problem: 'Medical image screening can benefit from a consistent, automated pattern recognition assistant.' },
  { title: 'AquaVolt', subtitle: 'Water & Energy Monitoring', category: 'IoT / Embedded', status: 'Completed', description: 'An IoT-based water and energy monitoring system using embedded hardware and sensors for resource-use insights.', technologies: ['ESP32','Arduino','Embedded C','IoT Sensors','Blynk','ThingSpeak'], features: ['Water monitoring','Energy monitoring','Sensor data collection','IoT dashboard','AI-assisted recommendations'], contribution: ['System integration','Sensor interfacing','Dashboard planning','Data monitoring'], problem: 'Resource consumption is difficult to monitor without continuous sensor-based measurement.' },
  { title: 'RFID Security System', subtitle: 'Anti-Theft Monitoring', category: 'Embedded Security', status: 'Completed', description: 'An Arduino-based security system using RFID authentication and ultrasonic sensing with radar-style monitoring.', technologies: ['Arduino Uno','RFID','Ultrasonic Sensor','Processing IDE'], features: ['RFID authentication','Object detection','Security monitoring','Radar visualization'], contribution: ['Hardware integration','Authentication logic','Sensor monitoring','Visualization'], problem: 'Small-scale secured spaces need simple, low-cost authentication and object detection.' },
  { title: 'Smart Agriculture', subtitle: 'Environmental Monitoring', category: 'IoT / Sensors', status: 'Completed', description: 'An IoT-based agriculture system that collects environmental and soil-related data for monitoring.', technologies: ['ESP32','NPK Sensor','Rain Sensor','DHT11'], features: ['Soil nutrient sensing','Rain detection','Temperature and humidity monitoring','Environmental data collection'], contribution: ['Sensor selection','Data acquisition','Hardware integration','Monitoring design'], problem: 'Agricultural decisions benefit from continuous environmental and soil measurements.' },
  { title: 'IoT Home Automation', subtitle: 'Proteus Simulation Prototype', category: 'Embedded Systems', status: 'Completed', description: 'A home automation prototype designed and simulated with embedded systems and circuit simulation tools.', technologies: ['Arduino Uno','Embedded C','Proteus'], features: ['Device control','Circuit simulation','Embedded control logic','Automation prototype'], contribution: ['Circuit design','Embedded programming','Simulation','Testing'], problem: 'A reliable virtual prototype helps validate home automation circuits before hardware deployment.' },
]

const experience = [
  { role: 'Data Analytics Intern', company: 'Infosys Springboard', period: 'July – September 2026', project: 'METROFLOW', text: 'Worked on metro data analysis, passenger trends, scheduling insights, and crowd management using Python-based data analytics.', tech: ['Python','Pandas','Visualization'] },
  { role: 'Industrial Intern', company: 'Enercon Asia Pacific Systems, Hosur', period: 'June – July 2026', text: 'Gained industrial exposure to quality inspection, assembly processes, corona/plasma treaters, transformers, and industrial sensors.', tech: ['Quality Inspection','Sensors','Industrial Systems'] },
  { role: 'IoT Intern – Virtual', company: 'ISM University of Skills', period: 'April – May 2026', text: 'Worked on IoT concepts and a Proteus-based home automation project.', tech: ['IoT','Proteus','Arduino'] },
  { role: 'Industrial Trainee', company: 'Titan Watches, Hosur', period: '2025', text: 'Gained exposure to case manufacturing, quality control, assembly processes, and production operations.', tech: ['Manufacturing','Quality Control','Assembly'] },
  { role: 'VLSI Intern – Virtual', company: 'Inspire AI', period: 'June – July 2025', text: 'Learned RTL design concepts, VLSI design flow, synthesis, verification, and EDA tools.', tech: ['RTL','VLSI','EDA'] },
  { role: 'Electronics Intern', company: 'SRM Power Electronics, Hosur', period: 'January 2025', text: 'Gained practical exposure to PCB inspection, circuit testing, fault analysis, and troubleshooting.', tech: ['PCB','Circuit Testing','Troubleshooting'] },
]

const skillGroups = [
  ['Programming','Code2', ['Python','Embedded C','C','C++']],
  ['Embedded Systems','Cpu', ['ESP32','Arduino','Basic AVR','UART','I2C','SPI','MQTT','Sensor Interfacing','Data Acquisition']],
  ['AI & Data Analytics','Cpu', ['TensorFlow','Keras','OpenCV','Pandas','NumPy','Matplotlib']],
  ['IoT','Cpu', ['ThingSpeak','Blynk','IoT Monitoring','Sensor Integration']],
  ['Tools','Code2', ['MATLAB','Proteus','VS Code','Git','GitHub']],
  ['Hardware & Engineering','Cpu', ['Hardware Debugging','PCB Inspection','Circuit Testing','Troubleshooting']],
]

const achievements = [
  ['1st Prize','AquaVolt Paper Presentation','REVIVA’26, GCE Bargur'],
  ['3rd Prize','AquaVolt Project Exhibition','REVIVA’26, GCE Bargur'],
  ['1st Prize','AI Disease Detection Paper Presentation','VELONIX 2K25, PMC Tech'],
  ['2nd Prize','AI Disease Detection Paper Presentation','PRAGYA2K25, RPSIT Salem'],
  ['2nd Prize','AGRI 4.0 Paper Presentation','NCRPAIDST 2K24, PMC Tech'],
  ['Participant','TN-IMPACT 2026 National Innovation Challenge','National Innovation Challenge'],
  ['Participant','TN-WISE 2025/2026','Women-in-Technology Initiative'],
]

const certifications = [
  ['NPTEL','Cloud Computing Fundamentals','April 2026'],
  ['IEP','Embedded Systems & IoT','March 2026'],
  ['OUTSKILL','Generative AI & Engineering Applications','December 2025'],
  ['Google & Skillshop','Google Data Analytics','December 2025'],
  ['GUVI','Python Data Analysis','November 2025'],
  ['NPTEL','Machine Learning','October 2025'],
  ['Course','C/C++ and Embedded C','October 2025'],
  ['Course','Deep Learning with TensorFlow/Keras','August 2025'],
  ['NPTEL / IIT Madras','Electronic Systems Design: Hands-on Circuits and PCB Design','2026'],
  ['Innovation Ambassador','Foundation, Advanced, and Re-skilling','Certification'],
  ['VIT Vellore','AI Made Practical with Python','October 2026'],
  ['Project Masoom','Child Safety Ambassador','Ambassador Program'],
  ['Google','Student Ambassador – Semester 1 Completion','2026'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const projectRef = useRef(null)
  const modalCloseRef = useRef(null)
  const lastFocusedRef = useRef(null)

  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setSelectedProject(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
      modalCloseRef.current?.focus()
    } else {
      document.body.style.overflow = ''
      lastFocusedRef.current?.focus()
      lastFocusedRef.current = null
    }
    return () => { document.body.style.overflow = '' }
  }, [selectedProject])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeProject = () => setSelectedProject(null)
  const openProject = (project) => {
    lastFocusedRef.current = document.activeElement
    setSelectedProject(project)
  }

  const downloadResume = async () => {
    const url = `${import.meta.env.BASE_URL}resume.pdf`
    try {
      const response = await fetch(url, { method: 'HEAD' })
      if (!response.ok) throw new Error('Missing resume')
      const link = document.createElement('a')
      link.href = url
      link.download = 'Aishwarya-R-S-Resume.pdf'
      link.click()
    } catch {
      window.alert('Resume PDF is not available yet. Please add public/resume.pdf.')
    }
  }

  const scrollProjects = (direction) => {
    projectRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' })
  }

  const nav = [
    ['Home','top'], ['About','about'], ['Projects','projects'], ['Experience','experience'],
    ['Technical Skills','skills'], ['Education','education'], ['Achievements','achievements'],
    ['Publications','publications'], ['Certifications','certifications'],
    ['Leadership & Activities','leadership'], ['Contact','contact'],
  ]

  return (
    <>
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Aishwarya portfolio home">
            <span className="brand-mark">A</span>
            <span>Aishwarya R S</span>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <button className="nav-resume" onClick={() => { setMenuOpen(false); downloadResume() }}><Download size={15} /> Download Resume</button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <h2 className="sr-only">Home</h2>
          <div className="library-shelves shelf-left" aria-hidden="true" />
          <div className="library-shelves shelf-right" aria-hidden="true" />
          <svg className="mountain-scene" viewBox="0 0 1600 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <linearGradient id="mountain-fill" x1="0" x2="0.8" y1="0" y2="1">
                <stop offset="0" stopColor="#526579" stopOpacity=".5" />
                <stop offset="1" stopColor="#13251f" stopOpacity=".06" />
              </linearGradient>
              <linearGradient id="ridge-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1c352c" stopOpacity=".8" />
                <stop offset="1" stopColor="#080b10" stopOpacity=".95" />
              </linearGradient>
            </defs>
            <path fill="url(#mountain-fill)" d="M520 820 725 456l86 114 155-302 106 174 163-274 98 144 128-103 139 225v386Z" />
            <path fill="#d8d6c9" fillOpacity=".22" d="m966 268 46 174-47-51-38 31Zm269-100 71 140-68-42-42 41Zm226 51 59 105-69-30-35 42Z" />
            <path fill="url(#ridge-fill)" d="m600 820 202-245 108 95 161-182 109 118 174-166 246 238v142Z" />
            <path fill="#07100d" fillOpacity=".88" d="M0 620q136-108 279 1 98-78 199-10 135-122 268-8 168-75 287 3 127-102 269-10 142-88 298 17v207H0Z" />
            <g fill="#f4d58a" opacity=".55">
              <circle cx="991" cy="633" r="2" /><circle cx="1128" cy="604" r="2" />
              <circle cx="1268" cy="655" r="2" /><circle cx="1412" cy="618" r="2" />
              <circle cx="1054" cy="681" r="1.5" /><circle cx="1347" cy="689" r="1.5" />
            </g>
            <g className="distant-flight" fill="#060a0c">
              <path d="M1120 282q17-6 28-23 4 15 16 22 17-17 37-22-9 19-25 31 16 8 34 8-20 13-40 5-11 13-30 15 8 8 20 12-24 2-38-11-15 4-28-3 15-6 24-16-12-5-18-18 10 5 20 0Z" />
              <path d="M1322 348q12-4 20-16 3 11 12 16 12-12 26-15-6 13-18 22 12 5 24 5-14 9-28 4-8 9-21 11 6 6 14 8-17 2-27-8-11 3-20-2 11-4 17-12-9-3-13-13 7 4 14 0Z" />
            </g>
          </svg>
          <div className="dust" aria-hidden="true">{[...Array(18)].map((_, i) => <i key={i} style={{ '--i': i, '--left': `${5 + i * 5}%`, '--top': `${8 + (i * 37) % 76}%` }} />)}</div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="live-dot" /> Electronics & Communication Engineering Student</p>
              <h1>Aishwarya <span>R S</span></h1>
              <p className="hero-subtitle">Embedded Systems <b>•</b> IoT <b>•</b> AI <b>•</b> Data Analytics <b>•</b> VLSI</p>
              <p className="hero-intro">Engineering connected systems and data-driven solutions at the intersection of hardware, intelligence, and real-world impact.</p>
              <div className="hero-proof"><span>PORTFOLIO HIGHLIGHT</span><i /> Seven engineering projects <i /> Research & industry experience</div>
              <div className="hero-actions">
                <a className="button primary" href="#projects">View Projects <ArrowDown size={17} /></a>
                <button className="button secondary" onClick={downloadResume}><Download size={17} /> Download Resume</button>
                <a className="button secondary social-link" href="https://www.linkedin.com/in/aishu1601" target="_blank" rel="noreferrer"><ExternalLink size={16} /> LinkedIn</a>
                <a className="button secondary social-link" href="https://github.com/AISH-PROJ-hub" target="_blank" rel="noreferrer"><ExternalLink size={16} /> GitHub</a>
              </div>
            </div>
            <div className="portrait-wrap" aria-label="Aishwarya R S profile placeholder">
              <div className="portrait-ring"></div>
              <div className="portrait">
                <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Aishwarya R S" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
                <div className="portrait-placeholder"><span>AR</span><small>Profile photo</small></div>
              </div>
              <div className="folio">Engineering Portfolio · 2026</div>
            </div>
          </div>
        </section>

        <section className="highlights section" aria-label="Portfolio highlights">
          {[['07','Projects'],['06','Industry experiences'],['9.19','CGPA / 10.0'],['02','Publications']].map(([value,label], index) => (
            <article className="highlight-card reveal" key={label} style={{ '--delay': `${index * 90}ms` }}>
              <strong>{value}</strong><span>{label}</span>
            </article>
          ))}
        </section>

        <section className="section profile-section" id="about" aria-labelledby="profile-heading">
          <div className="manuscript reveal">
            <div className="section-kicker"><BookOpen size={16} /> Professional Profile</div>
            <h2 id="profile-heading">About</h2>
            <p>A motivated Electronics and Communication Engineering student with a strong interest in Embedded Systems, IoT, Artificial Intelligence, Data Analytics, and VLSI. Experienced in developing hardware-software integrated projects, sensor-based monitoring systems, and AI-powered applications. Passionate about solving real-world problems through innovative engineering, research, and continuous learning.</p>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading reveal">
            <div><p className="section-kicker">Selected Work</p><h2 id="projects-heading">Projects</h2></div>
            <div className="carousel-controls">
              <button onClick={() => scrollProjects(-1)} aria-label="Previous projects"><ArrowLeft /></button>
              <button onClick={() => scrollProjects(1)} aria-label="Next projects"><ArrowRight /></button>
            </div>
          </div>
          <div className="project-carousel" ref={projectRef}>
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <button className="project-open" onClick={() => openProject(project)} aria-label={`View details for ${project.title}`}>
                  <div className={`project-art art-${index % 7}`}><span>{String(index + 1).padStart(2,'0')}</span><Cpu /></div>
                  <div className="project-content">
                    <div className="card-meta"><span>{project.category}</span><span>{project.status}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.subtitle}</p>
                    <div className="tag-row">{project.technologies.slice(0,3).map(tag => <span key={tag}>{tag}</span>)}</div>
                    <span className="details-link">View Details <ChevronRight size={16} /></span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Internships & Industry</p><h2 id="experience-heading">Experience</h2></div></div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item reveal" key={`${item.company}-${item.period}`}>
                <div className="timeline-marker"><BriefcaseBusiness /></div>
                <div className="timeline-card">
                  <div className="timeline-top"><div><p>{item.company}</p><h3>{item.role}</h3></div><time><CalendarDays size={15} /> {item.period}</time></div>
                  {item.project && <span className="project-name">Project: {item.project}</span>}
                  <p>{item.text}</p>
                  <div className="tag-row">{item.tech.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Capabilities</p><h2 id="skills-heading">Technical Skills</h2></div></div>
          <div className="skill-grid">
            {skillGroups.map(([name,, skills]) => (
              <article className="skill-card reveal" key={name}>
                <h3>{name}</h3>
                <div className="tag-row">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section reveal" id="education" aria-labelledby="education-heading">
          <div>
            <p className="section-kicker">Academic Foundation</p><h2 id="education-heading">Education</h2>
            <div className="education-list">
              <article><div className="education-icon"><GraduationCap /></div><div><time>2023 – 2027</time><h3>B.E. Electronics & Communication Engineering</h3><p>Er. Perumal Manimekalai College of Engineering, Hosur</p><strong>CGPA: 9.19 / 10.0</strong></div></article>
              <article><div className="education-icon"><BookOpen /></div><div><time>2021 – 2023</time><h3>Higher Secondary</h3><p>Maharishi Vidya Mandir, Hosur · CBSE</p><strong>76%</strong></div></article>
            </div>
          </div>
          <aside className="languages">
            <p className="section-kicker">Languages</p><h2>Communication</h2>
            {[['Tamil','Native'],['English','Fluent'],['Hindi','Proficient'],['Malayalam','Conversational']].map(([language,level]) => <div key={language}><span>{language}</span><em>{level}</em></div>)}
          </aside>
        </section>

        <section className="section" id="achievements" aria-labelledby="achievements-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Recognition</p><h2 id="achievements-heading">Achievements</h2></div></div>
          <div className="achievement-grid">
            {achievements.map(([prize,title,place]) => (
              <article className="reveal" key={title}><div className="award-icon"><Trophy /></div><span>{prize}</span><h3>{title}</h3><p>{place}</p></article>
            ))}
          </div>
        </section>

        <section className="section publications" id="publications" aria-labelledby="publications-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Research & Writing</p><h2 id="publications-heading">Publications</h2></div></div>
          <div className="publication-grid">
            <article className="reveal"><span className="publication-type">Book Chapter</span><h3>Role of Probability and Statistics in Sports Analytics</h3><p>Engineering the Future – The Vital Role of Science</p><dl><div><dt>Published</dt><dd>May 2024</dd></div><div><dt>ISBN</dt><dd>978-93-340-5353-1</dd></div></dl><p>Presented at Sai Taranga 2K24 National Level Conference, SAIRAM College, Bangalore</p></article>
            <article className="reveal"><span className="publication-type">Research Publication</span><h3>Road Accident Detection and Surveillance Techniques</h3><p>KRONIKA Journal · Volume 26 · Issue 11 · 2026</p><div className="authors">Vidhya S. · Aishwarya R. S. · Deva Dharshini K. · Dharani C.</div></article>
          </div>
        </section>

        <section className="section" id="certifications" aria-labelledby="certifications-heading">
          <div className="section-heading"><div><p className="section-kicker">Learning Record</p><h2 id="certifications-heading">Certifications</h2></div></div>
          <div className="cert-grid">
            {certifications.map(([issuer,name,date], index) => <article className="reveal" key={name} style={{ '--delay': `${(index % 3) * 70}ms` }}><Award /><div><span>{issuer}</span><h3>{name}</h3><time>{date}</time></div></article>)}
          </div>
        </section>

        <section className="section split-section" id="leadership" aria-labelledby="leadership-heading">
          <div>
            <p className="section-kicker">Community</p><h2 id="leadership-heading">Leadership & Activities</h2>
            <div className="activity-grid">
              <article className="reveal"><span>2026 · Google</span><h3>Google Student Ambassador</h3></article>
              <article className="reveal"><span>December 2023</span><h3>Secretary – LEAD Club</h3><p>Supported student engagement and English-speaking practice through leadership and communication activities.</p></article>
              <article className="reveal"><span>September 2025 · IIT Bombay</span><h3>National Entrepreneurship Challenge</h3><p>Team Member</p></article>
              <article className="reveal"><span>Innovation Initiatives</span><h3>TN-IMPACT & TN-WISE</h3><p>Participation in national innovation and women-in-technology initiatives.</p></article>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div className="contact-inner reveal">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-heading">Contact</h2>
            <p>Let’s build something meaningful. Open to internships, engineering opportunities, and academic collaborations.</p>
            <div className="contact-actions">
              <a className="button primary" href="mailto:aishu50116@gmail.com"><Mail size={17} /> Contact Me</a>
              <a className="button secondary" href="https://www.linkedin.com/in/aishu1601" target="_blank" rel="noreferrer"><ExternalLink size={17} /> LinkedIn</a>
              <a className="button secondary" href="https://github.com/AISH-PROJ-hub" target="_blank" rel="noreferrer"><ExternalLink size={17} /> GitHub</a>
              <button className="button secondary" onClick={downloadResume}><Download size={17} /> Download Resume</button>
            </div>
            <div className="contact-meta"><a href="mailto:aishu50116@gmail.com">aishu50116@gmail.com</a><span>Hosur, Tamil Nadu</span></div>
          </div>
        </section>
      </main>

      <footer><p>© 2026 Aishwarya R S</p><a href="#top">Back to top <ArrowRight size={14} /></a></footer>

      {selectedProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeProject() }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" ref={modalCloseRef} onClick={closeProject} aria-label="Close project details"><X /></button>
            <p className="section-kicker">{selectedProject.category}</p>
            <h2 id="modal-title">{selectedProject.title}</h2>
            <p className="modal-status">{selectedProject.status}</p>
            <div className="modal-grid">
              <div><h3>Overview</h3><p>{selectedProject.description}</p><h3>Problem Statement</h3><p>{selectedProject.problem}</p></div>
              <div><h3>Key Features</h3><ul>{selectedProject.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
              <div><h3>Aishwarya’s Contribution</h3><ul>{selectedProject.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>Technologies</h3><div className="tag-row">{selectedProject.technologies.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
