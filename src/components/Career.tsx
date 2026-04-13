import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Science</h4>
                <h5>National University of Sciences and Technology (NUST)</h5>
              </div>
              <h3>2025–2029</h3>
            </div>
            <p>
              Currently pursuing a Bachelor's degree in Computer Science at NUST,
              Islamabad, Pakistan. Focused on full stack development, AI/ML, and
              building modern, scalable software solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Build Link — Full Stack Web App</h4>
                <h5>Personal Project</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed a full stack web application for managing and sharing
              useful links. Built using modern web technologies (HTML, CSS,
              JavaScript, React) on the frontend, with Node.js/Express on the
              backend for server-side logic and database handling. Focused on
              creating a clean UI and efficient data management system.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI News Summariser</h4>
                <h5>AI-Powered Application</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              A modular Spring Boot orchestrator that builds a multimodal news
              pipeline by integrating AssemblyAI voice-to-text with Gemini 3
              Flash for high-speed, automated summarization. Leverages
              professional OOP principles and a cost-neutral API architecture to
              transform real-time spoken queries into structured, downloadable
              intelligence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
