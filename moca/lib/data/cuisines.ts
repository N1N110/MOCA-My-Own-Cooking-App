import type { Cuisine } from "@/lib/types";

// Copy an entry to add a cuisine. It then appears on Home, on Cuisines, in the filters and in the recipe form by itself.
//   from: the places that belong to it   covers: recipes whose photos stand for it   first: a gentle place to start   heat: 0 to 3
// prettier-ignore
export const CUISINES: Cuisine[] = [
 {id:'caribbean', name:'Caribbean', heat:3, first:'macaroni-pie', covers:['jerk-chicken','ropa-vieja','oil-down','soup-joumou','ackee-and-saltfish'],
  from:['Jamaica','Trinidad and Tobago','Cuba','Haiti','Dominican Republic','Puerto Rico','Barbados','Saint Lucia','Grenada','Martinique','Guadeloupe','Bahamas','Curaçao'],
  line:'Smoke, coconut, lime and Scotch bonnet, and it changes from one island to the next.',
  intro:'African, Indian, Spanish, French and Indigenous cooking met on these islands, and each one kept a different mix. Expect big seasoning, slow pots and something sweet or starchy on the side.',
  taste:'Allspice, thyme, coconut, lime, green seasoning', keep:'Coconut milk, rice, beans, salt cod, plantain'},
 {id:'mexican', name:'Mexican', heat:2, first:'guacamole', covers:['tacos-al-pastor','chilaquiles-verdes','pozole-rojo','esquites'], from:['Mexico'],
  line:'Corn, chillies and lime, from street-corner cups to slow Sunday soup.',
  intro:'Most of it starts with corn. Dried chillies bring depth more than fire, and the crunch, the lime and the salsa go on at the end, at the table.',
  taste:'Dried chilli, lime, coriander, toasted corn', keep:'Corn tortillas, dried chillies, black beans, limes'},
 {id:'westafrican', name:'West African', heat:3, first:'puff-puff', covers:['jollof-rice','maafe','waakye'], from:['Nigeria','Ghana','Senegal'],
  line:'Deep red stews, peanuts and rice with a smoky edge.',
  intro:'One big pot, built on fried tomato, pepper and onion. Cooking the base until the oil rises is where the flavour comes from, so give it time.',
  taste:'Tomato, red pepper, peanut, ginger', keep:'Peanut butter, parboiled rice, tomato purée, stock'},
 {id:'indian', name:'Indian', heat:2, first:'chana-masala', covers:['butter-chicken','palak-paneer','chana-masala'], from:['India'],
  line:'Spices bloomed in hot fat, then a sauce worth mopping up.',
  intro:'Spices go in at different moments: whole ones first, ground ones next, garam masala last. Brown the onions properly and the rest is easy.',
  taste:'Cumin, coriander, ginger, garam masala', keep:'Whole and ground spices, chickpeas, yoghurt, ghee'},
 {id:'eastasian', name:'East Asian', heat:1, first:'oyakodon', covers:['bibimbap','gyoza','mapo-tofu'], from:['China','Japan','Korea'],
  line:'Fast, savoury and built around a good bowl of rice.',
  intro:'The chopping takes longer than the cooking. Have everything cut and measured before the pan gets hot, because most of these finish in minutes.',
  taste:'Soy, sesame, ginger, fermented chilli', keep:'Soy sauce, short-grain rice, sesame oil, rice vinegar'},
 {id:'italian', name:'Italian', heat:0, first:'green-spaghetti', covers:['mushroom-risotto','green-spaghetti','spaghetti-carbonara'], from:['Italy'],
  line:'A few good ingredients, and pasta water that does the work.',
  intro:'Short lists, cooked with attention. The starchy water from the pasta or the slow stirring of the rice makes the sauce, so there’s rarely any cream.',
  taste:'Olive oil, garlic, basil, hard cheese', keep:'Dried pasta, risotto rice, tinned tomatoes, parmesan'},
 {id:'mediterranean', name:'Mediterranean', heat:1, first:'hummus', covers:['shakshouka','falafel','red-lentil-salad'], from:['Tunisia','Lebanon'],
  line:'Pulses, herbs, lemon and warm bread to scoop with.',
  intro:'Plenty of vegetables, and beans and lentils in place of a lot of meat. Most of it goes in the middle of the table for everyone to share.',
  taste:'Lemon, cumin, parsley, tahini', keep:'Chickpeas, lentils, tahini, olive oil'},
 {id:'european', name:'European classics', short:'European', heat:0, first:'croque-monsieur', covers:['red-berry-tart','croque-monsieur','tarta-de-santiago'], from:['France','Spain','Denmark'],
  line:'Butter, bread and baking from France, Spain and Denmark.',
  intro:'Café lunches, winter porridge and things from the oven. Gentle flavours, exact measurements, and very good smells in the kitchen.',
  taste:'Butter, almond, vanilla, mustard', keep:'Flour, butter, eggs, almonds'}
];
