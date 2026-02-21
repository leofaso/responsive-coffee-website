import "./Hero.css";
import newBg from '../assets/newBg.jpg';


function Hero() {
  return (
    <section id="hero" className="hero">
     
      <div className="hero" style={{ background: `url(${newBg}) center/cover no-repeat` }}>
       <div className="overlay">
        <h1 className="hero-title">Premium Coffee Experience</h1>
        <p className="hero-description">Freshly brewed happiness in every cup.</p>
        <a href="#menu"><button>View Menu</button></a>
      </div>
  
</div>

    </section>
  );
}

export default Hero;