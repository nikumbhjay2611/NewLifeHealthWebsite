import './About.css';

const features = [
  { icon: '🏥', title: 'Hospital-Grade Equipment', desc: 'Medical devices sourced directly from certified manufacturers.' },
  { icon: '🔄', title: 'Rent or Buy', desc: 'Flexible options — rent short-term or purchase outright at best prices.' },
  { icon: '🚚', title: 'Home Delivery', desc: 'Equipment delivered and set up at your doorstep across Pune.' },
  { icon: '📞', title: '24/7 Support', desc: 'Always available to answer queries and provide after-sales service.' },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <div className="about__left">
          <span className="section-tag">About Us</span>
          <h2 className="about__title">
            Newlife With<br/>
            <span className="about__title-accent">New Solutions</span>
          </h2>
          <p className="about__desc">
            Based in Hadapsar, Pune, Newlife Healthcare has been the trusted partner for families and patients needing quality medical equipment. From hospital beds to oxygen concentrators, we provide everything needed for patient care and elderly support.
          </p>
          <p className="about__desc">
            Whether you need equipment for short-term post-surgery recovery or long-term elderly care, we have affordable rental and purchase options to suit every need.
          </p>
          <div className="about__address">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Shop No.34, Amar Samruddhi, Opp. Mulchand Mill, Ravi Darshan Chowk, Hadapsar, Pune – 411028
          </div>
        </div>

        <div className="about__right">
          {features.map((f, i) => (
            <div className="about__card" key={f.title} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="about__card-icon">{f.icon}</div>
              <div>
                <h4 className="about__card-title">{f.title}</h4>
                <p className="about__card-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
