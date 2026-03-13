export default function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "NodeJS",
    "Cyber Security"
  ]

  return (
    <section id="skills" style={{padding:"100px",textAlign:"center"}}>

      <h2>Skills</h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(3,1fr)",
        gap:"20px",
        maxWidth:"600px",
        margin:"auto"
      }}>

        {skills.map((skill,index)=>(
          <div key={index} style={{
            border:"1px solid gray",
            padding:"20px"
          }}>
            {skill}
          </div>
        ))}

      </div>

    </section>
  )
}