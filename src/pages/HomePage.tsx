import { useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { FleetSection } from '../components/FleetSection';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { HowItWorks } from '../components/HowItWorks';
import { LocationsSection } from '../components/LocationsSection';
import { Navbar } from '../components/Navbar';
import { RentalEnquiryForm } from '../components/RentalEnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { WhyChooseUs } from '../components/WhyChooseUs';

export function HomePage() {
  const [selectedCar, setSelectedCar] = useState<string>('Any Available Car');

  const handleSelectVehicle = (vehicleName: string) => {
    setSelectedCar(vehicleName);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0C0F] text-zinc-100">
      <SeoHead />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <FleetSection onSelectVehicle={handleSelectVehicle} />
        <WhyChooseUs />
        <LocationsSection />
        <HowItWorks />
        <RentalEnquiryForm selectedCar={selectedCar} />
        <ContactSection />
      </main>

      <Footer onSelectVehicle={handleSelectVehicle} />
      <FloatingWhatsApp />
    </div>
  );
}
