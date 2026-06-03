function Projects() {

  return (
    <section id="projects">

      <h1 className="title">
        BMW GARAGE PROJECTS
      </h1>

      <div className="grid">
        <div className="card">
          <h2>Pet-Adoption-Management-System</h2>
          <p>
            A user-friendly desktop application for streamlining the pet adoption process at animal shelters and adoption centers. Developed in Python with a Tkinter graphical user interface, the system integrates seamlessly with a backend database to securely manage pets, adopters, and adoption records.
          </p>
        </div>

        <div className="card">
          <h2>Proctoring System</h2>
          <p>
            Developed an intelligent online proctoring platform that ensures exam integrity through real-time candidate monitoring, activity tracking, and automated detection of suspicious behavior. The system leverages AI and computer vision techniques to identify potential malpractice during remote examinations while providing administrators with monitoring and reporting capabilities.
        </p>
        </div>

        <div className="card">
          <h2>Brain Tumor Detection</h2>
          <p>
            Developed a deep learning-based brain tumor detection system using MobileNetV2 and 
            transfer learning to classify MRI scans with high accuracy. Integrated Grad-CAM 
            visualization to generate explainable AI heatmaps, highlighting regions that 
            influenced model predictions and improving model interpretability for medical applications.
          </p>
        </div>

        <div className="card">
          <h2>UEBA System</h2>
          <p>
            Built an intelligent behavior analytics system that monitors user activities, 
            detects anomalies, and generates threat scores using machine learning models 
            such as Isolation Forest and LSTM. Developed an admin dashboard for 
            real-time threat monitoring, alert management, and automated response actions 
            to enhance organizational security.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Projects;