import Hero from '@/components/Hero';
import Vision from '@/components/Vision';
import Engine from '@/components/Engine';
import Product from '@/components/Product';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* <Navbar /> */}
      <Hero />
      {/* We removed Engine and Product because they are now inside Vision */}
      <Vision /> 
      <Engine />
      {/* <div className="max-w-7xl mx-auto px-6 py-32"> */}
      <ContactForm />
      {/* </div> */}
      <Footer />
    </main>
  );
}