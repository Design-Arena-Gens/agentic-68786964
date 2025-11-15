export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <p>© {new Date().getFullYear()} Jordan Smith. Crafted with curiosity.</p>
      </div>
      <div className="footer__links">
        <a href="https://dribbble.com" target="_blank" rel="noreferrer">
          Dribbble
        </a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="mailto:jordan@example.com">Email</a>
      </div>
    </footer>
  );
}
