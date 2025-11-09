import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="bg-primary-700 text-white py-16 px-6">
      <div className="container mx-auto max-w-4xl text-center space-y-6">
        <h3 className="text-3xl font-bold">Get in Touch</h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10">
          <a href="mailto:contact@artol.ai" className="flex items-center gap-2 hover:text-secondary-300">
            <MdEmail size={24} />
            <span>contact@artol.ai</span>
          </a>
          <a href="tel:+15551234567" className="flex items-center gap-2 hover:text-secondary-300">
            <MdPhone size={24} />
            <span>+1 (555) 123-4567</span>
          </a>
        </div>
        <div className="flex items-center justify-center gap-2 text-white/80">
          <MdLocationOn size={24} />
          <span>123 Innovation Drive, Tech Park, Metro Manila</span>
        </div>
      </div>
    </footer>
  );
}