import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowRight, Award, BookOpen, BrainCircuit, BriefcaseBusiness, CircuitBoard, Code, Cpu,
  ChevronRight, Download, ExternalLink, GraduationCap,
  FolderKanban, Home, Lightbulb, Mail, Menu, Phone, Trophy, UserRound, Users, Wifi, Wrench, X, CalendarDays,
} from 'lucide-react'
import './App.css'

function GitHubMark({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.85 10.91.57.1.78-.25.78-.55v-2.1c-3.19.69-3.86-1.36-3.86-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.07 11.07 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.04.78 2.1v3.11c0 .3.21.65.79.54A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const githubProfileUrl = 'https://github.com/AISH-PROJ-hub'

const projects = [
  { title: 'ORVEXA', subtitle: 'Accident Detection & Evidence Management', category: 'AI / Computer Vision', status: 'Final Year Project – Ongoing', description: 'A system designed to detect road accidents, identify vehicles, and manage digital evidence using computer vision and AI technologies.', technologies: ['Python','YOLOv8','OpenCV','ANPR / OCR','FastAPI','PostgreSQL'], features: ['Accident detection','Vehicle identification','Automated evidence management','ANPR verification'], contribution: ['System design','Accident detection','Vehicle identification','ANPR integration','Verification','Evidence management'], problem: 'Road accident evidence is often fragmented and difficult to verify quickly.', githubUrl: githubProfileUrl },
  { title: 'METROFLOW', subtitle: 'Metro Analytics & Crowd Management', category: 'Data Analytics', status: 'Completed', description: 'A data analytics project focused on understanding metro passenger trends and supporting improved scheduling and crowd management.', technologies: ['Python','Pandas','NumPy','Matplotlib','VS Code','Git','GitHub'], features: ['Passenger trend analysis','Scheduling insights','Exploratory visualization','Crowd management support'], contribution: ['Data collection','Data preprocessing','Exploratory data analysis','Data visualization','Documentation','Backend planning'], problem: 'Metro operators need clearer passenger trend insights for scheduling and crowd planning.', githubUrl: githubProfileUrl },
  { title: 'AI Medical Detection', subtitle: 'Brain Tumor & Fracture Detection', category: 'Deep Learning', status: 'Completed', description: 'A CNN-based medical image classification project designed to identify tumor and fracture-related patterns in medical images.', technologies: ['Python','TensorFlow','Keras','OpenCV','NumPy','Matplotlib'], features: ['Medical image preprocessing','CNN classification','Model evaluation','Result visualization'], contribution: ['Dataset preparation','Image preprocessing','Model training','Evaluation and visualization'], problem: 'Medical image screening can benefit from a consistent, automated pattern recognition assistant.', githubUrl: githubProfileUrl },
  { title: 'AquaVolt', subtitle: 'Water & Energy Monitoring', category: 'IoT / Embedded', status: 'Completed', description: 'An IoT-based water and energy monitoring system using embedded hardware and sensors for resource-use insights.', technologies: ['ESP32','Arduino','Embedded C','IoT Sensors','Blynk','ThingSpeak'], features: ['Water monitoring','Energy monitoring','Sensor data collection','IoT dashboard','AI-assisted recommendations'], contribution: ['System integration','Sensor interfacing','Dashboard planning','Data monitoring'], problem: 'Resource consumption is difficult to monitor without continuous sensor-based measurement.', githubUrl: githubProfileUrl },
  { title: 'RFID Security System', subtitle: 'Anti-Theft Monitoring', category: 'Embedded Security', status: 'Completed', description: 'An Arduino-based security system using RFID authentication and ultrasonic sensing with radar-style monitoring.', technologies: ['Arduino Uno','RFID','Ultrasonic Sensor','Processing IDE'], features: ['RFID authentication','Object detection','Security monitoring','Radar visualization'], contribution: ['Hardware integration','Authentication logic','Sensor monitoring','Visualization'], problem: 'Small-scale secured spaces need simple, low-cost authentication and object detection.', githubUrl: githubProfileUrl },
  { title: 'Smart Agriculture', subtitle: 'Environmental Monitoring', category: 'IoT / Sensors', status: 'Completed', description: 'An IoT-based agriculture system that collects environmental and soil-related data for monitoring.', technologies: ['ESP32','NPK Sensor','Rain Sensor','DHT11'], features: ['Soil nutrient sensing','Rain detection','Temperature and humidity monitoring','Environmental data collection'], contribution: ['Sensor selection','Data acquisition','Hardware integration','Monitoring design'], problem: 'Agricultural decisions benefit from continuous environmental and soil measurements.', githubUrl: githubProfileUrl },
  { title: 'IoT Home Automation', subtitle: 'Proteus Simulation Prototype', category: 'Embedded Systems', status: 'Completed', description: 'A home automation prototype designed and simulated with embedded systems and circuit simulation tools.', technologies: ['Arduino Uno','Embedded C','Proteus'], features: ['Device control','Circuit simulation','Embedded control logic','Automation prototype'], contribution: ['Circuit design','Embedded programming','Simulation','Testing'], problem: 'A reliable virtual prototype helps validate home automation circuits before hardware deployment.', githubUrl: githubProfileUrl },
]

function ProjectIllustration({ index }) {
  const svgProps = {
    viewBox: '0 0 160 120',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
  }

  if (index === 0) {
    return <svg {...svgProps}>
      <path d="M18 98h124M33 84V70l12-5 12-22h47l15 22 10 5v14" />
      <path d="m60 65 7-14h28l9 14M42 70h78v20H42zM51 88v5m60-5v5" />
      <circle cx="57" cy="82" r="5" /><circle cx="105" cy="82" r="5" />
      <path d="M72 29V17h16v12M80 8v9M66 22h6m16 0h6M29 36v-9h9m84 0h9v9" strokeOpacity=".7" />
      <path d="M25 42h18m74 0h18" strokeDasharray="3 5" />
    </svg>
  }

  if (index === 1) {
    return <svg {...svgProps}>
      <path d="M54 23h52a9 9 0 0 1 9 9v54a9 9 0 0 1-9 9H54a9 9 0 0 1-9-9V32a9 9 0 0 1 9-9Z" />
      <path d="M45 68h70M55 31h50v26H55zM59 78h8m26 0h8M56 96v7m48-7v7" />
      <path d="M21 91V67h10v24m7 0V52h10m73 39V61h10v30m7 0V44h10" strokeOpacity=".68" />
      <path d="m21 48 18-9 18 8 19-17 20 9 17-11" />
      <circle cx="39" cy="39" r="2" /><circle cx="76" cy="30" r="2" /><circle cx="96" cy="39" r="2" /><circle cx="113" cy="28" r="2" />
    </svg>
  }

  if (index === 2) {
    return <svg {...svgProps}>
      <path d="M77 26c-13-10-29-2-29 12-12 5-13 22-4 29-8 12 0 27 13 27 4 13 19 16 28 7 11 8 25 3 27-9 14-4 17-20 8-29 8-13-1-28-14-29-5-13-21-16-29-8Z" />
      <path d="M79 25v70m-18-53c9 0 12 7 12 14m-21 2c8-3 15 1 17 8m-8 20c6-1 10-5 12-11m25-31c-8 0-12 7-12 14m21 2c-8-3-15 1-17 8m8 20c-6-1-10-5-12-11" />
      <path d="M119 23h17v17m-95 0V23h17m61 73h17V79M41 79v17h17" strokeOpacity=".7" />
      <path d="M125 49v14m-7-7h14" strokeWidth="3" />
    </svg>
  }

  if (index === 3) {
    return <svg {...svgProps}>
      <path d="M80 15C71 31 52 50 52 69a28 28 0 0 0 56 0c0-19-19-38-28-54Z" />
      <path d="m84 47-13 20h12l-7 19 20-26H84l7-13Z" />
      <path d="M25 91c9-6 18-6 27 0s18 6 27 0 18-6 27 0 18 6 29 0M37 103c8-5 16-5 24 0m38 0c8-5 16-5 24 0" />
      <circle cx="39" cy="40" r="4" /><circle cx="122" cy="36" r="4" />
      <path d="M39 44v13m-5-8h10m78-9v13m-5-8h10" strokeOpacity=".72" />
    </svg>
  }

  if (index === 4) {
    return <svg {...svgProps}>
      <path d="M80 15 119 30v28c0 23-16 38-39 49C57 96 41 81 41 58V30l39-15Z" />
      <rect x="65" y="52" width="30" height="25" rx="4" />
      <path d="M72 52v-7a8 8 0 0 1 16 0v7m-8 10v7m-43-36c-9 8-9 20 0 28m-8-36c-15 13-15 32 0 45m78-37c9 8 9 20 0 28m8-36c15 13 15 32 0 45" />
      <circle cx="80" cy="68" r="2" fill="currentColor" />
    </svg>
  }

  if (index === 5) {
    return <svg {...svgProps}>
      <path d="M80 100V53m0 22C66 75 55 66 52 52c15-1 26 6 28 23Zm0-13c2-17 15-27 31-25-3 15-14 25-31 25Z" />
      <path d="M80 54c-8-15-3-29 10-39 10 13 8 27-10 39Zm-31 53h62m-54-9h46m-37-9h28" />
      <path d="M31 35c8-8 18-8 26 0m46 4c7-8 17-8 25 0" strokeOpacity=".7" />
      <circle cx="42" cy="28" r="2" fill="currentColor" /><circle cx="118" cy="27" r="2" fill="currentColor" />
    </svg>
  }

  return <svg {...svgProps}>
    <path d="m29 55 51-39 51 39v50H29V55Z" />
    <path d="M68 105V74h24v31M43 63h17v16H43zM100 63h17v16h-17z" />
    <path d="M80 16V7m-8 9h16M15 68H7v-9m138 9h8v-9M15 88H7v9m138-9h8v9" />
    <circle cx="80" cy="59" r="7" />
    <path d="M80 52V36m-7 23H52m35 0h21" strokeDasharray="3 4" />
    <circle cx="52" cy="59" r="2" fill="currentColor" /><circle cx="108" cy="59" r="2" fill="currentColor" />
  </svg>
}

const projectAwards = {
  AquaVolt: [
    { prize: '1ST PRIZE', event: 'PAPER PRESENTATION', venue: "REVIVA'26, GCE Bargur", tier: 'gold' },
    { prize: '3RD PRIZE', event: 'PROJECT EXHIBITION', venue: "REVIVA'26, GCE Bargur", tier: 'bronze' },
  ],
  'AI Medical Detection': [
    { prize: '1ST PRIZE', event: 'VELONIX 2K25, PMC Tech', tier: 'gold' },
    { prize: '2ND PRIZE', event: 'PRAGYA2K25, RPSIT Salem', tier: 'silver' },
  ],
  'Smart Agriculture': [
    { prize: '2ND PRIZE', event: 'AGRI 4.0 · NCRPAIDST 2K24, PMC Tech', tier: 'silver' },
  ],
}

function ProjectAwardBadges({ projectTitle }) {
  const awardsForProject = projectAwards[projectTitle]
  if (!awardsForProject) return null

  return (
    <div className="project-awards" aria-label="Project awards">
      {awardsForProject.map((award) => (
        <div className={`project-award project-award-${award.tier}`} key={`${award.prize}-${award.event}`}>
          <Trophy size={15} aria-hidden="true" />
          <span><strong>{award.prize}</strong><small>{award.event}{award.venue && ` · ${award.venue}`}</small></span>
        </div>
      ))}
    </div>
  )
}

const experience = [
  { role: 'Data Analytics Intern', company: 'Infosys Springboard', period: 'July – September 2026', project: 'METROFLOW', text: 'Worked on metro data analysis, passenger trends, scheduling insights, and crowd management using Python-based data analytics.', tech: ['Python','Pandas','Visualization'] },
  { role: 'Industrial Intern', company: 'Enercon Asia Pacific Systems, Hosur', period: 'June – July 2026', text: 'Gained industrial exposure to quality inspection, assembly processes, corona/plasma treaters, transformers, and industrial sensors.', tech: ['Quality Inspection','Sensors','Industrial Systems'] },
  { role: 'IoT Intern – Virtual', company: 'ISM University of Skills', period: 'April – May 2026', text: 'Worked on IoT concepts and a Proteus-based home automation project.', tech: ['IoT','Proteus','Arduino'] },
  { role: 'Industrial Trainee', company: 'Titan Watches, Hosur', period: '2025', text: 'Gained exposure to case manufacturing, quality control, assembly processes, and production operations.', tech: ['Manufacturing','Quality Control','Assembly'] },
  { role: 'VLSI Intern – Virtual', company: 'Inspire AI', period: 'June – July 2025', text: 'Learned RTL design concepts, VLSI design flow, synthesis, verification, and EDA tools.', tech: ['RTL','VLSI','EDA'] },
  { role: 'Electronics Intern', company: 'SRM Power Electronics, Hosur', period: 'January 2025', text: 'Gained practical exposure to PCB inspection, circuit testing, fault analysis, and troubleshooting.', tech: ['PCB','Circuit Testing','Troubleshooting'] },
]

const skillGroups = [
  { name: 'Programming', description: 'Software foundations for embedded and data-driven projects.', Icon: Code, skills: ['Python','Embedded C','C','C++'] },
  { name: 'Embedded Systems', description: 'Microcontrollers, communication buses, and sensor integration.', Icon: Cpu, skills: ['ESP32','Arduino','Basic AVR','UART','I2C','SPI','MQTT','Sensor Interfacing','Data Acquisition'] },
  { name: 'AI & Data Analytics', description: 'Machine-learning frameworks and practical data analysis.', Icon: BrainCircuit, skills: ['TensorFlow','Keras','OpenCV','Pandas','NumPy','Matplotlib'] },
  { name: 'IoT', description: 'Connected devices, platforms, and remote monitoring.', Icon: Wifi, skills: ['ThingSpeak','Blynk','IoT Monitoring','Sensor Integration'] },
  { name: 'Tools', description: 'Engineering design, development, and version-control tools.', Icon: Wrench, skills: ['MATLAB','Proteus','VS Code','Git','GitHub'] },
  { name: 'Hardware & Engineering', description: 'Hands-on inspection, circuit testing, and troubleshooting.', Icon: CircuitBoard, skills: ['Hardware Debugging','PCB Inspection','Circuit Testing','Troubleshooting'] },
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
  const [activeSection, setActiveSection] = useState('top')
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const modalCloseRef = useRef(null)
  const lastFocusedRef = useRef(null)
  const activeProject = projects[activeProjectIndex]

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

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      const activeEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => Math.abs(first.boundingClientRect.top - window.innerHeight * 0.3) - Math.abs(second.boundingClientRect.top - window.innerHeight * 0.3))[0]

      if (activeEntry) setActiveSection(activeEntry.target.id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 })

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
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

  const nav = [
    ['Home','top',Home], ['About','about',UserRound], ['Projects','projects',FolderKanban],
    ['Experience','experience',BriefcaseBusiness], ['Technical Skills','skills',Cpu],
    ['Education','education',GraduationCap], ['Achievements','achievements',Trophy],
    ['Publications','publications',BookOpen], ['Certifications','certifications',Award],
    ['Leadership & Activities','leadership',Users], ['Contact','contact',Mail],
  ]

  return (
    <>
      <div className="page-opening" aria-hidden="true">
        <div className="opening-panel opening-panel-left" />
        <div className="opening-panel opening-panel-right" />
        <span className="opening-seam" />
        <span className="opening-mark">AR</span>
      </div>
      <header className="nav-shell">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Aishwarya portfolio home">
            <span className="brand-mark">AR</span>
            <span>Aishwarya R S</span>
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {nav.map(([label, id, Icon]) => (
              <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={() => { setMenuOpen(false); setActiveSection(id) }}>
                <Icon size={16} aria-hidden="true" /><span>{label}</span>
              </a>
            ))}
            <button className="nav-resume" aria-label="Download Resume" onClick={() => { setMenuOpen(false); downloadResume() }}><Download size={15} aria-hidden="true" /><span>Download Resume</span></button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <h2 className="sr-only">Home</h2>
          <svg className="lab-overlay" viewBox="0 0 1600 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <defs>
              <radialGradient id="holo-glow">
                <stop offset="0" stopColor="#54dff7" stopOpacity=".2" />
                <stop offset="1" stopColor="#54dff7" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="1195" cy="365" r="310" fill="url(#holo-glow)" />
            <g className="holo-rings" fill="none" stroke="#61ddf3">
              <circle cx="1195" cy="365" r="210" strokeOpacity=".32" />
              <circle cx="1195" cy="365" r="176" strokeOpacity=".2" strokeDasharray="3 11" />
              <ellipse cx="1195" cy="365" rx="245" ry="92" strokeOpacity=".62" transform="rotate(-24 1195 365)" />
              <ellipse cx="1195" cy="365" rx="245" ry="92" strokeOpacity=".3" transform="rotate(58 1195 365)" />
              <path d="M1195 98v44m0 447v44m-267-268h44m447 0h44M1006 176l31 31m316 316 31 31m0-378-31 31m-316 316-31 31" strokeOpacity=".48" />
              <path d="M1095 365h200m-100-100v200" strokeOpacity=".24" />
            </g>
            <g className="holo-readouts" fill="none" stroke="#61ddf3" strokeWidth="1">
              <path d="M841 257h137l34 34m285-125h134v70m-132 365h190v-64M901 525h121l36 36" />
              <rect x="796" y="221" width="72" height="46" rx="3" />
              <rect x="1391" y="139" width="98" height="55" rx="3" />
              <rect x="1440" y="526" width="106" height="52" rx="3" />
              <path d="M807 235h43m-43 9h31m-31 9h36m563-97h63m-63 9h43m-43 9h54m-40 378h70m-70 9h51m-51 9h60" />
            </g>
            <g className="holo-points" fill="#a5f2ff">
              <circle cx="1030" cy="285" r="4" /><circle cx="1361" cy="242" r="3" />
              <circle cx="1274" cy="525" r="4" /><circle cx="1044" cy="477" r="2.5" />
            </g>
          </svg>
          <div className="dust" aria-hidden="true">{[...Array(18)].map((_, i) => <i key={i} style={{ '--i': i, '--left': `${5 + i * 5}%`, '--top': `${8 + (i * 37) % 76}%` }} />)}</div>
          <div className="hero-circuit" aria-hidden="true" />
          <div className="hero-console" aria-label="Engineering portfolio status labels">
            <span className="console-identity"><span className="console-mark">AR</span><span>ENGINEERING PORTFOLIO</span></span>
            <span className="console-status"><i aria-hidden="true" /> SYSTEM STATUS <b>PORTFOLIO</b></span>
            <span className="console-projects">LIVE PROJECTS <b>{String(projects.length).padStart(2, '0')}</b></span>
          </div>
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
            <div className="portrait-wrap">
              <div className="portrait-ring"></div>
              <div className="portrait">
                <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Portrait of Aishwarya R S" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} />
                <div className="portrait-placeholder"><span>AR</span><small>Profile photo</small></div>
              </div>
              <div className="portrait-highlights" role="group" aria-label="Portfolio highlights">
                <div className="portrait-highlight">
                  <FolderKanban size={16} aria-hidden="true" />
                  <span><strong>{String(projects.length).padStart(2, '0')}</strong><small>Projects</small></span>
                </div>
                <div className="portrait-highlight">
                  <Cpu size={16} aria-hidden="true" />
                  <span><strong>{String(skillGroups.length).padStart(2, '0')}</strong><small>Technical Skills</small></span>
                </div>
                <div className="portrait-highlight">
                  <Trophy size={16} aria-hidden="true" />
                  <span><strong>{String(achievements.length).padStart(2, '0')}</strong><small>Achievements</small></span>
                </div>
              </div>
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
          <div className="section-heading reveal"><div><p className="section-kicker">Professional Profile</p><h2 id="profile-heading">About</h2></div></div>
          <div className="manuscript reveal">
            <p>A motivated Electronics and Communication Engineering student with a strong interest in Embedded Systems, IoT, Artificial Intelligence, Data Analytics, and VLSI. Experienced in developing hardware-software integrated projects, sensor-based monitoring systems, and AI-powered applications. Passionate about solving real-world problems through innovative engineering, research, and continuous learning.</p>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Selected Work</p><h2 id="projects-heading">Projects</h2></div></div>
          <div className="project-explorer">
            <div className="project-picker" role="group" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  className="project-picker-item reveal"
                  type="button"
                  key={project.title}
                  style={{ '--delay': `${index * 55}ms` }}
                  aria-pressed={activeProjectIndex === index}
                  onClick={() => setActiveProjectIndex(index)}
                >
                  <span className="project-picker-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-picker-copy">
                    <strong>{project.title}</strong>
                    <small>{project.category}</small>
                    {projectAwards[project.title] && <span className="project-picker-award"><Trophy size={11} aria-hidden="true" /> {projectAwards[project.title].length} AWARDS</span>}
                  </span>
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              ))}
            </div>
            <article className="project-showcase reveal" aria-live="polite">
              <div className={`project-art art-${activeProjectIndex}`}>
                <span>{String(activeProjectIndex + 1).padStart(2, '0')}</span>
                <ProjectIllustration index={activeProjectIndex} />
              </div>
              <div className="project-showcase-content">
                <div className="card-meta"><span>{activeProject.category}</span><span>{activeProject.status}</span></div>
                <p className="project-showcase-code">PROJECT / {String(activeProjectIndex + 1).padStart(2, '0')}</p>
                <h3>{activeProject.title}</h3>
                <ProjectAwardBadges projectTitle={activeProject.title} />
                <p className="project-showcase-subtitle">{activeProject.subtitle}</p>
                <p className="project-showcase-description">{activeProject.description}</p>
                <div className="tag-row">{activeProject.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="project-actions">
                  <button className="details-link" type="button" onClick={() => openProject(activeProject)}>
                    View Details <ChevronRight size={16} aria-hidden="true" />
                  </button>
                  {activeProject.githubUrl && (
                    <a className="button source-link" href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer">
                      <GitHubMark /> GitHub Profile
                    </a>
                  )}
                </div>
              </div>
            </article>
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
          <div className="skills-console">
            <div className="skills-dashboard">
              {skillGroups.map(({ name, description, Icon, skills }, index) => (
                <article className="skill-card reveal" key={name}>
                  <div className="skill-card-heading">
                    <span className="skill-card-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="skill-card-icon"><Icon size={20} aria-hidden="true" /></span>
                    <span className="skill-card-count">{String(skills.length).padStart(2, '0')} SKILLS</span>
                  </div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="skill-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal" id="education" aria-labelledby="education-heading">
          <div className="section-heading">
            <div><p className="section-kicker">Academic Foundation</p><h2 id="education-heading">Education</h2></div>
          </div>
          <div className="education-list">
            <article><div className="education-icon"><GraduationCap /></div><div><time>2023 – 2027</time><h3>B.E. Electronics & Communication Engineering</h3><p>Er. Perumal Manimekalai College of Engineering, Hosur</p><strong>CGPA: 9.19 / 10.0</strong></div></article>
            <article><div className="education-icon"><BookOpen /></div><div><time>2021 – 2023</time><h3>Higher Secondary</h3><p>Maharishi Vidya Mandir, Hosur · CBSE</p><strong>76%</strong></div></article>
          </div>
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

        <section className="section" id="leadership" aria-labelledby="leadership-heading">
          <div className="section-heading reveal"><div><p className="section-kicker">Community</p><h2 id="leadership-heading">Leadership & Activities</h2></div></div>
          <div className="activity-grid">
            <article className="activity-card activity-card-featured reveal">
              <div className="activity-card-top"><span className="activity-icon"><Award size={19} aria-hidden="true" /></span><span className="activity-category">AMBASSADORSHIP</span></div>
              <h3>Google Student Ambassador</h3><p className="activity-organization">Google · 2026</p>
            </article>
            <article className="activity-card activity-card-featured reveal">
              <div className="activity-card-top"><span className="activity-icon"><Users size={19} aria-hidden="true" /></span><span className="activity-category">STUDENT LEADERSHIP</span></div>
              <h3>Secretary – LEAD Club</h3><p className="activity-organization">December 2023</p>
              <p>Supported student engagement and English-speaking practice through leadership and communication activities.</p>
            </article>
            <article className="activity-card reveal">
              <div className="activity-card-top"><span className="activity-icon"><Lightbulb size={19} aria-hidden="true" /></span><span className="activity-category">ENTREPRENEURSHIP</span></div>
              <h3>National Entrepreneurship Challenge</h3><p className="activity-organization">IIT Bombay · September 2025</p><p>Team Member</p>
            </article>
            <article className="activity-card reveal">
              <div className="activity-card-top"><span className="activity-icon"><CircuitBoard size={19} aria-hidden="true" /></span><span className="activity-category">INNOVATION INITIATIVES</span></div>
              <h3>TN-IMPACT & TN-WISE</h3><p>Participation in national innovation and women-in-technology initiatives.</p>
            </article>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div className="contact-inner reveal">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-heading">Contact</h2>
            <p>Let’s build something meaningful. Open to internships, engineering opportunities, and academic collaborations.</p>
            <div className="contact-actions">
              <a className="button primary contact-email" href="mailto:aishu50116@gmail.com"><Mail size={17} /> EMAIL</a>
              <a className="button secondary contact-phone" href="tel:+917904962244"><Phone size={17} /> CONTACT</a>
              <a className="button secondary" href="https://www.linkedin.com/in/aishu1601" target="_blank" rel="noreferrer"><ExternalLink size={17} /> LinkedIn</a>
              <a className="button secondary" href="https://github.com/AISH-PROJ-hub" target="_blank" rel="noreferrer"><ExternalLink size={17} /> GitHub</a>
              <button className="button secondary" onClick={downloadResume}><Download size={17} /> Download Resume</button>
            </div>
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
            {selectedProject.githubUrl && (
              <div className="project-modal-actions">
                <a className="button source-link" href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GitHubMark /> GitHub Profile
                </a>
              </div>
            )}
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
