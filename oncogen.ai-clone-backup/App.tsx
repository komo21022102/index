import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { Solutions } from './components/Solutions';
import { ProductSection } from './components/ProductSection';
import { PressCenter } from './components/PressCenter';
import { JoinUs } from './components/JoinUs';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { MouseGlow } from './components/MouseGlow';

const App: React.FC = () => {
  return (
    <div className="antialiased text-slate-800 bg-white selection:bg-cyan-200 selection:text-cyan-900">
      <Navbar />

      <main>
        <Hero />
        <Mission />
        <Solutions />

        <div id="products">
          <ProductSection
            theme="dark"
            backgroundImage="/cora-gradient-bg.png"
            layout="image-right"
            title="CORA"
            subtitle={<>YOUR CANCER <br /> COMPANION</>}
            description={
              <>
                <p>A Patient-Centered Assistant That Maps The Cancer Journey With Medication Tracking, Health Timelines, Empathetic Chat, And Peer Support Empowering Both Patients And Care Teams.</p>
              </>
            }
            imageSrc="/cora-phones-new.png"
          />

          <ProductSection
            theme="light"
            layout="image-left"
            backgroundImage="/mira-gradient-bg.png"
            textColor="text-slate-600"
            title="Mira"
            subtitle={<>MOLECULAR <br /> INTELLIGENCE FOR MTB</>}
            description={
              <>
                <p>An AI-Powered Assistant For Molecular Tumor Boards, Structured Imaging Reports Using Hotkeys, Speech Input, And Intelligent Templates-Speeding Up Decision Making And Team Collaboration.</p>
              </>
            }
            imageSrc="/mira-person-phone.png"
          />

          <ProductSection
            theme="dark"
            gradient="linear-gradient(135deg, #2c3e50 0%, #3498db 100%)"
            layout="image-right"
            title="iReport"
            subtitle={<>AI FOR RADIOLOGY <br /> REPORTING</>}
            description={
              <>
                <p>A Reporting Tool Built For Radiologists To Streamline Structured Imaging Reports Using Hotkeys, Speech Input, And Intelligent Templates-Speeding Up Workflows And Reducing Brain Cognitive Load.</p>
              </>
            }
            imageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
          />
        </div>

        <div className="py-24 bg-white text-center">
          <div className="flex items-center justify-center gap-2 text-brand-cyan mb-12">
            <span className="text-2xl font-light">&gt;</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight uppercase">
              Our <span className="text-cyan-400">Partners</span>
            </h2>
          </div>
          <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple Logo Placeholders using Text for Demo */}
            <div className="text-xl font-serif font-bold text-slate-800">TAIPEI MEDICAL UNIVERSITY</div>
            <div className="text-xl font-bold text-slate-800">Ministry of Health</div>
            <div className="text-xl font-bold text-slate-800 flex items-center gap-1">powered by <span className="text-orange-500">aws</span></div>
          </div>
        </div>

        <PressCenter />
        <JoinUs />
      </main>

      <Footer />
      <ChatWidget />
      <MouseGlow />
    </div>
  );
};

export default App;
