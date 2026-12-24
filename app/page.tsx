import ProfilePhoto from "./profile-photo";

const whatsappUrl = "https://web.whatsapp.com/send?phone=6287810640861";

const skills = ["PHP", "Laravel", "Java", "C++", "Flutter"];

const process = [
  {
    number: "01",
    title: "Ceritakan kebutuhan",
    description:
      "Hubungi saya lewat WhatsApp dan jelaskan ide atau kendala yang ingin dibahas.",
  },
  {
    number: "02",
    title: "Diskusikan solusi",
    description:
      "Kita bahas kebutuhan, fitur, dan gambaran solusi yang sesuai untuk proyek Anda.",
  },
  {
    number: "03",
    title: "Mulai pengerjaan",
    description:
      "Setelah ruang lingkup disepakati, pengerjaan dimulai dengan komunikasi yang jelas.",
  },
  {
    number: "04",
    title: "Tinjau hasil",
    description:
      "Hasil pekerjaan ditinjau bersama agar sesuai dengan kebutuhan yang sudah dibahas.",
  },
];

const questions = [
  {
    question: "Layanan apa yang bisa saya diskusikan?",
    answer:
      "Anda bisa menghubungi saya untuk membicarakan ide aplikasi, website, atau kebutuhan pengembangan dengan PHP, Laravel, Java, C++, dan Flutter.",
  },
  {
    question: "Bagaimana cara memulai diskusi?",
    answer:
      "Kirim pesan melalui WhatsApp, ceritakan kebutuhan Anda, dan sertakan informasi yang sudah tersedia. Kita bisa mulai dengan membahas ide dan ruang lingkupnya.",
  },
  {
    question: "Apakah saya perlu menyiapkan detail proyek?",
    answer:
      "Tidak harus lengkap. Gambaran awal tentang masalah yang ingin diselesaikan atau fitur yang dibutuhkan sudah cukup untuk memulai percakapan.",
  },
  {
    question: "Apakah sudah ada contoh proyek yang bisa dilihat?",
    answer:
      "Bagian proyek di portofolio ini belum tersedia. Contoh proyek akan ditampilkan di sini saat sudah siap untuk dibagikan.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#beranda" aria-label="Saifullah Akbar, beranda">
            <span className="brand-mark">SA</span>
            <span>Saifullah Akbar</span>
          </a>
          <nav className="main-nav" aria-label="Navigasi utama">
            <a href="#tentang">Tentang</a>
            <a href="#skill">Skill</a>
            <a href="#proyek">Proyek</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
            Hubungi saya <ArrowIcon />
          </a>
        </div>
      </header>

      <section className="hero section-shell" id="beranda">
        <div className="hero-inner shell">
          <div className="hero-photo">
            <div className="photo-frame">
              <span className="photo-orbit photo-orbit-one" />
              <span className="photo-orbit photo-orbit-two" />
              <ProfilePhoto />
              <span className="photo-caption">
                <span className="status-dot" />
                Freelance coder
              </span>
            </div>
            <span className="photo-sparkle" aria-hidden="true">
              ✳
            </span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><span /> PORTOFOLIO &nbsp;·&nbsp; 2026</p>
            <h1>
              Ide digital,
              <br />
              diwujudkan <span>satu per satu.</span>
            </h1>
            <p className="hero-description">
              Halo, saya <strong>Saifullah Akbar</strong>, freelance coder yang
              siap berdiskusi tentang kebutuhan website atau aplikasi Anda.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                Ngobrol di WhatsApp <ArrowIcon />
              </a>
              <a className="text-link" href="#tentang">
                Kenali saya <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Terbuka untuk diskusi proyek baru</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom shell" aria-hidden="true">
          <span>BERBASIS DI INDONESIA</span>
          <span className="hero-bottom-line" />
          <span>WEB &amp; MOBILE DEVELOPMENT</span>
        </div>
      </section>

      <section className="section section-about" id="tentang">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow"><span /> TENTANG SAYA</p>
            <h2>Mengenal orang di balik <span>layar.</span></h2>
          </div>
          <div className="about-grid">
            <p className="about-lead">
              Saya senang belajar teknologi dan mengubah kebutuhan menjadi
              solusi digital yang berguna.
            </p>
            <div className="about-detail">
              <p>
                Saya merupakan lulusan SMK Telkom Banjarbaru dan saat ini
                menempuh pendidikan di Universitas Lambung Mangkurat (ULM),
                jurusan Sosial Ekonomi Perikanan. Di luar perkuliahan, saya
                mengembangkan kemampuan coding dan terbuka untuk berdiskusi
                mengenai proyek.
              </p>
              <a className="inline-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                Ceritakan kebutuhan Anda <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="about-tags" aria-label="Informasi singkat">
            <div><span>PENDIDIKAN</span><strong>SMK Telkom Banjarbaru</strong></div>
            <div><span>SAAT INI</span><strong>Mahasiswa ULM</strong></div>
            <div><span>FOKUS</span><strong>Pengembangan digital</strong></div>
          </div>
        </div>
      </section>

      <section className="section section-skills" id="skill">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow"><span /> PERANGKAT SAYA</p>
              <h2>Skill yang saya <span>pelajari.</span></h2>
            </div>
            <p className="heading-aside">
              Teknologi yang saya gunakan dan terus kembangkan.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill}>
                <span className="skill-index">0{index + 1}</span>
                <span className="skill-symbol" aria-hidden="true">
                  {["⌘", "{ }", "J.", "C+", "✳"][index]}
                </span>
                <h3>{skill}</h3>
                <span className="skill-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-projects" id="proyek">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow"><span /> PILIHAN KARYA</p>
              <h2>Proyek <span>pilihan.</span></h2>
            </div>
            <p className="heading-aside">
              Ruang untuk karya yang siap dibagikan.
            </p>
          </div>
          <div className="empty-project">
            <div className="empty-project-icon" aria-hidden="true">✳</div>
            <div>
              <p className="project-label">PORTOFOLIO PROYEK</p>
              <h3>Segera hadir</h3>
              <p>Contoh proyek akan ditampilkan di sini saat sudah tersedia.</p>
            </div>
            <span className="empty-project-number">— 01</span>
          </div>
        </div>
      </section>

      <section className="section section-process" id="cara-kerja">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow"><span /> LANGKAH KOLABORASI</p>
              <h2>Mulai dari <span>percakapan.</span></h2>
            </div>
            <p className="heading-aside">
              Alur sederhana agar kebutuhan proyek lebih jelas sejak awal.
            </p>
          </div>
          <div className="process-grid">
            {process.map((step) => (
              <article className="process-card" key={step.number}>
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="process-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-faq" id="faq">
        <div className="shell faq-layout">
          <div className="section-heading">
            <p className="eyebrow"><span /> TANYA JAWAB</p>
            <h2>Yang sering <span>ditanyakan.</span></h2>
            <p className="faq-intro">
              Belum menemukan jawaban? Silakan tanyakan langsung lewat WhatsApp.
            </p>
            <a className="inline-link" href={whatsappUrl} target="_blank" rel="noreferrer">
              Kirim pertanyaan <ArrowIcon />
            </a>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-index">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="kontak">
        <div className="shell contact-inner">
          <div className="contact-decoration" aria-hidden="true">✳</div>
          <p className="eyebrow"><span /> ADA IDE DI KEPALA?</p>
          <h2>Mari mulai dengan <span>ngobrol.</span></h2>
          <p className="contact-description">
            Ceritakan apa yang ingin Anda buat. Kita diskusikan bersama.
          </p>
          <a className="button button-yellow" href={whatsappUrl} target="_blank" rel="noreferrer">
            Hubungi via WhatsApp <ArrowIcon />
          </a>
          <span className="contact-number">+62 878-1064-0861</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand footer-brand" href="#beranda">
            <span className="brand-mark">SA</span>
            <span>Saifullah Akbar</span>
          </a>
          <p>Freelance coder · Indonesia</p>
          <a href="#beranda" className="back-top">Kembali ke atas ↑</a>
        </div>
      </footer>
    </main>
  );
}
