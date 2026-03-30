import Navbar from "../components/Navbar";
import Header from "../components/Header";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a, #1d84d8)",
          paddingBottom: "30px",
        }}
      >
        <Header
          title="Contact"
          subtitle="Feel free to reach out if you want to connect, collaborate, discuss projects, or simply say hello."
        />
      </div>

      <div
        style={{
          backgroundColor: "#f8fafc",
          minHeight: "60vh",
        }}
      >
        <PageContainer>
          <ContactInfo />
        </PageContainer>
      </div>

      <Footer />
    </>
  );
}