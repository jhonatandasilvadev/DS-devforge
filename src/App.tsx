import { Box, useColorModeValue } from "@chakra-ui/react";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PricingSection } from "./components/PricingSection";
import { ProcessSection } from "./components/ProcessSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ServicesSection } from "./components/ServicesSection";

function App() {
  return (
    <Box
      bg={useColorModeValue("#f8fafc", "#060b16")}
      color={useColorModeValue("gray.950", "gray.50")}
      minH="100vh"
    >
      <Header />
      <Box as="main">
        <Hero />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <AboutSection />
        <PricingSection />
        <ContactSection />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;

