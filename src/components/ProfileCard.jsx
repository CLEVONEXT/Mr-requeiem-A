import "./ProfileCard.css";
import foto from "../assets/foto.png";

export default function ProfileCard() {
  return (
    <div className="pc-card-wrapper">

      <div className="pc-behind"></div>

      <div className="pc-card-shell">

        <div className="pc-card">

          <div className="pc-inside"></div>

          <div className="pc-shine"></div>

          <div className="pc-glare"></div>

          {/* AVATAR */}
          <div className="pc-avatar-content">
            <img src={foto} alt="avatar" className="avatar" />
          </div>

          {/* TEXT */}
          <div className="pc-content">
            <div className="pc-details">
              <h3>CLEVONEXT</h3>
              
            </div>
          </div>

          {/* USER INFO */}
          <div className="pc-user-info">

            <div className="pc-user-details">
              <div className="pc-mini-avatar">
                <img src={foto} alt="mini avatar"/>
              </div>

              <div className="pc-user-text">
                <span className="pc-handle"> @arzyuanx</span>
                <span className="pc-status"><br></br>Developer </span>
              </div>
            </div>

          

          </div>

        </div>
      </div>
    </div>
  );
}