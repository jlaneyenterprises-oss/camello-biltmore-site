export type DietaryIcon = "GF" | "V" | "VG" | "SF" | "SP";

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  dietary?: DietaryIcon[];
  featured?: boolean;
  image?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

export const menuSections: MenuSection[] = [
  {
    id: "appetizers",
    name: "Para Empezar",
    description: "Small plates to begin your evening",
    items: [
      {
        name: "Guacamole Tableside",
        description:
          "Fresh Hass avocado prepared to order with serrano chile, cilantro, white onion, and lime. Served with house-made totopos.",
        price: 18,
        dietary: ["GF", "V", "VG"],
      },
      {
        name: "Queso Fundido",
        description:
          "Oaxacan cheese melted in a cast-iron skillet with roasted poblano rajas, chorizo, and warm flour tortillas.",
        price: 16,
      },
      {
        name: "Ceviche de Camarón",
        description:
          "Gulf shrimp cured in citrus with cucumber, red onion, tomato, avocado, and Valentina hot sauce. Served with tostadas.",
        price: 19,
        dietary: ["GF", "SF"],
      },
      {
        name: "Sopes Trio",
        description:
          "Three hand-pressed corn sopes topped with black beans, choice of carnitas, chicken tinga, or hongos, finished with crema and queso fresco.",
        price: 15,
        featured: true,
        image: "/images/food/sopes-trio.jpg",
      },
      {
        name: "Elote Asado",
        description:
          "Grilled Mexican street corn with chipotle mayo, cotija cheese, lime, and Tajín. A classic elevated.",
        price: 12,
        dietary: ["GF", "V"],
      },
    ],
  },
  {
    id: "entrees",
    name: "Platos Fuertes",
    description: "Signature dishes from Chef Julio's kitchen",
    items: [
      {
        name: "Chile en Nogada",
        description:
          "Roasted poblano stuffed with picadillo of pork, dried fruit, and spices, draped in walnut cream sauce with pomegranate seeds. A celebration of Mexico's culinary heritage.",
        price: 34,
        featured: true,
        image: "/images/food/chile-en-nogada.jpg",
      },
      {
        name: "Mole Enchiladas",
        description:
          "Three corn tortillas filled with shredded chicken, blanketed in our 30-ingredient mole negro built over three days. Topped with sesame seeds and crema.",
        price: 28,
        featured: true,
        image: "/images/food/mole-enchiladas.jpg",
      },
      {
        name: "Tres Moles Plate",
        description:
          "A tasting of Chef Julio's three signature moles — negro, rojo, and verde — over enchiladas with queso fresco and microgreens.",
        price: 32,
        featured: true,
        image: "/images/food/tres-moles.jpg",
      },
      {
        name: "Pescado a la Talla",
        description:
          "Whole grilled branzino butterflied and basted in adobo rojo and adobo verde, served with rice, black beans, and grilled lime.",
        price: 42,
        dietary: ["GF", "SF"],
      },
      {
        name: "Baja Fish Tacos",
        description:
          "Beer-battered cod with shredded cabbage, chipotle crema, pico de gallo, and salsa verde in warm corn tortillas.",
        price: 22,
        dietary: ["SF"],
        image: "/images/food/fish-tacos.jpg",
      },
      {
        name: "Carne Asada",
        description:
          "12oz grilled prime skirt steak with chimichurri, charred spring onions, roasted jalapeño, and warm tortillas.",
        price: 38,
        dietary: ["GF"],
      },
      {
        name: "Cochinita Pibil",
        description:
          "Slow-roasted pork marinated in achiote and bitter orange, wrapped in banana leaf. Served with pickled red onion and habanero salsa.",
        price: 29,
        dietary: ["GF"],
      },
    ],
  },
  {
    id: "lunch",
    name: "Lunch",
    description: "Weekday lunch service, Monday through Friday",
    items: [
      {
        name: "Torta de Carnitas",
        description:
          "Crispy pork carnitas on telera roll with refried black beans, avocado, pickled jalapeño, and chipotle mayo. Served with house salad.",
        price: 18,
      },
      {
        name: "Ensalada Camello",
        description:
          "Mixed greens, grilled chicken, avocado, jicama, corn, black beans, pepitas, and citrus-chipotle vinaigrette.",
        price: 17,
        dietary: ["GF"],
      },
      {
        name: "Taco Plate",
        description:
          "Three tacos, choice of carne asada, al pastor, chicken tinga, or mushroom. Served with rice and beans.",
        price: 19,
      },
      {
        name: "Pozole Rojo",
        description:
          "Traditional red pozole with hominy, shredded pork, garnished with cabbage, radish, oregano, and tostadas.",
        price: 16,
        dietary: ["GF"],
      },
    ],
  },
  {
    id: "cocktails",
    name: "Cócteles",
    description: "Craft agave-based cocktails and classic Mexican libations",
    items: [
      {
        name: "Camello Margarita",
        description:
          "Our signature — Casamigos Blanco, fresh lime, agave nectar, splash of blood orange, Tajín rim.",
        price: 18,
        dietary: ["V", "GF"],
      },
      {
        name: "Mezcal Negroni",
        description:
          "Del Maguey Vida mezcal, Campari, sweet vermouth, orange peel. Smoky and bittersweet.",
        price: 19,
      },
      {
        name: "Paloma Rosa",
        description:
          "Espolón Reposado, fresh grapefruit, lime, hibiscus syrup, Topo Chico, pink salt rim.",
        price: 17,
        dietary: ["V", "GF"],
      },
      {
        name: "Oaxacan Old Fashioned",
        description:
          "Mezcal, reposado tequila, agave, mole bitters. Stirred, served over a large ice sphere.",
        price: 20,
      },
      {
        name: "Agua Fresca del Día",
        description:
          "Rotating seasonal agua fresca — horchata, tamarindo, jamaica, or mango. Non-alcoholic or spiked with your spirit of choice.",
        price: 8,
        dietary: ["V", "VG", "GF"],
      },
    ],
  },
];

export const dietaryLabels: Record<DietaryIcon, string> = {
  GF: "Gluten-Free",
  V: "Vegetarian",
  VG: "Vegan",
  SF: "Seafood",
  SP: "Spicy",
};
