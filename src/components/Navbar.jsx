function Navbar() {
  return (
    <nav
      style={{
        position:"fixed",
        width:"100%",
        top:0,
        padding:"20px 10%",
        background:"#000000dd",
        backdropFilter:"blur(10px)",
        display:"flex",
        justifyContent:"space-between",
        zIndex:100
      }}
    >
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

  <div style={{
    width:"10px",
    height:"25px",
    background:"#00A3FF"
  }}/>

  <div style={{
    width:"10px",
    height:"25px",
    background:"#5A3FFF"
  }}/>

  <div style={{
    width:"10px",
    height:"25px",
    background:"#E10600"
  }}/>

  <h2>KALANIDY A</h2>

</div>
      

      <div style={{display:"flex",gap:"20px"}}>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;