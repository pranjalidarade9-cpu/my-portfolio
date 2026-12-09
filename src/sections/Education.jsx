function Education() {
  return (
    <section className="section" id="education">
      <h2>Education</h2>
      <p>My academic background.</p>

      <div className="education-grid">
        <article className="education-card">
          <p className="education-date">2019</p>
          <h3>10th Standard</h3>
          <p>M.M Nirali Vidyalaya Pathardi</p>
          <p>Score: 79%</p>
        </article>

        <article className="education-card">
          <p className="education-date">2022</p>
          <h3>Diploma in Computer Engineering</h3>
          <p>Government Polytechnic, Ahilyanagar</p>
          <p>Score: 81.60%</p>
        </article>

        <article className="education-card">
          <p className="education-date">2025</p>
          <h3>Bachelor of Engineering in Computer Engineering</h3>
          <p>Shri Chatrapati Shivaji Maharaj College of Engineering Nepti, Ahilyanagar</p>
        </article>
      </div>
    </section>
  )
}

export default Education