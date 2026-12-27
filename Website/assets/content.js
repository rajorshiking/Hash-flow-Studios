// Editable studio information. Leave unpublished fields empty.
const profile={
 email:"hashflowstudio@gmail.com",
 booking:"",
 instagram:"https://www.instagram.com/hashflowstudio?avpt=ODB6dXVsYnlubXNq",
 instagramHandle:"@hashflowstudio",
 people:[
  {
   name:"Ayush Choubey",
   role:"CEO",
   portrait:"assets/team/ayush-portrait.webp",
   portfolio:"https://ayushchoubey.vercel.app/",
   projects:[
    {
     title:"Behind the Scene",
     category:"Graphic design",
     src:"assets/team/ayush-bts.webp",
     description:"Editorial poster framing a videographer behind oversized photographic typography."
    },
    {
     title:"One campus, multiple opportunities",
     category:"Campus carousel",
     src:"assets/team/ayush-campus.webp",
     description:"Visual campaign cover and carousel created for Asansol Engineering College social media."
    },
    {
     title:"Vichaar Verse",
     category:"Video editing · 00:36",
     src:"assets/team/ayush-vichaar.webp",
     description:"Vertical split-screen highlights cut of the group discussion knockouts from semi-finals to the finale."
    },
    {
     title:"Kinetic Self-Portrait",
     category:"Motion graphics · 01:07",
     src:"assets/team/ayush-intro.webp",
     description:"Beat-synced kinetic typography reel pairing crimson editorial framing on warm ivory with graphic motifs."
    },
    {
     title:"Alternate Cut — UI Motion",
     category:"Motion graphics · 01:07",
     src:"assets/team/ayush-alternate.webp",
     description:"Dark-mode alternate motion pass built around floating interface windows, luminous cards and fluid type."
    }
   ]
  },
  {
   name:"Rajorshi Mukherjee",
   role:"Co-founder",
   projects:[]
  },
  {
   name:"Sudip Chakaraborty",
   role:"Co-founder",
   portrait:"assets/team/sudip-portrait.webp",
   portfolio:"https://sudipchakraborty.vercel.app/",
   projects:[
    {
     title:"UNO",
     category:"Short film · Management Head",
     src:"assets/team/sudip-uno.jpg",
     description:"Featured short film production combining narrative framing, lighting direction and on-set management."
    },
    {
     title:"Shubho Agomon ’26",
     category:"Event coverage · Videography",
     src:"assets/team/sudip-agomon.webp",
     description:"Official freshers’ welcome photography and reels capturing live music, dance and Abir Chatterjee’s guest appearance."
    },
    {
     title:"EduVibe 2026",
     category:"Event photography & reels",
     src:"assets/team/sudip-eduvibe.webp",
     description:"Full coverage from speaking rounds to awards ceremony for 600+ attendees at Asansol Engineering College."
    },
    {
     title:"By the River",
     category:"Photography",
     src:"assets/team/sudip-river.webp",
     description:"Documentary photography series studying natural light, reflection and quiet movement along the water."
    },
    {
     title:"First Light",
     category:"Photography",
     src:"assets/team/sudip-light.webp",
     description:"Portrait and natural-light frame study capturing the shift into morning tone."
    },
    {
     title:"Passing Through",
     category:"Street photography",
     src:"assets/team/sudip-passing.webp",
     description:"Candid street composition built around leading paths, silhouettes and fleeting moments."
    },
    {
     title:"After Dark",
     category:"Photography",
     src:"assets/team/sudip-red.webp",
     description:"Low-light night frame exploring colour contrast under artificial illumination."
    },
    {
     title:"Signals",
     category:"Photography",
     src:"assets/team/sudip-bank.webp",
     description:"Urban observation capturing stillness, streetlights and everyday geometry."
    }
   ]
  },
  {
   name:"Arsalan Siraj",
   role:"Team Member",
   projects:[]
  },
  {
   name:"Agnivh Mondal",
   role:"Team Member",
   projects:[]
  }
 ]
};
// Studio works organized by station/service key (2=Production, 3=Post-production, 4=Brand & design, 5=Web development).
// Presented as Hashflow Studios work with no individual attribution.
const work={
 2:[
  {title:"UNO",category:"Short film · Production",type:"image",src:"assets/team/sudip-uno.jpg",description:"Featured short film production combining narrative framing, lighting direction and on-set management."},
  {title:"Shubho Agomon ’26",category:"Event coverage · Videography",type:"image",src:"assets/team/sudip-agomon.webp",description:"Official freshers’ welcome photography and reels capturing live music, dance and stage performances."},
  {title:"EduVibe 2026",category:"Event photography & reels",type:"image",src:"assets/team/sudip-eduvibe.webp",description:"Full coverage from speaking rounds to awards ceremony for 600+ attendees at Asansol Engineering College."},
  {title:"By the River",category:"Photography",type:"image",src:"assets/team/sudip-river.webp",description:"Documentary photography series studying natural light, reflection and quiet movement along the water."},
  {title:"First Light",category:"Photography",type:"image",src:"assets/team/sudip-light.webp",description:"Portrait and natural-light frame study capturing the shift into morning tone."},
  {title:"Passing Through",category:"Street photography",type:"image",src:"assets/team/sudip-passing.webp",description:"Candid street composition built around leading paths, silhouettes and fleeting moments."},
  {title:"After Dark",category:"Photography",type:"image",src:"assets/team/sudip-red.webp",description:"Low-light night frame exploring colour contrast under artificial illumination."},
  {title:"Signals",category:"Photography",type:"image",src:"assets/team/sudip-bank.webp",description:"Urban observation capturing stillness, streetlights and everyday geometry."}
 ],
 3:[
  {title:"Vichaar Verse",category:"Video editing · 00:36",type:"image",src:"assets/team/ayush-vichaar.webp",description:"Vertical split-screen highlights cut of the group discussion knockouts from semi-finals to the finale."},
  {title:"Kinetic Self-Portrait",category:"Motion graphics · 01:07",type:"image",src:"assets/team/ayush-intro.webp",description:"Beat-synced kinetic typography reel pairing crimson editorial framing on warm ivory with graphic motifs."},
  {title:"Alternate Cut — UI Motion",category:"Motion graphics · 01:07",type:"image",src:"assets/team/ayush-alternate.webp",description:"Dark-mode alternate motion pass built around floating interface windows, luminous cards and fluid type."}
 ],
 4:[
  {title:"Behind the Scene",category:"Graphic design",type:"image",src:"assets/team/ayush-bts.webp",description:"Editorial poster framing a videographer behind oversized photographic typography."},
  {title:"One campus, multiple opportunities",category:"Campaign & carousel",type:"image",src:"assets/team/ayush-campus.webp",description:"Visual campaign cover and carousel created for campus social media."}
 ],
 5:[]
};

const services=[
 ['Production','assets/team/sudip-uno.jpg','From the first shot list to the final frame, we plan and shoot brand stories, portraits and social content.',['Cinematography','Photography','Content creation'],2],
 ['Post-production','assets/team/ayush-vichaar.webp','We find the story in the footage, then shape its pacing, colour and motion for each platform.',['Video editing','Motion graphics'],3],
 ['Brand & design','assets/team/ayush-bts.webp','We turn your positioning into a visual system for launches, campaigns and everyday communication.',['Graphic design','Brand strategy'],4],
 ['Web development','assets/hashflow.jpg','We design and build responsive sites that give your work a home and visitors a clear next step.',['Website design and development','Digital presence'],5],
 ['Digital strategy','assets/hashflow.jpg','We audit your presence, study competitors and plan a publishing calendar around what your audience wants to learn.',['Personal branding','Social media management','Research and competitive intelligence'],null]
];