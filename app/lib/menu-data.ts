import type { MenuItem } from './menu-types';

// Lunch and dinner transcribed from the official Fall 2026 menu PDFs.
// Existing dessert choices are retained; the fall PDFs do not list desserts.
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
            "description": "Vermont maple syrup.",
            "price": "$20",
            "status": "published"
          },
          {
            "id": "p-e-i-mussels",
            "name": "P.E.I. Mussels",
            "description": "White wine, garlic, cream, and scallions.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "calamari",
            "name": "Calamari",
            "description": "Banana peppers, hot cherry peppers, and red pepper aioli.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "crab-cakes",
            "name": "Crab Cakes",
            "description": "Mango jalapeño tartar sauce and lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "shrimp-cocktail",
            "name": "Shrimp Cocktail",
            "description": "Seven chilled shrimp, cocktail sauce, and lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-bites",
            "name": "Chicken Bites",
            "description": "Choice of buffalo, Richard’s BBQ, Korean BBQ, or maple mustard.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "french-onion-dip",
            "name": "French Onion Dip",
            "description": "House-made potato chips.",
            "price": "$14",
            "status": "published"
          },
          {
            "id": "sweet-potato-fries",
            "name": "Sweet Potato Fries",
            "description": "Maple mustard.",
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
        "note": "Dressings: maple or plain balsamic vinaigrette, ranch, maple Dijon, or blue cheese. Add grilled salmon $15, 4 oz lobster salad $25, chicken $9, shrimp $10, or anchovies $4.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-chef-salad",
            "name": "Jeff’s Chef Salad",
            "description": "Shrimp, chicken, hard-boiled egg, Cabot cheddar, tomato, carrot, red onion, and croutons on mixed greens.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "b-l-t-salad",
            "name": "B.L.T. Salad",
            "description": "Warm bacon, Cabot cheddar, roasted tomatoes, and croutons on mixed greens.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "caesar-salad",
            "name": "Caesar Salad",
            "description": "Grated Parmesan, house-made Caesar dressing, lemon, and croutons on romaine.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "garden-salad",
            "name": "Garden Salad",
            "description": "Tomato, carrot, red onion, and croutons on mixed greens.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "harvest-salad",
            "name": "Harvest Salad",
            "description": "Butternut squash, red onion, tomato, craisins, and pepitas on mixed greens.",
            "price": "$17",
            "status": "published"
          }
        ]
      },
      {
        "id": "sandwiches",
        "title": "Sandwiches",
        "note": "Side choices: house chips, coleslaw, pasta salad, rice pilaf, or vegetable du jour. French or sweet potato fries +$3.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-club",
            "name": "Jeff’s Club",
            "description": "Crab salad, turkey, bacon, lettuce, tomato, onion, and mayo on three slices of bread.",
            "price": "$19",
            "status": "published"
          },
          {
            "id": "crab-salad",
            "name": "Crab Salad",
            "description": "Crab salad, lettuce, tomato, and onion on a brioche bun.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "lobster-roll",
            "name": "Lobster Roll",
            "description": "Maine-style on a brioche split-top roll.",
            "price": "$37",
            "status": "published"
          },
          {
            "id": "blackened-chicken",
            "name": "Blackened Chicken",
            "description": "Bacon, cheddar, lettuce, tomato, onion, and red pepper aioli on a brioche bun.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "crab-cake",
            "name": "Crab Cake",
            "description": "Two crab cakes, lettuce, tomato, onion, and mango jalapeño tartar on a brioche bun.",
            "price": "$17",
            "status": "published"
          },
          {
            "id": "turkey-panini",
            "name": "Turkey Panini",
            "description": "McKenzie turkey, Cabot cheddar, bacon, and maple mustard.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "b-l-t",
            "name": "B.L.T.",
            "description": "Bacon, tomato, mayo, and mixed greens on toasted bread.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "fried-fish",
            "name": "Fried Fish",
            "description": "Fried haddock, lettuce, tomato, onion, and mango jalapeño tartar in a tortilla wrap or brioche bun.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "chicken-wrap",
            "name": "Chicken Wrap",
            "description": "Grilled or crispy chicken. Buffalo or BBQ with cheddar, lettuce, tomato, onion, and carrot; or Caesar with romaine and Parmesan. Gluten-free wrap +$2.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "boissoneault-burger",
            "name": "Boissoneault Burger",
            "description": "8 oz burger on brioche with lettuce, tomato, onion, and pickle; Cabot cheddar, American, or Swiss. Caramelized onion or bacon +$1.50. Substitute a black bean burger or grilled chicken.",
            "price": "$19",
            "status": "published"
          }
        ]
      },
      {
        "id": "seafood-pasta",
        "title": "Seafood",
        "note": "Side choices: house chips, coleslaw, pasta salad, rice pilaf, or vegetable du jour. French or sweet potato fries +$3. Sauces: red pepper aioli, lemon garlic aioli, tartar, mango jalapeño tartar, or maple mustard.",
        "status": "published",
        "dishes": [
          {
            "id": "baked-haddock",
            "name": "Baked Haddock",
            "description": "Garlic butter, crumbs, and lemon garlic aioli.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "baked-stuffed-shrimp",
            "name": "Baked Stuffed Shrimp",
            "description": "Garlic butter, crabmeat stuffing, and lemon garlic aioli.",
            "price": "$24",
            "status": "published"
          },
          {
            "id": "fried-haddock",
            "name": "Fried Haddock",
            "description": "House-made coleslaw and choice of tartar or mango jalapeño tartar.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "fried-sea-scallops",
            "name": "Fried Sea Scallops",
            "description": "House-made coleslaw and choice of tartar or mango jalapeño tartar.",
            "price": "$32",
            "status": "published"
          },
          {
            "id": "fried-shrimp",
            "name": "Fried Shrimp",
            "description": "House-made coleslaw and choice of tartar or mango jalapeño tartar.",
            "price": "$24",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-salmon",
            "name": "Grilled or Blackened Salmon",
            "description": "Faroe Island salmon with choice of sauce.",
            "price": "$24",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-ahi-tuna",
            "name": "Grilled or Blackened Ahi Tuna",
            "description": "Cooked to your preferred temperature, with choice of sauce.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "seafood-stew",
            "name": "Seafood Stew",
            "description": "Scallops, shrimp, salmon, and mussels; Cajun or bouillabaisse. No sides.",
            "price": "$30",
            "status": "published"
          }
        ]
      },
      {
        "id": "pasta",
        "title": "Pasta",
        "note": "Choice of penne or linguine. Gluten-free pasta +$3.",
        "status": "published",
        "dishes": [
          {
            "id": "shrimp-scampi",
            "name": "Shrimp Scampi",
            "description": "White wine and lemon garlic butter.",
            "price": "$22",
            "status": "published"
          },
          {
            "id": "blackened-chicken-alfredo",
            "name": "Blackened Chicken Alfredo",
            "description": "Blackened chicken and Cajun Parmesan sauce.",
            "price": "$21",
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
            "description": "Vermont maple syrup.",
            "price": "$20",
            "status": "published"
          },
          {
            "id": "p-e-i-mussels",
            "name": "P.E.I. Mussels",
            "description": "White wine, garlic, cream, and scallions.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "calamari",
            "name": "Calamari",
            "description": "Banana peppers, hot cherry peppers, and red pepper aioli.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "crab-cakes",
            "name": "Crab Cakes",
            "description": "Mango jalapeño tartar sauce and lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "shrimp-cocktail",
            "name": "Shrimp Cocktail",
            "description": "Seven chilled shrimp, cocktail sauce, and lemon.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "chicken-bites",
            "name": "Chicken Bites",
            "description": "Choice of buffalo, Richard’s BBQ, Korean BBQ, or maple mustard.",
            "price": "$15",
            "status": "published"
          },
          {
            "id": "french-onion-dip",
            "name": "French Onion Dip",
            "description": "House-made potato chips.",
            "price": "$14",
            "status": "published"
          },
          {
            "id": "sweet-potato-fries",
            "name": "Sweet Potato Fries",
            "description": "Maple mustard.",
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
        "note": "Dressings: maple or plain balsamic vinaigrette, ranch, maple Dijon, or blue cheese. Add grilled salmon $15, 4 oz lobster salad $25, chicken $9, shrimp $10, or anchovies $4.",
        "status": "published",
        "dishes": [
          {
            "id": "jeff-s-chef-salad",
            "name": "Jeff’s Chef Salad",
            "description": "Shrimp, chicken, hard-boiled egg, Cabot cheddar, tomato, carrot, red onion, and croutons on mixed greens.",
            "price": "$18",
            "status": "published"
          },
          {
            "id": "b-l-t-salad",
            "name": "B.L.T. Salad",
            "description": "Warm bacon, Cabot cheddar, roasted tomatoes, and croutons on mixed greens.",
            "price": "$16",
            "status": "published"
          },
          {
            "id": "caesar-salad",
            "name": "Caesar Salad",
            "description": "Grated Parmesan, house-made Caesar dressing, lemon, and croutons on romaine.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "garden-salad",
            "name": "Garden Salad",
            "description": "Tomato, carrot, red onion, and croutons on mixed greens.",
            "price": "$13",
            "status": "published"
          },
          {
            "id": "harvest-salad",
            "name": "Harvest Salad",
            "description": "Butternut squash, red onion, tomato, craisins, and pepitas on mixed greens.",
            "price": "$17",
            "status": "published"
          }
        ]
      },
      {
        "id": "sea",
        "title": "Sea",
        "note": "Served with vegetable du jour and choice of side. Add a garden or Caesar salad for $3. Sides: garlic mashed potato, rice pilaf, baked potato, French fries, sweet potato fries (+$3), or vegetables du jour. Sauces: roasted red pepper aioli, lemon garlic aioli, maple mustard, tartar, mango jalapeño tartar, or Korean BBQ.",
        "status": "published",
        "dishes": [
          {
            "id": "pecan-crusted-salmon",
            "name": "Pecan Crusted Salmon",
            "description": "Faroe Island salmon, pecan crust, and maple mustard.",
            "price": "$29",
            "status": "published"
          },
          {
            "id": "baked-stuffed-shrimp",
            "name": "Baked Stuffed Shrimp",
            "description": "Crabmeat stuffing and lemon garlic aioli.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "baked-stuffed-haddock",
            "name": "Baked Stuffed Haddock",
            "description": "Crumbs, crabmeat stuffing, and lemon garlic aioli.",
            "price": "$29",
            "status": "published"
          },
          {
            "id": "baked-sea-scallops",
            "name": "Baked Sea Scallops",
            "description": "Seasoned crumbs and lemon garlic aioli.",
            "price": "$32",
            "status": "published"
          },
          {
            "id": "lobster-roll",
            "name": "Lobster Roll",
            "description": "Maine-style on a brioche split-top roll.",
            "price": "$37",
            "status": "published"
          },
          {
            "id": "korean-bbq-ahi-tuna",
            "name": "Korean BBQ Ahi Tuna",
            "description": "House-made Korean BBQ and sesame slaw.",
            "price": "$28",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-salmon",
            "name": "Grilled or Blackened Salmon",
            "description": "Faroe Island salmon with choice of sauce.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "grilled-or-blackened-ahi-tuna",
            "name": "Grilled or Blackened Ahi Tuna",
            "description": "Cooked to your preferred temperature, with choice of sauce.",
            "price": "$27",
            "status": "published"
          },
          {
            "id": "seafood-stew",
            "name": "Seafood Stew",
            "description": "Scallops, shrimp, salmon, and mussels; Cajun or bouillabaisse. No sides.",
            "price": "$34",
            "status": "published"
          }
        ]
      },
      {
        "id": "land",
        "title": "Land",
        "note": "Served with vegetable du jour and choice of side. Add a garden or Caesar salad for $3. Sides: garlic mashed potato, rice pilaf, baked potato, French fries, sweet potato fries (+$3), or vegetables du jour.",
        "status": "published",
        "dishes": [
          {
            "id": "ny-strip-steak",
            "name": "NY Strip Steak",
            "description": "10 oz strip, bacon jam, and crispy onions.",
            "price": "$38",
            "status": "published"
          },
          {
            "id": "filet-mignon",
            "name": "Filet Mignon",
            "description": "8 oz filet and bordelaise sauce.",
            "price": "$43",
            "status": "published"
          },
          {
            "id": "the-gladstone",
            "name": "The Gladstone",
            "description": "Chicken breast, apple, bacon, and cheddar stuffing, and maple mustard.",
            "price": "$31",
            "status": "published"
          },
          {
            "id": "boissoneault-burger",
            "name": "Boissoneault Burger",
            "description": "8 oz burger on brioche with lettuce, tomato, onion, and pickle; Cabot cheddar, American, or Swiss. Caramelized onion or bacon +$1.50. Substitute a black bean burger or grilled chicken. Served with choice of side.",
            "price": "$19",
            "status": "published"
          }
        ]
      },
      {
        "id": "fryer",
        "title": "From the Fryer",
        "note": "",
        "status": "published",
        "dishes": [
          {
            "id": "fried-haddock",
            "name": "Fried Haddock",
            "description": "House-made coleslaw, choice of side, and tartar or mango jalapeño tartar.",
            "price": "$29",
            "status": "published"
          },
          {
            "id": "fried-sea-scallops",
            "name": "Fried Sea Scallops",
            "description": "House-made coleslaw, choice of side, and tartar or mango jalapeño tartar.",
            "price": "$34",
            "status": "published"
          },
          {
            "id": "fried-shrimp",
            "name": "Fried Shrimp",
            "description": "House-made coleslaw, choice of side, and tartar or mango jalapeño tartar.",
            "price": "$26",
            "status": "published"
          }
        ]
      },
      {
        "id": "pastas",
        "title": "Pastas",
        "note": "Choice of penne or linguine. Gluten-free pasta +$2.",
        "status": "published",
        "dishes": [
          {
            "id": "lobster-linguine",
            "name": "Lobster Linguine",
            "description": "Lobster, scallops, shrimp, basil, and lemon garlic butter.",
            "price": "$36",
            "status": "published"
          },
          {
            "id": "seafood-sage-alfredo",
            "name": "Seafood Sage Alfredo",
            "description": "Lobster, scallops, shrimp, sage, and creamy Parmesan sauce.",
            "price": "$36",
            "status": "published"
          },
          {
            "id": "beef-tenderloin",
            "name": "Beef Tenderloin",
            "description": "Beef tips, bacon, cracked pepper, and creamy Parmesan sauce.",
            "price": "$34",
            "status": "published"
          },
          {
            "id": "shrimp-scampi",
            "name": "Shrimp Scampi",
            "description": "White wine and lemon garlic butter.",
            "price": "$26",
            "status": "published"
          },
          {
            "id": "blackened-chicken-alfredo",
            "name": "Blackened Chicken Alfredo",
            "description": "Blackened chicken and Cajun Parmesan sauce.",
            "price": "$25",
            "status": "published"
          },
          {
            "id": "lobster-mac-cheese",
            "name": "Lobster Mac & Cheese",
            "description": "Lobster, penne, and bread crumbs.",
            "price": "$40",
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
    "blurb": "Please ask about today’s dessert selection.",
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
