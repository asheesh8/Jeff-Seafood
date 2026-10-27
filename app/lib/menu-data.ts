// Imported from the restaurant’s official 2026 lunch and dinner PDFs.
// See CONTENT-SOURCES.md. Ingredient descriptions normalized for readability.
import type { MenuItem } from './menu-types';

export const IMPORTED_MENUS: MenuItem[] = [
  {
    "id": "lunch",
    "title": "Lunch",
    "blurb": "Starters, salads, sandwiches, seafood, and pasta.",
    "sections": [
      {
        "id": "starters",
        "title": "Starters",
        "note": "",
        "status": "published",
        "dishes": [
          {
            "id": "new-england-clam-chowder",
            "name": "New England Clam Chowder",
            "description": "",
            "price": "Cup $7 / Bowl $10",
            "status": "published"
          },
          {
            "id": "bacon-wrapped-scallops",
            "name": "Bacon Wrapped Scallops",
            "description": "Vermont maple syrup",
            "price": "$20",
            "status": "published"
          },
          {
            "id": "p-e-i-mussels",
            "name": "P.E.I. Mussels",
            "description": "White wine, garlic, cream, scallions.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "calamari",
            "name": "Calamari",
            "description": "Banana peppers, hot cherry peppers, red pepper aioli.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "crab-cakes",
            "name": "Crab Cakes",
            "description": "Mango jalapeño tartar sauce, lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "escargot",
            "name": "Escargot",
            "description": "Garlic butter, Cabot cheddar.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "chilled-ahi-tuna",
            "name": "Chilled Ahi Tuna",
            "description": "Rare; sesame crust, Asian slaw, wasabi crème.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "shrimp-cocktail",
            "name": "Shrimp Cocktail",
            "description": "Seven chilled shrimp, cocktail sauce, lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-bites",
            "name": "Chicken Bites",
            "description": "Buffalo or BBQ; ranch or blue cheese dipping sauce.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-skewers",
            "name": "Chicken Skewers",
            "description": "Chilled chicken, spicy peanut sauce.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "sweet-potato-fries",
            "name": "Sweet Potato Fries",
            "description": "Maple mustard dipping sauce.",
            "price": "$11",
            "status": "published"
          },
          {
            "id": "hand-cut-french-fries",
            "name": "Hand Cut French Fries",
            "description": "",
            "price": "$7",
            "status": "published"
          }
        ]
      },
      {
        "id": "salads",
        "title": "Salads",
        "note": "Dressings: maple or plain balsamic vinaigrette, ranch, maple Dijon, blue cheese. Add grilled salmon $13, 4 oz lobster salad $20, chicken $9, shrimp $10, or anchovies $4.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-chef-salad",
            "name": "Jeff’s Chef Salad",
            "description": "Shrimp, chicken, hard-boiled egg, Cabot cheddar, tomato, carrot, red onion, croutons, mixed greens.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "b-l-t-salad",
            "name": "B.L.T. Salad",
            "description": "Warm bacon, Cabot cheddar, roasted tomatoes, croutons, mixed greens.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "caesar-salad",
            "name": "Caesar Salad",
            "description": "Parmesan, house-made Caesar dressing, lemon, croutons, romaine.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "garden-salad",
            "name": "Garden Salad",
            "description": "Tomato, carrot, red onion, croutons, mixed greens.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "greek-salad",
            "name": "Greek Salad",
            "description": "Tomato, cucumber, red onion, Kalamata olives, feta, romaine.",
            "price": "$17",
            "status": "published"
          }
        ]
      },
      {
        "id": "sandwiches",
        "title": "Sandwiches",
        "note": "Choice of French fries, coleslaw, or pasta salad. Sweet potato fries +$3.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-club",
            "name": "Jeff’s Club",
            "description": "Crab salad, turkey, bacon, lettuce, tomato, onion, mayo; three slices of bread.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "crab-salad",
            "name": "Crab Salad",
            "description": "Crab salad, lettuce, tomato, onion; choice of bread.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "lobster-roll",
            "name": "Lobster Roll",
            "description": "Maine-style; brioche top-split roll.",
            "price": "Market price",
            "status": "published"
          },
          {
            "id": "blackened-chicken",
            "name": "Blackened Chicken",
            "description": "Bacon, cheddar, lettuce, tomato, onion, red pepper aioli; brioche bun.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "crab-cake",
            "name": "Crab Cake",
            "description": "Two crab cakes, lettuce, tomato, onion, mango jalapeño tartar; brioche bun.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "reuben-panini",
            "name": "Reuben Panini",
            "description": "Pastrami, Swiss, sauerkraut, special sauce; rye.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "turkey-panini",
            "name": "Turkey Panini",
            "description": "McKenzie turkey, Cabot cheddar, bacon, maple mustard.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "b-l-t",
            "name": "B.L.T.",
            "description": "Bacon, tomato, mayo, mixed greens; toasted bread.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "fried-fish",
            "name": "Fried Fish",
            "description": "Fried haddock, lettuce, tomato, onion, mango jalapeño tartar; tortilla wrap or brioche bun.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "seafood-burger",
            "name": "Seafood Burger",
            "description": "Salmon, haddock, shrimp, scallops, crumbs, lettuce, tomato, onion, pickles; choice of sauce.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "boissoneault-burger",
            "name": "Boissoneault Burger",
            "description": "Brioche bun, lettuce, tomato, onion, house pickles; Cabot cheddar, Boucher Blue, or Swiss. Add caramelized onion or bacon $1.50. Black bean burger or grilled chicken substitution available.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "chicken-wrap",
            "name": "Chicken Wrap",
            "description": "Crispy or grilled. Buffalo or BBQ: cheddar, lettuce, tomato, onion, carrot, blue cheese or ranch. Caesar: romaine, parmesan, Caesar dressing. Gluten-free wrap +$2.",
            "price": "$16",
            "status": "published"
          }
        ]
      },
      {
        "id": "seafood-pasta",
        "title": "Seafood & Pasta",
        "note": "Seafood: choice of side. Pasta: penne or linguine; gluten-free pasta +$2.",
        "status": "published",
        "dishes": [
          {
            "id": "shrimp-scampi",
            "name": "Shrimp Scampi",
            "description": "White wine, lemon garlic butter.",
            "price": "$22",
            "status": "published"
          },
          {
            "id": "blackened-chicken-alfredo",
            "name": "Blackened Chicken Alfredo",
            "description": "Blackened chicken, Cajun parmesan.",
            "price": "$21",
            "status": "published"
          },
          {
            "id": "baked-haddock",
            "name": "Baked Haddock",
            "description": "Garlic butter, lemon garlic aioli.",
            "price": "$23",
            "status": "published"
          },
          {
            "id": "baked-stuffed-shrimp",
            "name": "Baked Stuffed Shrimp",
            "description": "Garlic butter, crabmeat stuffing, lemon garlic aioli.",
            "price": "$24",
            "status": "published"
          },
          {
            "id": "fried-haddock",
            "name": "Fried Haddock",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$23",
            "status": "published"
          },
          {
            "id": "fried-sea-scallops",
            "name": "Fried Sea Scallops",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$29",
            "status": "published"
          },
          {
            "id": "fried-shrimp",
            "name": "Fried Shrimp",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$23",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-salmon",
            "name": "Grilled or Blackened Salmon",
            "description": "Faroe Island salmon. Choice of red pepper aioli, lemon garlic aioli, or mango jalapeño tartar sauce.",
            "price": "$24",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-ahi-tuna",
            "name": "Grilled or Blackened Ahi Tuna",
            "description": "Choice of red pepper aioli, lemon garlic aioli, or mango jalapeño tartar sauce.",
            "price": "$24",
            "status": "published"
          }
        ]
      }
    ],
    "note": "Raw or undercooked meat, poultry, seafood, shellfish, or eggs may increase the risk of foodborne illness, especially for people with certain medical conditions. A 20% gratuity may be added to parties of five or more, separate checks, promotions and discounts, or checks where the signed merchant copy is not left at Jeff’s.",
    "sortOrder": 1,
    "status": "published",
    "fileUrl": null,
    "fileType": null,
    "linkUrl": null
  },
  {
    "id": "dinner",
    "title": "Dinner",
    "blurb": "Seafood, steaks, and pasta.",
    "sections": [
      {
        "id": "starters",
        "title": "Starters",
        "note": "",
        "status": "published",
        "dishes": [
          {
            "id": "new-england-clam-chowder",
            "name": "New England Clam Chowder",
            "description": "",
            "price": "Cup $7 / Bowl $10",
            "status": "published"
          },
          {
            "id": "bacon-wrapped-scallops",
            "name": "Bacon Wrapped Scallops",
            "description": "Vermont maple syrup",
            "price": "$20",
            "status": "published"
          },
          {
            "id": "p-e-i-mussels",
            "name": "P.E.I. Mussels",
            "description": "White wine, garlic, cream, scallions.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "calamari",
            "name": "Calamari",
            "description": "Banana peppers, hot cherry peppers, red pepper aioli.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "crab-cakes",
            "name": "Crab Cakes",
            "description": "Mango jalapeño tartar sauce, lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "escargot",
            "name": "Escargot",
            "description": "Garlic butter, Cabot cheddar.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "chilled-ahi-tuna",
            "name": "Chilled Ahi Tuna",
            "description": "Rare; sesame crust, Asian slaw, wasabi crème.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "shrimp-cocktail",
            "name": "Shrimp Cocktail",
            "description": "Seven chilled shrimp, cocktail sauce, lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-bites",
            "name": "Chicken Bites",
            "description": "Buffalo or BBQ; ranch or blue cheese dipping sauce.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-skewers",
            "name": "Chicken Skewers",
            "description": "Chilled chicken, spicy peanut sauce.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "sweet-potato-fries",
            "name": "Sweet Potato Fries",
            "description": "Maple mustard dipping sauce.",
            "price": "$11",
            "status": "published"
          },
          {
            "id": "hand-cut-french-fries",
            "name": "Hand Cut French Fries",
            "description": "",
            "price": "$7",
            "status": "published"
          }
        ]
      },
      {
        "id": "salads",
        "title": "Salads",
        "note": "Dressings: maple or plain balsamic vinaigrette, ranch, maple Dijon, blue cheese. Add grilled salmon $13, 4 oz lobster salad $20, chicken $9, shrimp $10, or anchovies $4.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-chef-salad",
            "name": "Jeff’s Chef Salad",
            "description": "Shrimp, chicken, hard-boiled egg, Cabot cheddar, tomato, carrot, red onion, croutons, mixed greens.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "b-l-t-salad",
            "name": "B.L.T. Salad",
            "description": "Warm bacon, Cabot cheddar, roasted tomatoes, croutons, mixed greens.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "caesar-salad",
            "name": "Caesar Salad",
            "description": "Parmesan, house-made Caesar dressing, lemon, croutons, romaine.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "garden-salad",
            "name": "Garden Salad",
            "description": "Tomato, carrot, red onion, croutons, mixed greens.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "greek-salad",
            "name": "Greek Salad",
            "description": "Tomato, cucumber, red onion, Kalamata olives, feta, romaine.",
            "price": "$17",
            "status": "published"
          }
        ]
      },
      {
        "id": "sea",
        "title": "Sea",
        "note": "Add a garden or Caesar salad for $2. Served with vegetable du jour and choice of French fries, garlic mashed potato, baked potato, or rice pilaf. Sweet potato fries +$3.",
        "status": "published",
        "dishes": [
          {
            "id": "pecan-crusted-salmon",
            "name": "Pecan Crusted Salmon",
            "description": "Faroe Island salmon, maple mustard sauce.",
            "price": "$28",
            "status": "published"
          },
          {
            "id": "baked-stuffed-shrimp",
            "name": "Baked Stuffed Shrimp",
            "description": "Crabmeat stuffing, lemon garlic aioli.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "baked-stuffed-haddock",
            "name": "Baked Stuffed Haddock",
            "description": "Seasoned crumbs, crabmeat stuffing, lemon garlic aioli.",
            "price": "$28",
            "status": "published"
          },
          {
            "id": "baked-sea-scallops",
            "name": "Baked Sea Scallops",
            "description": "Seasoned crumbs, lemon garlic aioli.",
            "price": "$30",
            "status": "published"
          },
          {
            "id": "lobster-roll",
            "name": "Lobster Roll",
            "description": "Maine-style; brioche top-split roll.",
            "price": "Market price",
            "status": "published"
          },
          {
            "id": "fried-haddock",
            "name": "Fried Haddock",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$27",
            "status": "published"
          },
          {
            "id": "fried-sea-scallops",
            "name": "Fried Sea Scallops",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$30",
            "status": "published"
          },
          {
            "id": "fried-shrimp",
            "name": "Fried Shrimp",
            "description": "House-made coleslaw; tartar or mango jalapeño tartar.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-salmon",
            "name": "Grilled or Blackened Salmon",
            "description": "Faroe Island salmon. Choice of red pepper aioli, lemon garlic aioli, or mango jalapeño tartar sauce.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-ahi-tuna",
            "name": "Grilled or Blackened Ahi Tuna",
            "description": "Choice of red pepper aioli, lemon garlic aioli, or mango jalapeño tartar sauce.",
            "price": "$27",
            "status": "published"
          }
        ]
      },
      {
        "id": "land",
        "title": "Land",
        "note": "Add a garden or Caesar salad for $2. Served with vegetable du jour and choice of French fries, garlic mashed potato, baked potato, or rice pilaf. Sweet potato fries +$3.",
        "status": "published",
        "dishes": [
          {
            "id": "ny-strip-steak",
            "name": "NY Strip Steak",
            "description": "10 oz strip, bacon jam, crispy onions.",
            "price": "$32",
            "status": "published"
          },
          {
            "id": "filet-mignon",
            "name": "Filet Mignon",
            "description": "8 oz filet, bordelaise sauce.",
            "price": "$39",
            "status": "published"
          },
          {
            "id": "boissoneault-burger",
            "name": "Boissoneault Burger",
            "description": "Brioche bun, lettuce, tomato, onion, house pickles; Cabot cheddar, Boucher Blue, or Swiss. Add caramelized onion or bacon $1.50. Black bean burger or grilled chicken substitution available.",
            "price": "$18",
            "status": "published"
          }
        ]
      },
      {
        "id": "pastas",
        "title": "Pastas",
        "note": "Choice of linguine or penne. Gluten-free pasta +$2. Add a garden or Caesar salad for $2.",
        "status": "published",
        "dishes": [
          {
            "id": "lobster-linguine",
            "name": "Lobster Linguine",
            "description": "Lobster, scallops, shrimp, basil, lemon garlic butter.",
            "price": "$34",
            "status": "published"
          },
          {
            "id": "seafood-sage-alfredo",
            "name": "Seafood Sage Alfredo",
            "description": "Lobster, scallops, shrimp, sage, creamy parmesan.",
            "price": "$34",
            "status": "published"
          },
          {
            "id": "salmon-pesto",
            "name": "Salmon Pesto",
            "description": "Faroe Island salmon, vegetables, creamy pesto.",
            "price": "$28",
            "status": "published"
          },
          {
            "id": "beef-tenderloin",
            "name": "Beef Tenderloin",
            "description": "Beef tips, bacon, cracked pepper, creamy parmesan.",
            "price": "$31",
            "status": "published"
          },
          {
            "id": "shrimp-scampi",
            "name": "Shrimp Scampi",
            "description": "White wine, lemon garlic butter.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "blackened-chicken-alfredo",
            "name": "Blackened Chicken Alfredo",
            "description": "Blackened chicken, Cajun parmesan.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "5-spice-ahi-tuna",
            "name": "5 Spice Ahi Tuna",
            "description": "Peanut noodles, scallion, bell pepper, hoisin, sriracha.",
            "price": "$29",
            "status": "published"
          }
        ]
      }
    ],
    "note": "Raw or undercooked meat, poultry, seafood, shellfish, or eggs may increase the risk of foodborne illness, especially for people with certain medical conditions. A 20% gratuity may be added to parties of five or more, separate checks, promotions and discounts, or checks where the signed merchant copy is not left at Jeff’s.",
    "sortOrder": 2,
    "status": "published",
    "fileUrl": null,
    "fileType": null,
    "linkUrl": null
  },
  {
    "id": "dessert",
    "title": "Dessert",
    "blurb": "Desserts from the dinner menu.",
    "sections": [
      {
        "id": "desserts",
        "title": "Desserts",
        "note": "",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-maple-molten-cake",
            "name": "Jeff’s Maple Molten Cake",
            "description": "Vanilla cake, creamy maple sauce, ice cream.",
            "price": "$9",
            "status": "published"
          },
          {
            "id": "peanut-butter-pie",
            "name": "Peanut Butter Pie",
            "description": "Ganache topping, chocolate cookie crust.",
            "price": "$9",
            "status": "published"
          },
          {
            "id": "carrot-cake",
            "name": "Carrot Cake",
            "description": "Spice carrot cake, cream cheese frosting, toasted coconut, walnuts.",
            "price": "$9",
            "status": "published"
          },
          {
            "id": "blondie-sundae",
            "name": "Blondie Sundae",
            "description": "Chocolate chip blondie, ice cream, caramel.",
            "price": "$9",
            "status": "published"
          },
          {
            "id": "citrus-tart",
            "name": "Citrus Tart",
            "description": "Lemon-lime curd, graham cracker crust.",
            "price": "$9",
            "status": "published"
          },
          {
            "id": "maple-cr-me-br-l-e",
            "name": "Maple Crème Brûlée",
            "description": "Custard, maple, caramelized sugar.",
            "price": "$9",
            "status": "published"
          }
        ]
      }
    ],
    "note": "",
    "sortOrder": 3,
    "status": "published",
    "fileUrl": null,
    "fileType": null,
    "linkUrl": null
  }
];
