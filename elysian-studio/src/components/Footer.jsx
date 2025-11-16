import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 px-4 sm:px-8 lg:px-16 py-8">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-400">© 2024 Elysian Studio. All Rights Reserved.</p>
        <div className="flex items-center gap-4">
          <a className="text-neutral-400 hover:text-white transition-colors" href="#">Instagram</a>
          <a className="text-neutral-400 hover:text-white transition-colors" href="#">Facebook</a>
          <a className="text-neutral-400 hover:text-white transition-colors" href="#">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
