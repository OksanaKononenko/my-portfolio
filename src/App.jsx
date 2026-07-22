 import './App.css';

function App() {
  return (
    <div className="bento-container">
      
      {/* Головна картка - Привітання */}
      <header className="bento-item intro">
        <h1>Привіт, я Оксана 👋</h1>
        <p>Front-end розробниця & QA Інженер</p>
      </header>

      {/* Картка з навичками (висока) */}
      <section className="bento-item skills">
        <h2>Мої навички</h2>
        <ul>
          <li>HTML5 Canvas & CSS Grid</li>
          <li>JavaScript (DOM, Fetch API)</li>
          <li>React & Vite</li>
          <li>Java & Selenium WebDriver</li>
          <li>MySQL Workbench</li>
          <li>Git & GitHub</li>
        </ul>
      </section>

      {/* Картка проектів (широка) */}
      <section className="bento-item projects">
        <h2>Проекти</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>🍕 Сайт доставки піци</h3>
            <p>Багатосторінковий додаток з Webpack.</p>
          </div>
          <div className="project-card">
            <h3>🛒 Веб-магазин</h3>
            <p>Клієнтська фільтрація та HTTP-запити.</p>
          </div>
        </div>
      </section>

      {/* Картка QA досвіду */}
      <section className="bento-item qa-experience">
        <h2>Досвід тестування</h2>
        <p>Написання чеклістів, тест-кейсів та трекінг життєвого циклу багів (Jira, TestRail, Qase).</p>
      </section>

{/* Нова картка: Досвід роботи */}
      <section className="bento-item experience">
        <h2>Досвід роботи</h2>
        <div className="job-entry">
          <h3>Outreach Specialist</h3>
          <p className="company">Jooble</p>
          <p className="job-desc">Оптимізація комунікаційних процесів та робота з outreach-кампаніями.</p>
        </div>
      </section>

      {/* Нова картка: Сертифікати та Досягнення */}
      <section className="bento-item certificates">
        <h2>Освіта та Сертифікати</h2>
        <ul>
          <li><strong>Англійська мова (B1-B2)</strong> — сертифікат «Distinguished Language Learner»</li>
          <li><strong>Front-end розробка</strong> — створення адаптивних веб-додатків</li>
        </ul>
      </section>



      {/* Картка контактів */}
      <section className="bento-item contact">
        <h2>Контакти</h2>
        <a href="https://github.com/твоє-посилання" target="_blank" rel="noreferrer">GitHub</a>
        <a href="mailto:твій@email.com">Email</a>
      </section>

    </div>
  );
}

export default App;