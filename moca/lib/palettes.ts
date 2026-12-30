import type { Palette } from "./types";

// Colour palettes. Copy an entry to add one; it appears in the palette picker by itself.
//   act: buttons and links   hi: highlights   ground: page background   surface: cards and panels   deep: header and dark areas
// Light and dark mode are mixed from those five. 'all', 'light' and 'dark' replace single mixed tokens (see the top of app.css).
//   face: type pairing, defined in app.css   prefer: the mode used until someone picks one   dots: the colours shown in the picker
// prettier-ignore
export const PALETTES: Palette[] = [
 // Pine and Petal: pine carries the header, footer and text; mauve is for buttons and links only; petal marks what is selected or saved;
 // almond is the surface for cards and panels; light yellow is the page.
 {id:'pine', name:'Pine and Petal', face:'yeseva', act:'#A33E40', hi:'#D1758F', ground:'#F5FBDA', surface:'#FFE7D2', deep:'#0C4535',
  dots:['#0C4535','#A33E40','#D1758F','#FFE7D2','#F5FBDA'],
  all:{r:'14px',onhi:'#04211A',on:'#F5FBDA'},
  light:{sheet:'#FCFEF2',wall:'#FAFDEA',wall2:'#EDF3CC'},
  dark:{deep:'#0C4535',bg:'#06261E',sheet:'#0B3A2D',soft:'#154E3E',ink:'#F5FBDA',act2:'#EBA3B7',wall:'#0D3A2E',wall2:'#06261E',pick:'#FFE7D2',onpick:'#04211A',band:'62%'}},
 {id:'blackberry', name:'Blackberry', face:'jost', prefer:'dark', act:'#797993', hi:'#C8C8DA', ground:'#EDEDF3', surface:'#D8D8E4', deep:'#1E1E2A',
  dots:['#1E1E2A','#302E3B','#44404D','#48485B','#797993','#FFFFFF'],
  all:{btn:'#6C6C86','btn-h':'#48485B',r:'16px'},
  light:{sheet:'#FFFFFF',act2:'#62627D'},
  dark:{deep:'#14141D',bg:'#1E1E2A',sheet:'#302E3B',soft:'#44404D',ink:'#FFFFFF',act2:'#A9A9C4',wall:'#302E3B',wall2:'#1E1E2A',pick:'#6C6C86',onpick:'#FFFFFF',band:'62%'}},
 {id:'tomato', name:'Rustic Tomato', face:'laila', act:'#B94A34', hi:'#D98A62', ground:'#F6F1E8', surface:'#E6CFAE', deep:'#7A2E24',
  dots:['#2A1412','#7A2E24','#B94A34','#D98A62','#E6CFAE','#F6F1E8'],
  all:{r:'10px',onhi:'#2A1412'},
  light:{ink:'#2A1412',pick:'#7A2E24'},
  dark:{deep:'#5A211A',bg:'#1C0D0B',sheet:'#2A1412',soft:'#47211B',wall:'#3A1B16',wall2:'#1C0D0B',ink:'#F6F1E8',onpick:'#2A1412',band:'50%'}},
 // Slow Morning: orange lights the shapes and marks what is selected, terracotta is for buttons, brown for text, sand for the page.
 {id:'slow', name:'Slow Morning', face:'marko', act:'#B65538', hi:'#FF9700', ground:'#EAD7C6', surface:'#FFF6EC', deep:'#73350C',
  dots:['#73350C','#B65538','#FF9700','#EAD7C6'],
  all:{r:'20px',onhi:'#3A1A05',on:'#FFF3E6',on2:'#EAD7C6'},
  light:{sheet:'#FFF9F2',ink:'#54250A',wall:'#F3E6DA',wall2:'#EAD7C6',act2:'#A2482D'},
  dark:{bg:'#2C1404',sheet:'#55270A',soft:'#73350C',ink:'#FFF3E6',act2:'#FFB24D',wall:'#55270A',wall2:'#2C1404',pick:'#FF9700',onpick:'#3A1A05',s1a:'.42'}},
 // Ember: made for the dark. Charcoal is the room, amber the light in it, rust the buttons, peach the text.
 {id:'ember', name:'Ember', face:'texturina', prefer:'dark', act:'#BC430D', hi:'#ED9316', ground:'#FBE6CF', surface:'#F3BF88', deep:'#241705',
  dots:['#241705','#753405','#BC430D','#ED9316','#F3BF88'],
  all:{r:'10px',onhi:'#241705',on:'#FBE6CF',on2:'#F3BF88'},
  light:{sheet:'#FFF6EB',ink:'#241705',act2:'#A3390A',pick:'#753405',s1a:'.6'},
  dark:{bg:'#241705',sheet:'#3B2409',soft:'#753405',ink:'#FBE6CF',act2:'#ED9316',wall:'#3B2409',wall2:'#241705',pick:'#ED9316',onpick:'#241705',s1a:'.42'}}
];
