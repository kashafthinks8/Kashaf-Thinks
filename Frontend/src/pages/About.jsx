import './About.css'
import aboutImg from '../public/profile-pic.png'

const TIMELINE = [
  { year: '2024', role: 'Independent Writer & Researcher', company: 'Personal Projects', desc: 'Exploring complex systems, philosophy, and human cognition through writing and analysis.' },
  { year: '2022', role: 'Content Creator', company: 'Various Publications', desc: 'Published articles on psychology, technology, and systems thinking across multiple platforms.' },
  { year: '2020', role: 'Research Assistant', company: 'Academic Institution', desc: 'Conducted research on cognitive biases and decision-making processes.' },
  { year: '2018', role: 'Writer & Editor', company: 'Digital Media', desc: 'Developed content strategy and wrote about emerging ideas in technology and society.' },
]

export default function About() {
  return (
    <div className="about">
      <div className="about-inner">
        {/* Header */}
        <section className="about-hero animate-fade-up">
          <span className="section-label">About</span>
          <h1 className="about-title">
            Writer, thinker, <em>Explorer of ideas.</em>
          </h1>
        </section>

        {/* Bio */}
        <section className="about-bio animate-fade-up animate-delay-2">
          <div className="bio-image-wrap">
            <div className="bio-image-placeholder">
              <img src={aboutImg} alt="A woman reading a book" className="hero-illustration" />
            </div>
          </div>
          <div className="bio-text">
            <p>
              Hello and welcome to this corner of the internet.
            </p>
            <p>
              My name is Kashaf Fatima Akhtar, and I am currently pursuing my Master’s
              in Clinical Psychology. Writing as a tool has always given me the clarity to organize my thoughts and make sense of the world around me.
            </p>
            <p>
              For the longest time, I have been interested in human nature — our behavior, morality, attitudes, and everything that makes a human, human. Additionally, I am deeply inclined toward the spiritual aspect of humanity and understanding whether modern-day systems are conducive to our spiritual health.
            </p>
            <p>
              Curiosity is the defining force that has led me toward gaining deeper understanding and verifying the authenticity of the knowledge I encounter. This value has been reinforced in my life time and again, especially because of the emphasis in the Quran on Tafakkur (thinking), Tadabbur (deep reflection), and Aql (intellect).
            </p>
            <p>
              For me, one of the major goals in life is self-mastery, which I define as living in alignment with my Fitrah — the natural human disposition given by God that guides an individual towards truth, goodness, and belief in the oneness of the Creator.
            </p>
            <p>
              This page is created with the aim to analyze, reflect, and draw parallels between the current state of humanity and our original disposition. If any part of this resonates with you, you are more than welcome to join me on this journey of coming home to our truest, purest selves.
            </p>
            {/* <div className="bio-stats">
              <div className="stat">
                <span className="stat-num">50+</span>
                <span className="stat-label">Articles published</span>
              </div>
              <div className="stat">
                <span className="stat-num">6+</span>
                <span className="stat-label">Years writing</span>
              </div>
              <div className="stat">
                <span className="stat-num">15+</span>
                <span className="stat-label">Books reviewed</span>
              </div>
            </div> */}
          </div>
        </section>

        {/* Timeline 
        <section className="about-timeline">
          <h2 className="timeline-heading">Experience</h2>
          <div className="timeline">
            {TIMELINE.map((item, i) => (
              <div key={i} className="timeline-item animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-role">{item.role}</div>
                  <div className="timeline-company">{item.company}</div>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>*/}

        {/* Values 
        <section className="about-values">
          <h2 className="values-heading">My approach to writing</h2>
          <div className="values-grid">
            {[
              { icon: '📚', title: 'Deep Reading', text: 'I believe in thorough, thoughtful engagement with complex ideas before forming opinions.' },
              { icon: '🔍', title: 'Systems Thinking', text: 'Understanding how different elements interconnect to create larger patterns and behaviors.' },
              { icon: '✍️', title: 'Clear Communication', text: 'Making complex ideas accessible through precise, engaging writing.' },
              { icon: '🧠', title: 'Intellectual Curiosity', text: 'Constantly questioning assumptions and exploring new perspectives on familiar topics.' },
            ].map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-text">{v.text}</p>
              </div>
            ))}
          </div>
        </section>*/}
      </div>
    </div>
  )
}
