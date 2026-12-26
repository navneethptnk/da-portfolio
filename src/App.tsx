import { MotionConfig } from 'framer-motion';
import { TelemetryBar } from './components/TelemetryBar';
import { HeroSection } from './components/HeroSection';
import { SelectedWork } from './components/SelectedWork';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { TrackRecord } from './components/TrackRecord';
import { CalibrationStrip } from './components/CalibrationStrip';
import { FooterContact } from './components/FooterContact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white flex flex-col">
        <TelemetryBar />
        <main className="flex-1">
          <HeroSection />
          <SelectedWork />
          <CapabilitiesMatrix />
          <TrackRecord />
          <CalibrationStrip />
        </main>
        <FooterContact />
      </div>
    </MotionConfig>
  );
}

export default App;
