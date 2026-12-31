import Hero from "../components/Hero";
import CoursesSection from "../components/CoursesSection";
import OnlineStudySection from "../components/OnlineStudySection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import JourneySection from "../components/JourneySection";

export default function HomePage({ onApplyClick, selectedCourse }) {
  return (
    <>
      <Hero onApplyClick={onApplyClick} />
      <JourneySection onApplyClick={onApplyClick} />
      <CoursesSection onApplyClick={onApplyClick} />
      <OnlineStudySection onApplyClick={onApplyClick} />
      <AboutSection onApplyClick={onApplyClick} />
      <ContactSection selectedCourse={selectedCourse} />
    </>
  );
}