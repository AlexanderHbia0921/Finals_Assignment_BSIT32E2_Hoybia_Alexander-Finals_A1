import Navbar from "../components/Navbar";
import Header from "../components/Header";
import BioContent from "../components/BioContent";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function About() {
  return (
    <>
      <Navbar />
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a, #1e598a)",
          paddingBottom: "30px",
        }}
      >
        <Header
          title="About"
          subtitle="Learn more about my background, skills, interests, and goals as a 3rd year BSIT student and aspiring full-stack developer."
        />
      </div>

      <div
        style={{
          backgroundColor: "#f8fafc",
          minHeight: "60vh",
        }}
      >
        <PageContainer>
          <BioContent />
        </PageContainer>
      </div>

      <Footer />
    </>
  );
}