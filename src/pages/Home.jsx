import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ButtonLabel from '../components/ButtonLabel';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  ChevronDown,
  CircuitBoard,
  Cpu,
  HardDrive,
  Heart,
  Mail,
  Quote,
  ShieldCheck,
  Star,
  Truck,
  Zap,
} from 'lucide-react';

const categories = ['All components', 'Processors', 'Graphics cards', 'Memory', 'Storage', 'Cooling', 'Cases'];
const currentYear = new Date().getFullYear();

const photos = {
  graphics: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=960&q=82',
  gaming: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=960&q=82',
  build: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=960&q=82',
  workstation: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=960&q=82',
};

const products = [
  { name: 'GeForce RTX 4090', brand: 'ASUS', category: 'Graphics cards', price: '$1,599', description: 'Flagship graphics, built for your next dream build.', image: photos.graphics, icon: CircuitBoard },
  { name: 'Core i9-14900K', brand: 'INTEL', category: 'Processors', price: '$589', description: 'Powerful 24-core performance for gaming and creation.', image: photos.workstation, icon: Cpu },
  { name: 'Kraken Elite 360 RGB', brand: 'NZXT', category: 'Cooling', price: '$279', description: 'Quiet, confident cooling with a vivid 360 mm radiator.', image: photos.gaming, icon: Zap },
  { name: 'ROG Maximus Z790 Hero', brand: 'ASUS', category: 'Memory', price: '$629', description: 'A feature-rich foundation for high-end PC builds.', image: photos.build, icon: CircuitBoard },
  { name: '990 PRO 2TB NVMe', brand: 'SAMSUNG', category: 'Storage', price: '$189', description: 'Fast, responsive storage for games and creative work.', image: photos.workstation, icon: HardDrive },
  { name: 'H9 Elite Dual-Chamber', brand: 'NZXT', category: 'Cases', price: '$249', description: 'A spacious showcase case with room to grow.', image: photos.gaming, icon: Box },
];

const features = [
  { icon: ShieldCheck, title: 'Parts you can trust', copy: 'Every component is sourced from brands builders know and backed by dependable support.' },
  { icon: Zap, title: 'Find your perfect build', copy: 'Get clear specs and thoughtful recommendations before you choose your next upgrade.' },
  { icon: Truck, title: 'Ready when you are', copy: 'Careful packing and reliable delivery keep your hardware journey moving.' },
];

const builds = [
  { label: 'The quiet powerhouse', detail: 'Built for deep focus', description: 'A balanced workstation for creative sessions, smooth multitasking, and a quieter desk.', image: photos.workstation, icon: Cpu },
  { label: 'Ready, set, game', detail: 'Performance without compromise', description: 'Pair a fast GPU with thoughtful cooling for a setup that is ready for game night.', image: photos.gaming, icon: Zap },
  { label: 'The builder’s bench', detail: 'Every detail, dialed in', description: 'Start with a clean foundation and make every component feel intentionally chosen.', image: photos.build, icon: CircuitBoard },
  { label: 'Graphics that go further', detail: 'Room for bigger ideas', description: 'Give big games and creative projects the graphics headroom they deserve.', image: photos.graphics, icon: HardDrive },
];

const testimonials = [
  { quote: 'Finally, shopping for a PC build felt straightforward instead of like a research project.', name: 'Alex M.', detail: 'First-time builder', initials: 'AM' },
  { quote: 'The parts arrived exactly when I needed them. My new setup came together beautifully.', name: 'Jamie R.', detail: 'PC enthusiast', initials: 'JR' },
  { quote: 'I found a great upgrade without getting lost in a dozen confusing spec sheets.', name: 'Taylor K.', detail: 'Hardware fan', initials: 'TK' },
];

const faqs = [
  { question: 'How do I know which parts work together?', answer: 'Check the socket, memory type, case size, and power requirements for each component before ordering. If you are unsure, email our builder support team and we will help you check your list.' },
  { question: 'Can I save my account details securely?', answer: 'Yes. Passwords are hashed before they are stored, and sign-in sessions use secure, HTTP-only cookies. Your password is never returned by the account API.' },
  { question: 'How quickly will my order ship?', answer: 'In-stock orders are prepared for dispatch within one business day. Delivery estimates depend on your location and are shown during checkout.' },
  { question: 'What if I need help after my purchase?', answer: 'Reach out to hello@hardware.com with your order details. Our support team can help with setup questions, compatibility, and the next steps for a return or warranty claim.' },
];

