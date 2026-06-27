import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import DesignersGap from "./components/DesignersGap";
import Philosophy from "./components/Philosophy";
import PartnerNetwork from "./components/PartnerNetwork";
import VisualDictionaryPreview from "./components/VisualDictionaryPreview";
 import Quiz from "./components/Quiz"; 
import ExamplesGallery from "./components/ExamplesGallery";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";


function App() {
  const [selectedStyle, setSelectedStyle] = useState(null);

  return (
    <div className="font-sans bg-vellum">
      <Navbar />
      
      {!selectedStyle ? (
        <>
          <ErrorBoundary name="Hero"><Hero /></ErrorBoundary>
          <ErrorBoundary name="About"><About /></ErrorBoundary>
          <ErrorBoundary name="DesignersGap"><DesignersGap /></ErrorBoundary>
          <ErrorBoundary name="Philosophy"><Philosophy /></ErrorBoundary>
          <ErrorBoundary name="PartnerNetwork"><PartnerNetwork /></ErrorBoundary>
          {/* New Sneak Peek Section */}
          <ErrorBoundary name="VisualDictionaryPreview"><VisualDictionaryPreview /></ErrorBoundary>
          <ErrorBoundary name="Quiz"><Quiz onShowExamples={(style) => setSelectedStyle(style)} /></ErrorBoundary>
          <Footer />

        </>

          
        
          
      
      ) : (
        <ExamplesGallery 
          styleData={selectedStyle} 
          onBack={() => setSelectedStyle(null)} 
        />
      )}
    </div>
  );
}

export default App;