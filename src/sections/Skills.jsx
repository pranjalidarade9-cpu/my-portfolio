function Skills() {
    return (
        <section className="section" id="skills">
            <h2>Skills &amp; Tools</h2>
            <p>Technologies I use to build and improve web experiences.</p>

            <div className="skills-grid">
              <article className="skill-group">
                <h3>Frontend</h3>
                <ul className="skill-list">
                  <li>React</li>
                  <li>JavaScript</li>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>Bootstrap</li>
                </ul>
              </article>

              <article className="skill-group">
                <h3>Tools</h3>
                <ul className="skill-list">
                  <li>Git</li>
                  <li>GitHub</li>
                  <li>VS Code</li>
                  <li>Vite</li>
                  <li>Visual Studio 2022</li>
                </ul>
              </article>

             <article className="skill-group">
              <h3>Backend &amp; Databases · Learning</h3>
              <ul className="skill-list">
                <li>C#</li>
                <li>ASP.NET Core MVC</li>
                <li>ASP.NET Core Web API</li>
                <li>SQL</li>
              </ul>
            </article>
            </div>
        </section>
    )
}

export default Skills