import { useState } from 'react'
import logo from '../../images/logo.png'
import SubmissionModal from '../../components/SubmissionModal/SubmissionModal.jsx'
import styles from './HomePage.module.css'

const disciplines = [
  'Ciencias naturales y ambiente',
  'Tecnología e innovación',
  'Salud y bienestar',
  'Educación y sociedad',
]

const resources = [
  { title: 'Directrices para autores', text: 'Formato, estructura y requisitos para preparar un manuscrito.' },
  { title: 'Evaluación por pares', text: 'Conoce las etapas y criterios de nuestro proceso editorial.' },
  { title: 'Ética de publicación', text: 'Principios de integridad, transparencia y buenas prácticas.' },
]

function HomePage({ onAdmin }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className={styles.page}>
      <div className={styles.utilityBar}>
        <div>
          <span>Revista científica de Ecuador</span>
          <nav aria-label="Enlaces de usuario">
            <a href="#acerca">Acerca de la revista</a>
            <a href="#contacto">Contacto</a>
            <button type="button">ES <span>⌄</span></button>
            <button type="button" onClick={onAdmin}>Administración</button>
          </nav>
        </div>
      </div>

      <header className={styles.header}>
        <a className={styles.brand} href="#inicio" aria-label="Horizontes de Investigación, Ciencia e Innovación - Inicio">
          <img src={logo} alt="Logo de Horizontes de Investigación, Ciencia e Innovación" />
          <span>
            <strong>Horizontes de Investigación,<br />Ciencia e Innovación</strong>
            <small>Revista científica ecuatoriana</small>
          </span>
        </a>
        <div className={styles.headerMeta}>
          <span>Publicación científica</span>
          <strong>Acceso abierto</strong>
        </div>
      </header>

      <div className={styles.navBar}>
        <div>
          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className={styles.menuIcon} aria-hidden="true"><i /><i /><i /></span>
            Menú
          </button>
          <nav
            id="main-navigation"
            className={`${styles.mainNav} ${isMenuOpen ? styles.mainNavOpen : ''}`}
            aria-label="Navegación principal"
          >
            <a href="#inicio" onClick={closeMenu}>Inicio</a>
            <a href="#publicaciones" onClick={closeMenu}>Edición actual</a>
            <a href="#archivo" onClick={closeMenu}>Archivo</a>
            <a href="#acerca" onClick={closeMenu}>La revista</a>
            <a href="#autores" onClick={closeMenu}>Para autores</a>
          </nav>
          <button className={styles.submitLink} type="button" onClick={() => { closeMenu(); setIsSubmissionOpen(true) }}>Enviar manuscrito <span>↗</span></button>
        </div>
      </div>

      <main id="inicio">
        <section className={styles.searchHero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>Conocimiento abierto desde Ecuador</p>
            <h1>Ciencia que amplía<br />nuestros horizontes.</h1>
            <p className={styles.heroCopy}>
              Un espacio editorial para descubrir, compartir y preservar investigación
              científica con impacto en Ecuador, Latinoamérica y el mundo.
            </p>
            <form className={styles.searchBox} onSubmit={(event) => event.preventDefault()}>
              <label className="srOnly" htmlFor="journal-search">Buscar en la revista</label>
              <span aria-hidden="true">⌕</span>
              <input id="journal-search" type="search" placeholder="Buscar artículos, autores, temas o palabras clave" />
              <button type="submit">Buscar</button>
            </form>
            <div className={styles.quickLinks}>
              <span>Explorar por:</span>
              {disciplines.map((item) => <a href="#publicaciones" key={item}>{item}</a>)}
            </div>
          </div>
          <div className={styles.landscape} aria-hidden="true">
            <div className={styles.sun} />
            <div className={styles.mountainBack} />
            <div className={styles.mountainFront} />
            <div className={styles.leaf}>⌁</div>
          </div>
        </section>

        <section className={styles.journalIntro} id="acerca">
          <div className={styles.introText}>
            <p className={styles.sectionLabel}>Sobre la revista</p>
            <h2>Una revista para la ciencia que transforma territorios.</h2>
            <p>
              Horizontes de Investigación, Ciencia e Innovación promueve la circulación libre del conocimiento y el diálogo entre
              investigadores, profesionales y comunidades. Publicamos trabajos originales
              con rigor científico, pertinencia social y responsabilidad ambiental.
            </p>
            <a className={styles.arrowLink} href="#autores">Conocer enfoque y alcance <span>→</span></a>
          </div>
          <div className={styles.principles}>
            <div><strong>01</strong><span>Acceso abierto al conocimiento</span></div>
            <div><strong>02</strong><span>Evaluación académica por pares</span></div>
            <div><strong>03</strong><span>Alcance nacional e internacional</span></div>
            <div><strong>04</strong><span>Compromiso ético y ambiental</span></div>
          </div>
        </section>

        <section className={styles.currentIssue} id="publicaciones">
          <div className={styles.sectionTop}>
            <div>
              <p className={styles.sectionLabel}>Publicaciones</p>
              <h2>Edición actual</h2>
            </div>
            <a className={styles.arrowLink} href="#archivo">Ver archivo completo <span>→</span></a>
          </div>
          <div className={styles.issueLayout}>
            <article className={styles.issueCover}>
              <img src={logo} alt="Portada de Horizontes de Investigación, Ciencia e Innovación" />
              <div><span>Horizontes de Investigación, Ciencia e Innovación</span><strong>Edición inaugural</strong><small>Ecuador</small></div>
            </article>
            <div className={styles.issueContent}>
              <div className={styles.issueHeading}>
                <div><span>Convocatoria editorial</span><h3>Edición inaugural</h3></div>
                <span className={styles.openBadge}>◉ Acceso abierto</span>
              </div>
              <p className={styles.issueDescription}>
                La primera edición se encuentra en preparación. Invitamos a la comunidad
                científica a participar con investigaciones originales y pertinentes.
              </p>
              <div className={styles.emptyArticles}>
                <span>Próximamente</span>
                <div><strong>Los artículos aceptados se publicarán en esta sección.</strong><p>Cada registro incluirá autores, resumen, DOI, palabras clave y descarga.</p></div>
              </div>
              <button className={styles.primaryButton} type="button" onClick={() => setIsSubmissionOpen(true)}>Participar en la convocatoria</button>
            </div>
          </div>
        </section>

        <section className={styles.authorSection} id="autores">
          <div className={styles.sectionTop}>
            <div><p className={styles.sectionLabel}>Centro para autores</p><h2>Publica con Horizontes de Investigación, Ciencia e Innovación</h2></div>
            <p>Todo lo necesario para preparar y acompañar tu investigación durante el proceso editorial.</p>
          </div>
          <div className={styles.resourceGrid}>
            {resources.map((resource, index) => (
              <article key={resource.title}>
                <span>0{index + 1}</span><h3>{resource.title}</h3><p>{resource.text}</p><a href="#convocatoria" aria-label={`Abrir ${resource.title}`}>→</a>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.callout} id="convocatoria">
          <div><p className={styles.sectionLabel}>Convocatoria abierta</p><h2>Tu investigación puede abrir un nuevo horizonte.</h2><p>Consulta las normas editoriales y envía tu manuscrito para evaluación.</p></div>
          <div className={styles.calloutActions}><button type="button" onClick={() => setIsSubmissionOpen(true)}>Enviar manuscrito</button><a href="#autores">Revisar directrices</a></div>
        </section>

        <section className={styles.ecologyStrip}>
          <span>♧</span><p><strong>Ciencia con conciencia ecológica.</strong> Priorizamos procesos digitales y promovemos investigación que contribuya a un futuro sostenible.</p>
        </section>
      </main>

      <footer className={styles.footer} id="contacto">
        <div className={styles.footerBrand}><strong>Horizontes de Investigación,<br />Ciencia e Innovación</strong><p>Revista científica ecuatoriana<br />de acceso abierto.</p><span>Ecuador</span></div>
        <div><strong>Explorar</strong><a href="#publicaciones">Edición actual</a><a href="#archivo">Archivo</a><a href="#acerca">Acerca de</a></div>
        <div><strong>Publicar</strong><a href="#autores">Directrices</a><a href="#convocatoria">Enviar manuscrito</a><a href="#autores">Proceso editorial</a></div>
        <div><strong>Contacto</strong><a href="mailto:contacto@horizontes.ec">contacto@horizontes.ec</a><p>Ciencia e innovación<br />desde Ecuador para el mundo.</p></div>
        <p className={styles.copyright}>© {new Date().getFullYear()} Horizontes de Investigación, Ciencia e Innovación. Contenido disponible bajo políticas de acceso abierto.</p>
      </footer>
      {isSubmissionOpen && <SubmissionModal onClose={() => setIsSubmissionOpen(false)} />}
    </div>
  )
}

export default HomePage
