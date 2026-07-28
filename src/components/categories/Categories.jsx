import "./Categories.css";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    search: "Pizza",
  },
  {
    name: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    search: "Burger",
  },
  {
    name: "Dessert",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
    search: "Dessert",
  },
  {
    name: "Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    search: "Salad",
  },
  {
    name: "Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    search: "Pasta",
  },
  {
    name: "Seafood",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400",
    search: "Seafood",
  },
  {
    name: "Chinese",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
    search: "Chinese",
  },
  {
    name: "Chicken",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400",
    search: "Chicken",
  },
];

function Categories() {
  const navigate = useNavigate();

  return (
    <section className="categories" id="categories">
      <h2>Browse Categories</h2>

      <div className="categories-grid">
        {categories.map((item, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() =>
              navigate(
                `/search?query=${encodeURIComponent(item.search)}&type=category`
              )
            }
          >
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;