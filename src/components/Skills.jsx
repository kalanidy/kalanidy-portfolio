function Skills() {

  const skills=[
    "Python",
    "Java",
    "React",
    "SQL",
    "TensorFlow",
    "Git",
    "GitHub",
    "Machine Learning"
  ];

  return (
    <section id="skills">

      <h1 className="title">M PERFORMANCE SKILLS</h1>

      <div className="grid">
        {skills.map((s,index)=>(
          <div className="card" key={index}>
            <h2>{s}</h2>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;