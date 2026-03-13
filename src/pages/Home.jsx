import ScrollReveal from "../components/ScrollReveal";
import "./Home.css";
import profile from "../assets/profile.jpg";

export default function Home() {
  return (
    <section className="hero">

      {/* kiri */}
      <div className="about">
        <h2>Tentang Aku</h2>

        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={3}
          blurStrength={4}
        >
          Halo! Saya seorang developer yang sedang belajar React dan
          membangun website modern. Saya suka membuat tampilan UI yang
          interaktif dan menarik untuk pengguna.
        </ScrollReveal>

      </div>

      {/* kanan */}
      <div className="card">
        <img src={profile} alt="profile"/>
        <h3>CLEVONEXT</h3>
      </div>

    </section>
  );
}