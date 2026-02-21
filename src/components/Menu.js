 import "./Menu.css";
import espresso from "../assets/espresso.jpg";
import cappuccino from "../assets/cappuccino.jpg";
import latte from "../assets/latte.jpg";
import mocha from "../assets/mocha.jpg";
import espressoo from "../assets/espressoo.jpg";

function Menu() {
 const items = [
  { name:  "Coffee", price:  "$6", image: espressoo},
  { name: "Espresso", price: "$3", image: espresso },
  { name: "Cappuccino", price: "$4", image: cappuccino },
  { name: "Latte", price: "$4.5", image: latte },
  { name: "Mocha", price: "$5", image: mocha }
];


  return (
    <section id="menu">
      <h2>Our Menu</h2>
      <div className="menu-container">
        {items.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
