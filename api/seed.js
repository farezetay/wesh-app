import db from "./database.js";

const products = [
  {
    title: "T-shirt Essential",
    description: "T-shirt confortable en coton bio.",
    price: 29.90,
    photo: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    title: "Sweat Classic",
    description: "Sweat à capuche doux et confortable.",
    price: 59.90,
    photo: "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
  },
  {
    title: "Sneakers Urban",
    description: "Sneakers légères pour tous les jours.",
    price: 89.90,
    photo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    title: "Sac Minimal",
    description: "Sac pratique au design minimaliste.",
    price: 49.90,
    photo: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
  }
];

const insert = db.prepare(`
  INSERT INTO products (
    title,
    description,
    price,
    photo
  )
  VALUES (?, ?, ?, ?)
`);

const insertMany = db.transaction((products) => {
  for (const product of products) {
    insert.run(
      product.title,
      product.description,
      product.price,
      product.photo
    );
  }
});

insertMany(products);

console.log(`${products.length} produits ajoutés.`);