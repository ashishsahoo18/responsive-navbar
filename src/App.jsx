import { useState } from 'react';
import Navbar from './components/Navbar';

const STEPS = [
  {
    step: '01',
    title: 'Connect your workspace',
    description: 'Link your repositories and environments in under two minutes with zero config.',
  },
  {
    step: '02',
    title: 'Automate your pipeline',
    description: 'Trigger responsive builds, previews, and quality checks on every commit.',
  },
  {
    step: '03',
    title: 'Ship with confidence',
    description: 'Roll out updates globally with instant rollbacks and live edge metrics.',
  },
];

const FEATURES = [
  {
    title: 'Adaptive Navigation',
    description: 'Transitions cleanly from white desktop header to green tablet bar and full-screen mobile menu.',
  },
  {
    title: 'Zero Layout Shift',
    description: 'CSS3 media queries and restrained transitions prevent horizontal overflow across viewports.',
  },
  {
    title: 'Accessible by Default',
    description: 'Semantic landmarks, keyboard Escape dismissal, ARIA attributes, and high-contrast focus states.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    summary: 'Everything needed for personal projects and rapid prototypes.',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$29',
    period: '/month',
    summary: 'Built for growing teams shipping collaborative web experiences.',
    highlight: true,
  },
];

export default function App() {
  const [accountNotice, setAccountNotice] = useState(false);

  const handleCreateAccount = () => {
    setAccountNotice(true);
  };

  return (
    <div className="app-shell">
      <Navbar onCreateAccount={handleCreateAccount} />

      <main className="main-content">
        <section id="home" className="hero-section">
          <div className="section-inner">
            <span className="hero-badge">Responsive React + Vite Architecture</span>
            <h1 className="hero-title">
              Clean navigation across every screen size.
            </h1>
            <p className="hero-subtitle">
              Built with semantic HTML, React <code>useState</code>, and pure CSS3 media queries.
              Resize between desktop (1440px), tablet (768px), and mobile (375px) to inspect every breakpoint.
            </p>
            <div className="hero-cta-group">
              <a href="#how-it-works" className="btn-primary">
                Explore how it works
              </a>
              <a href="#pricing" className="btn-secondary">
                View pricing
              </a>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="content-section">
          <div className="section-inner">
            <h2 className="section-heading">How it works</h2>
            <p className="section-lead">
              Three focused steps from initial setup to production launch.
            </p>
            <div className="card-grid">
              {STEPS.map((item) => (
                <article key={item.step} className="info-card">
                  <span className="card-step">{item.step}</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-body">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="content-section section-tinted">
          <div className="section-inner">
            <h2 className="section-heading">Features</h2>
            <p className="section-lead">
              Engineered without external UI frameworks for minimal bundle size and full styling control.
            </p>
            <div className="card-grid">
              {FEATURES.map((feature) => (
                <article key={feature.title} className="info-card">
                  <h3 className="card-title">{feature.title}</h3>
                  <p className="card-body">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="content-section">
          <div className="section-inner">
            <h2 className="section-heading">Pricing</h2>
            <p className="section-lead">
              Simple, transparent plans that scale with your product.
            </p>
            <div className="pricing-grid">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`pricing-card ${plan.highlight ? 'is-featured' : ''}`}
                >
                  <h3 className="card-title">{plan.name}</h3>
                  <p className="pricing-value">
                    {plan.price}
                    <span className="pricing-period">{plan.period}</span>
                  </p>
                  <p className="card-body">{plan.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="create-account" className="cta-section">
          <div className="section-inner cta-box">
            <div>
              <h2 className="cta-heading">Ready to get started?</h2>
              <p className="cta-text">
                Create your free VerdantFlow account and launch in minutes.
              </p>
              {accountNotice && (
                <p className="cta-status" role="status">
                  Account registration flow triggered from the Create Account action.
                </p>
              )}
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setAccountNotice(true)}
            >
              Create Account
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-inner">
          <span>VerdantFlow &copy; {new Date().getFullYear()}</span>
          <span>React + Vite + CSS3</span>
        </div>
      </footer>
    </div>
  );
}
