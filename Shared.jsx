import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  MapPin,
  ShoppingBag,
  MoveUpRight
} from 'lucide-react';

const logo = '/svf-logo.png';

export const wa = 'https://wa.me/919123546634';

export const img = (id, w = 1100) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const navLinks = [
  ['Furniture', '/products'],
  ['Custom teak', '/custom-orders'],
  ['Wedding sets', '/marriage-packages'],
  ['Mattresses', '/mattresses'],
  ['Our story', '/about'],
  ['Visit us', '/contact']
];

export function Button({
  children,
  to,
  secondary = false,
  onClick,
  className = ''
}) {
  const C = to ? Link : 'button';

  return (
    <motion.span
      whileHover={{ y: -3, scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex"
    >
      <C
        to={to}
        onClick={onClick}
        className={`btn ${secondary ? 'btn-outline' : 'btn-primary'} ${className}`}
      >
        {children}
        <ArrowRight size={15} />
      </C>
    </motion.span>
  );
}

export function Header({ count, onCart }) {
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const tick = () => {
      const d = new Date(
        new Date().toLocaleString('en-US', {
          timeZone: 'Asia/Kolkata'
        })
      );

      const m = d.getHours() * 60 + d.getMinutes();

      setIsOpen(m >= 600 && m < 1320);
    };

    tick();

    const t = setInterval(tick, 60000);

    return () => clearInterval(t);
  }, []);

  return (
    <>
      <div className="utility">
        <span>
          Madurai Main · Since 1991 · என்றும் உங்கள் சேவையில்
        </span>

        <span className="hidden sm:inline-flex">
          Sample Premium Website
        </span>

        <span className={isOpen ? 'open-now' : ''}>
          {isOpen
            ? 'Open now · closes 10 PM'
            : 'Closed · opens 10 AM'}
        </span>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e9e1d7]/80 bg-white/90 backdrop-blur-md">
        <nav className="nav-wrap">
          <Link to="/" className="brand">
            <img
              src={logo}
              alt="Shri Vinayaga Furniture Logo"
            />

            <span>
              <b>Shri Vinayaga Furniture</b>
              <small>CRAFTED IN MADURAI · SINCE 1991</small>
            </span>
          </Link>

          <div className="hidden xl:flex nav-links">
            {navLinks.map(([t, p]) => (
              <Link key={p} to={p}>
                {t}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button className="btn-cart" onClick={onCart}>
              <ShoppingBag size={17} />
              <span className="hidden sm:inline">Quote list</span>
              <b>{count}</b>
            </button>

            <Button to="/book-visit" className="hidden md:inline-flex">
              Book a visit
            </Button>

            <button
              className="icon-button xl:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0 }}
            className="mobile-menu xl:hidden"
          >
            {navLinks.map(([t, p]) => (
              <Link
                onClick={() => setOpen(false)}
                key={p}
                to={p}
              >
                {t}
                <MoveUpRight size={15} />
              </Link>
            ))}
          </motion.div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="flex gap-4 items-center">
          <img
            src={logo}
            alt="Shri Vinayaga Furniture Logo"
            className="footer-logo"
          />

          <div>
            <h3>Shri Vinayaga Furniture</h3>
            <p>
              என்றும் உங்கள் சேவையில் · Always at Your Service
            </p>
          </div>
        </div>

        <div>
          <b>Visit our showroom</b>

          <p>
            79-A, West Avani Moola Street
            <br />
            Madurai Main, Tamil Nadu 625001
          </p>

          <a href="tel:+919123546634">
            +91 91235 46634
          </a>
        </div>

        <div>
          <b>Explore</b>

          {navLinks.slice(0, 4).map(([t, p]) => (
            <Link key={p} to={p}>
              {t}
            </Link>
          ))}
        </div>

        <div>
          <span className="sample-pill">
            Sample Premium Website
          </span>

          <p>Open every day · 10:00 AM – 10:00 PM</p>
          <p>Made by #Creators</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Shri Vinayaga Furniture · Madurai
      </div>
    </footer>
  );
}

export function WhatsApp() {
  return (
    <motion.a
      whileHover={{ scale: 1.06, y: -4 }}
      href={wa}
      target="_blank"
      rel="noreferrer"
      className="whatsapp"
    >
      Chat on WhatsApp
      <ArrowRight size={16} />
    </motion.a>
  );
}

export function SectionTitle({ eyebrow, title, copy }) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 0.7, 0.2, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

export function PageIntro({ tag, title, copy }) {
  return (
    <section className="page-intro">
      <motion.span
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="eyebrow"
      >
        {tag}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.65 }}
      >
        {title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.65 }}
      >
        {copy}
      </motion.p>
    </section>
  );
}

export function WhatsAppLink({
  text = 'Ask on WhatsApp'
}) {
  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      className="text-link"
    >
      {text}
      <ArrowRight size={15} />
    </a>
  );
}

export function ContactCard() {
  return (
    <div className="contact-card">
      <h3>Shri Vinayaga Furniture</h3>

      <p>
        <MapPin size={15} />
        79-A, West Avani Moola Street, Madurai Main, Tamil Nadu 625001
      </p>

      <p>
        <Phone size={15} />
        <a href="tel:+919123546634">
          +91 91235 46634
        </a>
      </p>

      <Button to="/book-visit">
        Book a showroom visit
      </Button>
    </div>
  );
}