function Reveal({ children, className = '', delay = 0, as = 'div', ...elementProps }) {
  const elementRef = useRef(null);
  const Element = as;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible');
      return undefined;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.top < window.innerHeight * 0.95 && bounds.bottom > 0) {
      element.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.unobserve(element);
      }
    }, { threshold: 0.14 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Element
      {...elementProps}
      className={`scroll-reveal ${className}`.trim()}
      ref={elementRef}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </Element>
  );
}

function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = product.icon;

  return (
    <article className="product-card">
      <div className="product-visual">
        {!imageFailed ? (
          <img
            className="product-photo"
            src={product.image}
            alt={`${product.name} product photography`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <Icon className="product-placeholder" size={76} strokeWidth={1.15} aria-hidden="true" />
        )}
      </div>
      <div className="product-info">
        <p className="product-category">{product.brand} <span aria-hidden="true">·</span> {product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-buy">
          <span className="product-price">{product.price}</span>
          <Link className="lime-button" to="/login" aria-label={`Sign in to shop ${product.name}`}>
            <ButtonLabel>Sign in to shop</ButtonLabel> <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

function BuildCard({ build, delay }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const Icon = build.icon;

  return (
    <Reveal className={`build-card-reveal${expanded ? ' is-expanded' : ''}`} delay={delay}>
      <article className="build-card">
        {!imageFailed ? (
          <img
            src={build.image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="build-fallback" aria-hidden="true"><Icon size={64} strokeWidth={1} /></div>
        )}
        <div className="build-overlay" />
        <div className="build-card-copy">
          <span>{build.detail}</span>
          <h3>{build.label}</h3>
          <p className="build-card-description" id={detailsId}>{build.description}</p>
          <Link className="build-card-link" to="/register">Start your build <ArrowRight size={14} /></Link>
        </div>
        <button
          className="build-card-arrow"
          type="button"
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${build.label} details`}
          aria-pressed={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((current) => !current)}
        >
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </article>
    </Reveal>
  );
}

function FAQItem({ question, answer, delay }) {
  const [open, setOpen] = useState(false);
  const questionId = useId();
  const animationDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.25;

  return (
    <Reveal as="article" className="faq-item" delay={delay}>
      <button
        className="faq-question"
        type="button"
        aria-expanded={open}
        aria-controls={`${questionId}-answer`}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{question}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-answer"
            id={`${questionId}-answer`}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: animationDuration, ease: 'easeInOut' }}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const visibleProducts = activeCategory === categories[0]
    ? products
    : products.filter((product) => product.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="home-main">
      <section className="hero-section">
        <Reveal className="hero-copy">
          <div className="trust-pill">
            <strong>Built for builders</strong>
            <span>Thoughtful hardware, no guesswork</span>
          </div>
          <p className="eyebrow">Your next build starts here</p>
          <h1 className="hero-title">
            Building your<br />
            dream PC is now<br />
            <em>powered.</em>
          </h1>
          <p className="hero-description">
            Skip the compatibility headache. Find carefully chosen components and
            straightforward advice for a setup that feels like yours.
          </p>
          <div className="hero-actions">
            <a className="lime-button" href="#products"><ButtonLabel>Explore components</ButtonLabel> <ArrowRight size={16} /></a>
            <a className="outline-button" href="#why-hardware"><ButtonLabel>Why Hardware?</ButtonLabel></a>
          </div>
        </Reveal>
        <Reveal className="hero-art" delay={140} role="img" aria-label="A stylized lime-green PC cooling fan">
          <div className="hardware-unit">
            <div className="fan" />
            <div className="hardware-vents" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
            </div>
          </div>
          <div className="art-badge">
            <Cpu size={21} />
            <div><strong>Build smarter</strong><span>Components that work together</span></div>
          </div>
        </Reveal>
      </section>

      <section className="stats-strip" aria-label="Hardware store highlights">
        <Reveal className="stat"><strong>50K+</strong><span>Products available</span></Reveal>
        <Reveal className="stat" delay={80}><strong>150K+</strong><span>Happy builders</span></Reveal>
        <Reveal className="stat" delay={160}><strong>24h</strong><span>Fast dispatch</span></Reveal>
        <Reveal className="stat-brand" delay={220}><span className="star-mark" aria-hidden="true">✳</span> HARDWARE</Reveal>
      </section>

      <section className="catalog-section" id="products">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">Picked for your next build</p>
            <h2 className="section-title">Popular components</h2>
            <p className="section-copy">A few builder favorites to get you started. Browse by category and find the right fit.</p>
          </div>
          <a className="outline-button" href="#why-hardware"><ButtonLabel>How we help</ButtonLabel> <ArrowDown size={15} /></a>
        </Reveal>
        <div className="category-tabs" aria-label="Filter products by category">
          {categories.map((category) => (
            <button
              className={`category-tab${activeCategory === category ? ' active' : ''}`}
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              <ButtonLabel>{category}</ButtonLabel>
            </button>
          ))}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <Reveal as="div" className="product-reveal" key={product.name} delay={index * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="feature-section" id="why-hardware">
        <Reveal as="p" className="eyebrow">A better way to build</Reveal>
        <Reveal className="section-heading">
          <div>
            <h2 className="section-title">Good hardware.<br />No second guessing.</h2>
            <p className="section-copy">The details matter. We're here to make comparing, choosing, and upgrading feel simple.</p>
          </div>
        </Reveal>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, copy }, index) => (
            <Reveal as="article" className="feature-card" key={title} delay={index * 100}>
              <Icon size={23} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="builds-section" id="builds">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">A little inspiration</p>
            <h2 className="section-title">Dream it.<br />Then build it.</h2>
            <p className="section-copy">Real-world setups and component inspiration to help bring your next idea to life.</p>
          </div>
          <Link className="outline-button" to="/register"><ButtonLabel>Start your build</ButtonLabel> <ArrowRight size={15} /></Link>
        </Reveal>
        <div className="build-gallery">
          {builds.map((build, index) => (
            <BuildCard
              build={build}
              delay={index * 90}
              key={build.label}
            />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <Reveal>
          <p className="eyebrow">The Hardware difference</p>
          <h2 className="section-title">Your setup should work as hard as you do.</h2>
          <p className="section-copy">
            From the first part on your list to the final cable, we're focused on
            making PC hardware easier to understand and better to shop.
          </p>
          <div className="hero-actions about-actions">
            <Link className="lime-button" to="/register"><ButtonLabel>Create your account</ButtonLabel> <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
        <Reveal className="about-panel" delay={120}>
          <p><ShieldCheck size={19} /> Carefully selected, authentic components</p>
          <p><Cpu size={19} /> Clear details for confident choices</p>
          <p><Truck size={19} /> Support from cart to delivery</p>
        </Reveal>
      </section>

      <section className="reviews-section" id="reviews">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">From the builder community</p>
            <h2 className="section-title">Good builds.<br />Good words.</h2>
          </div>
          <div className="review-score"><Star size={16} fill="currentColor" /> 4.9 <span>community rating</span></div>
        </Reveal>
        <div className="review-grid">
          {testimonials.map((testimonial, index) => (
            <Reveal as="article" className="review-card" key={testimonial.initials} delay={index * 100}>
              <Quote className="review-quote-icon" size={24} />
              <div className="review-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, starIndex) => <Star key={starIndex} size={13} fill="currentColor" />)}
              </div>
              <p className="review-quote">“{testimonial.quote}”</p>
              <div className="review-author">
                <span className="review-avatar">{testimonial.initials}</span>
                <span><strong>{testimonial.name}</strong><small>{testimonial.detail}</small></span>
                <Check className="review-verified" size={15} aria-label="Verified customer" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="faq-section" id="faq">
        <Reveal className="faq-intro">
          <p className="eyebrow">Good questions, clear answers</p>
          <h2 className="section-title">A little more<br />peace of mind.</h2>
          <p className="section-copy">Need a hand with a part, an order, or your account? Start here or <a href="mailto:hello@hardware.com">get in touch</a>.</p>
        </Reveal>
        <div className="faq-list">
          {faqs.map(({ question, answer }, index) => (
            <FAQItem key={question} question={question} answer={answer} delay={index * 60} />
          ))}
        </div>
      </section>

      <Reveal as="section" className="community-band">
        <div>
          <p className="eyebrow">Your next build starts here</p>
          <h2>Make something<br />worth showing off.</h2>
          <p>Find your parts, save your favorites, and get started on the setup you’ve been dreaming about.</p>
        </div>
        <Link className="lime-button community-button" to="/register"><ButtonLabel>Join the community</ButtonLabel> <ArrowRight size={16} /></Link>
        <Heart className="community-heart" size={150} strokeWidth={0.7} aria-hidden="true" />
      </Reveal>

      <section className="contact-banner">
        <Reveal className="contact-banner-inner">
          <span className="contact-icon"><ShieldCheck size={23} /></span>
          <div>
            <strong>Need a hand choosing parts?</strong>
            <p>Our builders are happy to help you find a setup that fits.</p>
          </div>
          <a className="outline-button" href="mailto:hello@hardware.com"><ButtonLabel>Talk to a builder</ButtonLabel> <ArrowRight size={15} /></a>
        </Reveal>
      </section>

      <footer className="site-footer" id="contact">
        <section className="footer-intro" aria-label="Build with Hardware">
          <Reveal className="footer-intro-copy">
            <p className="eyebrow footer-eyebrow"><span aria-hidden="true" /> MADE FOR YOUR NEXT BUILD</p>
            <h2 className="footer-headline" aria-label="Build something remarkable.">
              {Array.from('Build something\nremarkable.', (letter, index) => (
                letter === '\n'
                  ? <br key={`break-${index}`} />
                  : <span className="footer-headline-letter" aria-hidden="true" key={`${letter}-${index}`} style={{ '--letter-delay': `${index * 26}ms` }}>{letter}</span>
              ))}
            </h2>
            <p className="footer-intro-copy-text">Thoughtful parts. Straightforward advice. Everything you need to make your next setup feel like yours.</p>
          </Reveal>
          <Reveal className="footer-intro-action" delay={180}>
            <a className="lime-button footer-cta" href="#products"><ButtonLabel>Explore components</ButtonLabel> <ArrowUpRight size={16} /></a>
            <span>Start with the right parts <span aria-hidden="true">↗</span></span>
          </Reveal>
        </section>
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="wordmark" to="/">Hardware<span className="footer-brand-mark">✳</span></Link>
            <p>Good parts. Clear advice.<br />A better build starts here.</p>
            <a className="footer-contact-link" href="mailto:hello@hardware.com"><Mail size={16} /> hello@hardware.com <ArrowUpRight size={14} /></a>
          </div>
          <nav className="footer-column" aria-label="Shop">
            <h2>Shop</h2>
            <a href="#products">All components</a>
            <a href="#builds">Build inspiration</a>
            <a href="#why-hardware">Why Hardware</a>
          </nav>
          <nav className="footer-column" aria-label="Explore">
            <h2>Explore</h2>
            <a href="#reviews">Builder stories</a>
            <a href="#faq">FAQs & support</a>
            <Link to="/register">Create an account</Link>
          </nav>
          <div className="footer-column footer-follow">
            <h2>Stay in the loop</h2>
            <p>Get in touch with our team for thoughtful, no-pressure build advice.</p>
            <a href="mailto:hello@hardware.com?subject=Build%20advice">Talk to a builder <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div
          className="footer-wordmark"
          data-text="HARDWARE"
          aria-hidden="true"
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
            event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
            event.currentTarget.dataset.illuminated = 'true';
          }}
          onPointerLeave={(event) => {
            delete event.currentTarget.dataset.illuminated;
          }}
        >
          HARDWARE
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} Hardware. Made for builders, everywhere.</span>
          <span>Thoughtful hardware. No second guessing.</span>
          <a href="#faq">Account security</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </main>
  );
}
