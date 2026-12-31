import type { Palette } from "./types";

// Colour palettes. Copy an entry to add one; it appears in the palette picker by itself.
// The first one is what MOCA opens with.
//   act: buttons and links   hi: highlights   ground: page background   surface: cards and panels   deep: header and dark areas
// Light and dark mode are mixed from those five. 'all', 'light' and 'dark' replace single mixed tokens (see the top of moca.css).
//   face: type pairing, defined in moca.css   prefer: the mode used until someone picks one   dots: the colours shown in the picker
// prettier-ignore
export const PALETTES: Palette[] = [
 // Coffee and Matcha: forest is the header, footer and Cook Mode; coffee is for buttons and links; caramel marks what is selected or saved; matcha is the soft surface.
 {id:'matcha', name:'Coffee and Matcha', face:'almendra', act:'#7A4623', hi:'#C89A6A', ground:'#F1EADA', surface:'#CFDDA8', deep:'#475020',
  dots:['#112006','#475020','#7A4623','#C89A6A','#CFDDA8','#F1EADA'],
  all:{r:'12px',onhi:'#112006',on:'#F1EADA',on2:'#CFDDA8'},
  light:{sheet:'#FBF7EC',ink:'#112006',wall:'#F7F2E6',wall2:'#E6DDC6',pick:'#475020'},
  dark:{deep:'#343C15',bg:'#112006',sheet:'#25330F',soft:'#475020',ink:'#F1EADA',act2:'#CFDDA8',wall:'#25330F',wall2:'#112006',pick:'#CFDDA8',onpick:'#112006',btn:'#8A5530',band:'58%'}},
 // Strawberry Croissant: chocolate for text and dark areas, strawberry only for buttons and links, butter marks what is selected, crust colours the shapes.
 {id:'croissant', name:'Strawberry Croissant', face:'caprasimo', act:'#D12323', hi:'#DBD294', ground:'#F5EBE2', surface:'#EBD3BF', deep:'#451D07',
  dots:['#451D07','#AD734E','#D12323','#DBD294','#F5EBE2'],
  all:{r:'22px',onhi:'#451D07',on:'#F5EBE2',on2:'#DBD294',btn:'#C81F1F',ring:'#AD734E'},
  light:{sheet:'#FFFAF5',ink:'#451D07',act2:'#BD1C1C',wall:'#FBF5EF',wall2:'#EADACB'},
  dark:{bg:'#260F03',sheet:'#451D07',soft:'#6B3A1E',ink:'#F5EBE2',act2:'#DBD294',wall:'#451D07',wall2:'#260F03',pick:'#DBD294',onpick:'#451D07',band:'50%'}},
 // Kitchen Garden: dark leaf for the header and text, leaf for buttons and links, honey marks what is selected, sage and sand are the surfaces.
 {id:'garden', name:'Kitchen Garden', face:'fredoka', act:'#467048', hi:'#DFAE48', ground:'#FFFDF1', surface:'#AAB883', deep:'#335441',
  dots:['#335441','#467048','#AAB883','#DFAE48','#CCBF9D','#FFFDF1'],
  all:{r:'24px',onhi:'#1B2E22',on:'#FFFDF1',on2:'#D9E0C4'},
  light:{sheet:'#FFFFFA',soft:'#E1E6CE',ink:'#1F3529',act2:'#3B623E',wall:'#FFFEF8',wall2:'#F1ECD9'},
  dark:{deep:'#27422F',bg:'#14231B',sheet:'#22382B',soft:'#335441',ink:'#FFFDF1',act2:'#DFAE48',wall:'#22382B',wall2:'#14231B',pick:'#DFAE48',onpick:'#1B2E22',band:'55%'}},
 // Ember: made for the dark. Charcoal is the room, amber the light in it, rust the buttons, peach the text.
 {id:'ember', name:'Ember', face:'texturina', prefer:'dark', act:'#BC430D', hi:'#ED9316', ground:'#FBE6CF', surface:'#F3BF88', deep:'#241705',
  dots:['#241705','#753405','#BC430D','#ED9316','#F3BF88'],
  all:{btn:'#B23F0C',r:'10px',onhi:'#241705',on:'#FBE6CF',on2:'#F3BF88'},
  light:{sheet:'#FFF6EB',ink:'#241705',act2:'#A3390A',pick:'#753405',s1a:'.6'},
  dark:{bg:'#241705',sheet:'#3B2409',soft:'#753405',ink:'#FBE6CF',act2:'#ED9316',wall:'#3B2409',wall2:'#241705',pick:'#ED9316',onpick:'#241705',s1a:'.42'}},
 // Northern Lights: made for the dark. Indigo and violet are the night, cyan the buttons and links, rosy taupe marks what is selected.
 {id:'aurora', name:'Northern Lights', face:'bodoni', prefer:'dark', act:'#4B8F8C', hi:'#C5979D', ground:'#EFE8EE', surface:'#E2D0D8', deep:'#2B193D',
  dots:['#2B193D','#2C365E','#484D6D','#4B8F8C','#C5979D'],
  all:{r:'18px',btn:'#37716E',onhi:'#2B193D',on:'#F6EFF3',on2:'#D9B9BE'},
  light:{sheet:'#FCF9FB',ink:'#2B193D',act2:'#2F6461',pick:'#2C365E',wall:'#F6F1F5',wall2:'#E2D8E4'},
  dark:{bg:'#1D1330',sheet:'#2C365E',soft:'#484D6D',ink:'#F6EFF3',act2:'#8FD0CB',wall:'#2C365E',wall2:'#1D1330',pick:'#C5979D',onpick:'#2B193D',band:'52%'}},
 // Violet Hour: forest carries the header and footer, lilac is for buttons and links, pale lilac marks what is selected, cloud is the page.
 {id:'violet', name:'Violet Hour', face:'garamond', act:'#5F4588', hi:'#A094D6', ground:'#F0EFF5', surface:'#D2D1DF', deep:'#254031',
  dots:['#254031','#3F3356','#5F4588','#A094D6','#D2D1DF'],
  all:{r:'99px',onhi:'#1E1830',on:'#F4F3F9',on2:'#D2D1DF'},
  light:{sheet:'#FCFCFE',ink:'#2F2542',pick:'#254031',wall:'#F8F7FB',wall2:'#E2E1EC'},
  dark:{bg:'#18291F',sheet:'#3F3356',soft:'#574577',ink:'#F4F3F9',act2:'#C4BBF0',wall:'#254031',wall2:'#18291F',btn:'#6D509C',pick:'#A094D6',onpick:'#1E1830',band:'55%'}},
 // Midnight Banquet: onyx is the room, rose the candlelight on what is selected, plum the buttons, olive the greenery, pearl the text.
 {id:'banquet', name:'Midnight Banquet', face:'cormorant', prefer:'dark', act:'#623C6E', hi:'#DEA0AB', ground:'#EBE4E5', surface:'#E8CDD2', deep:'#1B111E',
  dots:['#080808','#424937','#623C6E','#DEA0AB','#EBE4E5'],
  all:{r:'6px',onhi:'#080808',on:'#F5F0F1',on2:'#DEA0AB'},
  light:{sheet:'#FBF8F8',ink:'#17101A',pick:'#424937',wall:'#F4EFF0',wall2:'#DDD3D6'},
  dark:{deep:'#0C080D',bg:'#080808',sheet:'#251A2A',soft:'#424937',ink:'#F5F0F1',act2:'#DEA0AB',wall:'#17101A',wall2:'#080808',btn:'#75497F',pick:'#DEA0AB',onpick:'#080808',band:'60%'}}
];
