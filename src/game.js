"use strict";
/* =========================================================
   A-PLACIS: lietotu auto tirgotāja spēle (reāllaikā)
   ========================================================= */

/* ---------------- DATI ---------------- */
const BODYNAME={sedan:"Sedani",hatch:"Hečbeki",wagon:"Universāļi",suv:"Apvidus auto",van:"Minivens un furgoni",coupe:"Kupejas"};
const BODY1={sedan:"sedans",hatch:"hečbeks",wagon:"universālis",suv:"apvidus",van:"minivens",coupe:"kupeja"};
const COLORS=["#c7392f","#2f6db5","#2f8a55","#c9c4b8","#2b2b33","#eeeae0","#8a5a2e","#5f7b8f","#d9a520","#7a3f8f","#a83e6a"];
// found: look/drive/scan/lift · hit = vērtības kritums (daļa no bāzes) · cheap/good = remonta cena (daļa no bāzes)
const FAULTS=[
  {key:"rust",name:"Rūsa sliekšņos",desc:"Sliekšņi brūni kā kanēļmaizīte.",found:"look",hit:.12,cheap:.04,good:.09,kind:"body"},
  {key:"scratch",name:"Skrāpēts sāns",desc:"Kāds mīļi pieglaudies stabam.",found:"look",hit:.05,cheap:.015,good:.035,kind:"body"},
  {key:"putty",name:"Špaktele un pārkrāsots",desc:"Pēc avārijas taisīts, krāsa nedaudz cita tonī.",found:"paint",hit:.09,cheap:.03,good:.065,kind:"body"},
  {key:"tires",name:"Nodilušas riepas",desc:"Protektors kā vecam zābakam.",found:"look",hit:.06,cheap:.02,good:.045,kind:"tire"},
  {key:"glass",name:"Plīsis vējstikls",desc:"Plaisa no stūra līdz stūrim.",found:"look",hit:.05,cheap:.02,good:.04,kind:"body"},
  {key:"dent",name:"Iespiests spārns",desc:"Vārti nebija tik plati, kā likās.",found:"look",hit:.07,cheap:.025,good:.05,kind:"body"},
  {key:"susp",name:"Klab balstiekārta",desc:"Katrā bedrē koncerts.",found:"drive",hit:.10,cheap:.035,good:.07,kind:"mech"},
  {key:"clutch",name:"Sajūgs slīd",desc:"Gāze grīdā, ātrums vietā.",found:"drive",hit:.15,cheap:.06,good:.11,kind:"mech"},
  {key:"brakes",name:"Bremzes čīkst",desc:"Apstājas, bet visi dzird.",found:"drive",hit:.06,cheap:.02,good:.04,kind:"mech"},
  {key:"smoke",name:"Dūmo",desc:"Aiz muguras zila migla.",found:"drive",hit:.18,cheap:.07,good:.14,kind:"mech"},
  {key:"ac",name:"Kondicionieris miris",desc:"Pūš tikai siltu gaisu.",found:"drive",hit:.07,cheap:.03,good:.06,kind:"mech"},
  {key:"cel",name:"Dzinēja kļūda",desc:"Lampiņa nodzēsta pirms tavas atbraukšanas.",found:"scan",hit:.11,cheap:.04,good:.08,kind:"elec"},
  {key:"gearbox",name:"Kārbas elektronika",desc:"Pārnesumi reizēm aizdomājas.",found:"scan",hit:.16,cheap:.06,good:.12,kind:"elec"},
  {key:"odo",name:"Attīts nobraukums",desc:"Patiesībā vismaz +150 000 km.",found:"hist",hit:.15,cheap:null,good:null,kind:"elec"},
  {key:"frame",name:"Rūsa rāmī",desc:"Apakša kā siets.",found:"lift",hit:.16,cheap:.06,good:.12,kind:"body"},
  {key:"leak",name:"Eļļas noplūde",desc:"Zem auto katru rītu peļķe.",found:"lift",hit:.08,cheap:.03,good:.06,kind:"mech"},
  {key:"mirror",name:"Nozagts spogulis",desc:"Naktī kāds paņēma suvenīru.",found:"look",hit:.04,cheap:.015,good:.03,kind:"body",rare:true},
  {key:"cat",name:"Nozāģēts katalizators",desc:"Naktī kāds strādāja ar flīzi. Tagad rūc kā traktors.",found:"look",hit:.09,cheap:.03,good:.07,kind:"mech",rare:true},
  {key:"mice",name:"Peļu sagrauzti vadi",desc:"Peles atrada siltu māju zem pārsega.",found:"scan",hit:.07,cheap:.02,good:.05,kind:"elec",rare:true},
];
const METHOD={
  look:{name:"Apskatīt",e:"👀",energy:1,lvl:1,desc:"virsbūve, riepas, stikli"},
  drive:{name:"Izbraukt",e:"🛞",energy:2,lvl:1,desc:"motors, sajūgs, balstiekārta"},
  paint:{name:"Biezuma mērs",e:"📏",energy:1,lvl:2,desc:"krāsojums, špaktele, noslēpta rūsa"},
  hist:{name:"Vēsture",e:"📜",energy:1,lvl:3,desc:"īstais nobraukums (reģistrs)"},
  scan:{name:"OBD skeneris",e:"💻",energy:2,lvl:5,desc:"kļūdas, arī nesen nodzēstās"},
  lift:{name:"Pacēlājs",e:"🏗️",energy:2,lvl:8,build:"lift",desc:"apakša: rāmis, noplūdes"},
};
const BUYERS=[
  {av:"👵",type:"Pensionāre",eye:.22,pay:[.9,1.0],note:"Maz pamana, maksā godīgi."},
  {av:"🎓",type:"Students",eye:.4,pay:[.74,.9],note:"Maz naudas, kaulēsies līdz pēdējam."},
  {av:"🔧",type:"Mehāniķis",eye:.95,sharp:true,pay:[.85,.97],note:"Atradīs visu. Melot nav jēgas."},
  {av:"👨‍👧",type:"Ģimenes tētis",eye:.6,pay:[.9,1.03],note:"Grib drošu un tīru auto, labi maksā."},
  {av:"🧢",type:"Jaunais puika",eye:.3,pay:[.86,1.05],note:"Ātri lemj, maz skatās."},
  {av:"🚜",type:"Lauku vīrs",eye:.5,pay:[.8,.95],note:"Skaidra nauda, bet kaulēsies."},
  {av:"🚕",type:"Taksists",eye:.72,pay:[.88,.98],note:"Skatās motoru un nobraukumu."},
  {av:"💼",type:"Uzņēmējs",eye:.5,pay:[.95,1.08],note:"Maksā labi, ja viss notiek ātri."},
  {av:"🤳",type:"Influenceris",eye:.8,pay:[.97,1.1],rare:.3,note:"Filmē visu. Godīgs auto: slava. Slēptas vainas: skandāls internetā."},
  {av:"🧐",type:"Ar draugu mehāniķi",eye:.9,sharp:true,pay:[.86,.98],rare:.55,note:"Atved draugu-mehāniķi. Krāpšanu pamana uzreiz un par to stāsta visiem."},
  {av:"🕵️",type:"Pedants",eye:.85,sharp:true,pay:[.88,1.0],rare:.5,note:"Pārbauda VIN, nobraukumu, katru skrūvi. Melus nepiedod."},
];
const pickBuyer=()=>{for(;;){const b=pick(BUYERS);if(!b.rare||Math.random()<b.rare)return b}};
const FOLLOWERS=["sekotājs_77","auto_meitene","kaspars.vlog","rūķis_rīga","turbo_tante","jānis.tt","driftkarlis","baiba_brauc"];
const BUYER_NAMES=["Ivars","Kristaps","Elīna","Artis","Linda","Oskars","Zane","Ģirts","Agnese","Roberts","Krišjānis","Līga","Toms","Evija","Aldis","Baiba","Mārtiņš","Santa"];
const SELLERS=["Gunta","Aivars","Ilze","Normunds","Sandra","Edgars","Rūta","Māris","Dace","Jānis","Inga","Valters","Laima","Uldis","Vilnis","Gita"];
const CLAIMS=["Garāžā turēts, ziemā nebraukts.","Viens īpašnieks Latvijā.","Mazs nobraukums, visi čeki.","Steidzami, aizbraucu uz Īriju.",
  "Brauc kā jauns, nekas nav jāiegulda.","Sieva liek pārdot.","Ārsta auto, vienmēr servisā.","Pārdodu, jo nopirku jaunāku.",
  "Tehniskā līdz vasarai.","Ziemas riepas komplektā.","Vectēva auto, brauca tikai uz baznīcu.","Neprasiet zemāko, nedošu.","Kaimiņš teica, ka labs."];
const SILLY=["Pret mopēdu mainīsi?","Cik zemākā cena? Bet tiešām zemākā?","Uz nomaksu 40 mēnešos var?","Atvedīsi uz Daugavpili par brīvu?","Krāsa īstā vai pārkrāsots?","Vai sēdekļi ir?","Mainīsi pret zirgu?"];
const TRUNK=[["📷","Vecs fotoaparāts",25],["🎣","Makšķere",15],["🧰","Instrumentu kaste",35],["💶","Aizmirsts 20 eiro",20],["🪙","Kolekcijas monētas",45],
  ["📼","Kasete ar dziesmu svētkiem",5],["🧸","Lācītis",3],["🛞","Ziemas riepu komplekts",60],["🗺️","Baltijas karte, 1998",8],["🎸","Ģitāra bez stīgām",30],
  ["🍯","Medus burka",7],["⛑️","Ķivere",18],["🎿","Slēpes",22],["📻","Magnetolas panelis",15],["🕶️","Saulesbrilles",10],["🧺","Sēņu grozs",6],
  ["🎻","Vijole futrālī",80],["🏆","Rallija kauss",40],["📚","Auto rokasgrāmata",4],["🧯","Ugunsdzēšamais",12]];
const TIERS=[
  {name:"Vecāku pagalms",slots:2,rent:3,cost:0,lvl:1,sold:0,mult:1.0,builds:3,desc:"Grants, nojume un tēva instrumenti."},
  {name:"Boks kooperatīvā",slots:4,rent:20,cost:7500,keep:1500,lvl:4,sold:6,mult:1.3,builds:5,desc:"Jumts virs galvas un kaimiņš ar metinātāju."},
  {name:"Īrēts laukums",slots:6,rent:60,cost:55000,keep:6000,lvl:9,sold:25,mult:1.6,builds:7,desc:"Asfalts, birojiņš un savs serviss."},
  {name:"Savs laukums pie šosejas",slots:8,rent:95,cost:95000,keep:12000,lvl:13,sold:45,mult:1.8,builds:8,desc:"Tava zeme, tavi noteikumi. Garām brauc tūkstošiem auto."},
  {name:"Placis pie apļa",slots:10,rent:140,cost:160000,keep:20000,lvl:17,sold:70,mult:2.0,builds:9,desc:"Divstāvu birojs un izkārtne uz jumta. Visa pilsēta zina."},
  {name:"Auto salons",slots:10,rent:200,cost:320000,keep:35000,lvl:22,sold:100,mult:2.3,builds:10,desc:"Stikla sienas un spīdīgas grīdas."},
  {name:"Salons ar servisu",slots:10,rent:280,cost:450000,keep:50000,lvl:27,sold:140,mult:2.6,builds:11,desc:"Savs serviss blakus: klienti atgriežas."},
  {name:"Premium salons",slots:10,rent:390,cost:650000,keep:70000,lvl:30,sold:190,mult:3.0,builds:12,desc:"Divi stāvi stikla, zelta apmales, kafija ar putām."},
  {name:"Auto centrs",slots:10,rent:550,cost:900000,keep:100000,lvl:34,sold:250,mult:3.4,builds:13,desc:"Biroju tornis un salons. Tu vairs nepārdod, tu vadi."},
  {name:"Tīkls pa visu Baltiju",slots:10,rent:800,cost:1400000,keep:150000,lvl:40,sold:330,mult:4.0,builds:14,desc:"Tornis ar logo uz jumta. Impērija."},
];
const BUILDS={
  jack:{name:"Domkrats un paliktņi",ic:"🛠️",cost:80,lvl:1,tier:0,desc:"+1 darba vieta remontiem.",max:t=>t+1},
  shelf:{name:"Detaļu plaukts",ic:"📦",cost:150,lvl:1,tier:0,desc:"Kurjera detaļas atbrauc par 35% ātrāk.",max:()=>1},
  wash:{name:"Mazgāšanas vieta",ic:"🚿",cost:250,lvl:2,tier:0,desc:"Mazgā 2× ātrāk un neaizņem darba vietu.",max:()=>1},
  coffee:{name:"Kafijas automāts",ic:"☕",cost:300,lvl:2,tier:0,desc:"Enerģija atjaunojas par 35% ātrāk.",max:()=>1},
  flags:{name:"Karodziņu virtene",ic:"🎏",cost:120,lvl:2,tier:0,desc:"Pievilcība: +15% zvanu.",max:()=>1},
  lamp:{name:"Prožektors",ic:"💡",cost:200,lvl:3,tier:0,desc:"Naktī zagļi neuzdrošinās nākt.",max:()=>1},
  lift:{name:"Pacēlājs",ic:"🏗️",cost:1500,lvl:8,tier:1,desc:"+1 darba vieta, remonti par 30% ātrāk, jauna pārbaude.",max:()=>1},
  neon:{name:"Neona izkārtne",ic:"✨",cost:900,lvl:5,tier:1,desc:"Pievilcība: +20% zvanu.",max:()=>1},
  dog:{name:"Sargsuns Bārbiks",ic:"🐕",cost:350,lvl:3,tier:0,desc:"Sargā placi un smaida pircējiem: +5% zvanu.",max:()=>1},
};
const TASKS=[
  {key:"inspect",ic:"🔍",name:"Pārbaudi 3 auto",need:3,reward:40},
  {key:"buy",ic:"🛒",name:"Nopērc 1 auto",need:1,reward:60},
  {key:"wash",ic:"🧽",name:"Nomazgā 1 auto",need:1,reward:25},
  {key:"repair",ic:"🔧",name:"Salabo 2 vainas",need:2,reward:50},
  {key:"list",ic:"📰",name:"Ieliec 1 sludinājumu",need:1,reward:30},
  {key:"sell",ic:"🤝",name:"Pārdod 1 auto",need:1,reward:90},
  {key:"haggle",ic:"💬",name:"Veiksmīgi nokaulējies",need:1,reward:35},
  {key:"trash",ic:"🧹",name:"Savāc 3 atkritumus",need:3,reward:30},
];
const WEEKLY=[
  {key:"sell",ic:"🤝",name:"Pārdod 6 auto",need:6,reward:400},
  {key:"profit",ic:"💶",name:"Nopelni €2000",need:2000,reward:500},
  {key:"repair",ic:"🔧",name:"Salabo 12 vainas",need:12,reward:300},
];
const ACH=[
  {key:"first",ic:"🥇",name:"Pirmais darījums",desc:"Pārdod pirmo auto",test:S=>S.stats.sold>=1,reward:50},
  {key:"honest",ic:"😇",name:"Godīgais Jānis",desc:"5 auto pārdoti godīgi",test:S=>S.stats.honest>=5,reward:150},
  {key:"bigdeal",ic:"💰",name:"Lielais kampiens",desc:"€1000 peļņa vienā darījumā",test:S=>S.stats.best>=1000,reward:300},
  {key:"ten",ic:"🔟",name:"Desmitnieks",desc:"10 pārdoti auto",test:S=>S.stats.sold>=10,reward:200},
  {key:"clean",ic:"🧹",name:"Tīrības fanāts",desc:"Savāc 30 atkritumus",test:S=>S.stats.trash>=30,reward:120},
  {key:"auction",ic:"🔨",name:"Izsoļu vilks",desc:"Uzvari 3 izsolēs",test:S=>S.stats.auctions>=3,reward:250},
  {key:"wrench",ic:"🔧",name:"Uzgriežņu meistars",desc:"Salabo 25 vainas",test:S=>S.stats.repairs>=25,reward:200},
  {key:"five",ic:"⭐",name:"Zvaigžņu kolekcionārs",desc:"10× ★★★★★",test:S=>S.reviews.filter(r=>r.s===5).length>=10,reward:200},
  {key:"album",ic:"🧳",name:"Bagāžnieka arheologs",desc:"10 lietas kolekcijā",test:S=>S.album.length>=10,reward:150},
  {key:"salon",ic:"🏛️",name:"Salona īpašnieks",desc:"Pārcelies uz salonu",test:S=>S.tier>=5,reward:1000},
  {key:"empire",ic:"👑",name:"Impērija",desc:"Sasniedz pēdējo posmu",test:S=>S.tier>=9,reward:5000},
];
const RIVALS=[["Dīzeļu Brāļi","D","#e0644a"],["Rūsas Karaļi","R","#4a8fe0"],["Lētie Rati SIA","L","#3bb37a"],["Auto Kalns","A","#c78a2e"],["Vectēva Garāža","V","#8a5ad1"],
  ["Ātrie Rumaki","Ā","#d14a8a"],["Zaļā Bulta","Z","#2fa3a3"],["Ķīpsalas Klasika","Ķ","#a3a32f"],["Mazais Bizness","M","#6a6ad1"]];
const FUN=[
  n=>`uzvarēja ${n%17+3} izsolēs`,n=>`savāca ${n%40+8}× ★★★★★`,n=>`izdzēra ${n%600+120} kafijas`,n=>`pārdeva auto ar ${n%6+3} vainām`,
  n=>`auto placī nostāvēja tikai ${n%5+1} min`,n=>`salaboja ${n%90+20} vainas`,n=>`${n%9+2} auto pārdeva pēc pusnakts`,n=>`${n%12+1} dusmīgas atsauksmes`];
const TUT=[
  {ev:"open",tx:"Labrīt, dēls! Pagalmā ir vieta. Ej uz <b>Tirgu</b> un atver kādu sludinājumu."},
  {ev:"inspect",tx:"Neņem uz aklo. <b>Apskati</b> vai <b>izbrauc</b>, tad vainas atklāsies. Enerģija ⚡ pati atjaunojas."},
  {ev:"buy",tx:"Ja <b>vērtība pēc zināmā</b> ir lielāka par cenu, pērc. Vari arī kaulēties, tikai neapvaino pārdevēju."},
  {ev:"arrive",tx:"Auto vedam mājās ar virvi. Pagaidi mazliet, to redzēsi pagalmā."},
  {ev:"job",tx:"Pieskaries auto pagalmā. <b>Salabo</b> vainu vai <b>nomazgā</b>. Mehāniķis strādā reālā laikā, darba vietu skaits ir ierobežots."},
  {ev:"list",tx:"Tagad <b>ieliec sludinājumu</b>. Jo zemāka cena, jo biežāk zvana. Ja godīgi pastāsti par vainām, sūdzību nebūs."},
  {ev:"sell",tx:"Gaidi zvanus 📱. Kamēr gaidi, <b>savāc atkritumus</b> pagalmā, jo pircēji netīrību nemīl. Pēc tam pārdod Telefonā."},
];
const DAY_MS=12*60000, E_MS=40000, DELIVER_MS=20000;
const DAYS=["Pirmdiena","Otrdiena","Trešdiena","Ceturtdiena","Piektdiena","Sestdiena","Svētdiena"];

/* ---------------- PALĪGI ---------------- */
const rnd=(a,b)=>a+Math.random()*(b-a), ri=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const eur=n=>(n<0?"−":"")+"€"+Math.abs(Math.round(n)).toLocaleString("lv-LV");
const r10=n=>Math.round(n/10)*10;
let uid=Date.now()%1e7; const id=()=>"x"+(uid++);
const F=k=>FAULTS.find(f=>f.key===k);
const sev=f=>f.hit>=.13?["s3","Smagi"]:f.hit>=.08?["s2","Nopietni"]:["s1","Sīkums"];
function hex2rgb(h){h=h.replace("#","");return[0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function mix(a,b,t){t=clamp(t,0,1);const A=hex2rgb(a),B=hex2rgb(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function shade(h,t){return t>0?mix(h,"#ffffff",t):mix(h,"#000000",-t)}
function fmt(ms){ms=Math.max(0,ms);const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;
  return h?`${h}:${String(m).padStart(2,"0")}:${String(ss).padStart(2,"0")}`:`${m}:${String(ss).padStart(2,"0")}`}
const now=()=>Date.now();
const cd=t=>`<span data-t="${t}">${fmt(t-now())}</span>`;

/* ---------------- SKAŅA ---------------- */
let actx=null;
function snd(type){
  if(!S||!S.sound||SILENT) return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume();}catch(e){return}
  const seq={click:[[520,.05]],coin:[[988,.07],[1319,.13]],bad:[[220,.12],[165,.18]],lvl:[[523,.1],[659,.1],[784,.1],[1047,.25]],
    buy:[[392,.08],[523,.12]],phone:[[1250,.06],[950,.06],[1250,.06],[950,.06]],pop:[[700,.04],[1000,.05]],done:[[660,.07],[880,.12]]}[type]||[];
  let t=actx.currentTime;
  for(const[f,d]of seq){const o=actx.createOscillator(),g=actx.createGain();o.type=type==="bad"?"sawtooth":"triangle";o.frequency.value=f;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.1,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d+.02);t+=d*.9}
}

/* ---------------- STĀVOKLIS ---------------- */
let S, SILENT=false, AWAY=null;
function newGame(){
  const t=now();
  S={v:3,last:t,money:1500,energy:30,eNext:t+E_MS,xp:0,level:1,tier:0,day:1,dayStart:t,weekStart:t,
    market:[],owned:[],offers:[],complaints:[],reviews:[],log:[],builds:[],trash:[],
    stats:{bought:0,sold:0,profit:0,best:0,repairs:0,washes:0,trash:0,inspects:0,auctions:0,honest:0,energy:0,calls:0},
    week:{sold:0,profit:0,repair:0,claimed:[]},tab:"home",mf:"all",tut:0,mentorHidden:false,album:[],notes:[],ach:[],
    sound:true,daily:null,pulse:null,loan:null,nextSpawn:t+30000,nextTrash:t+45000,theftNight:-1,rivals:null,open:null};
  fixState();
  for(let i=0;i<6;i++) S.market.push(genCar(t,i===0));
  S.trash.push(mkTrash(),mkTrash());
  rollDaily();rollPulse();rollRivals();
  log("Atvēri savu bodi vecāku pagalmā.");
}
function save(){try{localStorage.setItem("ratuBode3",JSON.stringify(S))}catch(e){}if(typeof FB!=="undefined"&&FB.user)FB.dirty=true}
function load(){try{const d=JSON.parse(localStorage.getItem("ratuBode3"));if(d&&d.v===3){S=d;fixState();return true}}catch(e){}return false}
function fixState(){if(!S.sideV2){S.sideV2=1;S.sideHide=false}if(S.my===undefined)S.my=myStarter();for(const[k,v]of Object.entries({keys:2,shed:[],wx:null,snowC:0,tv:0,news:0,music:false,zoom:1,luckAt:0,pm:[],pmR:{},pt:{},pmDone:[]}))if(S[k]===undefined)S[k]=v;myFix(S.my);if(!S.coll)S.coll=[];const d={heat:0,scandal:0,viral:0,police:null,claims:[],events:[],warned:false,lotName:null,player:null,city:null,inbox:[],nextMsg:0,repDisc:0,rep:50,buzz:0,buzzM:1,revF:"all"};for(const k in d)if(S[k]===undefined)S[k]=d[k];
  for(const k of ["fines","raids","refunds","ignored"])if(S.stats[k]===undefined)S.stats[k]=0;
  S.reviews.forEach(r=>{if(!r.id)r.id=id();if(r.rep===undefined)r.rep=null});
  if(S.lotName&&!S.player)S.player="Tirgotājs";if(S.player&&!S.city)S.city="Rīga";
  if(!S.carV2){S.carV2=1;[...S.market,...S.owned,...(S.shed||[]).map(b=>b.car),...(S.coll||[]).map(x=>x.car),S.my].forEach(migrateCar)}
  if(!S.mapL)S.mapL={cars:1,lots:1,road:1};if(S.zoomV!==2){S.zoomV=2;if(!S.zoom||S.zoom<=1)S.zoom=1.3}for(const c of S.market)if(!c.loc)c.loc=c.eu?{eu:c.eu}:rollLoc();egFix()}
function log(t,c=""){S.log.unshift({d:S.day,t,c});S.log=S.log.slice(0,120)}
function rollDaily(){S.daily={day:S.day,bonus:false,tasks:[...TASKS].sort(()=>Math.random()-.5).slice(0,3).map(t=>({key:t.key,have:0,done:false}))}}
function rollPulse(){const b=pick(["sedan","hatch","wagon","suv","van","sedan","wagon"]),m=pick([1.08,1.12,1.15,.88,.92]);S.pulse={body:b,mult:m}}
function rollRivals(){S.rivals=RIVALS.map(([n,a,c],i)=>({n,a,c,lvl:ri(2,6)+i%4,rate:rnd(900,4200)*(1+i*.15),seed:ri(1,9999),fun:ri(0,FUN.length-1),fun2:ri(0,FUN.length-1)}))}

/* ---------------- NOTIKUMI / UZDEVUMI ---------------- */
function emit(ev,n=1){
  if(S.daily) for(const t of S.daily.tasks){const T=TASKS.find(x=>x.key===t.key);
    if(t.key===ev&&!t.done){t.have+=n;if(t.have>=T.need){t.done=true;const rw=Math.round(T.reward*(1+.25*(S.level-1)));
      gain(rw);addXp(8);toast(`✅ Dienas darbs: ${T.name} (+${eur(rw)})`,"good")}}}
  if(S.daily&&!S.daily.bonus&&S.daily.tasks.every(t=>t.done)){S.daily.bonus=true;gain(60);S.keys=(S.keys||0)+1;toast("🎁 Visi dienas darbi izdarīti! +€60 un +1 🔑","good");confetti()}
  if(ev==="sell")S.week.sold+=n; if(ev==="repair")S.week.repair+=n;
  const step=TUT[S.tut];
  if(step&&step.ev===ev){S.tut++;S.mentorHidden=false;gain(25);addXp(5);
    if(S.tut>=TUT.length){toast("🎓 Pamācība pabeigta! Tālāk ej pats.","good");confetti()}}
  checkAch();
}
function checkAch(){for(const a of ACH) if(!S.ach.includes(a.key)&&a.test(S)){S.ach.push(a.key);gain(a.reward);
  toast(`🏆 Sasniegums: ${a.ic} ${a.name} (+${eur(a.reward)})`,"good");log(`Sasniegums: ${a.name}`,"pos");if(!SILENT)confetti()}}
function gain(n){S.money+=n;if(!SILENT){floatAt("hMoney",(n>=0?"+":"")+eur(n),n>=0?"var(--mint)":"var(--bad)");if(n>0)snd("coin")}}
function spend(n){S.money-=n;if(!SILENT)floatAt("hMoney","−"+eur(n),"var(--bad)")}

/* ---------------- AUTO ---------------- */
function pickModel(L){if(FORCE_M)return FORCE_M;const pool=MODELS.filter(m=>m.lvl<=L+1&&(!m.r||L>=Math.min(m.lvl,3)));
  const w=pool.map(m=>m.r?RARITY[m.r].w:1/(1+Math.max(0,L-m.lvl)/5));let tot=w.reduce((a,b)=>a+b,0),r=Math.random()*tot;
  for(let i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[0]}
function genCar(t,easy){
  const m=pickModel(S.level);
  const year=ri(m.yr[0],m.yr[1]),age=Math.max(1,2026-year);
  const km=Math.round((m.r?clamp(age*rnd(2500,9000),25000,280000):clamp(age*(Math.random()<.15?rnd(4000,8000):rnd(10000,19000)),40000,420000))/1000)*1000;
  const fr=clamp(1-(year-m.yr[0])/(m.yr[1]-m.yr[0]+1),0,1)*(m.r>=2?.3:1);
  const en=pick(m.eng).split("|"),em=+(en[1]||1);
  const base=r10((m.base[1]-(m.base[1]-m.base[0])*fr)*clamp(1.15-km/600000,.7,1.1)*em*(m.r>=2?clamp(1.2-km/900000,.85,1.2):1));
  const tune=easy?null:rollTune(m);
  const pool2=FAULTS.filter(f=>!f.rare&&(f.found!=="lift"||S.level>=3));
  const keys=[...pool2].sort(()=>Math.random()-.5).slice(0,easy?1:ri(0,4)).map(f=>f.key);
  if(km/age<9000&&!keys.includes("odo")&&Math.random()<.65) keys.push("odo");
  const orig=origRoll();if(orig==="de"&&!keys.includes("odo")&&Math.random()<.3)keys.push("odo");
  const auction=S.level>=3&&Math.random()<.22;
  const c={id:id(),make:m.make,model:m.model,body:m.body,eng:en[0],year,km,color:carColor(m,year),base,rar:m.r||0,tune,
    faults:keys.map(k=>({key:k,known:false,fix:null,disclosed:false,scrap:Math.random()<.6})),clean:ri(25,78),seller:pick(SELLERS),claim:pick(CLAIMS),
    orig,insp:{},exp:t+rnd(5,13)*60000,paid:0,inv:0,listed:false,price:0,honest:true,haggles:0,hot:false,auto:0,arrive:0,job:null,auction};
  const tv=value(c,"true"),r=Math.random();
  let f=easy?.72:r<.25?rnd(.55,.75):r<.75?rnd(.75,.95):rnd(.95,1.15);
  if(!easy&&keys.length>=2&&Math.random()<.5) f=value(c,"none")/tv*rnd(.8,.95);
  if(tune){f*=1+tuneHit(c)*rnd(1.2,2.2);c.claim=pick(TUNE_CLAIMS).replace("{s}",(ri(15,40)*100).toLocaleString("lv-LV"))}
  if(m.r){f*=rnd(.95,1.15)}
  c.ask=Math.max(150,r10(tv*f*CFG.price*egAsk()));c.min=r10(c.ask*rnd(.8,.94));c.hot=f<.78;
  if(m.r){c.exp=t+rnd(3,6)*60000/(m.r>=2?1.4:1)}
  c.loc=rollLoc();
  if(!auction&&!easy&&S.level>=5&&Math.random()<.2){const k=pick(Object.keys(EUC));c.eu=k;c.loc={eu:k};c.orig="de";c.seller=`${EUC[k].g} dīleris`;c.claim=pick(EUCL);
    c.ask=Math.max(150,r10(c.ask*.84));c.min=r10(c.ask*rnd(.86,.95));c.clean=Math.max(c.clean,55);c.exp=t+rnd(8,15)*60000}
  else if(!auction&&c.loc.c!==(S.city||"Rīga")){c.ask=Math.max(150,r10(c.ask*.95));c.min=r10(c.min*.95)}
  if(auction){c.exp=t+rnd(3,5)*60000;c.bid=r10(tv*rnd(.35,.5));c.npcMax=r10(tv*rnd(.6,.95));c.lastBy=pick(SELLERS);c.npcAt=0;c.step=Math.max(20,r10(c.base*.04))}
  return c;
}
function value(c,mode){
  let v=c.base*(.88+.12*c.clean/100)*(S.pulse&&S.pulse.body===c.body?S.pulse.mult:1)*origMult(c)*(1+.03*(+c.ta||0))*(c.detail?1.05:1)*(c.war?1.06:1)*(1+.02*c.faults.filter(f=>f.fix==="orig").length);
  if(mode!=="true"&&c.boost)v+=c.base*c.boost;
  if(c.tune)v-=c.base*tuneHit(c);
  for(const fa of c.faults){if(fa.fix)continue;const f=F(fa.key);if(mode==="known"&&fa.masked)continue;
    if(mode==="true"||(mode==="known"&&fa.known)||(mode==="buyer"&&fa.disclosed)) v-=c.base*f.hit}
  return Math.max(80,v);
}
function kmNote(c){const per=c.km/Math.max(1,2026-c.year);return per<9000?["⚠ aizdomīgi maz tādam vecumam","hot"]:per>17000?["daudz braukts","bad"]:["normāls nobraukums",""]}
function riskLevel(c){const left=Object.keys(METHOD).filter(k=>!c.insp[k]&&methodOk(k,c)).length;
  const tot=Object.keys(METHOD).filter(k=>methodOk(k,c)).length;const p=tot?left/tot:0;
  return p>.66?["augsts","var(--bad)",p]:p>.3?["vidējs","var(--acc2)",p]:p>0?["zems","var(--mint)",p]:["viss pārbaudīts","var(--mint)",0]}
function methodOk(k,c){const M=METHOD[k];if(c&&(c.auction||c.eu)&&!S.owned.includes(c)&&k!=="look")return false;return S.level>=M.lvl&&(!M.build||has(M.build))}
function find(cid){return S.market.find(x=>x.id===cid)||S.owned.find(x=>x.id===cid)||(typeof PMK!=="undefined"?PMK.list.find(x=>x.id===cid):undefined)}
const slotsMax=()=>TIERS[S.tier].slots;
const has=k=>S.builds.includes(k);
const cnt=k=>S.builds.filter(b=>b===k).length;
const stations=()=>1+cnt("jack")+(has("lift")?1:0);
const busy=()=>S.owned.filter(c=>c.job&&c.job.kind!=="svc"&&!(c.job.kind==="wash"&&has("wash"))).length;
const maxE=()=>30+S.tier*5+(S.level-1)*3+(S.level>1?TL("cafe").max:0)+refPerk().e+egE();
const eMs=()=>E_MS*(has("coffee")?.65:1)*TL("cafe").reg*CFG.eReg;
const xpNeed=l=>60+l*55+(l>LEG_LVL?(l-LEG_LVL)*(l-LEG_LVL)*15:0); // pēc 40. līm. līmeņi kļūst arvien grūtāki
function useE(n){if(S.energy<n){toast(`😴 Par maz enerģijas. Nākamā ⚡ pēc ${fmt(S.eNext-now())}`,"bad");snd("bad");return false}
  if(S.energy>=maxE())S.eNext=now()+eMs();S.energy-=n;S.stats.energy+=n;return true}
function addXp(n){if(n>0)n=Math.max(1,Math.round(n*CFG.xp));S.xp+=n;while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;if(S.level>LEG_LVL||S.level%5===0)S.lp=(S.lp||0)+1;S.energy=maxE();S.keys=(S.keys||0)+1;if(SILENT)snd("lvl");
  log(`Sasniegts ${S.level}. līmenis.`,"pos");if(!SILENT){LVLQ.push(S.level);setTimeout(lvlTry,700)}}}
// ===== Jauns līmenis: logs ar to, kas atbloķējies =====
let LVLQ=[];
function lvlTry(){if(!LVLQ.length||!S||!S.player)return;if(document.querySelector(".sheet-bg")||document.getElementById("onb")){clearTimeout(lvlTry.t);lvlTry.t=setTimeout(lvlTry,1500);return}
  const from=LVLQ[0],to=LVLQ[LVLQ.length-1];LVLQ=[];lvlDialog(from,to)}
function lvlGains(L){const g=[];
  for(const u of unlocksAt(L))if(!u.startsWith("🏗️ posms"))g.push(["new",u]);
  MODELS.filter(m=>m.lvl===L+1).forEach(m=>g.push(["car",`🚗 Tirgū parādīsies ${m.make} ${m.model} (${BODYNAME[m.body].toLowerCase()})`]));
  if(L===5)g.push(["new","🇪🇺 Auto no Eiropas: lētāki, pērc pēc bildēm"]);
  if(L===3)g.push(["new","🚛 Uzpircēji ar autovedēju zvana tev"]);
  if(L===6)g.push(["new","🏃 Konkurenti sāk pirkt 🔥 izdevīgos auto: rīkojies ātri!"]);
  if(L>LEG_LVL||L%5===0)g.push(["up","⭐ +1 prasmju punkts (Mērķi → Prasmes)"]);
  g.push(["up","⚡ Maksimālā enerģija +3"]);
  TIERS.forEach((T,i)=>{if(i===S.tier+1&&T.lvl===L)g.push(["up",`🏗️ Var pārcelties: ${T.name} (vajag ${eur(T.cost)}, vēl ${eur(T.keep||0)} auto pirkšanai un ${T.sold} pārdotus auto)`])});
  return g}
function lvlDialog(from,to){snd("lvl");confetti();
  const gains=[];for(let L=from;L<=to;L++)gains.push(...lvlGains(L));
  const nx=unlocksAt(to+1).concat(MODELS.filter(m=>m.lvl===to+2).map(m=>"🚗 "+m.make+" "+m.model));
  const ico={new:"🔓",car:"🆕",up:"⬆️"};
  const row=([k,t])=>`<div class="lvi ${k}"><span class="lvk">${ico[k]}</span><span>${t}</span></div>`;
  dialog(`🎉 ${to}. līmenis!`,`<div class="lvhead"><div class="lvnum">${to}</div><div><b>Apsveicam!</b><div class="sub2">${from<to?`Pacēlies par ${to-from+1} līmeņiem.`:"Tavs bizness aug."}</div></div></div>
    <div class="lvsec">🎁 Balvas</div><div class="lvi up"><span class="lvk">⚡</span><span>Enerģija pilna (${maxE()})</span></div><div class="lvi up"><span class="lvk">🔑</span><span>+${to-from+1} atslēga${to>from?"s":""}</span></div>
    ${gains.length?`<div class="lvsec">✨ Kas jauns</div>${gains.map(row).join("")}`:`<div class="lvsec">✨ Kas jauns</div><div class="lvi"><span class="lvk">🤝</span><span>Pircēji tev uzticas vairāk</span></div>`}
    ${nx.length?`<div class="lvsec">🔒 ${to+1}. līmenī</div>${nx.slice(0,4).map(t=>`<div class="lvi lock"><span class="lvk">🔒</span><span>${t}</span></div>`).join("")}${nx.length>4?`<div class="sub2" style="margin-top:4px">un vēl ${nx.length-4}…</div>`:""}`:""}`,
    [{l:"🧰 Visi līmeņi",c:"ghost",f:()=>setTimeout(toolsDialog,50)},{l:"Lieliski!",c:"pri"}])}
function rating(){if(!S.reviews.length)return null;const r=S.reviews.slice(0,25);return r.reduce((s,x)=>s+x.s,0)/r.length}
function lotClean(){return clamp(100-S.trash.length*9,20,100)}
function attract(){const w=wint(),t=now(),xm=xmasOn();return 1+(has("flags")?.15:0)+(has("neon")?.2:0)+(has("dog")?.05:0)+myAttract()+(w.snowman>t?.04:0)+(xm&&w.tree===xmasYear()?.06:0)+(xm&&w.lights===xmasYear()?.03:0)}
function callsPerMin(c,price,honest){
  const saved=c.faults.map(f=>f.disclosed);c.faults.forEach(fa=>fa.disclosed=honest&&fa.known&&!fa.fix);
  const per=value(c,"buyer");c.faults.forEach((fa,i)=>fa.disclosed=saved[i]);
  const r=price/per,rt=rating();
  const t=now(),buzz=(S.viral>t?1.6:1)*(S.scandal>t?.45:1)*(S.police&&S.police.until>t?.5:1);
  return buzz*adsCalls(adsOf(c))*clamp(1.7-(r-1)*4,.08,3.2)*TIERS[S.tier].mult*myCallMult()*wxMult()*buffMult()*refPerk().calls*listBoost(c)*repMult()*(.6+.4*lotClean()/100)*(.7+.3*c.clean/100)*attract()*(c.serious?.75:1)*TL("ad").calls*egCalls()*.22;
}
function worth(){return S.money+S.owned.reduce((s,c)=>s+value(c,"known"),0)+myVal()+collWorth()-(S.loan?S.loan.owe:0)}
function weekProfit(){return S.week.profit}

/* ---------------- DARBĪBAS ---------------- */
function inspect(cid,m,free){
  const c=find(cid),M=METHOD[m];
  if(!methodOk(m,c)){toast(M.build&&!has(M.build)?`🔒 Vajag uzbūvēt: ${BUILDS[M.build].name}`:`🔒 ${M.name} atveras ${M.lvl}. līmenī`);return}
  if(c.insp[m]||!(free||useE(inspE(m))))return;
  c.insp[m]=true;S.stats.inspects++;
  const found=c.faults.filter(fa=>F(fa.key).found===m&&!fa.known);found.forEach(fa=>fa.known=true);
  addXp(2);emit("inspect");
  if(found.length){snd("bad");toast(`${M.e} Atrasts: ${found.map(fa=>F(fa.key).name).join(", ")}`,"bad")}
  else{snd("pop");toast(`${M.e} ${M.name}: viss kārtībā`,"good")}
  refresh(cid);
}
// ===== Kaulēšanās ar pārdevēju: pacietība un argumenti =====
const STY={
  tante:{ic:"👵",n:"Kundze pārdod vīra auto",note:"Grib ātri un bez stresa. Skaidra nauda patīk.",flex:1.04,cash:.75,walk:.55,pat:1.1},
  hurry:{ic:"✈️",n:"Steidzas prom",note:"Pēc nedēļas lido uz Īriju.",flex:1.08,cash:.85,walk:.7,pat:1.2},
  proud:{ic:"🧔",n:"Lepns saimnieks",note:"“Es par šo auto rūpējos!” Vainas negribīgi atzīst.",flex:.97,cash:.4,walk:.3,pat:.75,faultW:.6},
  flip:{ic:"🕶️",n:"Pārpircējs maskējies",note:"Telefonā viņam vēl vairāki sludinājumi.",flex:.95,cash:.25,walk:.2,pat:.9},
  dealer:{ic:"🏪",n:"Mazs placis",note:"Kaulējas profesionāli, bet grib apgrozījumu.",flex:1,cash:.5,walk:.4,pat:1}};
function sty(c){if(!c.sty){const r=Math.random();c.sty=r<.3?"tante":r<.48?"hurry":r<.66?"proud":r<.84?"flip":"dealer";c.pat=100;c.args=[]}return STY[c.sty]}
function patHit(c,n,why){const T=sty(c);c.pat=Math.max(0,c.pat-n/T.pat*CFG.hag);if(c.pat<=0){snd("bad");toast(`📵 ${c.seller}: „${why||"Viss, ar tevi nav ko runāt."}” Nolika klausuli.`,"bad");S.market=S.market.filter(x=>x.id!==c.id);closeSheet();render();return true}return false}
const ARGF={look:["👀","Redzams ar aci",.9],paint:["📏","Biezuma mērs rāda",.85],hist:["📜","Reģistrā redzams",.92],drive:["🛞","Izbraucot jūtams",.8],scan:["💻","Diagnostika rāda",.72],lift:["🏗️","Uz pacēlāja redzams",.85]};
function argList(c){const T=sty(c),fw=T.faultW||1,kv=value(c,"known"),out=[],kn=kmNote(c);
  for(const fa of c.faults.filter(f=>f.known)){const f=F(fa.key),M=ARGF[f.found]||ARGF.look;
    if(fa.key==="odo")out.push({k:"f_odo",ic:"📜",t:"Nobraukums attīts",sub:"vēsture rāda vairāk km · spēcīgs arguments",cut:r10(c.base*f.hit*.8),p:.92,fault:fa});
    else out.push({k:"f_"+fa.key,ic:M[0],t:f.name,sub:`${M[1]} · remonts ~${eur(Math.round(c.base*f.good+25))}`,cut:r10(c.base*f.hit*.6*fw),p:M[2]*(fw<1?.8:1),fault:fa})}
  if(kn[1]==="hot"&&!c.faults.some(f=>f.key==="odo"&&f.known))out.push({k:"km",ic:"🔢",t:"Aizdomīgi mazs nobraukums",sub:"“kurš tic tādiem km?”",cut:r10(c.ask*.04),p:.5});
  if(kn[1]==="bad")out.push({k:"km",ic:"🔢",t:"Daudz braukts",sub:"drīz būs lielās apkopes",cut:r10(c.ask*.04),p:.7});
  if(kv<c.ask)out.push({k:"price",ic:"📉",t:"Tirgū līdzīgi lētāk",sub:`pēc tava vērtējuma ${eur(kv)}`,cut:r10(Math.min(c.ask-kv,c.ask*.08)*.6),p:.6});
  if(c.insp.look&&c.clean<55)out.push({k:"dirty",ic:"🧽",t:"Netīrs salons",sub:"būs jātīra un jāizvēdina",cut:r10(rnd(20,45)),p:.7});
  if(c.orig&&c.orig!=="lv")out.push({k:"orig",ic:ORIG[c.orig].ic,t:c.orig==="de"?"Nav LV numuru un TA":"Lietuvas numuri",sub:"pārreģistrācija maksās",cut:r10(ORIG[c.orig].reg*.7),p:.8});
  out.push({k:"cash",ic:"💶",t:"Skaidra nauda uzreiz",sub:"ne visi ņem skaidru",cut:0,p:T.cash,special:1});
  out.push({k:"walk",ic:"🚶",t:"Iet prom (blefs)",sub:"vai nu atzvana, vai apvainojas",cut:0,p:T.walk,special:1,risky:1});
  out.push({k:"fake",ic:"🎭",t:"Izdomāt vainu",sub:"blefs: ja pārdevējs saprot, apvainosies",cut:r10(c.ask*.06),p:c.sty==="flip"?.15:c.sty==="tante"?.5:.3,risky:1});
  return out}
function hArg(cid,k){const c=S.market.find(x=>x.id===cid);if(!c)return;const T=sty(c);if(c.args.includes(k))return;
  const A=argList(c).find(a=>a.k===k);if(!A)return;if(TL("haggle").e&&!useE(1))return;c.args.push(k);
  if(k==="cash"){if(Math.random()<hagP(T.cash)){c.ask=Math.max(c.min,r10(c.ask*.95));c.min=r10(c.min*.96);snd("coin");toast(`💶 ${c.seller}: „Skaidra uzreiz? Nu labi, ${eur(c.ask)}.”`,"good")}
    else{snd("pop");toast(`💶 ${c.seller}: „Man vienalga, kā maksā.”`);if(patHit(c,8))return}}
  else if(k==="walk"){if(Math.random()<hagP(T.walk)){c.ask=Math.max(c.min,r10(c.ask*.9));c.min=r10(c.min*.97);snd("phone");toast(`📞 Tikko aizgāji, ${c.seller} zvana: „Pagaidi! ${eur(c.ask)} un viss.”`,"good")}
    else if(Math.random()<.35){if(patHit(c,999,"Ej vien. Nākamais pircējs jau gaida."))return}
    else{snd("bad");toast(`😒 ${c.seller}: „Nu tad ej.” Apvainojās.`,"bad");if(patHit(c,35))return}}
  else if(Math.random()<hagP(A.p)){const before=c.ask;c.ask=Math.max(c.min,c.ask-A.cut);c.min=r10(c.min*(1-A.cut/Math.max(1,before)*.7));
    snd("pop");toast(`${A.ic} „${A.t}…” ${c.seller}: „${pick(["Nu labi, labi.","Jā, tur tev taisnība.","Hmm… lai iet.","Ok, ok, nometīšu."])} ${eur(c.ask)}.”`,"good");if(patHit(c,5))return}
  else{snd("bad");const rep=k==="fake"?"Es pats esmu mehāniķis! Nemelo.":A.fault?"Tā nav vaina, tā ir īpatnība.":"Nē, cena paliek.";toast(`${A.ic} ${c.seller}: „${rep}”`,"bad");if(patHit(c,A.risky?30:12))return}
  emit("haggle");refresh(cid)}
function argBtn(c,fa){if(!c.pat&&c.pat!==0)sty(c);const A=argList(c).find(a=>a.fault===fa);if(!A)return"";const used=c.args.includes(A.k);
  return `<button class="btn sm ${used?"ghost":""}" style="margin-top:6px" ${used?"disabled":""} onclick="hArg('${c.id}','${A.k}')">${used?"✓ izmantots kā arguments":`💬 Izmantot kā argumentu: −${eur(A.cut)}${TL("haggle").e?" · ⚡1":""}`}</button>`}
function haggle(cid,val){
  const c=S.market.find(x=>x.id===cid);if(!c)return;const T=sty(c);
  const offer=r10(val!==undefined?val:+(document.getElementById("hagIn")?.value||0));if(!offer){toast("Ieraksti summu.");return}
  if(offer>=c.ask){buy(cid,c.ask);return}
  if(!useE(1))return;c.haggles++;
  const min=Math.min(c.ask,r10(c.min/T.flex*(1+(CFG.hag-1)*.1)));
  if(offer>=min){toast(`🤝 ${c.seller}: „Labi, ņem par ${eur(offer)}.”`,"good");emit("haggle");buy(cid,offer);return}
  const gap=(min-offer)/min;
  if(patHit(c,12+gap*120,gap>.3?"Tu smejies? Nē.":null))return;
  if(gap<.12){c.ask=Math.max(min,r10((c.ask+offer)/2));snd("pop");toast(`🤔 ${c.seller}: „Nu… par ${eur(c.ask)} varu atdot.”`)}
  else{snd("bad");toast(`🙄 ${c.seller}: „Par tik? Nē.”`,"bad")}
  refresh(cid)}
function hagHtml(c){const T=sty(c),pat=Math.round(c.pat);
  const pc=pat>60?"var(--mint)":pat>30?"#ffc83d":"var(--bad)";
  return `<div class="step"><h4><span class="n">3</span>Darījums</h4>
  <div class="row between"><div><div class="sub2">Prasa</div><div class="big" style="margin:0">${eur(c.ask)}</div></div>
    <div style="text-align:right;min-width:130px"><div class="sub2">Pacietība ${pat>60?"🙂":pat>30?"😐":"😠"}</div><div class="sbar" style="height:9px;margin-top:4px"><i style="width:${pat}%;background:${pc}"></i></div></div></div>
  <div class="sub2" style="margin:6px 0 10px">${TL("haggle").who?`<b>${T.ic} ${T.n}</b> · ${T.note}`:`<b>❓ Nepazīstams pārdevējs</b> · kas viņš ir, redzēsi ar „Cilvēku pazinēju” (4. līm.)`}</div>
  <button class="btn pri block" onclick="buy('${c.id}',${c.ask})">Pirkt par ${eur(c.ask)}</button>
  ${(()=>{const L=argList(c),ins=Object.keys(c.insp).length,fromIns=L.filter(a=>a.fault).length;return `<div class="row between" style="margin:12px 0 6px"><b class="sub2">Argumenti · ${TL("haggle").e?"⚡1 katrs":"bez ⚡"}</b><span class="sub2">pārbaudes ${ins}/${Object.keys(METHOD).filter(k=>methodOk(k,c)).length} · no tām ${fromIns} argumenti</span></div>
  <div class="opts">${L.map(a=>{const used=c.args.includes(a.k);return `<button class="opt ${a.fault?"fa":""}" ${used?"disabled":""} onclick="hArg('${c.id}','${a.k}')" style="${a.risky?"border-style:dashed":""}"><div class="a">${used?"✓":a.ic} ${a.t}${a.cut?` <span class="pos">−${eur(a.cut)}</span>`:""}</div><div class="b">${a.sub} · ${TL("haggle").pct?Math.round(a.p*100)+"% iespēja":a.p>=.75?"droši":a.p>=.5?"varbūt":"riskanti"}</div></button>`}).join("")}</div>
  ${fromIns?"":`<div class="sub2" style="margin-top:6px">🔍 Pārbaudi auto augstāk: katra atrastā vaina kļūst par argumentu ar konkrētu summu.</div>`}${(()=>{const lk=Object.entries(METHOD).filter(([k])=>!methodOk(k,c));return lk.length?`<div class="sub2" style="margin-top:6px">🔒 Vēl nevari pārbaudīt: ${lk.map(([k,M])=>`${M.e} ${M.name} (${M.build&&S.level>=M.lvl?"vajag būvi":M.lvl+". līm."})`).join(", ")}. Ko neredzi, to nevari likt galdā.</div>`:""})()}`})()}
  <div class="row between" style="margin:12px 0 6px"><b class="sub2">Tava cena</b><span class="sub2">⚡1 par piedāvājumu</span></div>
  <div class="row" style="gap:6px"><input class="askin" id="hagIn" type="number" inputmode="numeric" placeholder="€ tava summa"><button class="btn" onclick="haggle('${c.id}')">Piedāvāt</button></div>
  <div class="sub2" style="margin-top:6px">Ja viņam der, auto ir tavs uzreiz. Par zemu: pacietība krīt, pie nulles noliek klausuli.</div>
  <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><span class="sub2">Ātri:</span>${[.95,.9,.8].map(m=>`<button class="btn sm ghost" onclick="haggle('${c.id}',${r10(c.ask*m)})">${eur(r10(c.ask*m))} −${Math.round((1-m)*100)}%</button>`).join("")}</div></div>`}
function buy(cid,price,silentAuction){
  const c=S.market.find(x=>x.id===cid);if(!c)return false;
  if(S.owned.length>=slotsMax()){if(!silentAuction){toast("🅿️ Pagalmā nav vietas. Pārdod vai paplašinies.","bad");snd("bad")}return false}
  if(S.money<price){if(!silentAuction){toast("💸 Nepietiek naudas.","bad");snd("bad")}return false}
  spend(price);snd("buy");
  const bad=c.faults.some(f=>["smoke","clutch","gearbox","susp","brakes"].includes(f.key));
  c.tow=!c.eu&&Math.random()<(bad?.75:.2);c.arriveFrom=now();c.arrive=now()+DELIVER_MS*(c.tow&&!TL("haul").tow?1.3:1)*TL("haul").m*myDeliv()*locMult(c);
  c.paid=price;S.market=S.market.filter(x=>x.id!==cid);S.owned.push(c);S.stats.bought++;addXp(10);if(S.mapFocus===cid)S.mapFocus=null;
  log(`Nopirkts ${c.make} ${c.model} par ${eur(price)}${c.loc?` (${locName(c.loc)})`:""}.`);emit("buy");
  if(!silentAuction){toast(c.eu?`🚛 Nopirkts! ${c.make} ${c.model} brauc ar autovedēju no ${EUC[c.eu].g} (${fmt(c.arrive-now())}). Piegāde ir cenā.`:c.tow?`🛻 Nopirkts! ${c.make} ${c.model} nebrauc droši, to atvedīs evakuators (${fmt(c.arrive-now())}).`:`🚗 Nopirkts! ${c.seller||"Pārdevējs"} pats atdzīs ${c.make} ${c.model} (${fmt(c.arrive-now())}).`,"good");S.tab="home";closeSheet();render()}
  return true;
}
// ===== Vakara izsole: ik pēc 4 spēles dienām 21:00 =====
const EVAUC={
  konf:{ic:"⚖️",n:"Tiesu izpildītāja izsole",d:"Parādnieku un konfiscēti auto. Katram savs stāsts, dokumenti kārtībā, vainas nezināmas.",mod:c=>{c.faults.forEach(f=>f.known=false);c.story=pick(["Atņemts par neapmaksātu līzingu.","Bijušā uzņēmuma direktora auto.","Konfiscēts pēc kontrabandas lietas.","Parādnieks pazuda uz Īriju."])}},
  lease:{ic:"📄",n:"Līzinga atgriezumi",d:"Jaunāki auto ar mazāku nobraukumu. Dārgāki, bet tīri.",mod:c=>{c.km=Math.round(c.km*.6/1000)*1000;c.base=r10(c.base*1.25);c.clean=Math.max(c.clean,80);c.story="Atgriezts līzinga kompānijai."}},
  taxi:{ic:"🚕",n:"Taksometru parka izpārdošana",d:"Liels nobraukums, lēti, motori nomocīti, bet servisa grāmatiņas pilnas.",mod:c=>{c.km=Math.min(480000,c.km+150000);c.base=r10(c.base*.75);c.story="Taksometrs, 3 maiņas dienā."}},
  farm:{ic:"🚜",n:"Lauku sētas izsole",d:"Šķūņos atrasti veci auto. Netīri, bet starp tiem var būt klasika.",mod:c=>{c.clean=Math.min(c.clean,25);if(Math.random()<.35){c.year=Math.min(c.year,1994);c.base=r10(c.base*1.3)}c.story="Stāvējis šķūnī kopš vectēva laikiem."}}};
const EV_EVERY=4,EV_LVL=5,EV_H=21;
function evDay(){for(let d=S.day;;d++)if(d%EV_EVERY===0&&!(S.evDone>=d))return d}
function evAt(d){return S.dayStart+(d-S.day)*DAY_MS+DAY_MS*(EV_H-8)/24}
function evTheme(d){const ks=Object.keys(EVAUC);return ks[(d/EV_EVERY|0)%ks.length]}
function evTick(t){const d=evDay(),at=evAt(d);if(t<at||S.evDone>=d)return false;S.evDone=d;const th=EVAUC[evTheme(d)],n=ri(3,5);
  for(let i=0;i<n;i++){const c=genCar(t,false);th.mod(c);const tv=value(c,"true");Object.assign(c,{auction:true,ev:evTheme(d),exp:t+rnd(5,8)*60000,bid:r10(tv*rnd(.3,.45)),npcMax:r10(tv*rnd(.6,.95)),lastBy:pick(SELLERS),npcAt:0,step:Math.max(20,r10(c.base*.04))});S.market.unshift(c)}
  if(!SILENT){snd("phone");toast(`🔨 ${th.n} sākusies! ${n} lotes tirgū.${S.level<EV_LVL?" Solīt var no "+EV_LVL+". līmeņa.":""}`,"good")}return true}
function evBar(t){const live=S.market.filter(c=>c.ev&&c.exp>t);
  if(live.length)return `<button class="ubar evbar" onclick="S.mf='auc';setTab('market')"><span>🔨 Vakara izsole notiek · ${live.length} lotes · ${EVAUC[live[0].ev].n}</span><b data-t="${Math.max(...live.map(c=>c.exp))}">${fmt(Math.max(...live.map(c=>c.exp))-t)}</b></button>`;
  const d=evDay(),at=evAt(d);if(!S.evTimer&&at-t>DAY_MS)return"";const th=EVAUC[evTheme(d)],cat=t>=at-DAY_MS*3/24;
  return `<button class="ubar evbar" onclick="evDialog()"><span>🔨 Vakara izsole pēc <b class="mono" data-t="${at}">${fmt(at-t)}</b> · ${th.n.toLowerCase()} · ${cat?"katalogs atvērts":"katalogs no 18:00"}</span><b>→</b></button>`}
function evDialog(){const t=now(),d=evDay(),at=evAt(d),th=EVAUC[evTheme(d)],cat=t>=at-DAY_MS*3/24;
  const next=[1,2,3].map(i=>{const dd=d+i*EV_EVERY;return `<div class="stat"><span>${EVAUC[evTheme(dd)].ic} ${EVAUC[evTheme(dd)].n}</span><b>${dd}. diena</b></div>`}).join("");
  dialog("🔨 Vakara izsole",`<div class="evhead"><div class="row between"><b style="font-size:17px">${th.ic} ${S.day===d?"Šovakar":d+". dienā"} 21:00</b><span class="mono sub2">sākums pēc ${fmt(at-t)}</span></div>
    <div style="margin-top:6px">${th.n}: ${th.d}</div><div class="sub2" style="margin-top:4px">3–5 lotes · katalogs no 18:00 · lote ilgst ~6 min</div></div>
    ${S.level<EV_LVL?`<div class="panel" style="margin-top:8px">🔒 Solīt var no ${EV_LVL}. līmeņa. Skatīties vari jau tagad.</div>`:""}
    ${cat?`<div class="sub2" style="margin-top:8px">📖 Katalogs atvērts: lotes parādīsies tirgū 21:00.</div>`:""}
    <div class="panel" style="margin-top:8px"><h3>🗓️ Nākamās izsoles</h3>${next}</div>
    <label class="row between panel" style="margin-top:8px;cursor:pointer"><span>Taimeris augšā visu laiku<div class="sub2">Citādi rāda tikai izsoles dienā.</div></span><input type="checkbox" ${S.evTimer?"checked":""} onchange="S.evTimer=this.checked;render()"></label>
    <div class="sub2" style="margin-top:6px">Nekas netiek zaudēts, ja izsoli izlaid: parastās izsoles tirgū notiek visu laiku.</div>`,[{l:"Aizvērt"}])}
function bid(cid){
  const c=S.market.find(x=>x.id===cid);if(!c)return;if(c.oa!==undefined)return oaBid(c,1);if(c.ev&&S.level<EV_LVL){toast(`Vakara izsolē solīt var no ${EV_LVL}. līmeņa.`,"bad");return}
  const nb=c.bid+c.step;
  if(S.money<nb){toast("💸 Nepietiek naudas solīšanai.","bad");return}
  if(!useE(1))return;
  c.bid=nb;c.lastBy="tu";c.npcAt=now()+rnd(2500,7000);
  if(c.exp-now()<15000)c.exp=now()+15000;
  snd("pop");refresh(cid);
}
function fixCost(c,f,k){if(k==="orig")return Math.round((c.base*f.good+25)*1.75);if(k==="svc")return Math.round((c.base*f.good+25)*1.6+30);return Math.round(c.base*f[k]+(k==="good"?25:10))}
function needLift(f){return f.found==="lift"||["clutch","susp","gearbox"].includes(f.key)}
function jobTime(c,kind,f){
  let ms=kind==="detail"?150000:kind==="wash"?30000:kind==="hot"?15000+f.hit*90000:kind==="cheap"?25000+f.hit*160000:kind==="svc"?(60000+f.hit*390000):kind==="orig"?40000+f.hit*300000:35000+f.hit*260000;
  if(kind!=="wash"&&has("lift"))ms*=.7; if(kind==="wash"&&has("wash"))ms*=.5;
  if(kind==="wash")ms*=TL("wash").tm;else if(kind==="detail")ms*=TL("detail").tm;else if(kind!=="svc")ms*=TL("fix").tm;
  if(kind!=="svc")ms*=egJob();
  return ms;
}
function startJob(cid,kind,key){
  const c=find(cid);if(c.arrive||c.job)return;
  const f=key?F(key):null;
  if((kind==="detail"&&S.level<6)||(kind==="orig"&&S.level<8)||(kind==="hot"&&S.level<9)){toast(`🔒 Atveras ${kind==="orig"?8:9}. līmenī.`,"bad");return}
  if(f&&kind!=="svc"&&needLift(f)&&!has("lift")){toast(`🏗️ Šim remontam vajag pacēlāju (Bizness → Būves, no ${BUILDS.lift.lvl}. līm.). Vai aizved uz servisu.`,"bad");snd("bad");return}
  if(!(kind==="wash"&&has("wash"))&&!(kind==="detail"&&TL("detail").ext)&&kind!=="svc"&&busy()>=stations()){toast(`🔧 Visas darba vietas aizņemtas (${stations()}). Uzbūvē vēl vienu vai pagaidi.`,"bad");snd("bad");return}
  const cost=kind==="detail"?Math.round(detailCost(c)*TL("detail").cm):kind==="wash"?TL("wash").eur:kind==="hot"?Math.round(fixCost(c,f,"cheap")*.6):fixCost(c,f,kind);if(kind==="svc")toast("🚚 Auto aizved uz servisu. Atvedīs salabotu.");
  if(S.money<cost){toast("💸 Nepietiek naudas.","bad");snd("bad");return}
  {const en=kind==="wash"?TL("wash").e:kind==="detail"?TL("detail").e:kind==="svc"?2:TL("fix").e;if(en&&!useE(en))return}
  let pay=cost;if(kind!=="wash"&&S.repDisc>now()){pay=Math.round(cost*.7);S.repDisc=0;toast(`🔧 Andra atlaide −30%: ${eur(pay)} ${eur(cost)} vietā`,"good")}
  spend(pay);c.inv+=pay;
  const t=now();let wait=0;
  if(kind==="good"||kind==="orig")wait=rnd(50000,100000)*(has("shelf")?.65:1)*(kind==="orig"?1.3:1);if(kind==="svc")wait=0;
  if(f&&kind==="cheap"){const fa=c.faults.find(x=>x.key===key);if(fa)fa.pq=partQ(fa)}
  c.job={kind,key,start:t,partsAt:t+wait,end:t+wait+jobTime(c,kind,f)};
  snd("click");emit("job");
  if(kind==="hot"){addHeat(10,"zagta detaļa");}
  toast(kind==="wash"?"🧽 Mazgāšana sākta":kind==="hot"?"🕶️ Detaļa no „tumšā” čaļa. Ātri un lēti… bet kaimiņi redz.":kind==="good"?`📦 Kurjers ved jaunu detaļu (~${fmt(wait)}), tad sāks darbu`:`🔩 Lietota detaļa no šrota, darbs sākts`);
  refresh(cid);
}
function rushJob(cid){const c=find(cid);if(!c.job)return;if(!useE(3))return;c.job.end=now();c.job.partsAt=now();tick(now());refresh(cid)}
function finishJob(c){
  const j=c.job;c.job=null;
  if(j.kind==="detail"){c.clean=100;c.detail=true;addXp(4);emit("wash");toast(`✨ ${c.make} ${c.model} kā no salona!`,"good")}
  else if(j.kind==="wash"){c.clean=ri(91,98);S.stats.washes++;addXp(3);emit("wash");toast(`🧽 ${c.make} ${c.model} spīd!`,"good")}
  else{const fa=c.faults.find(x=>x.key===j.key);
    // ne tā paciņa: 5% kurjeram
    if(j.kind==="good"&&Math.random()<.05&&!j.retry){c.job={...j,retry:true,partsAt:now()+40000,end:now()+40000+jobTime(c,"good",F(j.key))};toast("📦 Kurjers atveda ne to paciņu! Gaidām vēlreiz.","bad");return}
    fa.fix=j.kind==="svc"?"good":j.kind;S.stats.repairs++;addXp(5);emit("repair");toast(`🔧 Salabots: ${F(j.key).name} (${c.make})`,"good")}
  if(c.listed)c.faults.forEach(x=>x.disclosed=c.honest&&x.known&&!x.fix);
  snd("done");
}
/* Sludinājumu vietas (savi nosaukumi, bez īstiem zīmoliem) */
const ADS={
  portal:{ic:"📰",name:"Sludinājumu portāls",cost:5,calls:1,pay:1,lvl:1,desc:"Visi tur skatās. Normāli pircēji."},
  social:{ic:"👥",name:"Grupa „Auto Latvijā”",cost:0,calls:.9,pay:.95,lvl:1,desc:"Bez maksas. Daudz jauniešu, kaulētāju un muļķīgu jautājumu."},
  premium:{ic:"⭐",name:"Premium auto portāls",cost:25,calls:.6,pay:1.07,lvl:3,desc:"Dārgi, bet nāk turīgi pircēji, kas maksā vairāk."},
};
const ADSEL={};
function adsOf(c){return (S.open===c.id&&ADSEL[c.id])||c.ads||["portal"]}
function adsCalls(list){return list.reduce((s,k)=>s+ADS[k].calls,0)||.01}
function adsPay(list){return list.reduce((s,k)=>s+ADS[k].pay*ADS[k].calls,0)/adsCalls(list)}
function toggleAd(cid,k){const c=find(cid);const cur=[...adsOf(c)];const i=cur.indexOf(k);if(i>=0){if(cur.length>1)cur.splice(i,1)}else if(S.level>=ADS[k].lvl)cur.push(k);ADSEL[cid]=cur;snd("click");openCar(cid,true)}
function setHonest(cid,v){const el=document.getElementById("honIn");if(!el||el.disabled)return;el.checked=v;document.querySelectorAll(".hon button").forEach((b,i)=>b.classList.toggle("on",(i===0)===v));updList(cid)}
function list(cid){
  const c=find(cid),p=r10(+document.getElementById("priceIn").value),honest=document.getElementById("honIn").checked;
  const au=document.getElementById("autoIn").checked;
  const ads=[...adsOf(c)],newAds=ads.filter(k=>!(c.paidAds||[]).includes(k)),cost=newAds.reduce((s,k)=>s+ADS[k].cost,0);
  if(!c.listed&&TL("ad").e&&!useE(TL("ad").e))return;
  if(S.money<cost){toast(`Sludinājumi maksā ${eur(cost)}`,"bad");return}
  if(cost){spend(cost);c.inv+=cost}
  if(!c.listed)emit("list");
  c.ads=ads;c.paidAds=[...new Set([...(c.paidAds||[]),...ads])];delete ADSEL[cid];
  c.listed=true;c.price=p;c.honest=honest;c.auto=au?r10(p*.95):0;c.faults.forEach(fa=>fa.disclosed=honest&&fa.known&&!fa.fix);
  snd("coin");toast(`${ads.map(k=>ADS[k].ic).join("")} Sludinājums aktīvs: ${eur(p)}. Gaidi zvanus!`,"good");log(`Izlikts ${c.make} ${c.model} par ${eur(p)}.`);
  refresh(cid);
}
function unlist(cid){const c=find(cid);c.listed=false;S.offers=S.offers.filter(o=>o.cid!==cid);refresh(cid)}
function dump(cid){
  const c=find(cid),v=r10(value(c,"true")*.6);
  dialog("Atdot uzpircējam?",`Uzpircējs Pēteris dod <b>${eur(v)}</b> uzreiz, nemaz neskatoties. Tu esi iekšā ${eur(c.paid+c.inv)}.`,
    [{l:"Atdot",c:"pri",f:()=>sell(c,v,{name:"Pēteris",av:"🚛",type:"Uzpircējs"},[],true)},{l:"Nē"}]);
}
function buyerCheck(o,c){
  const B=BUYERS.find(b=>b.type===o.type)||BUYERS[0];
  const fac={look:1,drive:.8,paint:.55,hist:.6,scan:.5,lift:.4};
  const hidden=c.faults.filter(fa=>!fa.fix&&!fa.disclosed);
  const nt=nightF(now())>.5,w=season().k==="winter";
  const mk=fa=>fa.masked?(B.sharp?(fa.key==="odo"?1.15:.95):.3):1;
  const caught=hidden.filter(fa=>{const fd=F(fa.key).found;return Math.random()<clamp(B.eye*fac[fd]*(B.sharp?1.35:1)*mk(fa)*(nt&&fd==="look"?(B.sharp?.9:.7):1)*(w&&fd==="drive"?1.25:1)*CFG.hag,0,.97)});
  // krāpšana: noslēpts, ko pats zināji, vai maskēts (attīts nobraukums, špaktele, piedevas)
  const cheat=caught.filter(fa=>fa.masked||fa.key==="odo"||(fa.known&&!c.honest));
  // lēti salāpīts: stingrie pircēji pamana nogurušas detaļas
  const shoddy=B.sharp?c.faults.filter(fa=>fa.fix==="cheap"&&partQ(fa)===2&&Math.random()<.6):[];
  return {hidden,caught,cheat,shoddy,sharp:!!B.sharp};
}
function acceptOffer(oid,auto){
  const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid);
  if(!S.notes.includes(o.type))S.notes.push(o.type);
  const {hidden,caught}=buyerCheck(o,c);
  if(caught.length){
    const disc=r10(caught.reduce((s,fa)=>s+c.base*F(fa.key).hit,0));
    caught.forEach(fa=>fa.known=true);
    const agree=()=>{caught.forEach(fa=>fa.disclosed=true);sell(c,o.amount-disc,o,hidden.filter(fa=>!caught.includes(fa)),false,3)};
    const leave=()=>{S.offers=S.offers.filter(x=>x.id!==oid);log(`${o.name} aizgāja, atradis slēptas vainas.`,"neg");if(!SILENT)toast("Pircējs aizgāja.","bad");render()};
    if(auto){if(o.amount-disc>=c.auto)agree();else leave();return}
    snd("bad");
    dialog(`${o.av} ${o.name} kaut ko atrada…`,
      `Apskatē atklājās: <b>${caught.map(fa=>F(fa.key).name).join(", ")}</b>.<br>Prasa atlaidi <b class="neg">${eur(disc)}</b>, tātad cena būtu <b>${eur(o.amount-disc)}</b>.`,
      [{l:`Piekrist (${eur(o.amount-disc)})`,c:"ok",f:agree},{l:"Atteikt",f:leave}]);
  } else sell(c,o.amount,o,hidden,false,c.honest?5:pick([4,5,5]));
}
function counter(oid,ask){
  const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid);
  if(ask===undefined){const el=document.getElementById("ask_"+oid);ask=r10(+(el&&el.value)||0);if(!ask){toast("Ieraksti cenu.");return}}
  ask=r10(ask);if(ask<=o.amount){o.amount=ask;invite(oid);return}
  o.countered=(o.countered|0)+1;say(o,"me",`Varu atdot par ${eur(ask)}.`);
  const over=(ask-o.max)/Math.max(1,o.max);
  if(ask<=o.max){o.amount=ask;snd("coin");emit("haggle");say(o,"b",`Labi, ${eur(ask)}. Braucu skatīties!`);toast(`${o.av} ${o.name}: „Labi, ${eur(ask)}!”`,"good");invite(oid,false,true)}
  else if(Math.random()<clamp((.25+over*4+(o.countered-1)*.25)*CFG.hag,.1,.95)){say(o,"b","Tad jau ne.");snd("bad");dropOffer(oid,"„Tad jau ne.” Nometa klausuli.")}
  else{const mid=r10(Math.min(o.max,(o.amount+ask)/2));o.amount=Math.max(o.amount,mid);say(o,"b",`Tik daudz nē. ${eur(o.amount)} ir mans pēdējais.`);snd("pop");render()}
}
function others(o){return S.offers.filter(x=>x.cid===o.cid&&x.id!==o.id&&x.amount).length}
function bluff(oid){const o=S.offers.find(x=>x.id===oid);if(!o||o.bluff)return;o.bluff=true;const c=find(o.cid),B=BUYERS.find(b=>b.type===o.type)||{},n=others(o),r=Math.random()**(1/CFG.hag);
  if(n){say(o,"me",`Klau, par šo auto zvana vēl ${n}. Kurš pirmais, tas ņem.`);
    if(r<.8){o.amount=r10(Math.min(c.price,Math.max(o.amount,o.max)*rnd(1.02,1.07)));o.max=Math.max(o.max,o.amount);say(o,"b",`Labi, nedod citiem! ${eur(o.amount)}.`);snd("coin");emit("haggle")}
    else{say(o,"b","Tad lai ņem viņi. Mans piedāvājums paliek.");snd("pop")}}
  else{say(o,"me","Klau, man arī citi zvana…");
    const up=B.sharp?.22:.5,stay=B.sharp?.45:.78;
    if(r<up){o.amount=r10(Math.min(o.max*1.03,o.amount*rnd(1.03,1.08)));say(o,"b",`Labi, labi… ${eur(o.amount)}.`);snd("coin")}
    else if(r<stay){say(o,"b",B.sharp?"Nemelo. Sludinājums vakar vēl bija pirmajā lapā bez skatījumiem.":"Tad zvani viņiem. Mans piedāvājums paliek.");snd("pop")}
    else{say(o,"b",B.sharp?"Neviens tev nezvana. Ar meļiem nerunāju.":"Nu tad pārdod viņiem.");snd("bad");if(B.sharp)S.rep=clamp((S.rep??50)-1,0,100);dropOffer(oid,B.sharp?"„Neviens tev nezvana.” Pieķēra blefu.":"„Nu tad pārdod viņiem.”");return}}
  render()}
// Pārdevēja argumenti: katrs vienreiz, labi argumenti ceļ cenu
const SARG={
  ta:{ic:"🧾",l:"Svaiga TA",d:"tikko izgāja apskati",ok:c=>+c.ta>0,p:.7,up:[.02,.05],say:"Tikko izgāja TA, divi gadi mierā.",yes:"TA ir labi, tas der."},
  clean:{ic:"✨",l:"Tīrs un sakopts",d:"salons un virsbūve",ok:c=>c.detail||(c.clean??0)>=85,p:.6,up:[.01,.04],say:"Paskaties, kāds salons! Kā no salona.",yes:"Jā, tīrs, tas patīk."},
  honest:{ic:"📋",l:"Visas vainas pateiktas",d:"stingrie to novērtē",ok:c=>c.honest,p:.65,up:[.02,.05],sharpP:.9,say:"Visu, ko zinu, pateicu. Nekā slēpta.",yes:"Godīgi. Reti kurš tā dara."},
  lv:{ic:"🇱🇻",l:"LV numuri",d:"var braukt uzreiz",ok:c=>(c.orig||"lv")==="lv"||c.reg,p:.5,up:[.01,.03],say:"Reģistrēts Latvijā, paņem un brauc.",yes:"Labi, nav jāķēpājas ar papīriem."},
  keys:{ic:"🔑",l:"Divas atslēgas, grāmatiņa",d:"sīkums, bet patīk",ok:c=>!c.faults.some(fa=>fa.key==="f_key"&&!fa.fix),p:.45,up:[.01,.02],say:"Ir abas atslēgas un servisa grāmatiņa.",yes:"O, tas reti. Labi."},
};
function sellArg(oid,k){const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid),A=SARG[k],B=BUYERS.find(b=>b.type===o.type)||{};
  o.args=o.args||[];if(o.args.includes(k)||!A.ok(c))return;o.args.push(k);say(o,"me",A.say);
  if(Math.random()<hagP(B.sharp&&A.sharpP?A.sharpP:A.p)){const up=r10(o.amount*rnd(...A.up));o.amount=Math.min(c.price,o.amount+Math.max(10,up));o.max=Math.max(o.max,o.amount);say(o,"b",`${A.yes} Lai ir ${eur(o.amount)}.`);snd("coin");emit("haggle")}
  else{o.fails=(o.fails|0)+1;
    if(o.fails>=2&&Math.random()<.45){say(o,"b","Pietiek reklāmas. Paldies, nē.");snd("bad");dropOffer(oid,"„Pietiek reklāmas.”");return}
    say(o,"b",pick(["Nu un? Cena tā pati.","Tas jau normāli, par to nemaksāju.","Hmm. Nē, paliek kā teicu."]));snd("pop")}
  render()}
function argsHtml(o,c){const w=season().k==="winter"||season().k==="autumn",n=others(o);
  const b=(on,f,ic,l,d)=>`<button class="opt" ${on?"disabled":""} onclick="${f}"><div class="a">${ic} ${l}</div><div class="b">${d}</div></button>`;
  return `<div class="sub2" style="margin:8px 0 4px">💬 Argumenti (katrs vienreiz)</div><div class="bgrid">
    ${b(o.bluff,`bluff('${o.id}')`,"📞",n?`Zvana vēl ${n}`:"„Citi arī zvana”",n?"tā ir taisnība: spēcīgs arguments":"blefs: stingrie to pamana")}
    ${b(o.tires,`tiresOffer('${o.id}')`,"🛞",`${w?"Ziemas":"Vasaras"} riepas komplektā`,`€60 tev, ${w?"ziemā daudzi piemaksā":"daži piemaksā"}`)}
    ${Object.entries(SARG).filter(([k,A])=>A.ok(c)).map(([k,A])=>b((o.args||[]).includes(k),`sellArg('${o.id}','${k}')`,A.ic,A.l,A.d)).join("")}</div>`}
function tiresOffer(oid){const o=S.offers.find(x=>x.id===oid);if(!o||o.tires)return;o.tires=true;const w=season().k==="winter"||season().k==="autumn";
  say(o,"me",`${w?"Ziemas":"Vasaras"} riepas arī iedošu klāt.`);
  if(Math.random()<(w?.8:.55)){const add=r10(w?rnd(70,160):rnd(30,90));o.amount+=add;o.max+=add;o.tireCost=60;say(o,"b",`O, tas der! Pielikšu ${eur(add)}.`);snd("coin")}
  else{say(o,"b","Riepas man ir. Paldies, nevajag.");snd("pop")}render()}
function findChance(o,c){const B=BUYERS.find(b=>b.type===o.type)||{eye:.5};const met=S.notes.includes(o.type);const eye=met?B.eye:.5;
  const fac={look:1,drive:.8,paint:.55,hist:.6,scan:.5,lift:.4},nt=nightF(now())>.5,w=season().k==="winter";
  const hid=c.faults.filter(fa=>!fa.fix&&!fa.disclosed);let miss=1;
  for(const fa of hid){const fd=F(fa.key).found;miss*=1-clamp(eye*fac[fd]*(B.sharp&&met?1.35:1)*(fa.masked?(B.sharp&&met?.95:.3):1)*(nt&&fd==="look"?.7:1)*(w&&fd==="drive"?1.25:1),0,.97)}
  return {n:hid.length,p:Math.round((1-miss)*100),met}}
// ===== Apskate: zvans → atbrauc → skatās → darījums =====
const WALK_S=12;
function say(o,who,tx){(o.chat=o.chat||[]).push([who,tx]);if(o.chat.length>8)o.chat.shift()}
function dropOffer(oid,why){const o=S.offers.find(x=>x.id===oid);S.offers=S.offers.filter(x=>x.id!==oid);if(o&&why&&!SILENT)toast(`${o.av} ${o.name}: ${why}`,"bad");if(!SILENT)render()}
function invite(oid,auto,free){if(!auto&&!free&&!SILENT&&TL("phone").e&&!useE(TL("phone").e))return;
  const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid);if(!c)return;
  const busy=S.offers.filter(x=>x.cid===o.cid&&(x.st==="coming"||x.st==="look")).length;
  const t=now();o.st="coming";o.auto=!!auto;o.inv=t;if(o.tw)o.twNo=Math.random()<.55;o.at=t+(rnd(22,45)+busy*25)*1000;o.until=o.at+600000;
  say(o,"me",`Nāc apskatīt! ${c.make} ${c.model} stāv plačā.`);
  say(o,"b",pick(["Labi, būšu drīz!","Braucu, pēc brītiņa būšu.","Ok, tikai atradīšu, kur jūs esat.","Jau sēžu mašīnā!"]));
  if(!S.notes.includes(o.type))S.notes.push(o.type);
  if(!SILENT&&!auto){snd("click");toast(`🚗 ${o.name} brauc apskatīt ${c.make} ${c.model}`)}
  if(!SILENT)render();
}
function startLook(o,t){o.st="look";o.lookEnd=t+rnd(12,22)*1000;o.until=o.lookEnd+600000;
  const c=find(o.cid);say(o,"b",pick(["Esmu klāt. Paskatīšos.","Sveiki! Tad šitā ir tā mašīna?","Atbraucu. Var ieskatīties zem pārsega?"]));
  if(!SILENT){snd("pop");toast(`🔍 ${o.av} ${o.name} atbrauca un apskata ${c.make}`)}}
// Stingrais pircējs pieķer krāpšanu: aiziet, raksta ★, runā pa pilsētu → reputācija un zvani krīt
function cheatCaught(o,c,cheat,sharp){
  const t=now(),n=cheat.length,odo=cheat.some(fa=>fa.key==="odo");
  const what=cheat.map(fa=>F(fa.key).name.toLowerCase()).join(", ");
  S.stats.cheat=(S.stats.cheat||0)+1;
  if(sharp||Math.random()<.45){
    const rep=Math.round((6+3*n)*(sharp?1.5:1)*(odo?1.4:1)*(hasP("logo")?1.3:1));
    S.rep=clamp((S.rep??50)-rep,0,100);
    S.buzz=t+(sharp?20:12)*60000;S.buzzM=sharp?.7:.82;
    say(o,"b",pick([`Tu mani turi par muļķi? ${what}! Ar krāpniekiem darīšanas nekādas.`,`Draugs uzreiz redzēja: ${what}. Visi uzzinās, kas te notiek.`,`${what}… Nopietni? Ejam prom.`]));
    S.events.push({at:t+rnd(1,2)*60000,type:"review",stars:1,who:o.name,av:o.av,car:`${c.make} ${c.model}`,clean:c.clean,cheat:true});
    if(odo&&typeof addHeat==="function")addHeat(5,"attīts nobraukums");
    log(`🕵️ ${o.name} pieķēra krāpšanu (${what}). Reputācija −${rep}, zvanu mazāk ${sharp?20:12} min.`,"neg");
    if(!SILENT){snd("bad");toast(`🕵️ ${o.av} ${o.name} pieķēra krāpšanu: ${what}! Reputācija −${rep}, klienti zvanīs retāk.`,"bad")}
    S.offers=S.offers.filter(x=>x.id!==o.id);
    // pārējie, kas skatās to pašu auto, dzird skandālu
    S.offers.filter(x=>x.cid===c.id&&Math.random()<.5).forEach(x=>{say(x,"b","Dzirdēju, ka ar šo auto kaut kas nav tīrs. Paldies, nē.");x.until=Math.min(x.until||t,t+30000)});
    return true}
  o.angry=true;S.rep=clamp((S.rep??50)-3,0,100);
  say(o,"b",`Par ${what} sludinājumā ne vārda. Tas nav godīgi.`);
  return false}
function endLook(o,t){
  const c=find(o.cid);const {hidden,caught,cheat,shoddy,sharp}=buyerCheck(o,c);
  caught.forEach(fa=>fa.known=true);
  o.hid=hidden.map(fa=>c.faults.indexOf(fa));o.cau=caught.map(fa=>c.faults.indexOf(fa));
  o.disc=r10(caught.reduce((s,fa)=>s+c.base*F(fa.key).hit,0));if(c.war)o.war=true;
  if(cheat.length&&cheatCaught(o,c,cheat,sharp)){if(!SILENT)render();return}
  if(shoddy.length){const sd=r10(shoddy.reduce((s,fa)=>s+c.base*.04,0));o.disc+=sd;
    say(o,"b",`Un šis ${shoddy.map(fa=>F(fa.key).name.toLowerCase()).join(", ")} ir lēti salāpīts, ilgi neturēs. Vēl −${eur(sd)}.`)}
  o.st="deal";o.until=t+180000;
  // ja pārdevējs pastāstīja par vainām, bet pircējs atrada vēl ko, viņš ir aizvainots
  if(caught.length){say(o,"b",`Paklau, atradu: ${caught.map(fa=>F(fa.key).name.toLowerCase()).join(", ")}. Gribu ${eur(o.disc)} atlaidi, tad ņemu par ${eur(Math.max(0,o.amount-o.disc))}.`);
    }
  else say(o,"b",pick([`Viss patīk! Ņemu par ${eur(o.amount)}.`,`Normāls auto. ${eur(o.amount)} un rokas kopā?`,`Labs! Nauda man ir līdzi, ${eur(o.amount)}.`]));
  if(o.auto){const fin=o.amount-o.disc;if(fin>=c.auto)closeDeal(o.id,true);else dropOffer(o.id);return}
  if(!SILENT){snd("phone");toast(`🤝 ${o.av} ${o.name} gatavs pirkt ${c.make} par ${eur(Math.max(0,o.amount-o.disc))}. Atbildi telefonā!`,caught.length?"bad":"good")}
}
function dealPrice(o){const c=find(o.cid)||{};return r10((Math.max(0,o.amount-(o.disc||0))+(o.war&&!c.war?r10(o.amount*.05):0))*(c.lease?TL("lease").pm:1)*(c.war?.98:1)-(o.tireCost||0))}
function toggleWar(oid){const o=S.offers.find(x=>x.id===oid);if(!o)return;o.war=!o.war;snd("click");render()}
function closeDeal(oid,auto){
  const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid);if(!c)return;
  const hid=(o.hid||[]).map(i=>c.faults[i]).filter(Boolean),cau=(o.cau||[]).map(i=>c.faults[i]).filter(Boolean);
  cau.forEach(fa=>fa.disclosed=true);
  const left=hid.filter(fa=>!cau.includes(fa));
  const stars=o.angry?2:cau.length?3:(c.honest?5:pick([4,5,5]));
  if(o.war)S.stats.war=(S.stats.war||0)+1;
  sell(c,dealPrice(o),o,left,false,stars);
}
function dealHaggle(oid){
  const o=S.offers.find(x=>x.id===oid);if(!o||o.hag)return;o.hag=true;
  say(o,"me",`Atlaide ${eur(o.disc)} ir par traku. Varbūt ${eur(r10(o.disc/2))}?`);
  if(Math.random()<.55){o.disc=r10(o.disc/2);say(o,"b",`Nu labi, ${eur(o.disc)} atlaide. Pēdējais vārds.`);snd("coin");emit("haggle")}
  else if(Math.random()<.5){say(o,"b","Nē, tad es labāk eju.");snd("bad");dropOffer(oid,"„Nē, tad es labāk eju.”");return}
  else{say(o,"b","Nē, atlaide paliek.");snd("pop")}
  render();
}
function answerQ(oid){
  const o=S.offers.find(x=>x.id===oid);if(!o)return;const c=find(o.cid);
  if(Math.random()<.4+(c.honest?.15:0)){const amt=r10(c.price*rnd(.86,.97));
    Object.assign(o,{amount:amt,max:Math.min(c.price,amt*rnd(1,1.08)),until:now()+rnd(4,7)*60000,note:null});
    say(o,"me","Auto ir, viss kārtībā, nāc skaties!");say(o,"b",`Labi, varu dot ${eur(amt)}.`);snd("coin");toast(`📱 ${o.name}: tagad piedāvā ${eur(amt)}!`,"good")}
  else{snd("pop");dropOffer(oid);toast(`${o.av} ${o.name}: „Paldies, padomāšu…”`);return}
  render();
}
function buyerTick(t){let ch=false;
  for(const o of [...S.offers]){
    if(o.st==="coming"&&t>=o.at){if(o.tw&&o.twNo){twWaste(o,"no");ch=true;continue}startLook(o,t);ch=true}
    else if(o.st==="look"&&t>=o.lookEnd){if(o.tw){twWaste(o,"look");ch=true;continue}endLook(o,t);ch=true}
  }
  return ch}
// ===== Laika zagļi: zvana kā īsti pircēji, bet neatbrauc vai tikai paskatās =====
const TW_FLAG=["Vēl ir? Rezervē man, atbraukšu… kaut kad nedēļas laikā.","Ņemu neredzējis! Tikai vispirms atsūti vēl 40 bildes.","Varbūt atvedīsi parādīt līdz manai mājai?","Sieva vēl nezina, bet es noteikti ņemšu!","Zvanu no drauga telefona, manējais izlādējies.","Cik zemākā cena, ja es tikai paskatos?","Mainīsi pret manu Opeli ar piemaksu?","Var pirms pirkšanas paņemt uz nedēļu pabraukāt?"];
const TW_OK=["Labdien! Vai auto vēl pieejams?","Sveiki, interesē jūsu sludinājums.","Labdien, nauda ir, gribētu apskatīt.","Sveiki! Vai var šodien atbraukt?"];
function twRate(c){const cheap=c.price&&c.price<value(c,"buyer")*.9;return clamp(.22+(cheap?.1:0)-(c.serious?.15:0)-(rating()>=4.5?.04:0),.04,.4)}
function twRoll(o,c){o.tw=Math.random()<twRate(c);
  const flag=o.tw?Math.random()<.7:Math.random()<.12;say(o,"b",flag?pick(TW_FLAG):pick(TW_OK));if(flag)o.flag=true}
function twCheck(oid){const o=S.offers.find(x=>x.id===oid);if(!o||o.chk)return;o.chk=true;S.stats.twChk=(S.stats.twChk||0)+1;
  const r=Math.random(),bad=o.tw?r<.8:r<.15;o.verdict=bad?"bad":"ok";
  say(o,"me","Pārzvanu: kad varat atbraukt un vai nauda ir?");
  say(o,"b",bad?pick(["Ēē… nu, es tā, interesējos. Varbūt nākamnedēļ.","Nauda būs, kad pārdošu savu. Vai var uz nomaksu?","Kur jūs atrodaties? Ā, tālu… padomāšu."]):pick(["Jā, nauda ir līdzi, varu braukt tūlīt.","Esmu nopietns, auto vajag darbam. Būšu pēc pusstundas.","Jā, jau skatījos vairākus, jūsējais patīk vislabāk."]));
  snd("pop");render()}
function twWaste(o,how){const c=find(o.cid);S.offers=S.offers.filter(x=>x.id!==o.id);S.stats.tw=(S.stats.tw||0)+1;if(!S.notes.includes("Laika zaglis"))S.notes.push("Laika zaglis");
  const car=c?`${c.make} ${c.model}`:"auto";
  const tx=how==="no"?pick(["neatbrauca. Telefons izslēgts.","atrakstīja: „Sorry, nopirku citu.”","„Esmu iestrēdzis sastrēgumā, varbūt rīt.” Un pazuda."])
    :pick(["paskatījās, nobildēja un teica: „Jāaprunājas ar sievu.”","sēdēja salonā 20 minūtes, paspaidīja pogas un aizbrauca.","piedāvāja pusi cenas un aizgāja, kad atteici.","gribēja tikai redzēt, kā izskatās dzīvē."]);
  log(`🕳️ Laika zaglis ${o.name} ${tx} (${car})`,"neg");if(!SILENT){snd("bad");toast(`🕳️ ${o.av} ${o.name} ${tx} Laika zaglis!`,"bad");render()}}
function twBadge(o){if(!o.amount||o.st)return"";return o.verdict==="bad"?`<span class="tag bad">🚩 izklausās pēc laika zaga</span>`:o.verdict==="ok"?`<span class="tag good">✅ izklausās nopietns</span>`:o.flag?`<span class="tag hot">🤔 aizdomīgs zvans</span>`:""}
function toggleSerious(cid){const c=find(cid);if(!c)return;c.serious=!c.serious;snd("click");toast(c.serious?"📵 Sludinājumā: „Tikai nopietniem pircējiem, bez maiņām.” Zvanīs retāk, bet laika zagļu būs mazāk.":"Sludinājums atkal visiem.");refresh(cid)}
// ===== Izcelsme: LV / LT / svaigi no Vācijas =====
const ORIG={lv:{ic:"🇱🇻",n:"Reģistrēts Latvijā",m:1,reg:0},lt:{ic:"🇱🇹",n:"Lietuvas numuri",m:.93,reg:120,desc:"Pircēji baidās no pārreģistrācijas: −7% līdz reģistrē LV."},
  de:{ic:"🇩🇪",n:"Svaigi no Vācijas",m:.88,reg:260,desc:"Bez LV numuriem un TA: −12%. Pēc reģistrācijas un TA: +4% (“tikko no Vācijas”)."}};
function origRoll(){const r=Math.random();return r<.62?"lv":r<.8?"lt":"de"}
function origMult(c){const o=ORIG[c.orig||"lv"];if(c.orig==="de"&&c.reg)return 1.04;return c.reg?1:o.m}
function regCar(cid){const c=find(cid);const o=ORIG[c.orig];if(!o||c.reg)return;const cost=o.reg+r10(c.base*.02);
  if(S.money<cost){toast("Nepietiek naudas.","bad");return}if(!useE(1))return;spend(cost);c.inv+=cost;c.reg=true;if(c.orig==="de")c.ta=true;
  snd("done");toast(`🪪 ${c.make} ${c.model} reģistrēts Latvijā${c.orig==="de"?" ar svaigu TA":""}!`,"good");refresh(cid)}
// ===== Pārdod dārgāk, godīgi =====
const HONX={
  war:{ic:"🛡️",n:"3 mēnešu garantija",lvl:5,desc:"+6% vērtībai. Pārdodot polise maksā 2% no cenas; ja kas atklāsies, sūdzības maigākas (★★★).",cost:c=>0},
  lease:{ic:"🏦",n:"Piedāvāt līzingu",lvl:6,desc:"Zvani +25%, pircēji maksā +3%, līzinga partneris paņem 2%.",cost:c=>0}};
function taOk(c){return !c.faults.some(f=>!f.fix&&["brakes","susp","tires"].includes(f.key))&&!(c.orig==="de"&&!c.reg)}
function honX(cid,k){const c=find(cid),X=HONX[k];if(S.level<X.lvl)return;
  if(k==="ta"){if(c.ta)return;if(!taOk(c)){toast("TA neizies cauri: vispirms salabo bremzes, balstiekārtu un riepas (un reģistrē auto).","bad");snd("bad");return}
    if(S.money<35)return;spend(35);c.inv+=35;c.ta=true;snd("done");toast("✅ TA izgāja bez piezīmēm!","good")}
  else{c[k]=!c[k];snd("click")}refresh(cid)}
function honHtml(c){return`<div class="step"><h4><span class="n">4</span>Pārdod dārgāk, godīgi</h4><div class="sub2">Bez triku riska. Jaunas iespējas atveras ar līmeņiem.</div>
  ${c.orig&&c.orig!=="lv"&&!c.reg?`<button class="opt wide" onclick="regCar('${c.id}')"><div class="a">🪪 Reģistrēt Latvijā${c.orig==="de"?" + TA":""} · ${eur(ORIG[c.orig].reg+r10(c.base*.02))} · ⚡1</div><div class="b">${ORIG[c.orig].desc}</div></button>`:""}
  ${taHtml(c)}<div class="opts" style="margin-top:8px">${Object.entries(HONX).map(([k,X])=>{const lock=S.level<X.lvl,on=!!c[k];return`<button class="opt ${on?"sel":""}" ${lock||(k==="ta"&&on)?"disabled":""} onclick="honX('${c.id}','${k}')"><div class="a">${lock?"🔒":on?"✓":X.ic} ${X.n}${lock?` · ${X.lvl}. līm.`:k==="ta"&&!on?" · €35":""}</div><div class="b">${X.desc}</div></button>`}).join("")}</div></div>`}
// ===== Sludinājuma reklāma =====
const PROMO={bump:{ic:"↑",n:"Pacelt",desc:"15 min saraksta augšā: ×2 zvanu.",eur:5,min:15,m:2},top:{ic:"★",n:"TOP",desc:"Izcelts uz 60 min: ×1.6 zvanu.",eur:15,min:60,m:1.6}};
const CAMP={video:{ic:"📱",n:"Īss video tavā kontā",desc:"Nofilmē pats: bez maksas, bet −3 ⚡. 30 min: ×1.35 zvanu.",en:3,min:30,m:1.35,lvl:1},
  paid:{ic:"🎯",n:"Maksāta reklāma sociālajos tīklos",desc:"Rāda tiem, kas meklē tieši tādu auto. €60 · 90 min: ×1.6 zvanu.",eur:60,min:90,m:1.6,lvl:7}};
function promo(cid,k){const c=find(cid),P=PROMO[k];if(S.money<P.eur){toast("Nepietiek naudas.","bad");return}spend(P.eur);c.inv+=P.eur;c[k]=Math.max(c[k]||0,now())+P.min*60000;snd("coin");toast(`${P.ic} ${P.n}: ${c.make} ir augšā!`,"good");refresh(cid)}
function camp(cid,k){const c=find(cid),C=CAMP[k],t=now();if(S.level<C.lvl)return;if(c.campU>t){toast("Viena kampaņa vienlaikus.","bad");return}
  if(C.en&&!useE(C.en))return;if(C.eur){if(S.money<C.eur){toast("Nepietiek naudas.","bad");return}spend(C.eur);c.inv+=C.eur}
  c.camp=k;c.campU=t+C.min*60000;snd("done");toast(`${C.ic} ${C.n} palaista!`,"good");refresh(cid)}
function setPhoto(cid,pro){const c=find(cid);if(pro&&!c.photo){if(S.money<40){toast("Nepietiek naudas.","bad");return}spend(40);c.inv+=40;c.photo=true;snd("coin")}else if(!pro)c.photo=false;refresh(cid)}
function listBoost(c){const t=now();return (c.photo?1.25:1)*(c.bump>t?2:1)*(c.top>t?1.6:1)*(c.campU>t?CAMP[c.camp].m:1)*(c.lease?TL("lease").calls:1)}
function promoHtml(c){const t=now();return`<div class="sub2" style="margin:12px 0 6px">Bildes</div>
  <div class="seg hon"><button class="${c.photo?"":"on"}" onclick="setPhoto('${c.id}',false)">📱 Ar telefonu<span>bez maksas</span></button><button class="${c.photo?"on":""}" onclick="setPhoto('${c.id}',true)">📷 Fotogrāfs<span>${c.photo?"samaksāts · ":"€40 · "}zvani +25%</span></button></div>
  ${c.listed?`<div class="sub2" style="margin:12px 0 6px">Reklāma</div><div class="opts">${Object.entries(PROMO).map(([k,P])=>`<button class="opt ${c[k]>t?"sel":""}" onclick="promo('${c.id}','${k}')"><div class="a">${P.ic} ${P.n} · ${eur(P.eur)}</div><div class="b">${P.desc}${c[k]>t?` <b>· ${cd(c[k])}</b>`:""}</div></button>`).join("")}</div>
  <div class="sub2" style="margin:12px 0 6px">Kampaņas (viena vienlaikus)</div><div class="opts">${Object.entries(CAMP).map(([k,C])=>{const lock=S.level<C.lvl,on=c.campU>t&&c.camp===k;return`<button class="opt wide ${on?"sel":""}" ${lock?"disabled":""} onclick="camp('${c.id}','${k}')"><div class="a">${lock?"🔒":C.ic} ${C.n}${lock?` · ${C.lvl}. līm.`:""}</div><div class="b">${C.desc}${on?` <b>· ${cd(c.campU)}</b>`:""}</div></button>`}).join("")}</div>`:""}`}
// ===== Pajautāt mehāniķim =====
function mechLeft(){return S.mechDay===S.day?Math.max(0,TL("mech").calls-(S.mechN||1)):TL("mech").calls}
function askMech(cid){const c=find(cid);if(!mechLeft()){toast("Juris šodien vairs nevar palīdzēt. Rīt atkal.","bad");return}if(!useE(1))return;S.mechN=S.mechDay===S.day?(S.mechN||1)+1:1;S.mechDay=S.day;
  const hid=c.faults.filter(f=>!f.known&&!f.fix).sort((a,b)=>F(b.key).hit-F(a.key).hit);
  const odo=c.faults.some(f=>f.key==="odo");
  if(hid[0]){hid[0].known=true}
  dialog("📞 Mehāniķis Juris",`${hid[0]?`„Klausies, tur ir <b>${F(hid[0].key).name.toLowerCase()}</b>. Es tādas redzu no attāluma.”`:"„Dārgu vainu neredzu. Izskatās tīrs.”"}<br>${odo?"„Un nobraukums… nu, tas nav īsts.”":"„Nobraukums izskatās īsts.”"}`,[{l:"Paldies!",c:"pri"}]);
  if(odo){const f=c.faults.find(f=>f.key==="odo");f.known=true}snd("phone");if(S.open===cid)openCar(cid,true)}
// ===== Remonta varianti =====
const PQ=[["laba","pos",.1],["vidēja","",.25],["nogurusi","neg",.45]];
function partQ(fa){const h=(S.day*31+fa.key.charCodeAt(0)*7+fa.key.length*13)%10;return h<3?0:h<7?1:2}
const RET={cheap:fa=>PQ[fa.pq??1][2],good:()=>.04,orig:()=>.02,hot:()=>.12};
function leaveTxt(f){return {look:"pamanīs jebkurš pircējs",drive:"pamanīs, kas izbrauc",paint:"pamanīs rūpīgs pircējs",hist:"pamanīs, kas pārbauda vēsturi",scan:"pamanīs tikai meistars",lift:"pamanīs tikai meistars"}[f.found]||""}
function fixOptsHtml(c,fa,f){const dis=c.job||c.arrive?"disabled":"",q=PQ[partQ(fa)],labor=k=>Math.round((k==="cheap"?10:25)+c.base*.004);
  const card=(k,cls,title,price,lines,lock)=>`<button class="opt fix ${cls||""}" ${dis||lock?"disabled":""} onclick="startJob('${c.id}','${k}','${fa.key}')"><div class="row between"><b>${lock?"🔒 ":""}${title}</b><b>${eur(price)}</b></div><div class="b">${lines}</div></button>`;
  const ch=fixCost(c,f,"cheap"),gd=fixCost(c,f,"good"),og=fixCost(c,f,"orig"),ht=Math.round(fixCost(c,f,"cheap")*.6);
  return `<div class="opts fixg">
  ${card("cheap","",`Lēti`,ch,`lietotas detaļas no šrota<br>${fa.scrap?"✓ šrotā šodien ir":"✗ šrotā šodien nav"}<br>🔩 Lietotā detaļa: <b class="${q[1]}">${q[0]}</b><br>Ja salūzt pircējam, rēķins ~${eur(Math.round(c.base*f.cheap*1.5+20))}<br><span class="mono">detaļas ${eur(ch-labor("cheap"))} + darbs ${eur(labor("cheap"))}</span><br>⏱ ${fmt(jobTime(c,"cheap",f))} · ⚡2 · <span class="${q[2]>.2?"neg":"pos"}">↩ ${Math.round(q[2]*100)}% atgriežas</span>`,!fa.scrap)}
  ${card("good","good","Kārtīgi",gd,`jaunas detaļas, kurjers no veikala<br>kurjers ~${has("shelf")?"0:50":"1:15"}<br><span class="mono">detaļas ${eur(gd-labor("good"))} + darbs ${eur(labor("good"))}</span><br>⏱ ${fmt(jobTime(c,"good",f))} · ⚡2 · <span class="pos">↩ 4% atgriežas</span>`)}
  ${card("orig","",`Oriģināls`,og,S.level<8?`no 8. līm.<br>⏱ ${fmt(jobTime(c,"orig",f))} · ⚡2 · <span class="pos">↩ 2% atgriežas</span>`:`oriģinālās rūpnīcas detaļas<br>+2% vērtībai, pircēji to novērtē<br>⏱ ${fmt(jobTime(c,"orig",f))} · ⚡2 · <span class="pos">↩ 2% atgriežas</span>`,S.level<8)}
  ${card("hot","hot",`🕶️ Pazīstams vīrs`,ht,S.level<9?`no 9. līm.<br>zagta detaļa „kā jauna”, uzreiz`:`zagta detaļa „kā jauna”, uzreiz<br>⏱ ${fmt(jobTime(c,"hot",f))} · ⚡2<br><span class="neg">🚨 +10 aizdomas · 15% policija</span>`,S.level<9)}
  </div>`}
// ===== Pilnā sakopšana =====
function detailCost(c){return Math.round(40+c.base*.02)}
function detailGain(c){return [r10(c.base*.04),r10(c.base*.07)]}
// ===== Tehniskā apskate =====
const TA_CRIT=["brakes","susp","tires","frame","leak","smoke","glass","mirror"],TA_NOTE=["rust","scratch","putty","cel","ac"];
function inspector(){const t=now(),h=hourOf(t),sh=Math.floor(h/6),k=["maigs","parasts","stingrs","parasts"][(S.day*7+sh*3)%4];return {k,m:k==="maigs"?.65:k==="stingrs"?1.3:1,until:(sh+1)*6%24}}
const TAF={look:.95,drive:.85,paint:.5,hist:0,scan:.6,lift:.9};
function taOdds(c){const I=inspector();let pass=1,clean=1;
  for(const fa of c.faults.filter(f=>!f.fix)){const p=clamp((TAF[F(fa.key).found]||.5)*I.m*(fa.masked?.4:1),0,.98);if(TA_CRIT.includes(fa.key))pass*=1-p;else if(TA_NOTE.includes(fa.key))clean*=1-p*.8}
  return {pass,clean,I}}
function taHtml(c){if(c.orig==="de"&&!c.reg)return"";const o=taOdds(c),I=o.I,t=now();
  const sure=c.faults.filter(f=>!f.fix&&f.known&&TA_CRIT.includes(f.key)).map(f=>F(f.key).name);
  const checked=Object.keys(METHOD).filter(k=>c.insp[k]).length,all=Object.keys(METHOD).filter(k=>methodOk(k,c)).length;
  if(c.taAt)return `<div class="ta"><div class="row between"><b>📋 Tehniskā apskate</b><span class="sub2">brauc uz TA · <span data-t="${c.taAt}">${fmt(c.taAt-t)}</span> ${skipBtn("ta",c.id)}</span></div></div>`;
  if(c.ta)return `<div class="ta ok"><b>📋 TA ${c.ta>=1?"bez piezīmēm ✓":"ar piezīmēm"}</b> <span class="pos">+${c.ta>=1?3:1.5}% vērtībai</span></div>`;
  const v=value(c,"known");
  return `<div class="ta"><div class="row between"><b>📋 Tehniskā apskate</b><span class="sub2 mono">€35 · ⚡1 · 8 min</span></div>
  <div class="tag3"><div><b class="${o.pass<.5?"neg":"pos"}">${Math.round(o.pass*100)}%</b><span>izturēs</span></div><div><b class="pos">+${eur(v*.03)}</b><span>bez piezīmēm</span></div><div><b>+${eur(v*.015)}</b><span>ar piezīmēm (${Math.round((1-o.clean)*100)}%)</span></div></div>
  <div class="sub2" style="margin:6px 0">👮 Šajā maiņā inspektors <b>${I.k}</b> (līdz ${String(I.until).padStart(2,"0")}:00).${sure.length?` Gandrīz noteikti atradīs: <b>${sure.join(", ")}</b>.`:""}${checked<all?" Neesi pārbaudījis visu: apskate var atrast arī to, ko tu vēl nezini.":""}</div>
  <button class="btn pri block" ${c.job?"disabled":""} onclick="goTA('${c.id}')">Braukt uz TA · €35</button></div>`}
function goTA(cid){const c=find(cid);if(!c||c.taAt||c.ta)return;if(S.money<35){toast("Nepietiek naudas.","bad");return}if(!useE(1))return;spend(35);c.inv+=35;c.taAt=now()+8*60000;c.taI=inspector().m;snd("click");toast("📋 Brauc uz tehnisko apskati…");refresh(cid)}
function taResult(c){c.taAt=0;const m=c.taI||1;let failed=[],notes=[];
  for(const fa of c.faults.filter(f=>!f.fix)){const p=clamp((TAF[F(fa.key).found]||.5)*m*(fa.masked?.4:1),0,.98);if(Math.random()<p){if(TA_CRIT.includes(fa.key)){failed.push(fa);fa.known=true}else if(TA_NOTE.includes(fa.key)){notes.push(fa);fa.known=true}}}
  if(failed.length){if(!SILENT){snd("bad");toast(`📋 TA neizturēja: ${failed.map(f=>F(f.key).name).join(", ")}. Salabo un brauc vēlreiz.`,"bad")}}
  else{c.ta=notes.length?.5:1;if(!SILENT){snd("done");toast(notes.length?`📋 TA izturēta ar piezīmēm: ${notes.map(f=>F(f.key).name).join(", ")}`:"📋 TA izturēta bez piezīmēm! ✓","good")}}}
// ===== Uzlecošie logi pie HUD =====
function popAt(el,html){closePop();const r=el.getBoundingClientRect(),d=document.createElement("div");d.id="pop";d.className="pop";d.innerHTML=html;
  d.style.top=(r.bottom+8)+"px";d.style.left=Math.max(8,Math.min(r.left,window.innerWidth-360))+"px";document.body.appendChild(d);
  setTimeout(()=>document.addEventListener("pointerdown",popOut,{capture:true}),0);snd("click")}
function popOut(e){const p=document.getElementById("pop");if(p&&!p.contains(e.target))closePop()}
function closePop(){const p=document.getElementById("pop");if(p)p.remove();document.removeEventListener("pointerdown",popOut,{capture:true})}
function espresso(){if(S.energy>=maxE()){toast("Enerģija jau pilna.");return}if(!useKey(3))return;S.energy=maxE();toast("☕ Dubultais espreso: enerģija pilna!","good");closePop();render()}
function extraMech(){if(S.mechDay!==S.day){toast("Mehāniķim šodien vēl vari zvanīt bez maksas.");return}if(!useKey(2))return;S.mechDay=0;toast("📞 Juris atkal pieejams šodien!","good");closePop();render()}
function popEnergy(el){const t=now(),mx=maxE(),left=mx-S.energy,full=left>0?(S.eNext-t)+(left-1)*eMs():0;
  popAt(el,`<b>⚡ Enerģija: ${S.energy}/${mx}</b><p>Tavi spēki. Maksā: apskatīt ⚡1, izbraukt ⚡2, biezuma mērs un vēsture ⚡1, OBD ⚡2, remonts un mazgāšana ⚡2, sludinājums ⚡1, aicināt pircēju ⚡1, kaulēšanās ⚡1.</p>
  <p class="sub2">${left>0?`+1 ik ${fmt(eMs())}, pilns pēc ~${fmt(full)}.`:"Pilna!"} Jauns līmenis piepilda uzreiz.${has("coffee")?" Kafijas automāts to paātrina par 35%.":" Kafijas automāts placī to paātrinātu par 35%."}</p>
  <button class="btn block ${(S.keys||0)>=3&&left>0?"pri":""}" onclick="espresso()">☕ Dubultais espreso · 3 🔑</button>
  <button class="btn block ghost" style="margin-top:6px" onclick="closePop();openGuide()">🧭 Ko maksā kas? Ceļvedis →</button>`)}
function popKeys(el){popAt(el,`<b>🔑 Atslēgas: ${S.keys||0}</b><p>Balva par spēlēšanu: katru dienu 1 cimdu nodalījumā, par jaunu līmeni, visiem dienas darbiem un nedēļas mērķiem.</p>
  <button class="btn block ${(S.keys||0)>=3?"pri":""}" onclick="espresso()">☕ Dubultais espreso · 3 🔑</button>
  <button class="btn block" style="margin-top:6px" onclick="extraMech()">📞 Papildu zvans mehāniķim · 2 🔑</button>
  <p class="sub2" style="margin-top:8px">⏩ Izlaist jebkuru gaidīšanu (remonts, piegāde, TA, konteiners, pircēja brauciens, sava auto pauze): 1 🔑 par katrām iesāktajām 3 min.</p>
  <button class="btn block ghost" onclick="closePop();setTab('shop')">🛒 Veikals →</button>`)}
function unlocksAt(L){const u=[];
  Object.values(METHOD).forEach(M=>{if(M.lvl===L)u.push(M.e+" "+M.name)});
  Object.values(BUILDS).forEach(B=>{if(B.lvl===L)u.push(B.ic+" "+B.name)});
  BOXES.forEach(B=>{if(B.lvl===L)u.push(B.ic+" "+B.name)});
  Object.values(HONX).forEach(X=>{if(X.lvl===L)u.push(X.ic+" "+X.n)});
  Object.values(CAMP).forEach(C=>{if(C.lvl===L&&L>1)u.push(C.ic+" "+C.n)});
  Object.values(ADS).forEach(A=>{if(A.lvl===L&&L>1)u.push(A.ic+" "+A.name)});
  if(L===6)u.push("✨ Pilnā sakopšana");if(L===8)u.push("🔩 Oriģinālās detaļas");if(L===9)u.push("🕶️ Pazīstams vīrs");if(L===3)u.push("🔨 Izsoles");
  Object.values(TOOLS).forEach(T=>T.st.forEach(s=>{if(s.lvl===L)u.push((s.inv?"💶 ":T.ic+" ")+T.n+": "+s.n)}));
  TIERS.forEach((T,i)=>{if(i&&T.lvl===L)u.push("🏗️ posms: "+T.name)});
  egUnlocks(L,u);
  return u}
function popLevel(el){const nx=unlocksAt(S.level+1);popAt(el,`<b>${S.level}. līmenis</b> <span class="mono">· pieredze ${S.xp}/${xpNeed(S.level)}</span>
  <p>Pieredzi dod pārbaudes, remonti, mazgāšana, pārdoti auto un uzdevumi. Katrs līmenis dod +3 ⚡ maksimālajai enerģijai, piepilda to, dod +1 🔑 un bieži labāku rīku.</p>
  <p>${S.level+1}. līmenī: <b>${nx.length?nx.slice(0,3).join(", ")+(nx.length>3?` un vēl ${nx.length-3}`:""):"lielāka enerģija un pircēju uzticība"}</b></p>
  <button class="btn block" onclick="closePop();setTab('goals')">🏁 Visi mērķi un posmi →</button>
  <button class="btn block ghost" style="margin-top:6px" onclick="closePop();toolsDialog()">🧰 Rīki: ko dod nākamie līmeņi →</button>`)}
// ===== Rīku kāpnes: katrs darbs uzlabojas ar līmeņiem (dažas pakāpes par investīciju) =====
const TOOLS={
  wash:{ic:"🧽",n:"Mazgāšana",d:"Tīrs auto ir vairāk vērts un labāk izskatās sludinājumā.",st:[
    {n:"Spainis un lupata",e:2,eur:10,tm:1,t:"Auksts ūdens un pacietība."},
    {n:"Spiediena mazgātājs",lvl:4,e:1,eur:8,tm:1,t:"Uz pusi mazāk enerģijas."},
    {n:"Mazgāšanas boksis",lvl:12,inv:1500,e:1,eur:6,tm:.5,t:"Divreiz ātrāk un lētāk."},
    {n:"Mazgāšanas līnija",lvl:23,inv:5000,e:0,eur:4,tm:.35,t:"Bez enerģijas, ātri un lēti."}]},
  detail:{ic:"✨",n:"Pilnā sakopšana",d:"Salons, motortelpa, pulēšana: auto vērtība paliek augstāka. Atveras 6. līmenī.",st:[
    {n:"Ar rokām",e:3,cm:1,tm:1,t:"Putekļsūcējs, pasta un daudz laika."},
    {n:"Pulēšanas mašīna",lvl:9,e:2,cm:.85,tm:.9,t:"Ātrāk, lētāk, mazāk enerģijas."},
    {n:"Sakopšanas partneris",lvl:15,e:1,cm:1,tm:1,ext:1,t:"Aizved pats: tava darba vieta paliek brīva."},
    {n:"Sava sakopšanas studija",lvl:29,inv:3500,e:0,cm:.6,tm:.9,ext:1,t:"Bez enerģijas, lēti, darba vieta brīva."}]},
  insp:{ic:"🔍",n:"Pārbaudes",d:"Ko atrodi pirms pirkuma, to izmanto kaulējoties.",st:[
    {n:"Acis un ausis",t:"Katra pārbaude maksā savu enerģiju (izbraukt un skeneris ⚡2)."},
    {n:"Diagnostikas čemodāns",lvl:7,one:1,t:"Jebkura pārbaude tikai ⚡1."},
    {n:"Pārbaudīt visu",lvl:13,one:1,all:4,t:"Viena poga visām atlikušajām pārbaudēm: ⚡4."},
    {n:"Diagnostikas stacija",lvl:18,inv:4500,one:1,all:2,t:"Visas pārbaudes vienā reizē par ⚡2."},
    {n:"Sertificēts eksperts",lvl:34,inv:8000,one:1,all:1,t:"Visas pārbaudes vienā reizē par ⚡1."}]},
  fix:{ic:"🔧",n:"Remonts",d:"Cik enerģijas un laika prasa remonts tavā darba vietā.",st:[
    {n:"Atslēgas un domkrats",e:2,tm:1,t:"Viss ar rokām."},
    {n:"Pneimatiskās atslēgas",lvl:8,e:1,tm:.85,t:"⚡1 un 15% ātrāk."},
    {n:"Motoru stends",lvl:11,inv:3500,e:1,tm:.75,t:"Vēl ātrāk."},
    {n:"Pilna darbnīca",lvl:36,inv:15000,e:1,tm:.5,t:"Remonti divreiz ātrāk nekā ar rokām."}]},
  ad:{ic:"📸",n:"Sludinājums",d:"Labākas bildes nozīmē vairāk zvanu. Ielikt sludinājumu maksā enerģiju.",st:[
    {n:"Telefona bildes",e:1,calls:1,t:"Tīrs auto, labs leņķis."},
    {n:"Statīvs un lampa",lvl:7,e:1,calls:1.08,t:"+8% zvanu."},
    {n:"Foto stūris placī",lvl:15,inv:2000,e:0,calls:1.12,t:"Sludinājums bez enerģijas, +12% zvanu."},
    {n:"Video apskats",lvl:21,inv:2500,e:0,calls:1.24,t:"Katram auto video: +24% zvanu."},
    {n:"Auto video kanāls",lvl:38,inv:12000,e:0,calls:1.38,t:"Tavus auto rāda tūkstošiem: +38% zvanu."}]},
  phone:{ic:"💬",n:"Pircēji",d:"Aicināt pircēju maksā enerģiju; pircēji gaida ierobežotu laiku.",st:[
    {n:"Viens telefons",e:1,wait:1,t:"Tu un tavs telefons."},
    {n:"Otrs telefons",lvl:10,e:1,wait:1.3,t:"Pircēji gaida 30% ilgāk."},
    {n:"Zvanu sekretāre",lvl:20,inv:6000,e:0,wait:2,t:"Aicināt bez enerģijas, pircēji gaida 2× ilgāk."},
    {n:"Zvanu centrs",lvl:27,inv:9000,e:0,wait:3,t:"Pircēji gaida 3× ilgāk."}]},
  lease:{ic:"🏦",n:"Līzings",d:"Pircējs maksā pa daļām, tu saņem visu uzreiz. Atveras 6. līmenī.",st:[
    {n:"Līzings caur partneri",calls:1.25,pm:1.01,t:"+25% zvanu, cenā +1% pēc komisijas."},
    {n:"Līgums ar banku",lvl:14,inv:3000,calls:1.35,pm:1.025,t:"+35% zvanu, +2,5% cenā."},
    {n:"Sava līzinga firma",lvl:31,inv:12000,calls:1.45,pm:1.045,t:"+45% zvanu, +4,5% cenā."}]},
  lot:{ic:"🧹",n:"Placis",d:"Tīrs placis piesaista garāmgājējus.",st:[
    {n:"Ar rokām",t:"Katru atkritumu jāsavāc pašam."},
    {n:"Slota un ratiņi",lvl:5,sweep:1,t:"Poga „Satīrīt visu” par ⚡1."},
    {n:"Sētnieks",lvl:14,inv:1500,sweep:1,auto:1,t:"Atkritumus savāc pats, un atrasto naudu atdod tev."}]},
  cafe:{ic:"⚡",n:"Enerģija",d:"Cik ātri enerģija atjaunojas un cik tās var būt.",st:[
    {n:"Termoss no mājām",reg:1,max:0,t:"Kā pirmajā dienā."},
    {n:"Kafijas automāts",b:"coffee",reg:1,max:0,t:"Uzbūvē Bizness → Būves: atjaunojas ātrāk."},
    {n:"Kafijas stūris",lvl:14,inv:20000,reg:.85,max:10,t:"Vēl ātrāk un +10 ⚡."},
    {n:"Savs barista",lvl:31,inv:120000,reg:.7,max:25,t:"Gandrīz divreiz ātrāk, +25 ⚡."}]},
  mech:{ic:"📞",n:"Mehāniķis Juris",d:"Cik reizes dienā Juris palīdz atrast slēptu vainu.",st:[
    {n:"Paziņa",calls:1,t:"1 zvans dienā."},
    {n:"Draugs",lvl:8,calls:2,t:"2 zvani dienā."},
    {n:"Biznesa partneris",lvl:16,calls:3,t:"3 zvani dienā."},
    {n:"Ģimenes draugs",lvl:26,calls:4,t:"4 zvani dienā."}]},
  haul:{ic:"🚚",n:"Atvešana",d:"Kā nopirktais auto nokļūst līdz placim.",st:[
    {n:"Trose aiz sava auto",m:1,t:"Lēnām un uzmanīgi."},
    {n:"Kaimiņš palīdz",lvl:3,m:.85,t:"15% ātrāk."},
    {n:"Savs evakuators",lvl:9,m:.72,tow:1,t:"Ātrāk, un nebraucošs auto vairs nekavē."},
    {n:"Autovedējs",lvl:23,inv:8000,m:.5,tow:1,t:"Divreiz ātrāk nekā ar trosi."},
    {n:"Otrs autovedējs",lvl:38,inv:18000,m:.38,tow:1,t:"Vēl ātrāk, arī no ārzemēm."}]},
  haggle:{ic:"🤝",n:"Kaulēšanās",d:"Argumenti pa vienam. Pacietība krīt; pie nulles pārdevējs noliek klausuli.",st:[
    {n:"Pie mašīnas",e:1,t:"Nezini, kas tev priekšā. Katrs arguments ⚡1."},
    {n:"Cilvēku pazinējs",lvl:4,e:1,who:1,t:"Redzi, kāds pārdevējs tev priekšā."},
    {n:"Kalkulators galvā",lvl:12,e:1,who:1,pct:1,t:"Redzi precīzu iespēju katram argumentam."},
    {n:"Pārdevēju tīkls",lvl:21,inv:6000,e:0,who:1,pct:1,t:"Argumenti bez enerģijas."}]},
};
let TOPEN=null;
function tk(k){const T=TOOLS[k],inv=(S.toolInv||{})[k]||0;let i=0;
  for(let j=1;j<T.st.length;j++){const s=T.st[j];if((s.lvl||0)>S.level)break;if(s.inv&&inv<j)break;if(s.b&&!has(s.b))break;i=j}return i}
function TL(k){return TOOLS[k].st[tk(k)]}
function toolNext(k){const T=TOOLS[k],i=tk(k);return i+1<T.st.length?T.st[i+1]:null}
function buyTool(k){const T=TOOLS[k],i=tk(k)+1,s=T.st[i];if(!s||!s.inv)return;
  if(S.level<s.lvl){toast(`🔒 No ${s.lvl}. līmeņa`,"bad");return}if(S.money<s.inv){toast("💸 Nepietiek naudas.","bad");return}
  spend(s.inv);S.toolInv=S.toolInv||{};S.toolInv[k]=i;snd("buy");confetti();toast(`${T.ic} ${T.n}: ${s.n}!`,"good");log(`Investīcija: ${s.n} (${eur(s.inv)}).`,"neg");render()}
function toolHow(s){return s.inv?`💶 investīcija ${eur(s.inv)} · no ${s.lvl}. līmeņa`:s.b?`Kā tikt: uzbūvē ${BUILDS[s.b].name}`:`Kā tikt: ${s.lvl}. līmenī`}
function toolSum(s){const a=[s.n];if(s.e!==undefined)a.push(s.e?"⚡"+s.e:"bez ⚡");if(s.eur)a.push(eur(s.eur));return a.join(" · ")}
function toolToggle(k){TOPEN=TOPEN===k?null:k;render()}
function toolRow(k){const T=TOOLS[k],i=tk(k),cur=T.st[i],nx=toolNext(k),open=TOPEN===k;
  const pips=T.st.map((_,j)=>`<i class="${j<=i?"on":""}"></i>`).join("");
  let h=`<div class="tlc ${open?"open":""}"><button class="tlh" onclick="toolToggle('${k}')"><span class="tli">${T.ic}</span><span class="tlx"><span class="nm">${T.n} <span class="pips">${pips}</span></span><span class="sub2">${toolSum(cur)}</span></span><span class="tln">${nx?"nākamais ›":"✓ labākais"}</span></button>`;
  if(open){h+=`<div class="tlb"><div class="sub2" style="margin-bottom:8px">${T.d}</div>`+T.st.map((s,j)=>{const nxt=j===i+1,can=nxt&&s.inv&&S.level>=s.lvl;
      return `<div class="tls ${j===i?"cur":j<i?"past":"lock"}"><div class="row between"><b>${j===i?"▶ ":j<i?"✓ ":"🔒 "}${s.n}</b>${s.e!==undefined?`<span class="sub2">${s.e?"⚡"+s.e:"bez ⚡"}</span>`:""}</div><div class="sub2">${s.t}</div>
        ${j>i?`<div class="tlhow ${nxt?"nx":""}">${toolHow(s)}</div>`:""}${can?`<button class="btn sm ${S.money>=s.inv?"pri":""}" style="margin-top:6px" ${S.money>=s.inv?"":"disabled"} onclick="buyTool('${k}')">Investēt ${eur(s.inv)}</button>`:""}</div>`}).join("")+`</div>`}
  return h+`</div>`}
function toolsLeft(){return Object.keys(TOOLS).reduce((a,k)=>a+TOOLS[k].st.length-1-tk(k),0)}
function toolsPanel(){return `<div class="panel" id="toolsP"><h3>🧰 Tavi rīki</h3><div class="sub2" style="margin-bottom:8px">Katrs darbs kļūst labāks: ar līmeņiem, būvēm un investīcijām (💶). Vēl ${toolsLeft()} uzlabojumi priekšā.</div>${Object.keys(TOOLS).map(k=>toolRow(k)).join("")}</div>`}
function inspAll(cid){const c=find(cid),A=TL("insp").all;if(!c||!A)return;const ks=Object.keys(METHOD).filter(m=>!c.insp[m]&&methodOk(m,c));if(!ks.length)return;
  if(!useE(Math.min(A,ks.length)))return;ks.forEach(m=>inspect(cid,m,1));refresh(cid)}
function sweepLot(){if(!TL("lot").sweep||!S.trash.length)return;if(!useE(1))return;const n=S.trash.length;[...S.trash].forEach(t=>collectTrash(t.id));toast(`🧹 Placis tīrs! Savākti ${n} atkritumi.`,"good");render()}
function inspE(m){return TL("insp").one?1:METHOD[m].energy}
function toolsDialog(){let h=`<button class="btn block" style="margin-bottom:8px" onclick="closeSheet&&closeSheet();setTab('biz');setTimeout(()=>document.getElementById('toolsP')?.scrollIntoView(),80)">🧰 Atvērt Tavi rīki →</button><div class="lvsec">🔜 Nākamie līmeņi</div>`;for(let L=S.level+1;L<=S.level+12;L++){const u=unlocksAt(L);if(u.length)h+=`<div class="srow" style="grid-template-columns:70px 1fr"><b>${L}. līm.</b><span>${u.join(", ")}</span></div>`}
  dialog("🧰 Rīki un līmeņi",`<div style="max-height:62vh;overflow:auto">${h}</div>`,[{l:"Skaidrs",c:"pri"}])}
function popMoney(el){const T=TIERS[S.tier],daily=Math.round(T.rent+myDaily());popAt(el,`<b>Nauda: ${eur(S.money)}</b>
  <p>Brīvā nauda: ar to pērc auto, detaļas un darbus. Nāk no pārdotiem auto, uzdevumiem un notikumiem.</p>
  <p>Biznesa vērtība: <b style="color:var(--acc2)">${eur(worth())}</b> = nauda + tavu auto vērtība${S.loan?" − kredīts":""}.</p>
  <button class="btn block row between" onclick="closePop();S.phTab='claim';setTab('phone')"><span>⚖️ Sūdzības un rēķini</span><span class="sub2">${S.claims.length} gaida →</span></button>
  <button class="btn block row between" style="margin-top:6px" onclick="closePop();loanDialog()"><span>💳 Nauda un kredīts</span><span class="sub2">${S.loan?"jāatdod "+eur(S.loan.owe):"līdz "+eur(300+S.level*150)} →</span></button>
  <button class="btn block row between" style="margin-top:6px" onclick="closePop();costsDialog()"><span>💶 Izmaksas dienā</span><span class="sub2">${eur(daily)} →</span></button>`)}
function loanDialog(){if(S.loan)dialog("💳 Kredīts",`Jāatdod <b>${eur(S.loan.owe)}</b> līdz ${cd(S.loan.due)}. Ja kavē divreiz, piedzinēji paņem vērtīgāko auto.`,[{l:"Atmaksāt",c:"pri",f:repayLoan},{l:"Vēlāk"}]);
  else{const a=300+S.level*150;dialog("💳 Ātrais kredīts",`Vari aizņemties <b>${eur(a)}</b>. Atdot <b>${eur(Math.round(a*1.2))}</b> 2 spēles dienu laikā.`,[{l:`Ņemt ${eur(a)}`,c:"pri",f:takeLoan},{l:"Nē, paldies"}])}}
function costsDialog(){const T=TIERS[S.tier];dialog("💶 Izmaksas dienā",`<div class="stat"><span>🏠 Īre: ${T.name}</span><b>${eur(T.rent)}</b></div><div class="stat"><span>🚗 Mans auto (apdrošināšana, degviela)</span><b>${eur(myDaily())}</b></div>
  <div class="stat"><span>🧾 Nedēļas nodoklis no peļņas</span><b>${Math.round(taxRate()*100)}%</b></div><p class="sub2">Izmaksas ietur pa minūtēm, arī kad spēle ir aizvērta. Spēles diena ilgst ${Math.round(DAY_MS/60000)} min.</p>`,[{l:"Skaidrs",c:"pri"}])}
// ===== Tēta padomi telefonā, Google kartīte, sānu panelis =====
function dadTips(){const t=[],free=S.owned.filter(c=>!c.listed&&!c.job&&!c.arrive);
  if(TUT[S.tut])t.push(["🎯",TUT[S.tut].tx]);
  if(!S.owned.length)t.push(["🛒","Plačs tukšs. Tirgū meklē auto ar 🔥 “Izdevīgi”: tur ir rezerve peļņai."]);
  if(S.owned.length>=slotsMax())t.push(["🅿️","Visas vietas aizņemtas. Pārdod kaut ko vai noliec auto šķūnī."]);
  free.forEach(c=>{const ins=Object.keys(c.insp).length;if(ins<2)t.push(["🔍",`${c.make} ${c.model}: pārbaudi kārtīgi. Ko neatradīsi tu, to atradīs pircējs.`]);else if(c.clean<85)t.push(["🧽",`${c.make} ${c.model}: nomazgā, tīrs auto pārdodas dārgāk.`]);else t.push(["📰",`${c.make} ${c.model} gatavs. Ieliec sludinājumu!`])});
  if(unansweredBad())t.push(["⭐",`${unansweredBad()} sliktas atsauksmes bez atbildes. Tās velk zvanus uz leju. Bizness → Atsauksmes.`]);
  if(S.heat>=40)t.push(["🚨","Aizdomas lielas. Paliec godīgs kādu laiku, citādi atbrauks policija."]);
  if(!has("lift")&&S.level>=BUILDS.lift.lvl)t.push(["🏗️","Tagad vari uzbūvēt pacēlāju: smagos remontus darīsi pats, nevis maksāsi servisam."]);
  if(S.my&&now()>=S.my.nextDrive&&S.owned.some(c=>c.listed))t.push(["📣","Izbrauc ar savu auto pa pilsētu: stundu būs vairāk zvanu."]);
  if((S.keys||0)>=3&&S.energy<5)t.push(["☕","Enerģija beidzas. Par 3 🔑 dubultais espreso to piepildīs."]);
  if(!t.length)t.push(["👍","Viss kārtībā, dēls. Turpini tāpat!"]);return t}
function dadHtml(){return `<div class="msg"><div class="av">👨‍🔧</div><div class="bubble"><div class="who">Tētis <span>· padomi</span></div>${dadTips().map(([i,x])=>`<div class="cl b">${i} ${x}</div>`).join("")}</div></div>`}
function googleCard(){const rt=rating(),n=S.reviews.length,rm=Math.round((repMult()-1)*100),last=S.reviews[0];
  return `<div class="panel gcard" style="margin:0" onclick="setTab('biz')"><div class="row between"><h3>GOOGLE</h3><span class="sub2">Visas atsauksmes →</span></div>
  <div class="row" style="gap:10px;align-items:baseline"><b style="font-family:var(--display);font-size:32px">${rt===null?"–":rt.toFixed(1)}</b><span style="color:#ffc83d">${"★".repeat(Math.round(rt||0))}${"☆".repeat(5-Math.round(rt||0))}</span><span class="sub2">(${n})</span></div>
  <div class="${rm>=0?"pos":"neg"}" style="font-weight:800;font-size:13px">Pircēji zvana ${rm>=0?"+":""}${rm}%</div>
  ${last?`<div class="cl b" style="max-width:100%;margin-top:8px"><b style="color:#ffc83d">${"★".repeat(last.s)}</b> <b>${esc(last.n)}</b><br>„${esc(last.t)}”</div>`:`<div class="sub2" style="margin-top:8px">Vēl nav atsauksmju. Pirmais pārdotais auto to mainīs.</div>`}</div>`}
function toggleSide(){S.sideHide=!S.sideHide;document.body.classList.toggle("sidehide",!!S.sideHide);snd("click");render()}
// ===== Atslēgas 🔑 =====
function addKeys(n,why){S.keys=(S.keys||0)+n;if(!SILENT)toast(`🔑 +${n} atslēga${n>1?"s":""}${why?" · "+why:""}`,"good")}
function useKey(n){if((S.keys||0)<n){toast(`Vajag ${n} 🔑. Atslēgas dod līmeņi, dienas darbi un nedēļas mērķi.`,"bad");snd("bad");return false}S.keys-=n;snd("done");return true}
// visu gaidīšanu var izlaist: 1 🔑 par katrām iesāktajām 3 min
const SKIP_MS=180000;
function keyCost(ms){return Math.max(1,Math.ceil(ms/SKIP_MS))}
function skipEnd(kind,id){const t=now();
  if(kind==="job"){const c=find(id);return c&&c.job?c.job.end:0}
  if(kind==="arr"){const c=find(id);return c&&c.arrive?c.arrive:0}
  if(kind==="box"){const b=(S.shed||[]).find(x=>x.id===id);return b&&!b.open?b.end:0}
  if(kind==="ta"){const c=find(id);return c&&c.taAt?c.taAt:0}
  if(kind==="buyer"){const o=S.offers.find(x=>x.id===id);if(!o)return 0;return o.st==="coming"?o.at:o.st==="look"?o.lookEnd:0}
  if(kind==="drive"){if(!S.my)return 0;if(S.my.driveUntil>t)return S.my.driveUntil;return S.my.nextDrive>t?S.my.nextDrive:0}
  if(kind==="auction"){const c=S.market.find(x=>x.id===id);return c&&c.auction?c.exp:0}
  return 0}
function keySkip(kind,id){const t=now(),end=skipEnd(kind,id);if(!end||end<=t)return;if(end-t>90*60000){toast("Izlaist var, kad atlikušas 90 min vai mazāk.","bad");return}const cost=keyCost(end-t);if(!useKey(cost))return;
  if(kind==="job"){const c=find(id);c.job.end=t;c.job.partsAt=Math.min(c.job.partsAt||0,t)}
  else if(kind==="arr")find(id).arrive=t;
  else if(kind==="box")S.shed.find(x=>x.id===id).end=t;
  else if(kind==="ta")find(id).taAt=t;
  else if(kind==="buyer"){const o=S.offers.find(x=>x.id===id);if(o.st==="coming"){o.at=t;buyerTick(t)}if(o.st==="look"){o.lookEnd=t}}
  else if(kind==="drive"){if(S.my.driveUntil>t){S.my.driveUntil=t;if(S.my.adUntil>t)S.my.adUntil=t;myJobDone(t)}else S.my.nextDrive=t}
  toast(`⏩ Izlaists par ${cost} 🔑`,"good");tick(now());render();if(S.open&&find(S.open))openCar(S.open,true);if(kind==="drive")openMy()}
function skipBtn(kind,id,cls){const end=skipEnd(kind,id),t=now();if(!end||end<=t)return"";if(end-t>90*60000)return`<span class="kbtn ${cls||""}" style="opacity:.5">⏩ pēc ${fmt(end-t-90*60000)}</span>`;const k=keyCost(end-t);
  return `<button class="kbtn ${cls||""}" onclick="event.stopPropagation();keySkip('${kind}','${id}')" title="Izlaist gaidīšanu">⏩ ${k} 🔑</button>`}
// ===== Veikals =====
const SHOP=[
  {k:"energy",ic:"☕",name:"Dubultais espreso",desc:"Uzreiz piepilda enerģiju.",keys:3},
  {k:"tv",ic:"📺",name:"Tavs placis TV",desc:"Reklāma vietējā TV: zvani +30% uz 60 min.",keys:3,eur:600},
  {k:"wash",ic:"🧽",name:"Profesionālā tīrīšana",desc:"Visi plača auto un pats placis spīd (100%).",keys:1,eur:150},
  {k:"lawyer",ic:"⚖️",name:"Advokāta konsultācija",desc:"Aizdomas (🚨) −30.",keys:2,eur:900},
  {k:"key",ic:"🔑",name:"Atslēga par naudu",desc:"Nopērc vienu atslēgu par spēles naudu.",eur:750},
];
function shopBuy(k,how){const it=SHOP.find(x=>x.k===k);if(!it)return;
  if(how==="k"){if(!useKey(it.keys))return}else{if(S.money<it.eur){toast("Nepietiek naudas.","bad");snd("bad");return}spend(it.eur)}
  const t=now();
  if(k==="energy")S.energy=maxE();
  if(k==="tv"){S.tv=Math.max(S.tv||0,t)+3600000}
  if(k==="wash"){S.owned.forEach(c=>c.clean=100);S.trash=[];S.lotDirt=0;if(S.my)S.my.clean=100}
  if(k==="lawyer")S.heat=Math.max(0,S.heat-30);
  if(k==="key")S.keys=(S.keys||0)+1;
  toast(`${it.ic} ${it.name}: gatavs!`,"good");render()}
// ===== Uzaicini draugus =====
// Draugs atver saiti ?ref=KODS (vai ieraksta kodu līdz 3. līmenim) un sāk ar +€1000.
// Tu saņem 🔑, kad draugs tiešām spēlē: pirmais pārdotais auto, 3. un 5. līmenis. Nedēļā ne vairāk kā REF.week 🔑, pārējās nāk nākamajā nedēļā.
const REF={bonus:1000,friendFirst:15,first:15,l3:25,l5:50,week:150,max:10};
try{const r=new URLSearchParams(location.search).get("ref");if(r&&/^[A-Za-z0-9]{4,40}$/.test(r))localStorage.setItem("apRef",r.toUpperCase().slice(0,12))}catch(e){}
const refCode=uid=>String(uid||"").slice(0,8).toUpperCase();
const refWeek=()=>Math.floor((Date.now()+3*864e5)/(7*864e5));
function refPerk(){const n=S&&S.refList?S.refList.filter(f=>f.level>=3).length:0;return{n,e:n>=5?15:n>=1?5:0,calls:n>=3?1.05:1}}
function refLink(){return location.origin+location.pathname+"?ref="+refCode(FB.user&&FB.user.uid)}
function refShare(copy){if(!(typeof FB!=="undefined"&&FB.user))return toast("Uzaicināt var, kad spēlē ar kontu.","bad");
  const url=refLink(),tx=`Spēlē ar mani A-PLACIS: pērc, salabo un pārdod lietotus auto! Ar manu saiti sāksi ar +${eur(REF.bonus)}.`;
  if(!copy&&navigator.share)navigator.share({title:"A-PLACIS",text:tx,url}).catch(()=>{});
  else try{navigator.clipboard.writeText(tx+" "+url).then(()=>toast("🔗 Saite nokopēta","good"),()=>toast(url))}catch(e){toast(url)}}
// kods → spēlētāja uid (pārbauda, ka kods tiešām atbilst tā uid, lai kodu nevar “nozagt”)
async function refResolve(code){code=String(code||"").toUpperCase().trim();if(code.length<6)return null;
  try{const q=await FB.db.collection("players").where("rc","==",code).limit(5).get();let u=null;q.forEach(d=>{if(!u&&refCode(d.id)===code)u=d.id});return u}catch(e){return null}}
async function refJoin(code,auto){const me=FB.user&&FB.user.uid;if(!me||S.refBy)return;
  if(code===refCode(me)){if(!auto)toast("Sevi uzaicināt nevar 🙂","bad");return}
  if(!auto&&S.level>3)return toast("Kodu var ievadīt tikai līdz 3. līmenim.","bad");
  const u=await refResolve(code);if(!u||u===me){if(!auto)toast("Tāda koda nav.","bad");return}
  S.refBy=u;S.refAt=Date.now();gain(REF.bonus);try{localStorage.removeItem("apRef")}catch(e){}
  log(`🤝 Pievienojies pēc drauga ielūguma: +${eur(REF.bonus)}.`,"pos");toast(`🤝 Drauga ielūgums! +${eur(REF.bonus)} sākumam.`,"good");FB.dirty=true;cloudPush(true);render()}
function refJoinInput(){const i=document.getElementById("refIn");if(i)refJoin(i.value)}
function refPub(){return FB.user?{rc:refCode(FB.user.uid),...(S.refBy?{rb:S.refBy}:{})}:{}}
// atslēgu izmaksa ar nedēļas griestiem
function refPay(n,why){const w=refWeek();if(!S.refWk||S.refWk.w!==w)S.refWk={w,n:0};const can=Math.max(0,REF.week-S.refWk.n),now_=Math.min(n,can);
  if(now_>0){S.keys=(S.keys||0)+now_;S.refWk.n+=now_;S.refEarn=(S.refEarn||0)+now_}if(n>now_)S.refPend=(S.refPend||0)+n-now_;
  toast(`🤝 ${why}: +${now_} 🔑${n>now_?` (vēl ${n-now_} 🔑 nāks nākamajā nedēļā)`:""}`,"good");log(`🤝 ${why}: +${now_} 🔑.`,"pos")}
function refTick(){if(!(typeof FB!=="undefined"&&FB.user)||!S||!S.player)return;
  // jauns konts ar saiti
  if(!S.refBy&&!S.refTried&&S.level<=3){let c=null;try{c=localStorage.getItem("apRef")}catch(e){}S.refTried=true;if(c)refJoin(c,true)}
  // draugam: pirmais pārdotais auto
  if(S.refBy&&!S.refFirst&&S.stats.sold>=1){S.refFirst=true;S.keys=(S.keys||0)+REF.friendFirst;toast(`🤝 Pirmais auto pārdots! Ielūguma bonuss: +${REF.friendFirst} 🔑`,"good")}
  // atliktās atslēgas jaunajā nedēļā
  if(S.refPend&&(!S.refWk||S.refWk.w!==refWeek())){const p=S.refPend;S.refPend=0;refPay(p,"Atliktās draugu atslēgas")}}
async function refPull(){if(!(typeof FB!=="undefined"&&FB.user)||!S||!S.player)return;const me=FB.user.uid;
  try{const q=await FB.db.collection("players").where("rb","==",me).limit(50).get();const L=[];
    q.forEach(d=>{if(d.id===me)return;const p=d.data();L.push({uid:d.id,nm:clean(String(p.name||"?").slice(0,24)),lot:clean(String(p.lot||"").slice(0,30)),level:p.level||1,sold:p.sold||0,t:p.t||0})});
    L.sort((a,b)=>b.level-a.level);S.refList=L;S.refC=S.refC||{};let k=0,ch=false;
    for(const f of L){const c=S.refC[f.uid]=S.refC[f.uid]||{};if(Object.keys(S.refC).length>REF.max&&!c.in)continue;c.in=1;
      if(f.sold>=1&&!c.f){c.f=1;refPay(REF.first,`${f.nm} pārdeva pirmo auto`);ch=true}
      if(f.level>=3&&!c.l3){c.l3=1;refPay(REF.l3,`${f.nm} sasniedza 3. līmeni`);ch=true}
      if(f.level>=5&&!c.l5){c.l5=1;refPay(REF.l5,`${f.nm} sasniedza 5. līmeni`);ch=true}}
    if(ch){FB.dirty=true;save()}if(S.tab==="shop")render()}catch(e){}}
function refPanel(){const on=typeof FB!=="undefined"&&FB.on&&FB.user;
  if(!on)return`<div class="panel"><h3>🤝 Uzaicini draugus</h3><div class="sub2">Draugus var uzaicināt, kad spēlē ar kontu.</div></div>`;
  const pk=refPerk(),L=S.refList||[],code=refCode(FB.user.uid),C=S.refC||{};
  const step=(n,t,b)=>`<div class="shopi" style="text-align:center"><b style="font-size:20px;color:var(--acc2)">${n}</b><div class="sub2">${t}</div><b>${b}</b></div>`;
  const tier=(n,t)=>`<div class="row between" style="padding:7px 10px;margin:4px 0;border-radius:10px;background:${pk.n>=n?"rgba(255,200,61,.16)":"rgba(255,255,255,.04)"}"><span><b>${n}</b> ${n===1?"draugs":"draugi"} · ${t}</span><b>${pk.n>=n?"✓":`${Math.min(pk.n,n)}/${n}`}</b></div>`;
  return`<div class="panel" style="border:1px solid rgba(255,200,61,.35)"><h3>🤝 Uzaicini draugus</h3>
  <div class="sub2">Draugs sāk ar <b>+${eur(REF.bonus)}</b>. Tu saņem 🔑, kad viņš tiešām spēlē. Viņam vēl +${REF.friendFirst} 🔑 par pirmo pārdoto auto.</div>
  <div class="shopg" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));margin:10px 0">${step(1,"Draugs atver tavu saiti",`+${eur(REF.bonus)} viņam`)}${step(2,"Pārdod pirmo auto",`+${REF.first} 🔑 tev`)}${step(3,"Sasniedz 3. līmeni",`+${REF.l3} 🔑 tev`)}${step(4,"Sasniedz 5. līmeni",`+${REF.l5} 🔑 tev`)}</div>
  <div style="text-align:center;margin:8px 0"><span style="display:inline-block;font-family:var(--display);font-size:26px;letter-spacing:4px;padding:6px 18px;border-radius:10px;background:#f4f1e6;color:#1a1a24">${code}</span></div>
  <div class="row" style="gap:8px"><button class="btn pri" style="flex:1" onclick="refShare()">📤 Dalīties</button><button class="btn" style="flex:1" onclick="refShare(true)">🔗 Kopēt saiti</button></div>
  <h3 style="margin-top:14px">Draugu tīkls</h3><div class="sub2">Skaitās draugi, kas sasnieguši 3. līmeni.</div>
  ${tier(1,"+5 ⚡ maks. enerģija")}${tier(3,"+5% zvani")}${tier(5,"+15 ⚡ maks. enerģija kopā")}
  <h3 style="margin-top:14px">Tavi draugi (${L.length})</h3>
  ${L.length?L.map(f=>{const c=C[f.uid]||{},m=(ok,t)=>`<span style="color:${ok?"var(--mint)":"var(--mut,#aaa)"}">${ok?"✓":"○"} ${t}</span>`;return`<div class="shopi" style="margin:5px 0;text-align:left"><b>${esc(f.nm)}</b> <span class="sub2">${esc(f.lot)} · ${f.level}. līm.</span><div class="row" style="gap:12px;font-size:13px">${m(c.f,"pirmais auto")}${m(c.l3,"3. līmenis")}${m(c.l5,"5. līmenis")}</div></div>`}).join(""):`<div class="sub2">Vēl neviena. Nosūti saiti draugam!</div>`}
  <div class="sub2" style="margin-top:8px">Nopelnīts ${S.refEarn||0} 🔑. Atslēgas nāk par pirmajiem ${REF.max} draugiem, nedēļā līdz ${REF.week} 🔑 (pārējās nāk nākamajā nedēļā). Par pašu reģistrāciju atslēgu nav: tikai tad, kad draugs tiešām spēlē.</div>
  ${!S.refBy&&S.level<=3?`<h3 style="margin-top:14px">Tev ir drauga kods?</h3><div class="row" style="gap:8px"><input id="refIn" maxlength="8" placeholder="KODS" style="flex:1;text-transform:uppercase"><button class="btn pri" onclick="refJoinInput()">Ievadīt</button></div><div class="sub2">Var tikai līdz 3. līmenim. Saņemsi +${eur(REF.bonus)}.</div>`:S.refBy?`<div class="sub2" style="margin-top:8px">✓ Tu spēlē pēc drauga ielūguma.</div>`:""}</div>`}
function vShop(){if(!S.refPullAt||Date.now()-S.refPullAt>60000){S.refPullAt=Date.now();setTimeout(refPull,50)}
  return `<h2 class="t">Veikals</h2><p class="lead">Šeit tērē 🔑 atslēgas vai spēles naudu. Īsta nauda te nav vajadzīga: atslēgas dod līmeņi, dienas darbi un nedēļas mērķi.</p>
  <div class="panel"><div class="row between"><h3>Tev ir</h3><b style="font-size:20px">🔑 ${S.keys||0}</b></div></div>
  ${refPanel()}
  <div class="shopg">${SHOP.map(it=>`<div class="shopi"><div class="ic">${it.ic}</div><b>${it.name}</b><div class="sub2">${it.desc}</div>
    <div class="row" style="margin-top:8px;gap:6px">${it.keys?`<button class="btn sm ${(S.keys||0)>=it.keys?"pri":""}" onclick="shopBuy('${it.k}','k')">${it.keys} 🔑</button>`:""}${it.eur?`<button class="btn sm" onclick="shopBuy('${it.k}','e')">${eur(it.eur)}</button>`:""}</div></div>`).join("")}</div>`}
// ===== Šķūnis: konteineri un glabātuve =====
const BOXES=[
  {k:"de",ic:"🇩🇪",name:"Konteiners no Vācijas",lvl:3,price:[1400,2400],min:20,mult:[1.2,1.7],desc:"Auto no Vācijas izsolēm. Apraksts godīgs, bet apskatīt nevar."},
  {k:"nl",ic:"🇳🇱",name:"Nīderlandes lots",lvl:5,price:[2500,4200],min:35,mult:[1.5,2.2],desc:"Labāki auto, lielāks risks."},
  {k:"us",ic:"🇺🇸",name:"Konteiners no ASV",lvl:8,price:[5000,8000],min:60,mult:[2,3.2],desc:"Pēc plūdiem vai avārijas. Var būt zelts, var būt metāllūžņi."},
];
const SHED_CAP=()=>2+(S.tier>=2?1:0)+(S.tier>=3?1:0);
function boxOffer(){const lv=BOXES.filter(b=>S.level>=b.lvl);return lv}
function buyBox(k){const B=BOXES.find(x=>x.k===k);if(!B||S.level<B.lvl||S.level<SHED_LVL)return;if((S.shed||[]).length>=SHED_CAP()){toast("Šķūnis pilns.","bad");return}
  const price=r10(rnd(B.price[0],B.price[1]));
  dialog(`${B.ic} ${B.name}`,`Cena <b>${eur(price)}</b>. Iekšā ir auto, ko redzēsi tikai atverot. Atbrauks pēc ${B.min} min (ar 🔑 uzreiz).`,
    [{l:`Pirkt ${eur(price)}`,c:"pri",f:()=>{if(S.money<price){toast("Nepietiek naudas.","bad");return}spend(price);
      const c=genCar(now(),false);c.base=r10(c.base*rnd(B.mult[0],B.mult[1]));c.faults.forEach(f=>f.known=Math.random()<.5);c.paid=price;c.inv=0;c.insp={};c.exp=0;c.arrive=0;c.box=true;
      S.shed.push({id:id(),k,ic:B.ic,name:B.name,end:now()+B.min*60000,car:c,open:false});snd("buy");toast(`${B.ic} Konteiners ceļā!`,"good")}},{l:"Atcelt"}])}
function openBox(bid){const b=S.shed.find(x=>x.id===bid);if(!b||b.open||now()<b.end)return;b.open=true;const c=b.car,tv=value(c,"true");
  snd(tv>c.paid?"lvl":"bad");if(tv>c.paid*1.2)confetti();
  toast(`${b.ic} Iekšā: ${c.make} ${c.model} (${c.year}). Vērtība ap ${eur(tv)}${tv>c.paid?" 🤑":" 😬"}`,tv>c.paid?"good":"bad");emit("buy");render()}
function shedToLot(bid){const b=S.shed.find(x=>x.id===bid);if(!b||!b.open)return;if(S.owned.length>=slotsMax()){toast("Plačā nav brīvas vietas.","bad");return}
  const c=b.car;c.arrive=now()+DELIVER_MS*.6*myDeliv();c.tow=true;c.arriveFrom="šķūnis";S.owned.push(c);S.shed=S.shed.filter(x=>x.id!==bid);toast(`🛻 ${c.make} ${c.model} ved no šķūņa uz placi.`);render()}
function lotToShed(cid){const c=find(cid);if(!c||c.listed||c.job||c.arrive||S.level<SHED_LVL)return;if(S.shed.length>=SHED_CAP()){toast("Šķūnis pilns.","bad");return}
  S.owned=S.owned.filter(x=>x.id!==cid);S.offers=S.offers.filter(o=>o.cid!==cid);S.shed.push({id:id(),ic:"🅿️",name:"Glabāšanā",end:0,car:c,open:true});closeSheet();toast(`🏚️ ${c.make} ${c.model} nolikts šķūnī.`);render()}
const SHED_LVL=3;
// Šķūņa zīmējums: dēļu sienas, gaismas stari, darbgalds, riepas, auto zem pārsega
function shedArt(o){const lock=o.lock,n=o.n||0,car=o.car;
  const planks=Array.from({length:14},(_,i)=>`<rect x="${i*38}" y="0" width="37" height="210" fill="${i%3?"#4a3424":"#553b28"}"/><line x1="${i*38+37.5}" y1="0" x2="${i*38+37.5}" y2="210" stroke="#2c1d13" stroke-width="2"/><circle cx="${i*38+6}" cy="40" r="1.6" fill="#2c1d13"/><circle cx="${i*38+6}" cy="160" r="1.6" fill="#2c1d13"/>`).join("");
  const dust=Array.from({length:16},(_,i)=>`<circle cx="${60+((i*67)%400)}" cy="${40+((i*41)%150)}" r="${1+i%2}" fill="#ffe7b0" opacity=".55"><animate attributeName="cy" values="${40+((i*41)%150)};${30+((i*41)%150)};${40+((i*41)%150)}" dur="${5+i%4}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".15;.7;.15" dur="${3+i%3}s" repeatCount="indefinite"/></circle>`).join("");
  const tarp=`<g transform="translate(150,150)">
    <ellipse cx="110" cy="92" rx="140" ry="12" fill="rgba(0,0,0,.45)"/>
    <circle cx="48" cy="80" r="17" fill="#1b1b1f"/><circle cx="48" cy="80" r="8" fill="#555"/><circle cx="178" cy="80" r="17" fill="#1b1b1f"/><circle cx="178" cy="80" r="8" fill="#555"/>
    <path d="M-12 78 Q-18 52 10 44 L58 34 Q86 4 130 6 Q178 8 200 36 L232 44 Q250 50 246 78 Z" fill="#6f7a4e"/>
    <path d="M-12 78 Q-18 52 10 44 L58 34 Q86 4 130 6 Q178 8 200 36 L232 44 Q250 50 246 78" fill="none" stroke="#525b37" stroke-width="3"/>
    <path d="M40 40 Q60 60 50 78 M100 10 Q110 40 96 78 M150 10 Q140 44 156 78 M204 40 Q190 60 206 78" stroke="#59623b" stroke-width="3" fill="none" opacity=".8"/>
    <path d="M-8 62 Q110 48 242 60" stroke="#d9b66a" stroke-width="3" fill="none"/>
    <path d="M70 26 Q120 18 186 30" stroke="#8a9563" stroke-width="5" fill="none" opacity=".6"/>
  </g>`;
  const empty=`<g transform="translate(260,218)"><ellipse cx="0" cy="22" rx="120" ry="10" fill="rgba(0,0,0,.35)"/><rect x="-36" y="-6" width="72" height="26" rx="4" fill="#7a5a3a" stroke="#3a2818"/><text y="12" text-anchor="middle" font-size="12" font-weight="900" fill="#f4dfb5">TUKŠS</text></g>`;
  return `<svg class="shedsvg ${lock?"lock":""}" viewBox="0 0 520 290" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="shB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe29a" stop-opacity=".55"/><stop offset="1" stop-color="#ffe29a" stop-opacity="0"/></linearGradient>
  <linearGradient id="shF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1d"/><stop offset="1" stop-color="#20160f"/></linearGradient></defs>
  <rect width="520" height="290" fill="#2a1d14"/>${planks}
  <rect x="0" y="0" width="520" height="18" fill="#22170f"/><rect x="0" y="16" width="520" height="6" fill="#6a4a30"/>
  <rect x="380" y="40" width="70" height="56" fill="#1b2a44" stroke="#2c1d13" stroke-width="5"/><line x1="415" y1="40" x2="415" y2="96" stroke="#2c1d13" stroke-width="4"/><line x1="380" y1="68" x2="450" y2="68" stroke="#2c1d13" stroke-width="4"/><circle cx="436" cy="56" r="7" fill="#f6f1d0" opacity=".85"/>
  <g transform="translate(40,70)"><rect width="74" height="44" fill="#3a2a1d" stroke="#2c1d13"/><path d="M10 10 l14 22 M30 8 l0 28 M44 12 q8 8 0 22 M60 10 l-6 24" stroke="#9aa3ad" stroke-width="4" stroke-linecap="round"/></g>
  <rect x="0" y="210" width="520" height="80" fill="url(#shF)"/>
  ${Array.from({length:9},(_,i)=>`<line x1="${i*62}" y1="214" x2="${i*62-30}" y2="290" stroke="#2b1e14" stroke-width="2"/>`).join("")}
  <g transform="translate(26,176)"><rect width="96" height="10" fill="#7a5a3a"/><rect x="6" y="10" width="8" height="40" fill="#5a4029"/><rect x="82" y="10" width="8" height="40" fill="#5a4029"/><rect x="18" y="-14" width="18" height="14" fill="#b23a3a"/><rect x="44" y="-10" width="14" height="10" fill="#3a6ab2"/></g>
  <g transform="translate(452,212)"><ellipse cx="22" cy="40" rx="26" ry="5" fill="rgba(0,0,0,.4)"/>${[0,1,2].map(i=>`<ellipse cx="22" cy="${30-i*14}" rx="24" ry="8" fill="#1d1d21" stroke="#333" stroke-width="2"/>`).join("")}</g>
  <polygon points="150,0 200,0 300,290 140,290" fill="url(#shB)" opacity=".7"/><polygon points="330,0 372,0 450,290 320,290" fill="url(#shB)" opacity=".5"/>
  <g><line x1="260" y1="0" x2="260" y2="30" stroke="#222" stroke-width="2"/><circle cx="260" cy="36" r="7" fill="#ffd77a"><animate attributeName="opacity" values="1;1;.55;1;1" dur="4s" repeatCount="indefinite"/></circle></g>
  ${car||n?tarp:empty}${dust}
  ${n>1?`<g transform="translate(470,26)"><rect x="-30" y="-14" width="60" height="26" rx="13" fill="#ffc83d"/><text y="4" text-anchor="middle" font-size="13" font-weight="900" fill="#2a1200">+${n-1}</text></g>`:""}
  ${lock?`<rect width="520" height="290" fill="rgba(10,6,4,.55)"/><g transform="translate(260,140)"><circle r="34" fill="rgba(0,0,0,.55)" stroke="#ffc83d" stroke-width="3"/><text y="12" text-anchor="middle" font-size="32">🔒</text></g>`:""}
</svg>`}
function vShed(){const t=now(),sh=S.shed||[];
  const hero=(n,car,lock)=>`<div class="shedhero">${shedArt({n,car,lock})}</div>`;
  const dad=tx=>`<div class="shedsay"><div class="av">👨‍🔧</div><div><b>Tētis:</b> „${tx}”</div></div>`;
  if(S.level<SHED_LVL)return `<div class="shedwrap"><h2 class="t">Šķūnis</h2>${hero(1,true,true)}
    ${dad("Aiz mājas stāv vectēva šķūnis. Tur zem pārsega kaut kas ir… Kad pierādīsi, ka proti tirgoties, iedošu atslēgu.")}
    <div class="shedlock">🔒 Atveras ${SHED_LVL}. līmenī · tev ${S.level}. līm.</div>
    <div class="sub2" style="margin-top:10px">Šķūnī varēs glabāt auto, kas nestāv plačā, un pasūtīt konteinerus ar auto no ārzemēm.</div></div>`;
  const rows=sh.map(b=>{const c=b.car,ready=t>=b.end;return`<div class="shedr"><div class="ic">${b.ic}</div><div style="flex:1">
    <b>${b.open?`${c.make} ${c.model} · ${c.year}`:b.name}</b><div class="sub2">${b.open?`${c.km.toLocaleString("lv-LV")} km · iekšā ${eur(c.paid)} · vērtība ${eur(value(c,"known"))}`:ready?"Atbraucis! Atver un skaties, kas iekšā.":`ceļā · <span data-t="${b.end}">${fmt(b.end-t)}</span>`}</div></div>
    ${b.open?`<button class="btn sm pri" onclick="shedToLot('${b.id}')">Uz placi</button>`:ready?`<button class="btn sm pri" onclick="openBox('${b.id}')">📦 Atvērt</button>`:skipBtn("box",b.id)}</div>`}).join("");
  const free=S.owned.filter(c=>!c.listed&&!c.job&&!c.arrive);
  return `<div class="shedwrap"><h2 class="t">Šķūnis</h2>${hero(sh.length,sh.some(b=>b.open),false)}
  ${dad(sh.length?pick(["Neaizmirsti, ka auto šķūnī nepārdodas. Ved uz placi, kad gatavs.","Konteineri ir loterija. Bet reizēm iekšā ir zelts."]):"Šķūnis ir tavs. Glabā te auto vai pasūti konteineru no ārzemēm.")}
  <p class="lead">Vietas: ${sh.length}/${SHED_CAP()}</p>
  <div class="panel"><h3>📦 Tavs šķūnis</h3>${rows||`<div class="sub2">Tukšs. Nopērc konteineru vai noliec te auto, kas nav tirgū.</div>`}</div>
  <div class="panel"><h3>🚢 Konteineri</h3>${BOXES.map(B=>`<div class="bld"><div class="ic">${B.ic}</div><div class="tx"><div class="nm">${B.name}</div><div class="sub2">${B.desc} ${eur(B.price[0])}–${eur(B.price[1])} · ${B.min} min</div></div>
    ${S.level<B.lvl?`<span class="sub2">🔒 ${B.lvl}. līm.</span>`:`<button class="btn sm pri" onclick="buyBox('${B.k}')">Skatīt</button>`}</div>`).join("")}</div>
  ${free.length?`<div class="panel"><h3>🅿️ Nolikt šķūnī</h3><div class="sub2">Atbrīvo vietu plačā.</div>${free.map(c=>`<div class="row between" style="margin-top:6px"><span>${c.make} ${c.model}</span><button class="btn sm" onclick="lotToShed('${c.id}')">Uz šķūni</button></div>`).join("")}</div>`:""}</div>`}
// ===== Laikapstākļi =====
const WX={sun:{ic:"☀️",n:"Saulains",calls:1.1,foot:1.2},cloud:{ic:"☁️",n:"Mākoņains",calls:1,foot:1},rain:{ic:"🌧️",n:"Lietus",calls:.85,foot:.4},snow:{ic:"🌨️",n:"Sniegs",calls:.8,foot:.55},fog:{ic:"🌫️",n:"Migla",calls:.92,foot:.75}};
function wxRoll(){const w=season().k==="winter";const r=Math.random();return w?(r<.25?"sun":r<.55?"cloud":r<.85?"snow":"fog"):(r<.38?"sun":r<.68?"cloud":r<.9?"rain":"fog")}
function wxTick(t,dt){if(!S.wx||!WX[S.wx.cur])S.wx={cur:wxRoll(),next:wxRoll(),at:t+rnd(15,40)*60000};let ch=false;
  while(t>=S.wx.at){const was=S.wx.cur,at0=S.wx.at;S.wx.cur=S.wx.next;S.wx.next=wxRoll();S.wx.at+=rnd(15,40)*60000;ch=true;
    const rb=(was==="rain"||was==="snow")&&S.wx.cur==="sun";if(rb)S.wx.rb=at0+45*60000;
    if(!SILENT&&t-at0<60000)toast(rb?`🌈 ${was==="rain"?"Lietus beidzās":"Sniegs mitējās"}, uzspīdēja saule. Cilvēki iznāk ārā: 45 min vairāk garāmgājēju!`:`${WX[S.wx.cur].ic} Laiks mainās: ${WX[S.wx.cur].n} · garāmgājēji ${pctTxt(WX[S.wx.cur].foot/WX[was].foot)}`,rb||WX[S.wx.cur].foot>=WX[was].foot?"good":"bad")}
  const m=dt/60000;
  if(S.wx.cur==="snow")S.snowC=Math.min(100,(S.snowC||0)+m*2.5);else S.snowC=Math.max(0,(S.snowC||0)-m*(S.wx.cur==="sun"?2:.6));
  if(S.wx.cur==="rain"||S.wx.cur==="snow")for(const c of S.owned)if(!c.job&&!c.arrive&&Math.random()<m*.25)c.clean=Math.max(10,c.clean-1);
  return ch}
// Garāmgājēji: cik cilvēku iet gar placi (laiks, diennakts, gadalaiks, sniegs). Ap ceturtdaļu zvanu nāk no viņiem.
function footParts(t=now()){const cur=S.wx?.cur,w=WX[cur]||WX.cloud,nf=nightF(t),h=hourOf(t),k=season().k;
  const day=(1-.9*nf*(xmasOn()&&wint().lights===xmasYear()?.75:1))*((h>=7&&h<9)||(h>=16&&h<19)?1.15:1),sea=k==="summer"?1.1:k==="winter"?.85:1,rb=cur==="sun"&&S.wx?.rb>t?1.25:1,sn=1-(S.snowC||0)/400;
  return{w:w.foot,day,sea,rb,sn,all:w.foot*day*sea*rb*sn}}
function footF(t){return footParts(t).all}
function pctTxt(m){const p=Math.round((m-1)*100);return p>=0?`+${p}%`:`−${-p}%`}
function wxMult(){const w=S.wx&&WX[S.wx.cur];return (w?w.calls:1)*(1-(S.snowC||0)/250)*(.75+.25*footF())}
function openFoot(){const f=footParts(),nt=nightF(now())>.5,w=WX[S.wx?.cur]||WX.cloud,
  r=(ic,n,m)=>`<div class="row between" style="margin:4px 0"><span>${ic} ${n}</span><b style="color:${m>=1?"var(--mint)":"var(--bad)"}">${pctTxt(m)}</b></div>`;
  dialog("🚶 Garāmgājēji",`<p class="sub2">Jo vairāk cilvēku iet gar placi, jo vairāk apstājas pie auto un zvana. Apmēram ceturtdaļa zvanu nāk no garāmgājējiem.</p>
  ${r(w.ic,w.n,f.w)}${r(nt?"🌙":"🕐",nt?"Nakts":"Diennakts laiks",f.day)}${r("🗓️",season().n,f.sea)}${f.rb>1?r("🌈","Saule pēc lietus",f.rb):""}${(S.snowC||0)>=5?r("❄️","Sniegs placī",f.sn):""}
  <div class="row between" style="margin-top:10px;border-top:1px solid rgba(255,255,255,.12);padding-top:8px"><b>Garāmgājēji kopā</b><b>${Math.round(f.all*100)}%</b></div>
  <div class="row between"><span>Zvani no laika un garāmgājējiem</span><b>${pctTxt(wxMult())}</b></div>`,[{l:"Skaidrs",c:"pri"}])}
// cilvēciņi uz ietves: skaits pēc footF, lietū ar lietussargiem, ziemā cepurēs
function pedsSvg(t,y0){const n=Math.min(7,Math.round(footF(t)*5)),cur=S.wx?.cur,win=season().k==="winter",out=[];
  const COL=["#c94f4f","#4f7ac9","#5fa36b","#c9a24f","#7a5fc9","#3d4a5c","#b86a3d"],UMB=["#2b2b38","#c94f4f","#3a6ea5","#e0b02a"];
  for(let i=0;i<n;i++){const rev=i%2===1,du=46+(i*13)%24,ph=((t/1000+i*19.7)%du).toFixed(1),yy=y0+(rev?.68:.32),xa=-14,xb=W+16;
    const[a0,b0]=P(rev?xb:xa,yy,0),[a1,b1]=P(rev?xa:xb,yy,0),col=COL[(i*3+Math.floor(t/600000))%COL.length];
    const umb=cur==="rain"||(cur==="snow"&&i%2===0)?`<line x1="0" y1="-40" x2="0" y2="-22" stroke="#222" stroke-width="1"/><path d="M-12 -38 Q0 -54 12 -38 Z" fill="${UMB[i%UMB.length]}"/>`:"";
    const xm=xmasOn()&&!S.noXmas,santa=xm&&i===3;
    const hat=santa?`<path d="M-5.5 -33 Q0 -44 8 -38 Q2 -38 5.5 -33z" fill="#d42a35"/><rect x="-6" y="-34" width="12" height="2.4" rx="1.2" fill="#fff"/><circle cx="8" cy="-38" r="1.8" fill="#fff"/>`:win?`<path d="M-5.5 -33 a5.5 5 0 0 1 11 0 z" fill="${COL[(i+2)%COL.length]}"/><circle cx="0" cy="-38.5" r="2" fill="#fff"/>`:`<path d="M-5 -32 a5 5 0 0 1 10 0 z" fill="#4a3426"/>`;
    const carry=!xm?"":i%3===1?`<rect x="4.5" y="-17" width="7" height="6" rx=".8" fill="${["#c8102e","#2f6db5","#1f8a4c"][i%3]}"/><rect x="7.4" y="-17" width="1.2" height="6" fill="#ffd34d"/><path d="M8 -17 q-2.5 -2.5 -3.4 0 M8 -17 q2.5 -2.5 3.4 0" stroke="#ffd34d" stroke-width="1" fill="none"/>`:i%4===2&&!(cur==="rain"||(cur==="snow"&&i%2===0))?`<g transform="rotate(-28 2 -24)"><rect x="1" y="-24" width="1.4" height="6" fill="#5b3b25"/><path d="M-4 -22 L1.7 -40 L7.4 -22Z" fill="#1f5a3c"/><path d="M-2 -30 L1.7 -40 L5.4 -30Z" fill="#2e7d4f"/></g>`:i%5===4?`<path d="M4 -16 h7 l-1 7 h-5z" fill="#c9a77a"/><path d="M5.5 -16 q2 -3 4 0" stroke="#8a6a44" stroke-width=".8" fill="none"/>`:"";
    out.push(`<g pointer-events="none" opacity="${cur==="fog"?.7:1}"><animateTransform attributeName="transform" type="translate" from="${a0.toFixed(1)} ${b0.toFixed(1)}" to="${a1.toFixed(1)} ${b1.toFixed(1)}" dur="${du}s" begin="-${ph}s" repeatCount="indefinite"/><g transform="scale(.8)"><ellipse cx="0" cy="0" rx="7" ry="3" fill="rgba(0,0,0,.3)"/><rect x="-3.8" y="-12" width="3.2" height="12" rx="1.4" fill="#2a2a38"><animate attributeName="y" values="-12;-10;-12" dur=".7s" repeatCount="indefinite"/></rect><rect x=".6" y="-12" width="3.2" height="12" rx="1.4" fill="#2a2a38"><animate attributeName="y" values="-10;-12;-10" dur=".7s" repeatCount="indefinite"/></rect><rect x="-5.5" y="-26" width="11" height="16" rx="4.5" fill="${santa?"#d42a35":col}"/>${santa?`<rect x="-5.5" y="-17" width="11" height="2" fill="#2b2b38"/>`:""}<circle cx="0" cy="-30.5" r="5" fill="#f1c9a5"/>${santa?`<path d="M-4.5 -29 q4.5 7 9 0 q-1 5 -4.5 6 q-3.5 -1 -4.5 -6z" fill="#fff"/>`:""}${hat}${carry}${umb}</g></g>`)}
  return out.join("")}
function clearSnow(){if((S.snowC||0)<5){toast("Sniega gandrīz nav.");return}if(S.energy<2){toast("Nav enerģijas.","bad");return}S.energy-=2;S.snowC=Math.max(0,S.snowC-50);addXp(2);snd("pop");toast("❄️ Paņēmi lāpstu: sniegs −50%.","good")}
// ===== Ziema placī: sniegs, smiltis, lāstekas, svētku rotājumi =====
function wint(){if(!S.wint)S.wint={};return S.wint}
function xmasYear(){const d=new Date();return d.getMonth()===0?d.getFullYear()-1:d.getFullYear()}
function xmasOn(){const d=new Date();return (d.getMonth()===11)||(d.getMonth()===0&&d.getDate()<=10)}
function iceOk(){return wint().ice>now()-3*86400000}
function winterTick(t){const w=wint();if(w.kidAt&&t>=w.kidAt){w.kidAt=0;S.snowC=0;if(!SILENT)toast("🧒 Kaimiņa puika notīrīja visu placi. Sniegs 0%.","good");return true}return false}
function winterAct(k){const w=wint(),t=now(),en=n=>{if(S.energy<n){toast("Nav enerģijas.","bad");return false}S.energy-=n;return true},pay=n=>{if(S.money<n){toast("Nepietiek naudas.","bad");return false}spend(n);return true};
  if(k==="self")clearSnow();
  else if(k==="kid"){if(w.kidAt>t||(S.snowC||0)<5)return;if(!pay(20))return;w.kidAt=t+10*60000;toast("🧒 Puika paņēma lāpstu. Pēc 10 min plācis būs tīrs.","good")}
  else if(k==="sand"){if(!pay(5))return;w.sand=Math.max(t,w.sand||0)+12*3600000;toast("🟤 Izkaisīji smiltis: 12 h neviens nepaslīdēs.","good")}
  else if(k==="snowman"){if(w.snowman>t||(S.snowC||0)<20)return;if(!en(3))return;w.snowman=t+3*86400000;addXp(2);toast("⛄ Uztaisīji sniegavīru pie vārtiem: pievilcība +4% uz 3 dienām.","good")}
  else if(k==="ice"){if(iceOk())return;if(!en(2))return;w.ice=t;addXp(1);toast("🧊 Lāstekas nosistas. 3 dienas vari būt mierīgs.","good")}
  else if(k==="tree"){if(w.tree===xmasYear())return;if(!pay(70))return;w.tree=xmasYear();toast("🎄 Egle pie vārtiem! Pievilcība +6% līdz svētku beigām.","good")}
  else if(k==="lights"){if(w.lights===xmasYear())return;if(!pay(35))return;w.lights=xmasYear();toast("💡 Virtenes uz žoga: pievilcība +3%, naktī vairāk garāmgājēju.","good")}
  snd("pop");render();openWinter()}
function openWinter(){const w=wint(),t=now(),sc=Math.round(S.snowC||0),xm=xmasOn(),y=xmasYear(),win=season().k==="winter";
  const opt=(k,ic,n,d,cost,dis)=>`<button class="btn" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;margin:5px 0;padding:9px 12px;${dis?"opacity:.5":""}" ${dis?"disabled":""} onclick="winterAct('${k}')"><span><b>${ic} ${n}</b><br><span class="sub2">${d}</span></span><b>${cost}</b></button>`;
  const body=`<div class="row between"><b>❄️ Sniegs placī</b><b>${sc}%</b></div><div class="pb" style="margin:4px 0 6px"><i style="width:${sc}%;background:#dfeaf7"></i></div>
  <div class="sub2">Sniegs aizbaida garāmgājējus (šobrīd ${pctTxt(1-sc/400)}) un zvanus (${pctTxt(1-sc/250)}). Saulē kūst pats, bet lēni.</div>
  ${opt("self","🧹","Tīrīt pašam","Sniegs −50% uzreiz.","2 ⚡",sc<5)}
  ${opt("kid","🧒","Kaimiņa puika",w.kidAt>t?`Tīra… gatavs pēc ${fmt(w.kidAt-t)}`:"Pēc 10 min viss plācis tīrs.","€20",sc<5||w.kidAt>t)}
  ${opt("sand","🟤","Smiltis",w.sand>t?`Izkaisīts vēl ${fmt(w.sand-t)}. Var piebērt.`:"12 h neviens nepaslīd. Bez smiltīm slidenā placī pircējs var nokrist.","€5",false)}
  ${opt("ice","🧊","Nosist lāstekas",iceOk()?"Notīrītas. Atkal izaugs pēc pāris dienām.":"Ja lāsteka nokrīt uz ietves, pašvaldība var uzlikt sodu.","2 ⚡",iceOk())}
  ${opt("snowman","⛄","Sniegavīrs",w.snowman>t?`Stāv vēl ${fmt(w.snowman-t)}`:sc<20?"Vajag vismaz 20% sniega.":"Pievilcība +4% uz 3 dienām.","3 ⚡",w.snowman>t||sc<20)}
  ${xm?`<h3 style="margin:12px 0 4px">🎄 Svētki</h3>
  ${opt("tree","🎄","Egle pie vārtiem",w.tree===y?"Stāv līdz svētku beigām.":"Pievilcība +6% līdz 10. janvārim.","€70",w.tree===y)}
  ${opt("lights","💡","Virtenes uz žoga",w.lights===y?"Deg katru nakti.":"Pievilcība +3%, naktī +30% garāmgājēju.","€35",w.lights===y)}<button class="btn block" style="margin-top:6px" onclick="advDialog()">🎁 Adventes kalendārs${advToday()?" · atver šodienas lodziņu":""}</button>`:""}`;
  dialog(win?"❄️ Ziema placī":"❄️ Sniegs placī",body,[{l:"Aizvērt"}])}
// ===== Adventes kalendārs: 1.–24. decembris, katru dienu viens lodziņš =====
// Šodienas lodziņš bez maksas; nokavētos var atvērt par 1 🔑 līdz 10. janvārim. 6., 12., 18. — svētku paka, 24. — lielā dāvana.
function xmasDay(){const d=new Date();return d.getMonth()===11?d.getDate():d.getMonth()===0?99:0}
function advState(){const y=xmasYear();if(!S.adv||S.adv.y!==y)S.adv={y,op:[]};return S.adv}
function advGift(d){const L=S.level;
  if(d===24)return{ic:"🎁",n:"Lielā dāvana",money:400+L*80,keys:12,xp:40,energy:20};
  if(d%6===0)return{ic:"🎀",n:"Svētku paka",money:150+L*30,keys:4,energy:10};
  return[{ic:"⭐",n:"Pieredze",xp:12+L*3},{ic:"💶",n:"Nauda",money:70+L*18},{ic:"⚡",n:"Enerģija",energy:10+Math.floor(L/2)},{ic:"🔑",n:"Atslēgas",keys:2},{ic:"🍪",n:"Piparkūkas",money:40+L*8,energy:5}][d%5]}
function advTxt(g){return[g.money?eur(g.money):"",g.energy?`+${g.energy} ⚡`:"",g.keys?`🔑 ${g.keys}`:"",g.xp?`+${g.xp} XP`:""].filter(Boolean).join(" · ")}
function advToday(){const td=xmasDay();return td>=1&&td<=24&&!advState().op.includes(td)?td:0}
function advMissed(){const a=advState(),td=Math.min(25,xmasDay());let n=0;for(let d=1;d<td&&d<=24;d++)if(!a.op.includes(d))n++;return n}
function advOpen(d){const a=advState(),td=xmasDay();if(!xmasOn()||d<1||d>24||d>td||a.op.includes(d))return;
  if(d!==td&&!useKey(1))return;
  const g=advGift(d);a.op.push(d);
  if(g.money)gain(g.money);if(g.energy)S.energy+=g.energy;if(g.keys)S.keys=(S.keys||0)+g.keys;if(g.xp)addXp(g.xp);
  snd("done");confetti();toast(`${g.ic} ${d}. lodziņš: ${advTxt(g)}`,"good");
  if(a.op.length===24)setTimeout(()=>toast("🎄 Visi 24 lodziņi atvērti! Priecīgus Ziemassvētkus!","good"),900);
  render();advDialog(d)}
function advDialog(justOpened){const a=advState(),td=xmasDay(),y=xmasYear(),dl=Math.ceil((new Date(y,11,24)-new Date())/86400000);
  const cols=["#b3202e","#1f6b45","#2f5fa8","#c9902a"];
  const doors=Array.from({length:24},(_,i)=>{const d=i+1,op=a.op.includes(d),g=advGift(d),big=d===24||d%6===0,c=cols[(d*7)%4];
    const st=op?"open":d===td?"today":d>td?"lock":"miss";
    return `<button class="adv-d ${st}${big?" big":""}${justOpened===d?" pop":""}" style="--c:${c}" ${st==="lock"||op?"disabled":""} onclick="advOpen(${d})" title="${op?advTxt(g):""}">
      ${op?`<span class="ai">${g.ic}</span><span class="at">${advTxt(g)}</span>`:`<span class="an">${d}</span>${st==="today"?`<span class="at">atvērt!</span>`:st==="miss"?`<span class="at">🔑 1</span>`:st==="lock"?`<span class="at">🔒</span>`:""}`}</button>`}).join("");
  const T=td>=1&&td<=24?advGift(td):null;
  dialog("🎄 Adventes kalendārs",`<div class="adv-head"><div><b>${dl>0?`Līdz Ziemassvētkiem ${dl} ${dl===1?"diena":"dienas"}`:dl===0?"Šodien Ziemassvētku vakars!":"Priecīgus svētkus!"}</b>
    <div class="sub2">Katru dienu viens lodziņš. Nokavētos var atvērt par 🔑 1. Atvērti ${a.op.length}/24.</div></div><div class="adv-bar"><i style="width:${a.op.length/24*100}%"></i></div></div>
    <div class="adv-grid">${doors}</div>
    ${T&&!a.op.includes(td)?`<div class="sub2" style="margin-top:8px">🎁 Šodien: <b>${T.n}</b>. 6., 12. un 18. — svētku paka, 24. — lielā dāvana.</div>`:`<div class="sub2" style="margin-top:8px">6., 12. un 18. — svētku paka, 24. decembrī — lielā dāvana.</div>`}
    <label class="row between panel" style="margin-top:10px;cursor:pointer"><span>Svētku noformējums<div class="sub2">Sniegs, virtenes un rotājumi spēlē.</div></span><input type="checkbox" ${S.noXmas?"":"checked"} onchange="S.noXmas=!this.checked;render()"></label>`,[{l:"Aizvērt"}])}
function advBar(){if(!xmasOn())return"";const td=advToday(),dl=Math.ceil((new Date(xmasYear(),11,24)-new Date())/86400000);
  if(td)return `<button class="ubar xbar" onclick="advDialog()"><span>🎁 Adventes kalendārs: atver ${td}. lodziņu${td%6===0||td===24?" · svētku paka!":""}</span><b>→</b></button>`;
  return ""}
function xmasCard(){if(!xmasOn()||S.noXmas)return"";const a=advState(),td=advToday(),dl=Math.ceil((new Date(xmasYear(),11,24)-new Date())/86400000),mis=advMissed();
  const w=wint(),y=xmasYear(),dec=[w.tree===y?"🎄":"",w.lights===y?"💡":""].join("");
  return `<div class="xcard" onclick="advDialog()"><div class="xc-l"><div class="xc-k">${dl>0?dl:"🎄"}</div><div class="xc-s">${dl>0?(dl===1?"diena līdz<br>svētkiem":"dienas līdz<br>svētkiem"):"Priecīgus<br>svētkus!"}</div></div>
    <div class="xc-m"><b>🎄 Adventes kalendārs</b><div class="sub2">${td?`Šodienas ${td}. lodziņš gaida tevi!`:`Šodienas lodziņš atvērts.`} ${a.op.length}/24${mis?` · nokavēti ${mis}`:""}</div>
    <div class="xc-dots">${Array.from({length:24},(_,i)=>`<i class="${a.op.includes(i+1)?"on":i+1===xmasDay()?"td":""}"></i>`).join("")}</div></div>
    <div class="xc-r">${td?`<button class="btn pri sm" onclick="event.stopPropagation();advOpen(${td})">🎁 Atvērt</button>`:`<button class="btn sm" onclick="event.stopPropagation();openWinter()">${dec||"🎄"} Rotāt placi</button>`}</div></div>`}
// ===== Bonusi (buffi) =====
function buffs(){const t=now(),b=[];
  if(S.tv>t)b.push(["📺 Tavs placis TV · zvani +30%",S.tv,"good"]);
  if(S.my&&S.my.adUntil>t)b.push([`📣 Reklāmas brauciens · zvani +${hasP("logo")?22:17}%`,S.my.adUntil,"good"]);
  if(S.adUntil>t&&S.myAd)b.push([`🚘 Tavs auto pie ${S.myAd.nm} · zvani +10%`,S.adUntil,"good"]);
  if(S.viral>t)b.push(["🔥 Slava internetā",S.viral,"good"]);
  if(S.news>t)b.push(["📰 Raksts avīzē · zvani +10%",S.news,"good"]);
  if(S.scandal>t)b.push(["📉 Skandāls · zvani −55%",S.scandal,"bad"]);
  if(S.police&&S.police.until>t)b.push(["🚓 Policija plačā",S.police.until,"bad"]);
  return b}
function buffMult(){const t=now();return (S.tv>t?1.3:1)*(S.news>t?1.1:1)*(S.adUntil>t?1.1:1)}
// ===== Veiksme / neveiksme =====
const LUCK=[
  [()=>season().k==="winter"&&(S.snowC||0)>30&&!(wint().sand>now()),()=>{const v=ri(20,50);spend(v);S.rep=Math.max(0,(S.rep??50)-2);return["Neveiksme",`Pircējs paslīdēja uz slidenā plača. Kompensācija ${eur(v)}, reputācija −2. Smiltis maksā €5.`]}],
  [()=>season().k==="winter"&&!iceOk(),()=>{const v=ri(30,60);spend(v);wint().ice=now();return["Neveiksme",`Lāsteka nokrita no jumta uz ietves. Pašvaldības sods ${eur(v)}.`]}],
  [()=>S.complaints.length>0,()=>{const cp=S.complaints.shift();return["Veiksme",`Paveicās: ${cp.who} pircējam izlīda vaina (${cp.fault.toLowerCase()}), bet viņš pazaudēja tavu numuru.`]}],
  [()=>true,()=>{const v=ri(20,60);gain(v);return["Veiksme",`Kaimiņš atdeva vecās riepas, pārdevi tās par ${eur(v)}.`]}],
  [()=>true,()=>{S.news=now()+20*60000;return["Veiksme","Vietējā avīze uzrakstīja par tavu placi: zvani +10% 20 min."]}],
  [()=>S.owned.length>0,()=>{const c=pick(S.owned);c.clean=Math.max(10,c.clean-15);return["Neveiksme",`Garām brauca kravas auto un apšļakstīja ${c.make} ${c.model}: tīrība −15%.`]}],
  [()=>true,()=>{const v=ri(15,45);spend(v);return["Neveiksme",`Pastā atnāca stāvvietas sods: ${eur(v)}.`]}],
  [()=>S.heat>10,()=>{S.heat=Math.max(0,S.heat-8);return["Veiksme","Policists, kas tevi pieskatīja, aizgāja atvaļinājumā: aizdomas −8."]}],
  [()=>true,()=>{S.energy=Math.min(maxE(),S.energy+5);return["Veiksme","Mamma atnesa pīrāgus: +5 ⚡."]}],
];
function luckTick(t){if(SILENT||!S.player)return false;if(!S.luckAt){S.luckAt=t+rnd(5,10)*60000;return false}if(t<S.luckAt)return false;
  S.luckAt=t+rnd(6,14)*60000;const ok=LUCK.filter(([c])=>c());const[,f]=pick(ok);const[ti,tx]=f();
  toast(`<b>${ti==="Veiksme"?"🍀":"🌩️"} ${ti}</b><br>${tx}`,ti==="Veiksme"?"good":"bad");log(tx,ti==="Veiksme"?"pos":"neg");return true}
// ===== Plača rādītāji =====
function lotStats(){const rt=rating(),safe=(has("lamp")?50:0)+(has("dog")?50:0);
  return [["🤝","Reputācija",Math.round(S.rep??50),"Atbildes uz atsauksmēm un godīgi darījumi."],["⭐","Google",rt===null?50:Math.round((rt-1)/4*100),"Pēdējo atsauksmju vidējais ★."],
    ["🚗","Pieredze",Math.min(100,Math.round(S.stats.sold*2+S.level*4)),"Pārdoti auto un līmenis."],["✨","Pievilcība",Math.round(Math.min(1,(attract()-1)/.4)*100),"Būves, karodziņi, neons un tavs auto."],
    ["🧹","Tīrība",lotClean(),"Atkritumi un netīri auto."],["🛡️","Drošība",safe,"Prožektors un sargsuns."],["🚨","Aizdomas",Math.round(S.heat),"Slēptas vainas, attīts nobraukums, sūdzības. Jo mazāk, jo labāk."]]}
function statsPanel(){const sc=lotScore();return`<div class="panel"><div class="row between"><h3>📊 Plača rādītāji</h3><span class="sub2">pieskaries rindai</span></div>
  <div class="row" style="gap:10px;align-items:baseline;margin:2px 0 8px"><b style="font-family:var(--display);font-size:34px;color:var(--acc2)">${sc}</b><b>${lotTitle(sc)}</b></div>
  ${lotStats().map(([ic,n,v,d])=>{const bad=n==="Aizdomas",good=bad?v<30:v>=60,mid=bad?v<60:v>=35;return`<div class="srow" onclick="toast('${ic} ${n}: ${d}')"><span>${ic} ${n}</span><div class="sbar"><i style="width:${clamp(v,2,100)}%;background:${good?"var(--mint)":mid?"#ffc83d":"var(--bad)"}"></i></div><b>${v}</b></div>`}).join("")}</div>`}
// ===== Ceļvedis =====
function openGuide(){dialog("📖 Ceļvedis",`<div class="guide">
  <p><b>1. Pērc.</b> Tirgū meklē auto zem vērtības. 🔥 “Izdevīgi” ir lētāki. Izsolēs nevar apskatīt, šķūņa konteineros arī ne.</p>
  <p><b>2. Apskati.</b> Pārbaudes (apskate, izbraukšana, diagnostika, pacēlājs) atklāj vainas un maksā ⚡ enerģiju.</p>
  <p><b>3. Salabo vai noslēp.</b> Labs remonts ir dārgs, lēts remonts var atkal salūzt. Var arī noslēpt vai attīt nobraukumu, bet tad aug 🚨 aizdomas un nāk sūdzības.</p>
  <p><b>4. Sakop un ieliec tirgū.</b> Cena, godīgums (“pastāstīt, kā ir” vai “noklusēt”) un platformas nosaka, cik daudz zvana.</p>
  <p><b>5. Pircēji.</b> Zvana, tu aicini uz apskati, pircējs atbrauc un skatās pēc sava rakstura. Tad darījums, atlaide vai aiziešana. Garantija dod mierīgākas sūdzības.</p>
  <p><b>6. Atsauksmes.</b> ★ ietekmē zvanus. Atbildi uz tām: paldies, atvainoties vai atcirst.</p>
  <p><b>7. Augsme.</b> Līmeņi, nedēļas mērķi un ceļš uz impēriju. Atslēgas 🔑 paātrina gaidīšanu.</p>
  <p><b>Laiks iet arī tad, kad spēle ir aizvērta</b> (līdz 48 h). Laikapstākļi maina zvanus: lietū un sniegā zvana mazāk. 🚶 Garāmgājēji: saulē un dienā gar placi iet daudz cilvēku, lietū, sniegā un naktī maz. Kad pēc lietus uzspīd saule, 45 min nāk vairāk.</p></div>`,[{l:"Skaidrs",c:"pri"}])}
// ===== Mūzika: oriģināls lo-fi grūvs (Web Audio, bez failiem) =====
let MUS=null;
const MZ={bpm:84,step:0,next:0,bus:null,noise:null,
  // akordi (MIDI): Dm9 → G13 → Cmaj9 → Am7 · otrā daļa: Fmaj7 → Em7 → Dm7 → G7sus
  prog:[[50,53,57,60,64],[43,53,57,59,64],[48,52,55,59,62],[45,52,55,60,64],[41,52,57,60,64],[40,50,55,59,62],[38,53,57,60,62],[43,53,55,60,62]],
  scale:[62,64,65,67,69,72,74,76],mel:null};
const mf=n=>440*Math.pow(2,(n-69)/12);
function mzBus(){const c=actx,m=c.createGain();m.gain.value=.0001;
  const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;lp.Q.value=.4;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3;
  // vienkāršs „telpas” atbalss
  const dl=c.createDelay(1),fb=c.createGain(),wet=c.createGain();dl.delayTime.value=60/MZ.bpm*.75;fb.gain.value=.28;wet.gain.value=.18;
  m.connect(lp);lp.connect(comp);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(wet).connect(comp);comp.connect(c.destination);
  m.gain.exponentialRampToValueAtTime(.55,c.currentTime+2.5);
  // plates švīkstoņa
  const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(Math.random()<.0008?.6:.02);
  const ns=c.createBufferSource();ns.buffer=buf;ns.loop=true;const ng=c.createGain();ng.gain.value=.35;const hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=1500;
  ns.connect(hp).connect(ng).connect(m);ns.start();MZ.noise=ns;
  // trokšņa buferis bungām
  const hb=c.createBuffer(1,c.sampleRate*.3,c.sampleRate),hd=hb.getChannelData(0);for(let i=0;i<hd.length;i++)hd[i]=Math.random()*2-1;MZ.hb=hb;
  return m}
function mzEnv(g,t,a,peak,dec){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
function mzKey(n,t,dur,vol){const c=actx,o1=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
  o1.type="triangle";o2.type="sine";o1.frequency.value=mf(n);o2.frequency.value=mf(n)*2.003;o1.detune.value=ri(-6,6);
  f.type="lowpass";f.frequency.setValueAtTime(1800,t);f.frequency.exponentialRampToValueAtTime(600,t+dur);
  const g2=c.createGain();g2.gain.value=.25;o1.connect(f);o2.connect(g2).connect(f);f.connect(g).connect(MZ.bus);
  mzEnv(g,t,.02,vol,dur);o1.start(t);o2.start(t);o1.stop(t+dur+.1);o2.stop(t+dur+.1)}
function mzBass(n,t,dur){const c=actx,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type="sine";o.frequency.value=mf(n);
  f.type="lowpass";f.frequency.value=400;o.connect(f).connect(g).connect(MZ.bus);mzEnv(g,t,.01,.32,dur);o.start(t);o.stop(t+dur+.05)}
function mzKick(t){const c=actx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);
  o.connect(g).connect(MZ.bus);mzEnv(g,t,.004,.55,.28);o.start(t);o.stop(t+.35)}
function mzNoise(t,hpF,vol,dec){const c=actx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=MZ.hb;f.type="highpass";f.frequency.value=hpF;
  s.connect(f).connect(g).connect(MZ.bus);mzEnv(g,t,.002,vol,dec);s.start(t);s.stop(t+dec+.05)}
function mzMelody(){// 8 soļu motīvs, mainās ik pa laikam
  const m=[];let p=ri(2,5);for(let i=0;i<16;i++){if(Math.random()<.42){p=clamp(p+pick([-2,-1,-1,1,1,2,0]),0,MZ.scale.length-1);m.push(MZ.scale[p])}else m.push(0)}return m}
function mzStep(s,t){const st=60/MZ.bpm/4,sw=(s%2)?st*.16:0;t+=sw;// svings
  const bar=Math.floor(s/16),pos=s%16,ch=MZ.prog[bar%MZ.prog.length];
  if(pos===0){ch.slice(1).forEach((n,i)=>mzKey(n,t+i*.012,st*14,.05));if(bar%4===0||!MZ.mel)MZ.mel=mzMelody()}
  if(pos===10&&Math.random()<.5)ch.slice(2).forEach(n=>mzKey(n,t,st*5,.03));
  if(pos===0||pos===7||pos===10)mzBass(ch[0]-12+(pos===7?7:0),t,st*(pos===7?2.5:5));
  if(pos===0||pos===10||(pos===7&&Math.random()<.35))mzKick(t);
  if(pos===4||pos===12)mzNoise(t,1800,.2,.16);
  if(pos%2===0)mzNoise(t,7000,pos%4?.05:.08,.04);else if(Math.random()<.25)mzNoise(t,8000,.03,.03);
  const mn=MZ.mel&&MZ.mel[pos];if(mn&&bar%8>=2)mzKey(mn+12,t,st*3,.045)}
function musicTick(){if(!actx||!MZ.bus)return;const st=60/MZ.bpm/4;if(MZ.next<actx.currentTime-.1)MZ.next=actx.currentTime+.05;while(MZ.next<actx.currentTime+.25){mzStep(MZ.step++,MZ.next);MZ.next+=st}}
function musicToggle(){S.music=!S.music;if(S.music)musicStart();else musicStop();const b=document.getElementById("musBtn");if(b)b.textContent=S.music?"🎵":"🎶";save()}
function musicStart(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume()}catch(e){return}
  if(MUS)return;MZ.bus=mzBus();MZ.step=0;MZ.next=actx.currentTime+.1;MZ.mel=null;MUS=setInterval(musicTick,60);musicTick()}
function musicStop(){if(MUS)clearInterval(MUS);MUS=null;if(MZ.bus&&actx){const b=MZ.bus,n=MZ.noise;try{b.gain.cancelScheduledValues(actx.currentTime);b.gain.setValueAtTime(b.gain.value,actx.currentTime);b.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+.8)}catch(e){}setTimeout(()=>{try{n&&n.stop();b.disconnect()}catch(e){}},1000)}MZ.bus=null}
// ===== Ainas tuvināšana =====
function zoom(d){S.zoom=clamp((S.zoom||1)+d,1,2.2);snd("click");renderScene()}
// ===== Mans auto: personīgais auto =====
// ===== Mans auto: rādītāji, stāvoklis, uzlabojumi, darbi, vitrīna, maiņa, kolekcija =====
const MYTRAIT={
  BMW:{n:"Pazīst savējos",d:"BMW pircēji tev maksā par 5% vairāk.",make:"BMW",pay:.05},
  Toyota:{n:"Nenogalināms",d:"Uzticamība +12.",rel:12},Honda:{n:"Japāņu precizitāte",d:"Uzticamība +10.",rel:10},
  VW:{n:"Darba zirgs",d:"Praktiskums +10.",pra:10},Volvo:{n:"Zviedru tanks",d:"Uzticamība +6, praktiskums +6.",rel:6,pra:6},
  Mercedes:{n:"Zvaigzne uz pārsega",d:"Statuss +10.",sts:10},Audi:{n:"Četri apļi",d:"Statuss +8.",sts:8},
  Lada:{n:"Labo ar āmuru",d:"Apkope par pusi lētāka.",svc:.5},
  "Škoda":{n:"Gudrā izvēle",d:"Praktiskums +8, apkope lētāka.",pra:8,svc:.85},Opel:{n:"Detaļas visur",d:"Apkope par 20% lētāka.",svc:.8},
  Ford:{n:"Šrotā vienmēr ir",d:"Apkope par 15% lētāka, praktiskums +4.",svc:.85,pra:4},Subaru:{n:"Pilnpiedziņa",d:"Uzticamība +8.",rel:8},
  Mazda:{n:"Prieks braukt",d:"Statuss +4, uzticamība +4.",sts:4,rel:4},Lexus:{n:"Klusā greznība",d:"Uzticamība +14, statuss +6.",rel:14,sts:6},
  Porsche:{n:"Visi skatās",d:"Statuss +18, apkope dārga.",sts:18,svc:1.6},"Land Rover":{n:"Kungs uz ceļa",d:"Statuss +10, bet uzticamība −8.",sts:10,rel:-8},
  Mitsubishi:{n:"Nenoslāpējams",d:"Uzticamība +6.",rel:6},Peugeot:{n:"Mīksta balstiekārta",d:"Praktiskums +5.",pra:5},Renault:{n:"Lēti uzturēt",d:"Apkope par 15% lētāka.",svc:.85}};
const MYP=[
  {k:"hitch",n:"Sakabe",lvl:1,cost:70,eff:{pra:12},plus:"Praktiskums +12: auto atvest aiz troses vieglāk.",minus:"Nekā. Lētākais uzlabojums."},
  {k:"box",n:"Jumta kaste",lvl:1,cost:90,eff:{pra:9,sts:-4},plus:"Praktiskums +9: detaļas un riepas līdzi.",minus:"Statuss −4: izskaties pēc atvaļinājuma tūrista."},
  {k:"wint",n:"Kārtīgas ziemas riepas",lvl:2,cost:210,eff:{rel:6},plus:"Uzticamība +6, ziemā vēl +8.",minus:"Dārgi par četriem gumijas riņķiem."},
  {k:"rims",n:"Hromēti diski",lvl:2,cost:240,eff:{sts:8,rel:-2},plus:"Statuss +8: redzams, ka bizness iet.",minus:"Bedrēs liecas: uzticamība −2."},
  {k:"alarm",n:"GPS signalizācija",lvl:3,cost:170,eff:{rel:3},plus:"Uzticamība +3, zagļi apiet ar līkumu.",minus:"Dažreiz kauc naktī bez iemesla."},
  {k:"logo",n:"Plača uzlīmes",lvl:5,cost:140,eff:{sts:4},calls:.05,plus:"Statuss +4, zvani +5%: brauc reklāma.",minus:"Ja pieķer krāpjamies, visi zina tavu auto: reputācija krīt vairāk."},
  {k:"trail",n:"Auto piekabe",lvl:6,cost:420,eff:{pra:20,cost:1},need:"hitch",plus:"Praktiskums +20, pārvadājumi vēl ātrāki.",minus:"Izmaksas +€1 dienā, vajag sakabi."},
  {k:"pipe",n:"Taisnā plūsma",lvl:7,cost:330,eff:{sts:7,rel:-3},plus:"Statuss +7: dzird pa visu kvartālu.",minus:"Uzticamība −3, katrs reklāmas brauciens +2 🚨."},
  {k:"low",n:"Pazemināta balstiekārta",lvl:9,cost:580,eff:{sts:10,pra:-14},plus:"Statuss +10: kā no mūzikas klipa.",minus:"Praktiskums −14: piekabe un grants ceļi vairs nepatīk."},
  {k:"chip",n:"Dzinēja čipošana",lvl:11,cost:780,eff:{rel:-8,cost:1},fast:.15,plus:"Darbi par 15% ātrāki: pa šoseju lido.",minus:"Uzticamība −8, izmaksas +€1 dienā."}];
const hasP=k=>!!(S.my&&(S.my.parts||[]).includes(k));
function carStats(c,parts){const age=Math.max(1,2026-(c.year||2000)),T=MYTRAIT[c.make]||{};
  let sts=clamp(8+c.base/70+(["BMW","Mercedes","Audi","Lexus","Porsche","Land Rover","Bentley","Tesla"].includes(c.make)?14:0)+(c.body==="suv"?6:0)+(c.body==="coupe"?10:0)+(c.rar||0)*6+(c.tune?6:0),3,90);
  let rel=clamp(88-age*1.1-(c.km||200000)/9000,8,95);
  let pra={wagon:62,suv:58,hatch:44,sedan:38,van:72,coupe:20}[c.body]||40;
  let cost=Math.round(2+c.base*.0015);
  sts+=T.sts||0;rel+=T.rel||0;pra+=T.pra||0;
  for(const k of parts||[]){const p=MYP.find(x=>x.k===k);if(!p)continue;sts+=p.eff.sts||0;rel+=p.eff.rel||0;pra+=p.eff.pra||0;cost+=p.eff.cost||0}
  if((parts||[]).includes("wint")&&season().k==="winter")rel+=8;
  return {sts:Math.round(clamp(sts,0,100)),rel:Math.round(clamp(rel,0,100)),pra:Math.round(clamp(pra,0,100)),cost}}
function myS(){const m=S.my;if(!m)return {sts:0,rel:0,pra:0,cost:0};const s=carStats(m,m.parts);s.relE=Math.round(s.rel*(.55+.45*(m.cond??80)/100));return s}
function myHome(){const m=S.my;return m&&!(m.driveUntil>now())&&!(m.deadUntil>now())}
function myVal(){const m=S.my;if(!m)return 0;return r10(m.base*(.8+.2*(m.cond??80)/100)*(.9+.1*(m.clean||70)/100)+(m.parts||[]).reduce((s,k)=>s+(MYP.find(p=>p.k===k)||{cost:0}).cost*.4,0))}
function myDaily(){return S.my?myS().cost:0}
function myPay(c){const m=S.my;if(!m)return 1;const s=myS(),T=MYTRAIT[m.make]||{};return 1+(s.sts-30)*.0006+(T.pay&&c&&c.make===T.make?T.pay:0)}
function myCallMult(){const m=S.my;if(!m)return .95;const t=now(),s=myS();return (1+(s.sts-30)*.002+(hasP("logo")?.05:0))*(m.adUntil>t?1.17+(hasP("logo")?.05:0):1)}
function myAttract(){const m=S.my;return m&&m.show&&myHome()?myS().sts/800:0}
function myDeliv(){const m=S.my;if(!m)return 1.1;const s=myS();return clamp(1-(s.pra-30)*.008,.55,1.2)*(myHome()?1:1.25)}
function myCd(){return 30*60000}
function myStarter(){return {make:"Lada",model:"2107",body:"sedan",year:1996,km:288000,color:"#6b7f5a",base:650,clean:55,cond:70,faults:[],insp:{},parts:[],up:{ad:0,look:0,eng:0},driveUntil:0,nextDrive:0,show:false}}
function myFix(m){if(!m)return;if(!m.parts){m.parts=[];if(m.up&&m.up.ad)m.parts.push("logo");if(m.up&&m.up.look)m.parts.push("rims")}if(m.cond===undefined)m.cond=80;if(!m.faults){m.faults=[];m.insp={}}m.up=m.up||{ad:0,look:0,eng:0}}
function myPart(k){const m=S.my,p=MYP.find(x=>x.k===k);if(!m||!p||hasP(k))return;
  if(S.level<p.lvl){toast(`Atveras ${p.lvl}. līmenī.`,"bad");return}if(p.need&&!hasP(p.need)){toast("Vispirms vajag sakabi.","bad");return}
  if(S.money<p.cost){toast("Nepietiek naudas.","bad");snd("bad");return}
  spend(p.cost);m.parts.push(k);addXp(4);snd("done");toast(`🔧 ${p.n} uzlikts uz ${m.make} ${m.model}!`,"good");render();openMy()}
function myWash(){const m=S.my;if(m.clean>=95)return;if(S.money<5){toast("Nepietiek naudas.","bad");return}if(!useE(1))return;spend(5);m.clean=100;snd("pop");toast("🧽 Mans auto spīd!","good");render();openMy()}
function mySvcCost(){const m=S.my,T=MYTRAIT[m.make]||{};return r10((20+m.base*.012)*(1-(m.cond??80)/130)*(T.svc||1)+8)}
function myService(){const m=S.my;if((m.cond??80)>=97)return;const c=mySvcCost();if(S.money<c){toast("Nepietiek naudas.","bad");return}spend(c);m.cond=100;m.deadUntil=0;snd("done");toast(`🔧 Apkope izdarīta: stāvoklis 100%.`,"good");render();openMy()}
const MYJOB={
  parts:{ic:"📦",n:"Detaļu brauciens",e:2,fuel:1,min:25,d:"Kad remonts gaida kurjeru, aizbrauc pēc detaļām pats.",ok:()=>S.owned.some(c=>c.job&&c.job.partsAt>now())||"Neviens remonts negaida detaļas."},
  ad:{ic:"📣",n:"Reklāmas brauciens",e:2,fuel:1,min:60,d:"+17% zvanu stundu: tavs plačs brauc pa pilsētu.",ok:()=>now()>=(S.my.nextDrive||0)||`Atkal varēs pēc ${cd(S.my.nextDrive)}.`},
  gig:{ic:"💼",n:"Haltūra",e:2,fuel:0,min:120,d:"",ok:()=>((S.my.gigDay===S.day?S.my.gigN:0)<2)||"Šodien haltūras beigušās."}};
function gigPay(){const s=myS();return r10((35+S.level*9)*(1+(s.pra-40)/100))}
function myJob(k){const m=S.my,J=MYJOB[k],t=now();if(!m)return;
  if(m.driveUntil>t){toast("Tavs auto jau ir ceļā.","bad");return}
  if(m.deadUntil>t){toast("Auto nesaiet. Vajag apkopi.","bad");return}
  const ok=J.ok();if(ok!==true){toast(ok,"bad");return}
  if(J.fuel&&S.money<J.fuel){toast("Nav naudas degvielai.","bad");return}
  if(!useE(J.e))return;if(J.fuel)spend(J.fuel);
  const dur=J.min*60000*(hasP("chip")?.85:1);
  m.job=k;m.driveStart=t;m.driveUntil=t+dur;m.km+=ri(15,60);m.clean=Math.max(20,(m.clean||70)-ri(4,12));m.cond=Math.max(0,(m.cond??80)-ri(2,5));
  if(k==="ad"){m.adUntil=m.driveUntil;m.nextDrive=m.driveUntil+myCd();if(hasP("pipe"))addHeat(2,"skaļš izpūtējs");let r=Math.random();for(const[p,f]of DRIVES){if((r-=p)<=0){f();break}}}
  if(k==="gig"){if(m.gigDay!==S.day){m.gigDay=S.day;m.gigN=0}m.gigN++}
  addXp(2);snd("click");toast(`${J.ic} ${J.n}: atgriezīsies pēc ${fmt(dur)}.`,"good");closeSheet();render()}
function myJobDone(t){const m=S.my;if(!m||!m.job||t<m.driveUntil)return false;const k=m.job;m.job=null;
  if(k==="parts"){let n=0;S.owned.forEach(c=>{if(c.job&&c.job.partsAt>t){const d=c.job.partsAt-t;c.job.partsAt=t;c.job.end=Math.max(t,c.job.end-d);n++}});if(!SILENT)toast(`📦 Atvedi detaļas ${n} remontiem: mehāniķi var sākt!`,"good")}
  if(k==="gig"){const v=gigPay();gain(v);if(!SILENT)toast(`💼 Haltūra izdarīta: +${eur(v)}`,"good")}
  if(k==="ad"&&!SILENT)toast("📣 Reklāmas brauciens galā. Auto atpakaļ plačā.");
  return true}
function myMorning(){const m=S.my;if(!m)return;m.cond=Math.max(0,(m.cond??80)-3);const s=myS();
  if(Math.random()<clamp((50-s.relE)/100,0,.4)){m.deadUntil=now()+2*3600000;if(!SILENT)setTimeout(()=>toast(`🥶 ${m.make} šorīt nesaiet! Apkope palīdzēs.`,"bad"),900)}}
const DRIVES=[
  [.30,()=>{toast("🚦 Brauciens mierīgs. Cilvēki skatās uz uzlīmēm!","good")}],
  [.18,()=>{const listed=S.owned.filter(c=>c.listed);if(!listed.length)return DRIVES[0][1]();const c=pick(listed),B=pickBuyer(),amt=r10(c.price*rnd(.9,1));
    S.offers.push({id:id(),cid:c.id,av:B.av,type:B.type,name:pick(BUYER_NAMES),amount:amt,max:c.price,until:now()+6*60000,countered:false,chat:[["b","Redzēju tavu auto pie veikala! Interesē "+c.make+"."]]});
    snd("phone");toast(`📱 Pie degvielas uzpildes kāds ieinteresējās par ${c.make}!`,"good")}],
  [.18,()=>{if(S.market.length){const c=pick(S.market);c.hot=true;c.ask=r10(c.ask*.85);c.min=r10(c.min*.85);toast(`👀 Pa ceļam redzēji „Pārdod” zīmi: ${c.make} ${c.model} lētāk (${eur(c.ask)}). Skaties tirgū!`,"good")}else DRIVES[0][1]()}],
  [.12,()=>{const v=ri(5,25);gain(v);toast(`🪙 Kāds paldies par uzlīmi iedeva dzeramnaudu: ${eur(v)}`,"good")}],
  [.12,()=>{if(S.heat>=30){const f=r10(40+S.heat);spend(f);S.stats.fines++;toast(`🚓 Policija apstādināja: „Mēs tevi zinām.” Sods ${eur(f)}.`,"bad")}else{toast("🚓 Policija apstādināja, bet viss kārtībā. Brauc tālāk.")}}],
  [.10,()=>{const f=ri(25,60);spend(f);S.my.cond=Math.max(0,(S.my.cond??80)-6);toast(`🕳️ Bedre! Riepa pušu, ${eur(f)} vulkanizācijai.`,"bad")}],
];
function myDrive(){myJob("ad")}
function myToggleShow(){const m=S.my;m.show=!m.show;snd("click");render();openMy()}
function carFromMy(m){const oc=genCar(now(),true);Object.assign(oc,{make:m.make,model:m.model,body:m.body,year:m.year,km:m.km,color:m.color,base:r10(m.base*(.8+.2*(m.cond??80)/100)),clean:m.clean||70,faults:[],paid:Math.round(myVal()*.8),inv:0,exp:0,insp:{look:1,drive:1},arrive:0,mine:true});return oc}
function regFee(c){return r10(15+c.base*.01)}
function mySwap(cid,toColl){const c=find(cid);if(!c||c.listed||c.job||c.arrive)return;const old=S.my,t=now();
  if(old&&old.driveUntil>t){toast("Pagaidi, kamēr tavs auto atgriežas.","bad");return}
  const fee=regFee(c);if(S.money<fee){toast("Nepietiek naudas pārreģistrācijai.","bad");return}
  const fate=S.myFate||"lot";
  if(old&&fate==="coll"&&!collOk())return;
  spend(fee);S.owned=S.owned.filter(x=>x.id!==cid);
  const nv={make:c.make,model:c.model,body:c.body,year:c.year,km:c.km,color:c.color,base:c.base,clean:c.clean,cond:Math.round(clamp(100-c.faults.filter(f=>!f.fix).length*12,30,100)),faults:[],insp:{},parts:old?old.parts:[],up:{ad:0,look:0,eng:0},driveUntil:0,nextDrive:old?old.nextDrive:0,show:old?old.show:false};
  if(old){if(fate==="coll"){S.coll.push({id:id(),car:carFromMy(old),since:S.day});toast(`🏛️ ${old.make} ${old.model} nolikts kolekcijā.`,"good")}
    else if(fate==="dealer"){const v=r10(myVal()*.7);gain(v);toast(`💵 ${old.make} ${old.model} aizgāja uzpircējam par ${eur(v)}.`,"good")}
    else{S.owned.push(carFromMy(old));toast(`🔑 ${old.make} ${old.model} nolikts plačā pārdošanai.`,"good")}}
  S.my=nv;snd("done");toast(`🔑 Tagad brauc ar ${c.make} ${c.model}! Uzlabojumi pārlikti.`,"good");closeSheet();render()}
function setFate(f){S.myFate=f;snd("click");openMy()}
function mySell(){const m=S.my;if(!m)return;if(m.driveUntil>now()){toast("Auto ir ceļā.","bad");return}if(S.owned.length>=slotsMax()){toast("Plačā nav brīvas vietas.","bad");return}
  dialog("Pārdot savu auto?",`${m.make} ${m.model} nonāks plačā kā parasts pārdodams auto (vērtība ap ${eur(myVal())}). Uzlabojumi pazūd. Bez sava auto: −5% zvanu, nav darbu.`,
    [{l:"Likt plačā",c:"ok",f:()=>{S.owned.push(carFromMy(m));S.my=null;snd("done");render()}},{l:"Atcelt"}])}
// Kolekcija
const COLL_LVL=8;
function collCap(){return 2+(S.tier>=4?1:0)+(S.tier>=6?1:0)+(S.tier>=8?2:0)}
function collOk(){if(S.level<COLL_LVL){toast(`Kolekcija atveras ${COLL_LVL}. līmenī.`,"bad");return false}if(S.coll.length>=collCap()){toast("Kolekcija pilna.","bad");return false}return true}
function collVal(x){const days=Math.max(0,S.day-x.since),cl=x.car.year<2000,R=RARITY[x.car.rar||0],k=R?R.coll:1;return r10(x.car.base*Math.min((cl?1.8:1.35)*k,1+(cl?.012:.005)*k*k*days))}
function collWorth(){return (S.coll||[]).reduce((s,x)=>s+collVal(x),0)}
function toColl(cid){const c=find(cid);if(!c||c.listed||c.job||c.arrive||!collOk())return;S.owned=S.owned.filter(x=>x.id!==cid);S.coll.push({id:id(),car:c,since:S.day});snd("done");toast(`🏛️ ${c.make} ${c.model} nolikts kolekcijā. Reti auto stāvot kļūst dārgāki.`,"good");closeSheet();render()}
function fromColl(xid){const x=S.coll.find(y=>y.id===xid);if(!x)return;if(S.owned.length>=slotsMax()){toast("Plačā nav vietas.","bad");return}
  const c=x.car;c.base=collVal(x);c.listed=false;c.job=null;c.arrive=0;c.exp=0;S.owned.push(c);S.coll=S.coll.filter(y=>y!==x);snd("done");toast(`🚗 ${c.make} ${c.model} atpakaļ plačā (vērtība ${eur(c.base)}).`,"good");render();openMy()}
function openMy(){
  const m=S.my,t=now();const swap=S.owned.filter(c=>!c.listed&&!c.job&&!c.arrive&&!c.mine);
  const bar=(v,col)=>`<div class="mbar"><i style="width:${clamp(v,0,100)}%;${col?`background:${col}`:""}"></i></div>`;
  let body="";
  if(m){const s=myS(),T=MYTRAIT[m.make],away=m.driveUntil>t,dead=m.deadUntil>t,J=m.job&&MYJOB[m.job];
    const pay=(myPay()-1)*100,calls=(myCallMult()-1)*100,del=(myDeliv()-1)*100;
    body+=`<div class="panel myhero"><div class="mycar">${carSvg(m,260)}</div>
      <div class="row between"><div><b style="font-size:19px">${m.make} ${m.model}</b><div class="sub2">${m.year} · ${Math.round(m.km/1000)} tūkst. km · tīrs ${m.clean||70}%</div></div>
      <div style="text-align:right">${T?`<span class="tag good">īpašs</span>`:""}<div class="sub2 mono">vērtība ${eur(myVal())}</div></div></div></div>
    <div class="panel"><div class="row between"><h3 style="margin:0">Ko darīt ar savu auto</h3><span class="sub2">viens darbs vienlaikus</span></div>
      ${away?`<div class="myact"><div class="row between"><b>${J?J.ic+" "+J.n:"Ceļā"}</b><b class="mono" data-t="${m.driveUntil}">${fmt(m.driveUntil-t)}</b></div><div class="jobbar"><i data-s="${m.driveStart}" data-e="${m.driveUntil}"></i></div><div style="margin-top:6px">${skipBtn("drive","my")}</div></div>`:""}
      ${dead?`<div class="myact bad">🥶 Auto nesaiet vēl ${cd(m.deadUntil)}. Apkope to salabos uzreiz.</div>`:""}
      <div class="mjobs">${Object.entries(MYJOB).map(([k,J])=>{const ok=away||dead?"Tavs auto ir ceļā.":J.ok();const d=k==="gig"?`Pārvadājumi pa pilsētu: +${eur(gigPay())} pēc ${J.min} min. Jo augstāks līmenis un praktiskums, jo labāk maksā. Šodien vēl ${2-(m.gigDay===S.day?m.gigN:0)}.`:J.d;
        return `<button class="mjob" ${ok!==true?"disabled":""} onclick="myJob('${k}')"><div class="row between"><b>${J.ic} ${J.n}</b><span class="sub2">⚡${J.e}${J.fuel?` · ${eur(J.fuel)}`:""}</span></div><div class="pos" style="font-size:13px;margin-top:4px">${d}</div>${ok!==true?`<div class="sub2" style="margin-top:4px">${ok}</div>`:""}</button>`}).join("")}</div>
      ${!away&&!dead&&t<(m.nextDrive||0)?`<div style="margin-top:6px">${skipBtn("drive","my")}</div>`:""}
      <div class="myshow"><div><b>⭐ Vitrīnā pie vārtiem</b><div class="sub2">+${Math.round(s.sts/8)}% pievilcība, kamēr auto mājās (garāmgājēji apstājas).</div></div><button class="btn sm ${m.show?"":"pri"}" onclick="myToggleShow()">${m.show?"Noņemt":"Nolikt"}</button></div>
      <div class="sub2" style="margin-top:6px">Kamēr tavs auto ir ceļā vai nesaiet, nopirktie auto atbrauc lēnāk un vitrīna nestrādā.</div></div>
    <div class="mstats">
      <div class="mst"><div class="row between"><b>⭐ Statuss</b><b>${s.sts}</b></div>${bar(s.sts)}<div class="sub2">Pircēji maksā vairāk, zvana biežāk. Ļoti spīdīgs auto piesaista arī VID.</div></div>
      <div class="mst"><div class="row between"><b>🔧 Uzticamība</b><b>${s.relE}</b></div>${bar(s.relE)}<div class="sub2">Zema: dažos rītos nesaiet. Atkarīga arī no stāvokļa.</div></div>
      <div class="mst"><div class="row between"><b>📦 Praktiskums</b><b>${s.pra}</b></div>${bar(s.pra)}<div class="sub2">Universālis, piekabe, sakabe: nopirktie auto atbrauc ātrāk.</div></div>
      <div class="mst"><div class="row between"><b>⛽ Izmaksas</b><b>${eur(s.cost)}/d</b></div>${bar(s.cost*6,"var(--bad)")}<div class="sub2">Degviela un apdrošināšana, nāk nost kopā ar īri.</div></div></div>
    <div class="mchips"><span>💶 pircēji maksā ${pay>=0?"+":""}${pay.toFixed(1)}%</span><span>📞 zvani ${calls>=0?"+":""}${calls.toFixed(1)}%</span><span>🚚 pārvadājumi ${del<=0?"":"+"}${Math.round(del)}% laika</span></div>
    ${T?`<div class="mtrait">✨ <b>${T.n}</b>: ${T.d}</div>`:""}
    <div class="panel"><div class="row between"><h3 style="margin:0">Stāvoklis</h3><b>${m.cond??80}%</b></div>${bar(m.cond??80)}
      <div class="sub2">Nolietojas katru dienu un katrā braucienā. Jo sliktāks, jo biežāk nesaiet.</div>
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:1" ${(m.cond??80)>=97?"disabled":""} onclick="myService()">🔧 Apkope ${eur(mySvcCost())}</button><button class="btn" style="flex:1" ${(m.clean||70)>=95?"disabled":""} onclick="myWash()">🧽 Nomazgāt ${eur(5)} · ⚡1</button></div></div>
    <div class="panel"><h3>Uzlabojumi</h3><div class="sub2">Katram ir sava cena un savs āķis. Tie ir tavi: pāriet uz nākamo auto līdzi.</div><div class="mups">
      ${MYP.map(p=>{const own=hasP(p.k),lock=S.level<p.lvl;return`<div class="mup ${lock?"lock":""} ${own?"own":""}"><div class="row between"><b>${lock?"🔒 ":""}${p.n}</b><span class="mono sub2">${lock?p.lvl+". līm.":own?"✓":eur(p.cost)}</span></div>
        <div class="pos" style="font-size:12.5px">${p.plus}</div><div class="neg" style="font-size:12.5px">↳ ${p.minus}</div>
        ${!lock&&!own?`<button class="btn sm block" style="margin-top:6px" onclick="myPart('${p.k}')">Uzlikt</button>`:""}</div>`}).join("")}</div></div>`}
  else body+=`<div class="empty"><div class="e">🚶</div>Tev nav sava auto. Paņem kādu no plača!</div>`;
  // braukt ar citu
  const fate=S.myFate||"lot",cs=m?myS():null;
  const cmp=(c)=>{const n=carStats(c,m?m.parts:[]),d=(a,b,inv)=>{const x=a-b;return x?`<span class="${(inv?-x:x)>0?"pos":"neg"}">${x>0?"▲":"▼"}${Math.abs(x)}</span>`:`<span class="sub2">=</span>`};
    return `<div class="mcmp"><div><span>⭐ Statuss</span><b>${n.sts} ${cs?d(n.sts,cs.sts):""}</b></div><div><span>🔧 Uzticamība</span><b>${n.rel} ${cs?d(n.rel,cs.rel):""}</b></div><div><span>📦 Praktiskums</span><b>${n.pra} ${cs?d(n.pra,cs.pra):""}</b></div><div><span>⛽ Izmaksas</span><b>${eur(n.cost)} ${cs?d(n.cost,cs.cost,1):""}</b></div></div>`};
  body+=`<div class="panel"><h3>Braukt ar citu</h3><div class="sub2">Paturi sev jebkuru auto no plača. Reti auto dod statusu un īpašību, bet vecie biežāk nesaiet.</div>
    ${m?`<div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0"><span class="sub2">Vecais ${m.make} ${m.model}:</span>
      <button class="chipb ${fate==="lot"?"on":""}" onclick="setFate('lot')">uz pārdošanu</button>
      <button class="chipb ${fate==="coll"?"on":""}" ${S.level<COLL_LVL?"disabled":""} onclick="setFate('coll')">kolekcijā</button>
      <button class="chipb ${fate==="dealer"?"on":""}" onclick="setFate('dealer')">uzpircējam, ${eur(r10(myVal()*.7))}</button></div>`:""}
    ${swap.length?swap.map(c=>{const T=MYTRAIT[c.make];return`<div class="mswap"><div class="row" style="gap:10px"><div style="width:110px">${carSvg(c,110)}</div><div><b>${c.make} ${c.model}</b><div class="sub2">${c.year}${T?` · ✨ ${T.n}`:""}</div></div></div>${cmp(c)}
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn pri" style="flex:2" onclick="mySwap('${c.id}')">🔑 Braukt ar šo · ${eur(regFee(c))}</button><button class="btn" style="flex:1" ${S.level<COLL_LVL?"disabled":""} onclick="toColl('${c.id}')">🏛️ Kolekcijā</button></div></div>`}).join("")
      :`<div class="sub2" style="margin-top:6px">Nav brīva auto (jābūt plačā, ne tirgū, ne remontā).</div>`}
    ${m?`<button class="btn ghost sm" style="margin-top:10px" onclick="mySell()">💸 Pārdot savu auto (likt plačā)</button>`:""}</div>`;
  body+=`<div class="panel"><div class="row between"><h3 style="margin:0">🏛️ Kolekcija</h3><span class="sub2">${S.coll.length}/${collCap()}</span></div>
    ${S.level<COLL_LVL?`<div class="sub2" style="margin-top:6px">🔒 Atveras ${COLL_LVL}. līmenī: noliec malā auto, kas tev patīk. Veci un klasiski auto stāvot kļūst dārgāki.</div>`
      :S.coll.length?S.coll.map(x=>`<div class="row between" style="margin-top:8px"><span>${x.car.make} ${x.car.model} · ${x.car.year}${x.car.year<2000?" · 🕰️ klasika":""}</span><span><b class="pos">${eur(collVal(x))}</b> <button class="btn sm" onclick="fromColl('${x.id}')">Uz placi</button></span></div>`).join("")
      :`<div class="sub2" style="margin-top:6px">Tukšs. Noliec kādu auto no plača ar „🏛️ Kolekcijā”.</div>`}</div>
    <div class="sub2" style="text-align:center;margin:6px 0">Garāžas vērtība: ${eur(myVal()+collWorth())} (ieskaitīta biznesa vērtībā).</div>`;
  dialog("🚗 Mans auto",body,[{l:"Aizvērt"}]);const sh=document.querySelector("#sheetRoot .sheet");if(sh)sh.style.maxWidth="880px";
}
function buyerFig(o,cx,cy){ // cilvēciņš pie auto
  const col={Pensionāre:"#b48ac9",Students:"#5fd3a5",Mehāniķis:"#3d5a80",Influenceris:"#ff6fb5"}[o.type]||"#c9a26b";
  const icon=o.st==="look"?"🔍":o.st==="deal"?"💬":"";
  return `<ellipse cx="0" cy="0" rx="9" ry="3.5" fill="rgba(0,0,0,.35)"/>
  <rect x="-4.5" y="-12" width="3.6" height="12" rx="1.5" fill="#2a2a38"/><rect x=".9" y="-12" width="3.6" height="12" rx="1.5" fill="#2a2a38"/>
  <rect x="-6.5" y="-27" width="13" height="17" rx="5" fill="${col}"/><circle cx="0" cy="-32" r="5.5" fill="#f1c9a5"/><path d="M-5.5 -33 a5.5 5.5 0 0 1 11 0 z" fill="#4a3426"/>
  ${icon?`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="1.2s" repeatCount="indefinite"/><circle cx="12" cy="-44" r="9" fill="#fff"/><text x="12" y="-40" text-anchor="middle" font-size="11">${icon}</text></g>`:""}
  <text y="10" text-anchor="middle" font-size="10" font-weight="900" fill="#fff" stroke="rgba(0,0,0,.6)" stroke-width="2.5" paint-order="stroke">${esc(o.name)}</text>`;
}
const REV={5:["Auto kā solīts, paldies!","Godīgs pārdevējs, iesaku!","Ātri un bez problēmām.","Auto spīdēja kā jauns!","Pateica visas vainas jau pa telefonu. Reti tādus satikt!","Pirmo reizi lietots auto bez pārsteigumiem."],
  4:["Viss ok, mazliet kaulējāmies.","Labs auto par normālu cenu.","Normāls čalis, auto arī normāls.","Ātri sarunājām, auto brauc."],3:["Apskatē atradu vainas, bet sarunājām.","Varēja pateikt uzreiz.","Cena ok, bet pārdevējs kaut ko neizstāstīja."],
  2:["Lētais remonts nevilka ilgi.","Pēc mēneša atkal servisā.","Solīja vienu, iedeva citu."],1:["Pēc nedēļas salūza. Neiesaku!","Krāpnieki! Slēptas vainas.","Nobraukums bija notīts, pārbaudīju servisā!","Nekad vairs!"]};
function addReview(stars,who,av){S.reviews.unshift({id:id(),s:stars,n:who,av,t:pick(REV[stars]),d:S.day,rep:null});S.reviews=S.reviews.slice(0,60)}
function sell(c,amount,o,hiddenLeft,isDump,stars){
  gain(amount);
  const profit=amount-c.paid-c.inv;
  S.owned=S.owned.filter(x=>x.id!==c.id);S.offers=S.offers.filter(x=>x.cid!==c.id);
  S.stats.sold++;S.stats.profit+=profit;S.stats.best=Math.max(S.stats.best,profit);egOnSell(c,profit,hiddenLeft);S.week.profit+=profit;
  if(c.honest&&!isDump)S.stats.honest++;
  addXp(isDump?5:20+Math.max(0,Math.round(profit/25)));
  if(!isDump){S.events.push({at:now()+rnd(1,3)*60000,type:"review",stars:stars||5,who:o.name,av:o.av,car:`${c.make} ${c.model}`,clean:c.clean});emit("sell")}
  log(`Pārdots ${c.make} ${c.model} (${o.name}) par ${eur(amount)}. Peļņa ${eur(profit)}.`,profit>=0?"pos":"neg");
  if(!SILENT){toast(`🤝 Pārdots par ${eur(amount)} · peļņa ${profit>=0?"+":""}${eur(profit)}`,profit>=0?"good":"bad");if(profit>250)confetti()}
  else if(AWAY)AWAY.sold.push(`${c.make} ${c.model} par ${eur(amount)}`);
  const lies=(hiddenLeft||[]).filter(fa=>fa.known);
  if(lies.length&&!isDump){addHeat(lies.length*6+(lies.some(fa=>fa.key==="odo")?18:0),lies.some(fa=>fa.key==="odo")?"attīts nobraukums":"slēptas vainas")}
  if(o.type==="Influenceris"){const bad=(hiddenLeft||[]).length>0;
    S.events.push({at:now()+rnd(2,5)*60000,type:bad?"scandal":"viral",car:`${c.make} ${c.model}`,who:o.name,lied:lies.length>0});
    if(!SILENT)toast(bad?"🤳 Influenceris filmēja visu darījumu… cerams, ka viss kārtībā.":"🤳 Influenceris filmēja darījumu. Viņam patika!")}
  for(const fa of (hiddenLeft||[])){const hit=F(fa.key).hit,serious=hit>=.15||fa.key==="odo";
    // jo nopietnāka vaina, jo drīzāk pircējs to ar laiku atklās (serviss, TA, pirmā ziema)
    if(Math.random()<(serious?.8:.4)*(fa.masked?.85:1))S.complaints.push({at:now()+(serious?rnd(3,18):rnd(4,12))*60000,car:`${c.make} ${c.model}`,who:o.name,av:o.av,
      fault:F(fa.key).name+(fa.key==="odo"?" (servisā redzēja īsto nobraukumu)":serious?" (atklājās servisā)":"")+(o.war?" · garantija":""),amount:Math.round(c.base*hit*(o.war?.9:.7)+(fa.key==="odo"?c.base*.08:0)),stars:o.war?3:1,war:!!o.war,serious,trick:!!fa.masked})}
  for(const fa of c.faults)if(RET[fa.fix]&&Math.random()<RET[fa.fix](fa)*.6)S.complaints.push({at:now()+rnd(4,15)*60000,car:`${c.make} ${c.model}`,who:o.name,av:o.av,fault:F(fa.key).name+(fa.fix==="cheap"?" (lietotā detaļa atkal salūza)":" (remonts neizturēja)"),amount:Math.round(c.base*F(fa.key).cheap*1.5+20),stars:fa.fix==="cheap"||fa.fix==="hot"?2:3});
  if(S.open===c.id||!S.open)closeSheet();render();
}
function collectTrash(tid){
  S.trash=S.trash.filter(t=>t.id!==tid);S.stats.trash++;addXp(1);snd("pop");emit("trash");
  if(Math.random()<.12){const v=ri(1,5);gain(v);toast(`🪙 Atkritumos atradi ${eur(v)}!`,"good")}
  renderScene();renderHud();
}
function mkTrash(){
  const kinds=["tire","bottle","bag","can","box"];
  let x,y;if(Math.random()<.5){x=rnd(5.8,S&&S.tier>=2?17.8:12.5);y=rnd(11.6,12.1)}else{x=rnd(5.2,5.55);y=rnd(4,11.5)}
  return {id:id(),x,y,k:pick(kinds)};
}
function build(k){
  const B=BUILDS[k];
  if(S.level<B.lvl||S.tier<B.tier||cnt(k)>=B.max(S.tier)||S.builds.length>=TIERS[S.tier].builds||S.money<B.cost)return;
  spend(B.cost);S.builds.push(k);snd("lvl");toast(`🔨 Uzbūvēts: ${B.ic} ${B.name}`,"good");log(`Uzbūvēts: ${B.name}.`);addXp(10);render();
}
function tierReq(nt){return [["nauda pārcelšanās izmaksām "+eur(nt.cost),S.money,nt.cost,eur],["atlikums auto pirkšanai "+eur(nt.keep||0),Math.max(0,S.money-nt.cost),nt.keep||0,eur],[nt.lvl+". līmenis",S.level,nt.lvl,x=>x],[nt.sold+" pārdoti auto",S.stats.sold,nt.sold,x=>x]].filter(r=>r[2]>0)}
function tierOk(nt){return tierReq(nt).every(r=>r[1]>=r[2])}
function tierInfo(i){const t=TIERS[i];const rq=i===S.tier+1?tierReq(t).map(([l,h,n])=>`<div class="lvi ${h>=n?"new":"lock"}"><span class="lvk">${h>=n?"✓":"○"}</span><span>${l}</span></div>`).join(""):i>S.tier?`<div class="lvi lock"><span class="lvk">🔒</span><span>${eur(t.cost)} + ${eur(t.keep||0)} auto pirkšanai · ${t.lvl}. līmenis · ${t.sold} pārdoti auto</span></div>`:"";
  dialog(`${i+1}. ${t.name}`,`<div class="sub2" style="margin-bottom:8px">${t.desc}</div><div class="lvi up"><span class="lvk">🅿️</span><span>${t.slots} auto vietas · ${t.builds} būves</span></div><div class="lvi up"><span class="lvk">📞</span><span>Pircēji zvana ×${t.mult}</span></div><div class="lvi"><span class="lvk">💶</span><span>Īre ${eur(t.rent)} dienā</span></div>${rq?`<div class="lvsec">Prasības</div>${rq}`:""}`,[{l:"Skaidrs",c:"pri"}])}
function upgrade(){
  const t=TIERS[S.tier+1];if(!t)return;
  if(!tierOk(t)){toast("Vēl nav izpildītas visas prasības.","bad");return}
  spend(t.cost);S.tier++;S.trash=[];log(`Pārcēlies: ${t.name}!`,"pos");snd("lvl");confetti();toast(`🚚 Jauna vieta: ${t.name}!`,"good");
  S.tab="home";render();checkAch();
  if(S.tier===9)dialog("👑 Impērija!",`Tīkls pa visu Baltiju ${S.day} dienās. Pārdoti ${S.stats.sold} auto. Tu esi leģenda!`,[{l:"Urrā!",c:"pri"}]);
  if(S.tier===5)dialog("🏆 Auto salons ir tavs!",`No vecāku pagalma līdz stikla salonam ${S.day} dienās. Pārdoti ${S.stats.sold} auto, kopējā peļņa ${eur(S.stats.profit)}. Vari turpināt spēlēt!`,[{l:"Urrā!",c:"pri"}]);
}
function takeLoan(){if(S.loan)return;const a=300+S.level*150;S.loan={amt:a,owe:Math.round(a*1.2),due:now()+DAY_MS*2};gain(a);toast(`💳 Saņemts kredīts ${eur(a)}. Atdot ${eur(S.loan.owe)} 2 dienu laikā.`);render()}
function repayLoan(){if(!S.loan||S.money<S.loan.owe){toast("Nepietiek naudas atmaksai.","bad");return}spend(S.loan.owe);S.loan=null;toast("✅ Kredīts atmaksāts!","good");render()}

/* ---------------- PLAČA NOSAUKUMS UN KARTE ---------------- */
const esc=x=>String(x).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const lotName=()=>S.lotName||"Mans placis";
let LOTN="";
function askLotName(){LOTN=S.lotName||"";
  dialog("🪧 Kā sauksies tavs placis?",`Nosaukums būs uz izkārtnes, topā un kartē.<br><input id="lotIn" maxlength="18" value="${esc(LOTN)}" placeholder="piem. Ogres Auto" oninput="LOTN=this.value" style="margin-top:10px;width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#1a1433;color:#fff;font:800 16px var(--body)">`,
    [{l:"Saglabāt",c:"pri",f:()=>{const v=LOTN.trim().replace(/\s+/g," ").slice(0,18);S.lotName=v||"Mans placis";log(`🪧 Placis nosaukts: ${S.lotName}`);toast(`🪧 Izkārtne gatava: <b>${esc(S.lotName)}</b>`,"good")}}]);
  setTimeout(()=>{const i=document.getElementById("lotIn");if(i){i.focus();i.select()}},60)}
/* ---------------- KARTE: Rīga un Latvija ----------------
   Oriģināls, stilizēts zīmējums (nevis kopija). Pamatne (ūdens, kvartāli, meži, ceļi) tiek
   uzzīmēta vienreiz un kešota kā attēls; virsū katru reizi zīmē adatas, nakti un nosaukumus. */
const MAPW=600,MAPH=420;
const RIVER=[[640,420],[530,390],[446,366],[372,330],[322,272],[290,228],[262,196],[240,168],[222,130],[200,96],[178,62],[164,14]];
// Rīgas apkaimes: [x,y,tips] · c centrs, o vecpilsēta, s jaukta apbūve, p paneļu mikrorajons, v privātmājas
const APK={"Centrs":[322,172,"c"],"Vecrīga":[314,210,"o"],"Teika":[400,160,"s"],"Purvciems":[458,212,"p"],"Jugla":[490,110,"p"],"Mežaparks":[318,66,"v"],
  "Sarkandaugava":[262,108,"s"],"Čiekurkalns":[370,120,"s"],"Pļavnieki":[488,280,"p"],"Ķengarags":[436,330,"p"],"Maskavas forstate":[380,286,"s"],
  "Āgenskalns":[206,214,"s"],"Torņakalns":[258,262,"s"],"Ziepniekkalns":[292,352,"p"],"Zolitūde":[136,280,"p"],"Imanta":[92,210,"p"],"Iļģuciems":[166,150,"s"],"Bolderāja":[92,74,"v"],"Ķīpsala":[236,168,"c"]};
const APKN=Object.keys(APK);
const LAKES=[[398,80,52,30,-14],[548,150,30,17,10]];
const ISLES=[[247,181,10,21,-38],[347,300,7,20,-40],[408,348,8,19,-64]];
const FORESTS=[[322,44,26,14],[548,232,44,28],[588,182,20,38],[50,124,30,26],[34,310,34,40],[78,378,40,28],[372,408,52,16],[456,52,30,18],[160,336,24,14],[590,300,16,30]];
const ROADS=[
  [1,[[318,178],[360,160],[420,136],[480,116],[540,100],[600,86]]],
  [1,[[300,214],[324,250],[352,288],[392,316],[440,338],[500,356],[600,376]]],
  [1,[[0,262],[60,252],[120,242],[180,226],[222,196]]],
  [1,[[110,420],[200,404],[300,392],[380,372],[430,356],[470,330],[515,296],[540,250],[552,200],[548,140],[520,90],[486,40]]],
  [0,[[230,184],[196,160],[166,128],[140,92],[112,60],[76,44]]],
  [0,[[284,244],[282,292],[292,340],[300,420]]],
  [0,[[334,194],[400,204],[470,214],[540,226],[600,236]]],
  [0,[[300,198],[282,160],[268,120],[256,80],[244,44]]],
  [0,[[322,170],[318,130],[322,92],[332,52]]],
  [0,[[400,160],[430,186],[458,212],[476,250],[488,280]]],
  [0,[[60,252],[80,210],[96,170],[120,140],[166,128]]]];
const RAIL=[[0,320],[100,304],[200,280],[262,256],[300,240],[350,224],[420,210],[500,198],[600,190]];
const BRIDGES=[[[220,196],[280,166]],[[266,222],[306,204]],[[318,320],[374,280]]];
const strH=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
function smoothPath(p){let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;
  d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]},${c[1]}`}return d}
function plDist(P,x,y){let m=1e9;for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],dx=c-a,dy=d-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1),ex=a+t*dx-x,ey=b+t*dy-y;m=Math.min(m,ex*ex+ey*ey)}return Math.sqrt(m)}
function inEll(x,y,e,pad=0){const[cx,cy,rx,ry,rot]=e,a=-(rot||0)*Math.PI/180,dx=x-cx,dy=y-cy,u=dx*Math.cos(a)-dy*Math.sin(a),v=dx*Math.sin(a)+dy*Math.cos(a);return (u*u)/((rx+pad)**2)+(v*v)/((ry+pad)**2)<=1}
function inPoly(P,x,y){let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r}
const coastY=x=>28+9*Math.sin(x/55)+(x>420?-6:0);
const rWide=(x,y)=>ISLES.some(e=>inEll(x,y,e,13))?(inEll(x,y,ISLES[0],13)?27:24):13;
function rigaWater(x,y,pad=0){if(ISLES.some(e=>inEll(x,y,e)))return false;
  return y<coastY(x)+pad||plDist(RIVER,x,y)<rWide(x,y)+pad||LAKES.some(e=>inEll(x,y,e,pad))}
const ell=(e,f,ex="")=>`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" transform="rotate(${e[4]||0} ${e[0]} ${e[1]})" fill="${f}" ${ex}/>`;
const MAPC={};
function mapImg(key,svg){if(MAPC[key])return MAPC[key];let u;
  try{u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}))}catch(e){u="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}
  return MAPC[key]=u}
// Rīgas pamatne: tiek ģenerēta vienreiz (ar sēklu, tāpēc vienmēr tāda pati)
function rigaBase(snow){const key="r"+(snow?1:0);if(MAPC[key])return MAPC[key];
  const R=srng(1201),C=snow?{land:"#eef2f6",park:"#dfe8ec",forest:"#d3dfe2",tree:"#9db3a8",tree2:"#c1d2cc",water:"#9cc3df",shore:"#c9dcea",road:"#ffffff",rcase:"#c3ccd6",main:"#f3e3b8",mcase:"#c9b48a",roof:["#f7f9fb","#e9eef3","#dfe6ec"],old:["#f4f1ee","#e8dfd8"],panel:["#e2e7ec","#d6dde4"]}
    :{land:"#efe9da",park:"#cfe3b4",forest:"#b7d69c",tree:"#83b56c",tree2:"#a1c98a",water:"#8ec5ec",shore:"#c3e1f5",road:"#ffffff",rcase:"#d8cdb5",main:"#ffd98a",mcase:"#d9a94f",roof:["#ddd5c4","#d2c9b6","#e6dfcf"],old:["#cf7b55","#bd6646","#d98c63"],panel:["#d5dae1","#c9cfd8","#dfe3e8"]};
  const near=(x,y)=>{let b=null,m=1e9;for(const[n,[ax,ay,t]]of Object.entries(APK)){const d=(ax-x)**2+(ay-y)**2;if(d<m){m=d;b=t}}return b};
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAPW} ${MAPH}" width="${MAPW*2}" height="${MAPH*2}"><rect width="${MAPW}" height="${MAPH}" fill="${C.land}"/>`;
  // smalks ielu tīkls fonā
  s+=`<g stroke="${snow?"#e3e9ef":"#e6dfcc"}" stroke-width=".8">`;for(let x=8;x<MAPW;x+=16)s+=`<path d="M${x},0V${MAPH}"/>`;for(let y=6;y<MAPH;y+=15)s+=`<path d="M0,${y}H${MAPW}"/>`;s+=`</g>`;
  // meži un parki
  const trees=[];
  for(const f of FORESTS){s+=ell([f[0],f[1],f[2],f[3]],C.forest);for(let i=0;i<f[2]*f[3]/14;i++){const x=f[0]+(R()*2-1)*f[2],y=f[1]+(R()*2-1)*f[3];if(inEll(x,y,[f[0],f[1],f[2]-2,f[3]-2])&&!rigaWater(x,y,2))trees.push([x,y,1.6+R()*1.8])}}
  // kvartāli
  const blocks=[];
  for(let y=34;y<MAPH-2;y+=12)for(let x=4;x<MAPW-4;x+=13){const jx=x+R()*5,jy=y+R()*4,d=Math.hypot(jx-300,jy-190);
    const p=.25+.7*Math.exp(-d/210);if(R()>p)continue;
    if(rigaWater(jx,jy,5)||FORESTS.some(f=>inEll(jx,jy,[f[0],f[1],f[2],f[3]],3))||ROADS.some(([m,P])=>plDist(P,jx,jy)<(m?7:5))||plDist(RAIL,jx,jy)<4)continue;
    const t=near(jx,jy);let w,h,col;
    if(t==="o"){w=4+R()*4;h=4+R()*3;col=C.old[Math.floor(R()*3)%C.old.length]}
    else if(t==="p"){if(R()<.5){w=12+R()*4;h=4}else{w=4;h=11+R()*4}col=C.panel[Math.floor(R()*3)%C.panel.length]}
    else if(t==="v"){w=3.5+R()*2;h=3.5+R()*2;col=C.roof[Math.floor(R()*3)%C.roof.length];if(R()<.7)trees.push([jx+6,jy+2,2+R()*1.5])}
    else if(t==="c"){w=8+R()*4;h=7+R()*3;col=C.roof[Math.floor(R()*3)]}
    else{w=6+R()*4;h=5+R()*4;col=C.roof[Math.floor(R()*3)];if(R()<.25)trees.push([jx+w+2,jy+h/2,1.8+R()])}
    blocks.push([jx,jy,w,h]);const ht=t==="p"?2.6:t==="v"?1.2:t==="c"?2.4:1.8;s+=`<rect x="${(jx+1.4).toFixed(1)}" y="${(jy+ht+.6).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="rgba(40,35,25,.2)"/><rect x="${jx.toFixed(1)}" y="${(jy+ht).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx=".8" fill="${shade(col,-.32)}"/><rect x="${jx.toFixed(1)}" y="${jy.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx=".8" fill="${col}"/>`}
  // mazi parki pilsētā
  for(const p of [[316,188,8,5,-20],[236,232,9,6,10],[420,184,10,6,0],[178,252,8,6,0]])s+=ell(p,C.park);
  s+=trees.map(([x,y,r])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${R()<.5?C.tree:C.tree2}"/>`).join("");
  // ūdens: līcis, Daugava, ezeri
  const cp=[];for(let x=0;x<=MAPW;x+=20)cp.push([x,coastY(x)]);
  const gulf=`M0,0H${MAPW}V${coastY(MAPW)}`+cp.slice().reverse().map(([x,y])=>`L${x},${y.toFixed(1)}`).join("")+"Z";
  const rv=smoothPath(RIVER);
  s+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${rv}" stroke="${C.shore}" stroke-width="33"/><path d="${rv}" stroke="${C.water}" stroke-width="26"/></g>`;
  s+=ISLES.map(e=>ell([e[0],e[1],e[2]+13,e[3]+11,e[4]],C.water)).join("");
  s+=`<path d="${gulf}" fill="${C.water}" stroke="${C.shore}" stroke-width="5"/>`+LAKES.map(e=>ell(e,C.water,`stroke="${C.shore}" stroke-width="4"`)).join("");
  s+=ISLES.map((e,i)=>ell(e,i===0?C.roof[0]:C.park,`stroke="${C.shore}" stroke-width="2"`)).join("");
  // Ķīpsalas mājas
  for(let i=0;i<10;i++){const x=240+R()*14,y=168+R()*26;if(inEll(x,y,ISLES[0],-3))s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4" height="3.5" fill="${C.roof[1]}" stroke="rgba(0,0,0,.15)" stroke-width=".4"/>`}
  // viļņi
  s+=`<g stroke="#fff" stroke-opacity=".5" stroke-width="1.1" fill="none" stroke-linecap="round">`;for(let i=0;i<22;i++){const x=R()*MAPW,y=4+R()*(coastY(x)-10);if(y>4)s+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} q3,-2 6,0 t6,0"/>`}
  for(const e of LAKES)for(let i=0;i<4;i++)s+=`<path d="M${(e[0]-e[2]/2+R()*e[2]).toFixed(0)},${(e[1]-6+R()*12).toFixed(0)} q3,-2 6,0 t6,0"/>`;s+=`</g>`;
  // dzelzceļš
  const rl=smoothPath(RAIL);s+=`<path d="${rl}" fill="none" stroke="#9a948a" stroke-width="3"/><path d="${rl}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  // ceļi: vispirms apmales, tad virsma
  for(const[m,P]of ROADS)s+=`<path d="${smoothPath(P)}" fill="none" stroke="${m?C.mcase:C.rcase}" stroke-width="${m?7.5:5}" stroke-linecap="round" stroke-linejoin="round"/>`;
  for(const[m,P]of ROADS)s+=`<path d="${smoothPath(P)}" fill="none" stroke="${m?C.main:C.road}" stroke-width="${m?5:3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // tilti
  for(const[a,b]of BRIDGES)s+=`<path d="M${a[0]},${a[1]}L${b[0]},${b[1]}" stroke="#7c7466" stroke-width="7.5" stroke-linecap="square"/><path d="M${a[0]},${a[1]}L${b[0]},${b[1]}" stroke="${C.main}" stroke-width="4.6"/>`;
  // ostas celtņi un kuģi
  for(const[x,y]of [[196,72],[206,86],[186,58],[230,118]])s+=`<g stroke="#3a4a5e" stroke-width="1.4" fill="none"><path d="M${x},${y}v-12h9"/><path d="M${x+8},${y-12}v5"/></g><rect x="${x-3}" y="${y}" width="6" height="2" fill="#3a4a5e"/>`;
  for(const[x,y,c]of [[96,14,"#c7392f"],[252,22,"#2f6db5"],[470,8,"#2b2b33"]])s+=`<g transform="translate(${x},${y})"><path d="M-12,0h24l-4,5h-16z" fill="${c}"/><rect x="-6" y="-5" width="9" height="5" fill="#fff"/><rect x="4" y="-3" width="3" height="3" fill="#e0b25a"/></g>`;
  s+=`</svg>`;
  MAPC[key+"b"]=blocks;return mapImg(key,s)}
// Latvijas pamatne
const LVP=[[30,300],[32,262],[38,220],[48,182],[64,146],[96,112],[132,84],[160,64],[176,92],[204,128],[234,158],[256,182],[276,188],[296,180],[310,152],[316,118],[322,84],[332,58],[372,56],[408,48],[440,62],[470,84],[508,98],[540,110],[566,146],[584,188],[598,232],[596,276],[584,310],[560,334],[524,352],[488,362],[456,356],[424,340],[394,322],[350,318],[300,314],[256,316],[210,312],[160,310],[110,312],[66,306]];
const LVC={"Rīga":[288,194],"Jūrmala":[258,194],"Ogre":[336,216],"Jelgava":[246,252],"Sigulda":[352,152],"Cēsis":[392,124],"Valmiera":[406,92],"Liepāja":[46,250],"Ventspils":[74,152],"Daugavpils":[494,336],"Rēzekne":[540,250],"Tukums":[206,212]};
const LV_RIV=[[[562,336],[522,330],[494,334],[462,302],[430,280],[400,252],[372,234],[340,218],[312,202],[292,186]],[[444,64],[424,96],[402,120],[380,142],[352,156],[330,140],[318,112]],[[252,316],[246,262],[250,212],[262,186]]];
const LV_ROADS=[["Rīga","Jūrmala","Tukums","Ventspils"],["Rīga","Jelgava","Liepāja"],["Rīga","Sigulda","Cēsis","Valmiera"],["Rīga","Ogre","Daugavpils"],["Ogre","Rēzekne"]];
const EUC={de:{ic:"🇩🇪",n:"Vācija",g:"Vācijas",km:1400,xy:[176,408]},nl:{ic:"🇳🇱",n:"Nīderlande",g:"Nīderlandes",km:1700,xy:[40,400]},se:{ic:"🇸🇪",n:"Zviedrija",g:"Zviedrijas",km:650,xy:[44,52]},
  pl:{ic:"🇵🇱",n:"Polija",g:"Polijas",km:800,xy:[320,408]},dk:{ic:"🇩🇰",n:"Dānija",g:"Dānijas",km:1150,xy:[36,352]},be:{ic:"🇧🇪",n:"Beļģija",g:"Beļģijas",km:1800,xy:[108,408]}};
const EUCL=["Pirmais īpašnieks, servisa grāmata pilna.","Bildēs viss redzams, ko vēl gribat?","Pensionāra auto, garāžā turēts.","Dienvidu auto, bez rūsas.","Firmas auto, regulāri servisēts.","Pārdodu, jo nopirku jaunu."];
function lvBase(snow){const key="l"+(snow?1:0);if(MAPC[key])return MAPC[key];
  const R=srng(1990),land=snow?"#f2f5f8":"#f3eddc",nb=snow?"#e4e9ee":"#e4dccb",sea=snow?"#a3c6e0":"#8ec5ec",fo=snow?"#d7e2e4":"#c4dca8",tr=snow?"#a9bdb2":"#90bd78";
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAPW} ${MAPH}" width="${MAPW*2}" height="${MAPH*2}"><rect width="${MAPW}" height="${MAPH}" fill="${nb}"/>`;
  const sea0=[[0,0],[332,0],[332,58],[322,84],[316,118],[310,152],[296,180],[276,188],[256,182],[234,158],[204,128],[176,92],[160,64],[132,84],[96,112],[64,146],[48,182],[38,220],[32,262],[30,300],[0,306]];
  s+=`<path d="M${sea0.map(p=>p.join(",")).join("L")}Z" fill="${sea}"/>`;
  s+=ell([84,24,52,16,-8],nb,`stroke="${snow?"#c9d6e0":"#d7ccb6"}"`)+ell([12,52,14,9,0],nb);
  s+=`<path d="M${LVP.map(p=>p.join(",")).join("L")}Z" fill="${land}" stroke="#b9a37a" stroke-width="1.6" stroke-dasharray="6 3"/>`;
  // meži
  for(let i=0;i<70;i++){const x=40+R()*550,y=60+R()*300;if(!inPoly(LVP,x,y))continue;const r=6+R()*16;s+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r*.7).toFixed(0)}" fill="${fo}" opacity=".85"/>`;
    for(let k=0;k<r/3;k++)s+=`<circle cx="${(x+(R()*2-1)*r*.7).toFixed(1)}" cy="${(y+(R()*2-1)*r*.45).toFixed(1)}" r="${(1.4+R()*1.4).toFixed(1)}" fill="${tr}"/>`}
  s+=ell([524,216,13,8,-10],sea,`stroke="#c3e1f5" stroke-width="2"`)+ell([560,300,7,5,0],sea)+ell([470,140,6,4,0],sea);
  for(const P of LV_RIV)s+=`<path d="${smoothPath(P)}" fill="none" stroke="${sea}" stroke-width="${P===LV_RIV[0]?5:3}" stroke-linecap="round"/>`;
  for(const P of LV_ROADS){const pts=P.map(n=>LVC[n]);s+=`<path d="${smoothPath(pts)}" fill="none" stroke="#d9a94f" stroke-width="4.2" stroke-linecap="round"/><path d="${smoothPath(pts)}" fill="none" stroke="#ffd98a" stroke-width="2.4" stroke-linecap="round"/>`}
  s+=`<g stroke="#fff" stroke-opacity=".55" stroke-width="1.1" fill="none">`;for(let i=0;i<26;i++){const x=R()*300,y=R()*300;if(!inPoly(LVP,x,y)&&(x<40||y<170))s+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} q3,-2 6,0 t6,0"/>`}s+=`</g>`;
  s+=`</svg>`;return mapImg(key,s)}

// ---- atrašanās vietas ----
function myApk(){return S.city==="Rīga"?(S.apk&&APK[S.apk]?S.apk:"Purvciems"):null}
function rollLoc(){const me=S.city||"Rīga",r=Math.random(),other=()=>pick(CITIES.filter(x=>x!==me));
  if(me==="Rīga")return r<.8?{c:"Rīga",a:pick(APKN)}:{c:other()};
  return r<.5?{c:me}:r<.78?{c:"Rīga",a:pick(APKN)}:{c:other()}}
function locKm(l){if(!l)return 0;if(l.eu)return EUC[l.eu].km;const me=S.city||"Rīga";
  if(l.c===me){if(me==="Rīga"&&l.a){const a=APK[l.a],b=APK[myApk()];return Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])*.045+1))}return 2+strH(l.a||l.c)%5}
  const a=LVC[l.c]||LVC["Rīga"],b=LVC[me]||LVC["Rīga"];return Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])*.85+8)}
function locName(l){if(!l)return"";if(l.eu)return`${EUC[l.eu].ic} ${EUC[l.eu].n}`;return l.a?(l.c===S.city?l.a:`${l.c}, ${l.a}`):l.c}
function locMult(c){if(c.eu)return 4;if(!c.loc)return 1;return clamp(.7+locKm(c.loc)/25,.7,2.6)}
function oInfo(c){return c.eu?{ic:EUC[c.eu].ic,n:"No "+EUC[c.eu].g}:ORIG[c.orig||"lv"]}
// punkts kartē apkaimē/pilsētā ar nejaušu, bet stabilu nobīdi, kas netrāpa ūdenī
function spotOf(base,seed,rad,riga){const h=strH(seed);for(let k=0;k<12;k++){const a=((h>>(k%8))%360+k*47)*Math.PI/180,d=(riga?10:rad*.35)+((h>>>(3+k))%100)/100*(riga?Math.max(4,rad-10):rad*.65),x=base[0]+Math.cos(a)*d,y=base[1]+Math.sin(a)*d;
    if(!riga||!rigaWater(x,y,4))return[clamp(x,10,MAPW-10),clamp(y,16,MAPH-8)]}return[base[0],base[1]]}
function lotSpot(p,riga){if(riga){if(p.city!=="Rīga")return null;return spotOf(APK[p.apk&&APK[p.apk]?p.apk:APKN[strH(p.id)%APKN.length]],p.id,16,true)}
  return spotOf(LVC[p.city]||LVC["Rīga"],p.id,p.city==="Rīga"?12:9,false)}
function carSpot(c,riga){const l=c.loc;if(!l)return null;
  if(riga){if(l.c!=="Rīga"||!l.a||S.city!=="Rīga")return null;return spotOf(APK[l.a],c.id,20,true)}
  if(l.eu){const[x,y]=EUC[l.eu].xy;return[x+(strH(c.id)%30)-15,y-(strH(c.id+"y")%14)]}
  if(S.city==="Rīga"&&l.c==="Rīga")return null; // Rīgas auto rāda Rīgas kartē
  return spotOf(LVC[l.c]||LVC["Rīga"],c.id,14,false)}
function mapMode(){return S.mapV||(S.city==="Rīga"?"riga":"lv")}
const kEur=n=>n>=10000?"€"+Math.round(n/1000)+"k":n>=1000?"€"+(n/1000).toFixed(1).replace(".0","")+"k":"€"+Math.round(n);

// ---- karte ar adatām ----
function mapSvg(list,o={}){
  const t=now(),riga=(o.mode||mapMode())==="riga",snow=season().k==="winter",nf=nightF(t),L=S.mapL||{cars:1,lots:1,road:1};
  const img=riga?rigaBase(snow):lvBase(snow);
  const z=o.big?mapZoom():1;
  let s=`<svg class="citymap ${o.big?"big":""}" viewBox="0 0 ${MAPW} ${MAPH}" style="width:${z*100}%"><image href="${img}" width="${MAPW}" height="${MAPH}"/>`;
  // nakts
  if(nf>.05){s+=`<rect width="${MAPW}" height="${MAPH}" fill="#0b1035" opacity="${(.5*nf).toFixed(2)}" pointer-events="none"/>`;
    if(riga){const B=MAPC["r"+(snow?1:0)+"b"]||[];s+=`<g fill="#ffd36b" opacity="${nf.toFixed(2)}">`;B.forEach((b,i)=>{if(strH(i)%3===0)s+=`<rect x="${(b[0]+b[2]*.3).toFixed(1)}" y="${(b[1]+b[3]*.3).toFixed(1)}" width="1.6" height="1.6"/>`});s+=`</g>`;
      s+=`<g fill="#ffe7a0" opacity="${(.8*nf).toFixed(2)}">`;for(const[m,P]of ROADS)if(m)for(let i=0;i<P.length-1;i++)for(let k=0;k<3;k++){const x=P[i][0]+(P[i+1][0]-P[i][0])*k/3,y=P[i][1]+(P[i+1][1]-P[i][1])*k/3;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="1.5"/>`}s+=`</g>`}
    else{s+=`<g fill="#ffd36b" opacity="${nf.toFixed(2)}">`+Object.values(LVC).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" opacity=".35"/>`).join("")+`</g>`}}
  const day=nf<.5,lab=day?"#5b5346":"#d7dcf7",halo=day?"#f7f3e8":"#151a3a";
  if(riga){
    // TV tornis Zaķusalā
    s+=`<g transform="translate(347,300)" pointer-events="none"><path d="M-4,4 L0,-26 L4,4" fill="none" stroke="#6b6f7a" stroke-width="1.4"/><circle cy="-18" r="2.6" fill="#8f96a3"/><path d="M0,-26V-34" stroke="#c7392f" stroke-width="1.2"/>${nf>.3?`<circle cy="-34" r="1.6" fill="#ff4f4f"><animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></circle>`:""}</g>`;
    // Vecrīgas torņi
    s+=`<g transform="translate(286,206)" pointer-events="none" fill="#7a5a3a"><path d="M-6,0V-9l1.5,-6l1.5,6V0Z"/><path d="M3,0V-7l1.2,-9l1.2,9V0Z"/></g>`;
    const my=myApk();
    s+=APKN.map(n=>{const[x,y]=APK[n],me=n===my;return`<text x="${x}" y="${y}" text-anchor="middle" class="mlab ${me?"me":""}" fill="${me?"#e8632f":lab}" stroke="${halo}">${n.toUpperCase()}</text>`}).join("");
    s+=`<text x="200" y="40" class="mlab sea" fill="${day?"#3e6f9e":"#9cc0e8"}" stroke="none">Rīgas līcis</text><text x="404" y="84" class="mlab sea" fill="${day?"#3e6f9e":"#9cc0e8"}" stroke="none" text-anchor="middle">Ķīšezers</text><text x="372" y="350" class="mlab sea" fill="${day?"#3e6f9e":"#9cc0e8"}" stroke="none" transform="rotate(28 372 350)">Daugava</text>`;
    // mērogs un kompass
    s+=`<g transform="translate(18,400)" pointer-events="none"><path d="M0,0h44" stroke="${lab}" stroke-width="2"/><path d="M0,-3v6M44,-3v6" stroke="${lab}" stroke-width="1.5"/><text x="22" y="-5" text-anchor="middle" class="mlab sm" fill="${lab}" stroke="${halo}">2 km</text></g>`}
  else{
    s+=`<text x="430" y="30" class="mlab cty" fill="#9a8f78" stroke="none">IGAUNIJA</text><text x="250" y="400" class="mlab cty" fill="#9a8f78" stroke="none">LIETUVA</text><text x="566" y="398" class="mlab cty" fill="#9a8f78" stroke="none" text-anchor="end">BALTKRIEVIJA</text><text x="590" y="80" class="mlab cty" fill="#9a8f78" stroke="none" text-anchor="end">KRIEVIJA</text>`;
    s+=`<text x="236" y="96" class="mlab sea" fill="${day?"#3e6f9e":"#9cc0e8"}" stroke="none">Rīgas līcis</text><text x="22" y="200" class="mlab sea" fill="${day?"#3e6f9e":"#9cc0e8"}" stroke="none" transform="rotate(-80 22 200)">Baltijas jūra</text>`;
    s+=Object.entries(LVC).map(([n,[x,y]])=>{const me=n===S.city,big=n==="Rīga";return`<circle cx="${x}" cy="${y}" r="${big?6:me?5:3.6}" fill="${me?"#ff7a45":"#fff"}" stroke="#2a1b47" stroke-width="1.6"/><text x="${x}" y="${y+(n==="Jūrmala"?-8:15)}" text-anchor="middle" class="mlab ${me?"me":""} ${big?"":"sm"}" fill="${me?"#e8632f":lab}" stroke="${halo}">${n}</text>`}).join("");
    if(S.level>=5||S.market.some(c=>c.eu))s+=Object.entries(EUC).map(([k,E])=>`<g transform="translate(${E.xy[0]},${E.xy[1]})" class="mflag"><rect x="-26" y="-9" width="52" height="16" rx="8" fill="rgba(255,255,255,.85)" stroke="#2a1b47" stroke-width="1"/><text y="3" text-anchor="middle" font-size="9" font-weight="800" fill="#2a1b47">${E.ic} ${E.n}</text></g>`).join("")}
  // ceļā esošie auto: maršruts un kravas auto
  const meSpot=riga?(S.city==="Rīga"?(a=>rigaWater(a[0],a[1]+20,3)?spotOf(a,"me",20,true):[a[0],a[1]+20])(APK[myApk()]):null):spotOf(LVC[S.city]||LVC["Rīga"],"me",6,false);
  if(L.road&&meSpot)for(const c of S.owned.filter(c=>c.arrive>t&&c.loc)){
    let from=carSpot(c,riga);if(!from&&!riga&&c.loc.c==="Rīga"&&S.city!=="Rīga")from=spotOf(LVC["Rīga"],c.id,12,false);
    if(!from&&!riga&&c.loc.eu)from=EUC[c.loc.eu].xy;if(!from)continue;
    const s0=c.arriveFrom||t,e=c.arrive,p=clamp((t-s0)/(e-s0),0,1),x=from[0]+(meSpot[0]-from[0])*p,y=from[1]+(meSpot[1]-from[1])*p;
    s+=`<path d="M${from[0].toFixed(0)},${from[1].toFixed(0)}L${meSpot[0].toFixed(0)},${meSpot[1].toFixed(0)}" stroke="#ff7a45" stroke-width="2.2" stroke-dasharray="5 4" fill="none" opacity=".9"><animate attributeName="stroke-dashoffset" from="18" to="0" dur="1s" repeatCount="indefinite"/></path>
      <g class="mtruck" data-mv="${from.map(v=>v.toFixed(0))},${meSpot.map(v=>v.toFixed(0))},${s0},${e}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" onclick="openCar('${c.id}')"><circle r="10" fill="#fff" stroke="#6fc3ff" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11">${c.tow?"🛻":"🚚"}</text></g>`}
  // plači
  if(L.lots){const others=list.filter(r=>!r.me&&!isBlocked(r.id));
    for(const r of others){const p=profileOf(r.id)||{city:"",id:r.id};const sp=lotSpot({...p,id:r.id},riga);if(!sp)continue;
      s+=`<g class="mlot" transform="translate(${sp[0].toFixed(1)},${sp[1].toFixed(1)})" onclick="openPlayer('${r.id}')"><ellipse cy="3" rx="9" ry="3" fill="rgba(0,0,0,.25)"/><path d="M-9,-3 L0,-12 L9,-3 V5 H-9 Z" fill="${r.c}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><text y="3.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff">${esc(r.a)}</text>
        <text y="16" text-anchor="middle" class="mlab sm pin" fill="${lab}" stroke="${halo}">${esc(r.n.length>14?r.n.slice(0,13)+"…":r.n)}</text></g>`}}
  // tirgus auto
  if(L.cars){const cars=S.market.filter(c=>!c.auction);
    for(const c of cars){const sp=carSpot(c,riga);if(!sp)continue;const foc=S.mapFocus===c.id,hot=c.hot;
      s+=`<g class="mcar ${foc?"foc":""}" transform="translate(${sp[0].toFixed(1)},${sp[1].toFixed(1)})" onclick="openCar('${c.id}')">${foc?`<circle r="12" fill="none" stroke="#6fc3ff" stroke-width="2.5"><animate attributeName="r" values="10;22" dur="1.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite"/></circle>`:""}
        <path d="M0,0 l-4,-6 h-15 a4,4 0 0 1 -4,-4 v-7 a4,4 0 0 1 4,-4 h38 a4,4 0 0 1 4,4 v7 a4,4 0 0 1 -4,4 h-15 z" fill="${hot?"#ff7a45":c.eu?"#3f6fd8":"#2a1b47"}" stroke="#fff" stroke-width="1.3"/>
        <rect x="-19" y="-18" width="10" height="5" rx="2" fill="${c.color}" stroke="#fff" stroke-width=".7"/><text x="4" y="-12" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff">${kEur(c.ask)}</text></g>`}}
  // mans placis
  if(meSpot){s+=`<g class="mme" transform="translate(${meSpot[0].toFixed(1)},${meSpot[1].toFixed(1)})" onclick="setTab('home')"><circle r="10" fill="none" stroke="#ff7a45" stroke-width="2.5"><animate attributeName="r" values="9;26" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2s" repeatCount="indefinite"/></circle>
      <ellipse cy="3" rx="12" ry="4" fill="rgba(0,0,0,.3)"/><path d="M0,2 C-12,-10 -12,-27 0,-27 C12,-27 12,-10 0,2 Z" fill="#ff7a45" stroke="#fff" stroke-width="2"/><text y="-11" text-anchor="middle" font-size="12">🏁</text>
      <text y="-33" text-anchor="middle" class="mlab big" fill="#fff" stroke="#e8632f">${esc(lotName())}</text></g>`}
  s+=`</svg>`;if(!o.big)return s;
  const fc=S.mapFocus&&find(S.mapFocus),fs=fc&&(S.market.includes(fc)||S.owned.includes(fc))?carSpot(fc,riga):null,cc=fs||meSpot||[MAPW/2,MAPH/2];
  return`<div class="mapbox"><div class="mapscroll" data-cx="${cc[0].toFixed(0)}" data-cy="${cc[1].toFixed(0)}">${s}</div>
    <div class="mapzoom"><button onclick="mapZoomBy(1)" title="Tuvināt">＋</button><button onclick="mapZoomBy(-1)" title="Attālināt">－</button><button onclick="MAPRC=1;render()" title="Uz manu placi">⌖</button></div></div>`}
const MAPZ=[1,1.5,2,2.6];let MAPRC=0;
function mapZoom(){const narrow=innerWidth<700;let i=S.mapZi;if(i===undefined||i===null)i=narrow?2:0;return MAPZ[clamp(i,0,MAPZ.length-1)]}
function mapZoomBy(d){const narrow=innerWidth<700;let i=S.mapZi;if(i===undefined||i===null)i=narrow?2:0;S.mapZi=clamp(i+d,0,MAPZ.length-1);MAPRC=1;render()}
function mapCenter(ms){const svg=ms.querySelector("svg");if(!svg)return;const k=svg.clientWidth/MAPW;ms.scrollLeft=+ms.dataset.cx*k-ms.clientWidth/2;ms.scrollTop=+ms.dataset.cy*k-ms.clientHeight/2}
function mapToggle(){return`<div class="tfilt maptg">${[["riga","🏙️ Rīga"],["lv","🇱🇻 Latvija"]].map(([k,l])=>`<button class="${mapMode()===k?"on":""}" onclick="S.mapV='${k}';render()">${l}</button>`).join("")}</div>`}
function mapLayer(k){S.mapL=S.mapL||{cars:1,lots:1,road:1};S.mapL[k]=S.mapL[k]?0:1;render()}
function showOnMap(cid){const c=find(cid);if(!c||!c.loc)return;S.mapFocus=cid;MAPRC=1;S.mapV=c.loc.c==="Rīga"&&S.city==="Rīga"&&!c.eu?"riga":"lv";closeSheet();setTab("map")}
function askApk(){if(S.city!=="Rīga")return toast("Apkaimes ir tikai Rīgā. Tavs placis ir "+esc(S.city||"")+".");
  const first=!S.apkSet,cost=first?0:300;
  dialog("📍 Kurā apkaimē tavs placis?",`${first?"Pirmā izvēle bez maksas.":`Pārcelšanās maksā <b>${eur(cost)}</b>.`} Tuvāki sludinājumi atbrauc ātrāk.<div class="chips" style="margin-top:10px">${APKN.map(n=>`<button class="${myApk()===n?"on":""}" onclick="setApk('${n}')">${n}</button>`).join("")}</div>`,[{l:"Aizvērt",c:"ghost"}])}
function setApk(n){if(!APK[n])return;const cost=S.apkSet?300:0;if(n===myApk()){closeSheet();return}if(S.money<cost)return toast("Nepietiek naudas.","bad");
  if(cost)spend(cost);S.apk=n;S.apkSet=1;log(`📍 Placis tagad ir apkaimē ${n}.`);toast(`📍 Tavs placis tagad ir <b>${n}</b>`,"good");closeSheet();render()}
function vMap(){const t=now(),riga=mapMode()==="riga",L=S.mapL||{cars:1,lots:1,road:1};
  const near=S.market.filter(c=>c.loc&&!c.auction).map(c=>[c,locKm(c.loc)]).sort((a,b)=>a[1]-b[1]);
  const road=S.owned.filter(c=>c.arrive>t);
  const ch=(k,l)=>`<button class="${L[k]?"on":""}" onclick="mapLayer('${k}')">${l}</button>`;
  return `<h2 class="t">Karte</h2><p class="lead">${S.city==="Rīga"?`Tavs placis: <b>${esc(myApk())}</b>, Rīga. Jo tuvāk auto, jo ātrāk to atved.`:`Tavs placis: <b>${esc(S.city||"")}</b>. Auto no citām pilsētām brauc ilgāk, bet laukos tie ir lētāki.`}</p>
  <div class="mapbar">${mapToggle()}<div class="tfilt">${ch("cars","🚗 Sludinājumi")}${ch("lots","🏪 Plači")}${ch("road","🚚 Ceļā")}</div>${S.city==="Rīga"?`<button class="btn ghost sm" onclick="askApk()">📍 ${esc(myApk())}</button>`:""}</div>
  <div class="mapgrid"><div class="panel mappanel">${mapSvg(topList(),{big:1})}
    <div class="mleg"><span><i style="background:#ff7a45"></i>tavs placis</span><span><i style="background:#2a1b47"></i>sludinājums</span><span><i style="background:#ff7a45;border-radius:3px"></i>izdevīgi</span>${S.level>=5?`<span><i style="background:#3f6fd8"></i>no Eiropas</span>`:""}<span><i style="background:#8a5ad1;border-radius:2px"></i>citi plači</span></div></div>
  <div class="mapside"><div class="panel"><h3>📍 Tuvākie sludinājumi</h3>${near.length?near.slice(0,6).map(([c,km])=>`<div class="mrow" onclick="S.mapFocus='${c.id}';openCar('${c.id}')"><div class="mthumb">${carSvg(c,74)}</div><div style="flex:1;min-width:0"><b>${c.make} ${c.model}</b><div class="sub2">${locName(c.loc)} · ${km} km · ⏳ ${cd(c.exp)}</div></div><b class="${c.hot?"pos":""}">${eur(c.ask)}</b></div>`).join(""):`<div class="sub2">Pašlaik nav sludinājumu.</div>`}</div>
    ${road.length?`<div class="panel"><h3>🚚 Ceļā uz placi</h3>${road.map(c=>`<div class="mrow" onclick="openCar('${c.id}')"><div class="mthumb">${carSvg(c,74)}</div><div style="flex:1;min-width:0"><b>${c.make} ${c.model}</b><div class="sub2">${c.loc?locName(c.loc)+" · ":""}${c.tow?"evakuators":c.eu?"autovedējs":"pārdevējs pats"}</div><div class="jobbar"><i data-s="${c.arriveFrom||t}" data-e="${c.arrive}"></i></div></div><b data-t="${c.arrive}">${fmt(c.arrive-t)}</b></div>`).join("")}</div>`:""}</div></div>`}
/* ---------------- REĢISTRĀCIJA ---------------- */
const CITIES=["Rīga","Jūrmala","Ogre","Jelgava","Sigulda","Cēsis","Valmiera","Liepāja","Ventspils","Daugavpils","Rēzekne","Tukums"];
const STARTERS=[
  {make:"Lada",model:"2107",eng:"1.5",body:"sedan",year:1996,km:288000,color:"#6b7f5a",base:650,clean:55,cost:0,tag:"Bez maksas",d:"Padomju klasika. Lēti uzturēt, bet ziemas rītos mēdz nesaiet."},
  {make:"VW",model:"Passat B5",eng:"1.9 TDI",body:"wagon",year:2001,km:315000,color:"#8a94a3",base:1100,clean:65,cost:250,tag:"Praktiskais",d:"Liels bagāžnieks: nopirktie auto atbrauc ātrāk, haltūras maksā vairāk."},
  {make:"BMW",model:"3. sērija E36",eng:"318i",body:"sedan",year:1995,km:286000,color:"#3b3b44",base:1380,clean:70,cost:450,tag:"Statuss",d:"Pircēji redz, ka tev iet labi. BMW pircēji maksā par 5% vairāk."},
  {make:"Toyota",model:"Corolla E12",eng:"1.4",body:"sedan",year:2002,km:240000,color:"#c9c2b3",base:1250,clean:75,cost:350,tag:"Uzticamais",d:"Saiet jebkurā salā. Garlaicīgi, bet bez pārsteigumiem."}];
let ONB={step:1,nick:"",lot:"",city:"Rīga",cars:null,my:0,err:""};
const ONB_N=4;
function obStarter(i){const s=STARTERS[i];return {...myStarter(),make:s.make,model:s.model,eng:s.eng,body:s.body,year:s.year,km:s.km,color:s.color,base:s.base,clean:s.clean,cond:80}}
function renderOnboard(){
  let el=document.getElementById("onb");
  if(el&&+el.dataset.step===ONB.step&&!ONB.dirty)return;
  ONB.dirty=false;
  if(!el){el=document.createElement("div");el.id="onb";document.body.appendChild(el)}
  el.dataset.step=ONB.step;
  const dots=Array.from({length:ONB_N},(_,i)=>`<i class="${i+1<=ONB.step?"on":""}"></i>`).join("");
  const back=k=>`<button class="btn ghost" onclick="ONB.step=${k};ONB.err='';renderOnboard()">← Atpakaļ</button>`;
  let body="";
  if(ONB.step===1)body=`<h2>Izveido savu tirgotāju</h2><p class="sub2">Tu sāc no nulles: pagalms, ${eur(1500)} kabatā un viens auto. Tavs vārds būs redzams topā un kartē.</p>
    <label class="fl">Spēlētāja vārds<input id="obNick" maxlength="16" autocomplete="nickname" value="${esc(ONB.nick)}" placeholder="piem. Kaspars" oninput="ONB.nick=this.value"></label>
    ${ONB.err?`<div class="neg" style="margin-top:6px">${ONB.err}</div>`:""}
    <button class="btn pri block" style="margin-top:14px" onclick="obNext()">Tālāk →</button>
    <p class="sub2" style="margin-top:12px">${FB.on?"☁️ Progress glabājas tavā kontā.":"🔒 Bez konta progress glabājas tikai šajā ierīcē."}</p>`;
  if(ONB.step===2)body=`<h2>Tavs placis</h2><p class="sub2">Kā sauksies tavs bizness? Nosaukums būs uz izkārtnes pie ielas, topā un kartē.</p>
    <label class="fl">Plača nosaukums<input id="obLot" maxlength="18" value="${esc(ONB.lot)}" placeholder="piem. Ogres Auto" oninput="ONB.lot=this.value"></label>
    <div class="fl" style="margin-top:12px">Pilsēta</div><div class="chips">${CITIES.map(c=>`<button class="${ONB.city===c?"on":""}" onclick="ONB.city='${c}';ONB.dirty=true;renderOnboard()">${c}</button>`).join("")}</div>
    ${ONB.city==="Rīga"?`<div class="fl" style="margin-top:12px">Apkaime</div><div class="chips">${APKN.map(n=>`<button class="${(ONB.apk||"Purvciems")===n?"on":""}" onclick="ONB.apk='${n}';ONB.dirty=true;renderOnboard()">${n}</button>`).join("")}</div>`:""}
    ${ONB.err?`<div class="neg" style="margin-top:6px">${ONB.err}</div>`:""}
    <div class="row" style="margin-top:14px">${back(1)}<button class="btn pri" style="flex:1" onclick="obNext()">Tālāk →</button></div>`;
  if(ONB.step===3){const sel=STARTERS[ONB.my];
    body=`<h2>Tavs auto</h2><p class="sub2">Ar ko pats brauksi? Tas stāvēs pie plača, brauks reklāmas braucienos un haltūrās. Vēlāk to var uzlabot vai nomainīt.</p>
    <div class="obmy">${STARTERS.map((s,i)=>{const st=carStats(s,[]);return`<button class="obmycar ${ONB.my===i?"on":""}" onclick="ONB.my=${i};ONB.dirty=true;renderOnboard()">
      <div class="row between"><span class="tag ${s.cost?"":"good"}">${s.tag}</span><b>${s.cost?"−"+eur(s.cost):"€0"}</b></div>${carSvg({...s,faults:[],insp:{}},140)}<b>${s.make} ${s.model}</b><span class="sub2">${s.year}</span>
      <div class="obst"><span>⭐ ${st.sts}</span><span>🔧 ${st.rel}</span><span>📦 ${st.pra}</span><span>⛽ ${eur(st.cost)}/d</span></div></button>`}).join("")}</div>
    <div class="binfo" style="margin-top:8px">${sel.make} ${sel.model}: ${sel.d}${MYTRAIT[sel.make]?` <b>✨ ${MYTRAIT[sel.make].n}</b>`:""}</div>
    <div class="sub2" style="margin-top:4px">⭐ statuss · 🔧 uzticamība · 📦 praktiskums · ⛽ izmaksas dienā</div>
    <div class="row" style="margin-top:12px">${back(2)}<button class="btn pri" style="flex:1" onclick="obNext()">Braukšu ar ${sel.make} →</button></div>`}
  if(ONB.step===4){if(!ONB.cars){ONB.cars=[];for(let k=0;k<80&&ONB.cars.length<3;k++){const c=genCar(now(),true);if(!c.auction&&c.ask<=1500-STARTERS[ONB.my].cost-150&&!ONB.cars.some(x=>x.model===c.model))ONB.cars.push(c)}}
    const money=S.money-STARTERS[ONB.my].cost;
    body=`<h2>Pirmais auto pārdošanai</h2><p class="sub2">Tev paliek ${eur(money)}. Izvēlies pirmo auto, ko nopirkt, sakopt un pārdot dārgāk. To atvedīs uz <b>${esc(ONB.lot)}</b>.</p>
    <div class="obcars">${ONB.cars.map((c,i)=>`<button class="obcar" onclick="obFinish(${i})">${carSvg(c,150)}<b>${c.make} ${c.model}</b><span class="sub2">${c.eng?c.eng+" · ":""}${c.year} · ${c.km.toLocaleString("lv-LV")} km</span><span class="pr">${eur(c.ask)}</span></button>`).join("")}</div>
    <div class="row" style="margin-top:12px">${back(3)}</div>`}
  el.innerHTML=`<div class="onb-in"><div class="onb-logo"><svg class="mk" aria-hidden="true"><use href="#apMark"/></svg><span>A-<b>PLACIS</b></span></div><div class="onb-tag">lietotu auto tirgotāja spēle</div>
    <div class="onb-card"><div class="obdots">${dots}<span>${ONB.step}/${ONB_N}</span></div>${body}</div></div>`;
  setTimeout(()=>{const i=el.querySelector("input");if(i)i.focus()},50)}
function obNext(){
  if(ONB.step===1){const n=ONB.nick.trim();if(n.length<3){ONB.err="Vārdam vajag vismaz 3 burtus.";ONB.dirty=true;renderOnboard();return}ONB.nick=n;ONB.err="";ONB.step=2}
  else if(ONB.step===2){const l=ONB.lot.trim().replace(/\s+/g," ");if(l.length<3){ONB.err="Nosaukumam vajag vismaz 3 burtus.";ONB.dirty=true;renderOnboard();return}ONB.lot=l;ONB.err="";ONB.step=3}
  else if(ONB.step===3){ONB.cars=null;ONB.step=4}
  snd("click");renderOnboard()}
function obFinish(i){const c=ONB.cars[i],st=STARTERS[ONB.my];
  S.player=ONB.nick;S.lotName=ONB.lot;S.city=ONB.city;S.tab="home";if(S.city==="Rīga"){S.apk=ONB.apk||"Purvciems";S.apkSet=1}
  for(const m of S.market)if(!m.eu)m.loc=rollLoc();c.loc=S.city==="Rīga"?{c:"Rīga",a:pick(APKN)}:{c:S.city};setTimeout(()=>{try{refTick()}catch(e){}},1500);
  S.my=obStarter(ONB.my);if(st.cost)S.money-=st.cost;
  log(`🪧 ${S.player} atvēra placi „${S.lotName}” (${S.city}) un brauc ar ${st.make} ${st.model}.`);
  S.market.push(c);ONB={step:1,nick:"",lot:"",city:"Rīga",cars:null,my:0,err:""};
  const el=document.getElementById("onb");if(el)el.remove();
  buy(c.id,c.ask);S.tut=Math.max(S.tut,3);S.nextMsg=now()+60000;if(typeof FB!=="undefined"&&FB.on){FB.dirty=true;cloudPush(true)}render();confetti()}

/* ---------------- TELEFONS: ZVANI UN ZIŅAS ---------------- */
const MSGS={
  mom:{w:3,ok:()=>true,mk:()=>({av:"👩‍🦳",name:"Mamma",tx:pick(["Dēliņ, vai tu šodien esi ēdis?","Tētis saka, lai neaizmirsti nomainīt eļļu savam auto!","Kad brauksi ciemos? Esmu sacepusi pankūkas."]),acts:[["❤️ Atbildēt","ok"],["Vēlāk","no"]]}),
    act:(m,k)=>{if(k==="ok"){S.energy=Math.min(maxE(),S.energy+3);toast("❤️ Mamma lepojas ar tevi. +3 ⚡","good")}}},
  seller:{w:4,ok:()=>true,mk:()=>{const c=genCar(now());return{av:"🧔",name:pick(SELLERS),tx:`Labdien! Pārdodu ${c.make} ${c.model} (${c.year}). Bez sludinājuma, ātri, lēti. Gribi apskatīt?`,car:c,acts:[["🔍 Apskatīt","ok"],["Nē","no"]]}},
    act:(m,k)=>{if(k!=="ok")return;const c=m.car;c.ask=r10(c.ask*.82);c.hot=true;c.exp=now()+5*60000;c.claim="Pārdodu tikai tev, bez sludinājuma.";S.market.unshift(c);toast(`🔥 ${c.make} ${c.model} tirgū par ${eur(c.ask)}. Tikai 5 min!`,"good");S.tab="market";openCar(c.id)}},
  mech:{w:3,ok:()=>!(S.repDisc>now()),mk:()=>({av:"🔧",name:"Mehāniķis Andris",tx:"Klau, man šodien tukšs serviss. Nākamo remontu taisīšu ar −30% atlaidi!",acts:[["👍 Norunāts","ok"],["Nevajag","no"]]}),
    act:(m,k)=>{if(k==="ok"){S.repDisc=now()+DAY_MS;toast("🔧 Nākamais remonts būs par 30% lētāks.","good")}}},
  scam:{w:3,ok:()=>true,mk:()=>{const a=ri(3,9)*10;return{av:"🕵️",name:pick(["Nezināms numurs","+371 2***","„Ceļu policija”"]),amount:a,tx:pick([`Jūsu auto ir fiksēts ātruma pārkāpums. Samaksājiet ${eur(a)} uz kontu 24 stundu laikā!`,`Jūsu sūtījums aizturēts muitā. Muitas nodoklis ${eur(a)}, maksājiet tagad.`,`Banka: jūsu konts bloķēts. Apstiprināšanai pārskaitiet ${eur(a)}.`]),acts:[["💸 Samaksāt","pay"],["🚫 Bloķēt","ok"]]}},
    act:(m,k)=>{if(k==="pay"){spend(m.amount);log(`🕵️ Krāpnieki izkrāpa ${eur(m.amount)}.`,"neg");toast(`🕵️ Tas bija krāpnieks! −${eur(m.amount)}`,"bad");snd("bad")}else{addXp(5);toast("🚫 Pareizi! Tas bija krāpnieks. +5 XP","good")}}},
  journo:{w:2,ok:()=>S.stats.sold>=2,mk:()=>({av:"🎤",name:"Žurnāliste Laura",tx:`Taisu sižetu par lietotu auto tirgotājiem. Varu atbraukt uz „${lotName()}”?`,acts:[["🎤 Jā, nāc","ok"],["Nē, paldies","no"]]}),
    act:(m,k)=>{if(k!=="ok")return;const rt=rating()||3;
      if(S.heat>=40||rt<3)runEvent({type:"scandal",who:"Žurnāliste Laura",car:"tavs placis",lied:false});
      else if(rt>=4.2)runEvent({type:"viral",who:"Žurnāliste Laura",car:""});
      else{addXp(10);toast("🎤 Sižets iznāca neitrāls. Vismaz tevi pamanīja. +10 XP")}}},
  cop:{w:5,ok:()=>S.heat>=30,mk:()=>({av:"👮",name:"Iecirkņa inspektors",tx:"Labdien. Esam saņēmuši vairākus ziņojumus par jūsu placi. Iesaku sakārtot lietas.",acts:[[`🤝 Ziedot labdarībai ${eur(100*(S.tier+1))}`,"pay"],["Ignorēt","no"]]}),
    act:(m,k)=>{if(k==="pay"){spend(100*(S.tier+1));S.heat=Math.max(0,S.heat-15);toast("🤝 Bērnu namam ziedots. Policijas uzmanība −15.","good")}else addHeat(5,"ignorēts inspektors")}},
  neighbor:{w:2,ok:()=>busy()>0||S.builds.length>=2,mk:()=>({av:"👴",name:"Kaimiņš Pēteris",tx:"Jūsu kompresors dūc jau no rīta! Es zvanīšu policijai!",acts:[["☕ Uzcienāt (€10)","pay"],["Ignorēt","no"]]}),
    act:(m,k)=>{if(k==="pay"){spend(10);S.heat=Math.max(0,S.heat-3);toast("☕ Kaimiņš nomierinājās. Pat pastāstīja par savu Moskviču.","good")}else addHeat(3,"sūdzīgs kaimiņš")}},
  spam:{w:3,ok:()=>true,mk:()=>({av:"🎰",name:"SMS",tx:pick(["APSVEICAM! Jūs laimējāt iPhone! Spiediet saiti 👉 bit.ly/***","Kredīts 5 minūtēs bez pārbaudēm! 999% gadā.","Pēdējā iespēja: tirgus mašīnas ar -90%!!!"]),acts:[["🗑️ Dzēst","ok"],["Atvērt saiti","pay"]]}),
    act:(m,k)=>{if(k==="pay"){spend(20);toast("📵 Telefonā vīruss. Remonts −€20.","bad")}else addXp(1)}},
  scrap:{w:2,ok:()=>S.stats.trash>=5,mk:()=>({av:"🛻",name:"Metāllūžņu Jānis",tx:"Dzirdēju, ka tev sakrājušās vecas riepas un dzelži. Paņemšu un samaksāšu!",acts:[["🔩 Atdot","ok"],["Nē","no"]]}),
    act:(m,k)=>{if(k==="ok"){const v=ri(15,45);gain(v);toast(`🔩 Jānis aizveda lūžņus: +${eur(v)}`,"good")}}},
  bank:{w:1,ok:()=>!S.loan&&S.money<500,mk:()=>({av:"🏦",name:"Banka",tx:`Redzam, ka jums trūkst naudas. Piedāvājam ${eur(300+S.level*150)} uzreiz (jāatdod 120%).`,acts:[["Paņemt","ok"],["Nē","no"]]}),
    act:(m,k)=>{if(k==="ok")takeLoan()}},
  rival:{w:3,ok:()=>S.owned.some(c=>!c.arrive&&!c.job),mk:()=>{const c=pick(S.owned.filter(c=>!c.arrive&&!c.job)),r=pick(RIVALS),v=r10(value(c,"true")*rnd(.85,1));
      return{av:"🤑",name:`${r[0]}`,cid:c.id,amount:v,tx:`Ei, kolēģi! Paņemšu tavu ${c.make} ${c.model} uzreiz par ${eur(v)}, kā ir. Nauda tūlīt.`,acts:[[`🤝 Pārdot ${eur(v)}`,"ok"],["Nē","no"]]}},
    act:(m,k)=>{const c=find(m.cid);if(k!=="ok"||!c)return;sell(c,m.amount,{name:m.name,av:"🤑",type:"Perekupis"},[],true)}},
  // ===== Ielas notikumi =====
  hail:{w:2,ok:()=>S.tier<5&&season().k!=="winter"&&S.owned.filter(c=>!c.arrive).length>=1,mk:()=>{const n=S.owned.filter(c=>!c.arrive).length;
      return{av:"🌩️",name:"Sinoptiķi",cost:15*n,tx:`Pēc brīža gaidāma krusa kā valrieksti! Tavi ${n} auto stāv zem klajas debess.`,acts:[[`🧥 Apsegt (${eur(15*n)}, ⚡2)`,"pay"],["Riskēt","no"]]}},
    act:(m,k)=>{if(k==="pay"){if(S.money<m.cost){toast("Nepietiek naudas. Krusa sit!","bad");return hailHit()}if(!useE(2))return hailHit();spend(m.cost);toast("🧥 Auto apsegti. Krusa nodārdēja, visi veseli.","good");return}hailHit()},exp:()=>hailHit()},
  carrier:{w:2,ok:()=>S.level>=3&&carrierCars().length>=2,mk:()=>{const L=carrierCars().slice(0,3).map(c=>[c.id,r10(value(c,"true")*rnd(.82,.9))]),sum=L.reduce((s,x)=>s+x[1],0);
      return{av:"🚛",name:"Uzpircējs ar autovedēju",deal:L,tx:`Braucu garām ar tukšu autovedēju. Paņemu ${L.length} tavus auto (${L.map(([id])=>{const c=find(id);return c?c.make+" "+c.model:""}).join(", ")}) kā ir, kopā ${eur(sum)}. Nauda uzreiz.`,acts:[[`🤝 Pārdot visus ${eur(sum)}`,"ok"],["Nē","no"]]}},
    act:(m,k)=>{if(k!=="ok")return;let n=0;for(const[id,v]of m.deal){const c=S.owned.find(x=>x.id===id);if(c&&!c.job&&!c.arrive){sell(c,v,{name:"Uzpircējs",av:"🚛",type:"Uzpircējs"},[],true);n++}}if(n)toast(`🚛 Autovedējs aizbrauca ar ${n} auto. Vieta plačā brīva!`,"good")}},
  vid:{w:2,ok:()=>S.stats.sold>=8&&!(S.vidDay>=S.day-6),mk:()=>{S.vidDay=S.day;return{av:"🏛️",name:"VID",tx:"Labdien! Kāpēc jums tik daudz auto pārreģistrāciju? Lūdzam iesniegt paskaidrojumu par saimniecisko darbību.",acts:[["📑 Iesniegt (grāmatvede €60, ⚡2)","pay"],["Ignorēt","no"]]}},
    act:(m,k)=>{if(k==="pay"&&S.money>=60&&useE(2)){spend(60);S.heat=Math.max(0,S.heat-5);addXp(5);toast("📑 Paskaidrojums iesniegts. VID apmierināts. Aizdomas −5.","good")}else vidFine()},exp:()=>vidFine()},
  widow:{w:2,ok:()=>S.owned.length<slotsMax()&&!S.market.some(c=>c.widow),mk:()=>{const c=genCar(now(),true);c.auction=false;delete c.bid;c.eu=undefined;c.orig="lv";c.widow=true;
      c.loc=S.city==="Rīga"?{c:"Rīga",a:myApk()}:{c:S.city||"Rīga"};const nm=pick(["Velta","Ausma","Skaidrīte","Dzidra","Biruta","Zenta"]);c.seller="Kaimiņiene "+nm;c.claim="Vīrs vairs nebrauc. Lai aiziet labās rokās.";
      c.ask=r10(value(c,"true")*rnd(.52,.64));c.min=r10(c.ask*.92);c.hot=true;c.clean=ri(60,85);c.exp=now()+6*60000;S.market.push(c);
      return{av:"👵",name:"Kaimiņiene "+nm,cid:c.id,tx:`Dēliņ, vīrs vairs nebrauc, pārdodu viņa ${c.make} ${c.model}. Gribu tikai ${eur(c.ask)}, galvenais, lai labās rokās.`,acts:[["👀 Apskatīt","ok"],["Nē, paldies","no"]]}},
    act:(m,k)=>{const c=S.market.find(x=>x.id===m.cid);if(!c)return toast("Kāds jau paspēja nopirkt.","bad");if(k==="ok"){S.tab="market";render();openCar(c.id)}else S.market=S.market.filter(x=>x.id!==c.id)}},
};
function carrierCars(){return S.owned.filter(c=>!c.arrive&&!c.job&&!c.listed).sort((a,b)=>value(a,"true")-value(b,"true"))}
function hailHit(){const L=S.owned.filter(c=>!c.arrive);let n=0;
  for(const c of L)if(Math.random()<.5&&!c.faults.some(f=>f.key==="dent"&&!f.fix)){c.faults.push({key:"dent",known:true,fix:null,disclosed:false,scrap:Math.random()<.6});n++}
  log(n?`🌨️ Krusa sasita ${n} auto.`:"🌨️ Krusa pagāja garām.",n?"neg":"");if(!SILENT){snd(n?"bad":"coin");toast(n?`🌨️ Krusa kā valrieksti! ${n} auto ar iespiedumiem.`:"🍀 Krusa aizgāja garām. Paveicās!",n?"bad":"good")}}
function vidFine(){const f=Math.max(100,Math.round(Math.max(0,S.week.profit)*.08));S.money-=f;S.stats.fines++;addHeat(8,"VID pārbaude");
  log(`🏛️ VID sods par neatbildētu pieprasījumu: −${eur(f)}.`,"neg");if(!SILENT){snd("bad");toast(`🏛️ VID uzlika sodu: −${eur(f)}. Aizdomas +8.`,"bad")}}
function spawnMsg(t){const pool=Object.entries(MSGS).filter(([k,M])=>M.ok());if(!pool.length)return false;
  let tot=pool.reduce((s,[,M])=>s+M.w,0),r=Math.random()*tot,k=pool[0][0];for(const[kk,M]of pool){r-=M.w;if(r<=0){k=kk;break}}
  const m={id:id(),k,at:t,until:t+rnd(3,6)*60000,...MSGS[k].mk()};S.inbox.unshift(m);
  snd("phone");toast(`${m.av} <b>${m.name}</b>: ${m.tx.length>60?m.tx.slice(0,58)+"…":m.tx}`);return true}
function inboxAct(mid,k){const m=S.inbox.find(x=>x.id===mid);if(!m)return;S.inbox=S.inbox.filter(x=>x.id!==mid);snd("click");MSGS[m.k].act(m,k);render()}
function inboxHtml(){if(!S.inbox.length)return"";
  return `<div class="sub2" style="margin:6px 0">📨 Zvani un ziņas</div>`+S.inbox.map(m=>`<div class="msg inb ${m.k}"><div class="av">${m.av}</div><div class="bubble">
    <div class="who">${esc(m.name)} <span class="sub2">· ⏳ ${cd(m.until)}</span></div><div style="margin:4px 0">${m.tx}</div>
    <div class="row">${m.acts.map(([l,k],i)=>`<button class="btn sm ${i===0?(m.k==="scam"||m.k==="spam"?"warn":"ok"):"ghost"}" onclick="inboxAct('${m.id}','${k}')">${l}</button>`).join("")}</div></div></div>`).join("")+`<div class="sub2" style="margin:10px 0 6px">🚗 Pircēji</div>`}

/* ---------------- TRIKI (negodīgi) ---------------- */
const TRICKS={
  odo:{ic:"🔢",name:"Notīt nobraukumu",cost:40,e:2,desc:"−40…60% km. Pircēji maksās ~12% vairāk.",ok:c=>!c.rolled},
  cel:{ic:"💻",name:"Nodzēst kļūdas",cost:15,e:1,faults:["cel","gearbox"],desc:"Lampiņa nodziest uz pāris nedēļām."},
  oil:{ic:"🛢️",name:"Ieliet biezo eļļu",cost:20,e:1,faults:["smoke","leak"],desc:"Motors uz brīdi nedūmo un netek."},
  paint:{ic:"🎨",name:"Aizkrāsot ar baloniņu",cost:25,e:2,faults:["rust","frame","scratch","dent"],desc:"No tālienes izskatās labi."},
  grease:{ic:"🧴",name:"Iesmērēt un pievilkt",cost:20,e:1,faults:["susp","brakes","clutch"],desc:"Izbraucienā neklab un neslīd. Kādu laiku."},
};
function trickOk(c,k){const T=TRICKS[k];if(T.ok)return T.ok(c);return c.faults.some(fa=>T.faults.includes(fa.key)&&fa.known&&!fa.fix&&!fa.masked)}
function doTrick(cid,k){const c=find(cid),T=TRICKS[k];if(!c||c.job||c.arrive||!trickOk(c,k))return;
  if(S.money<T.cost){toast("💸 Nepietiek naudas.","bad");return}if(!useE(T.e))return;
  spend(T.cost);c.inv+=T.cost;S.stats.tricks=(S.stats.tricks||0)+1;
  if(k==="odo"){const old=c.km;c.km=Math.round(c.km*rnd(.4,.6)/1000)*1000;c.rolled=true;c.boost=(c.boost||0)+.12;
    let fa=c.faults.find(x=>x.key==="odo");if(!fa){fa={key:"odo",known:true,fix:null,disclosed:false,scrap:false};c.faults.push(fa)}fa.known=true;fa.masked=true;
    log(`🔢 ${c.make} ${c.model}: nobraukums ${old.toLocaleString("lv-LV")} → ${c.km.toLocaleString("lv-LV")} km.`,"neg");toast(`🔢 Spidometrs rāda ${c.km.toLocaleString("lv-LV")} km. Cerams, neviens nepārbaudīs…`)}
  else{c.faults.forEach(fa=>{if(T.faults.includes(fa.key)&&fa.known&&!fa.fix)fa.masked=true});toast(`${T.ic} ${T.name}: izdarīts. Pircēji to pamanīs retāk.`)}
  if(Math.random()<.25)addHeat(3,"kaimiņš redzēja");
  snd("pop");refresh(cid)}
function tricksHtml(c){const any=Object.keys(TRICKS).some(k=>trickOk(c,k));
  return `<div class="step tricks"><h4><span class="n" style="color:var(--bad)">5</span>Klusie darbiņi <span class="sub2" style="margin-left:6px">ātra nauda, bet var pieķert</span></h4>
    <div class="sub2">Pircējs triku pamana retāk, bet pārdodot aug 🚨 policijas uzmanība un sūdzību risks. Mehāniķis tik un tā var atrast.</div>
    <div class="opts">${Object.entries(TRICKS).map(([k,T])=>{const ok=trickOk(c,k);
      return `<button class="opt trick" ${ok&&!c.job?"":"disabled"} onclick="doTrick('${c.id}','${k}')"><div class="a">${T.ic} ${T.name} · ${eur(T.cost)} · ⚡${T.e}</div><div class="b">${ok?T.desc:k==="odo"?"Jau notīts.":"Nav ko slēpt."}</div></button>`}).join("")}</div>
    ${any?"":`<div class="sub2" style="margin-top:6px">Vairāk nav ko slēpt, vai arī vainas vēl nav atrastas.</div>`}</div>`}

/* ---------------- ATSAUKSMES UN PLAČA REITINGS ---------------- */
function unansweredBad(){return S.reviews.slice(0,10).filter(r=>r.s<=2&&!r.rep).length}
function repMult(){const rt=rating(),t=now();let m=rt===null?1:1+(rt-3.5)*.13;
  m-=unansweredBad()*.03;m+=((S.rep??50)-50)/400;if(S.buzz>t)m*=S.buzzM;return clamp(m,.45,1.45)}
function lotScore(){const rt=rating(),safe=(has("lamp")?50:0)+(has("dog")?50:0);
  const parts=[[30,rt===null?.5:(rt-1)/4],[15,(S.rep??50)/100],[15,Math.min(1,(attract()-1)/.4)],[15,lotClean()/100],[10,safe/100],[15,1-S.heat/100]];
  return Math.round(parts.reduce((s,[w,v])=>s+w*clamp(v,0,1),0))}
function lotTitle(n){return n>=85?"Leģenda":n>=70?"Uzticams tirgotājs":n>=50?"Pazīstams placis":n>=30?"Iesācējs":"Aizdomīgs bodis"}
function replyRev(rid,k){const r=S.reviews.find(x=>x.id===rid);if(!r||r.rep)return;const t=now();
  if(k==="thx"){r.rep="thx";S.rep=clamp((S.rep??50)+1,0,100);addXp(1);toast("🙏 Pateicies. Cilvēkiem patīk, ka atbildi.","good")}
  else if(k==="sorry"){const cost=40*(S.tier+1);if(S.money<cost){toast("💸 Nepietiek naudas kompensācijai.","bad");return}spend(cost);r.rep="sorry";S.rep=clamp((S.rep??50)+4,0,100);toast(`🤝 Atvainojies un kompensēji ${eur(cost)}. Reputācija +4.`,"good")}
  else if(k==="snap"){r.rep="snap";if(Math.random()<.45){S.buzz=t+10*60000;S.buzzM=1.15;S.rep=clamp((S.rep??50)+2,0,100);toast("😎 Tava asā atbilde aizgāja viral! +15% zvanu 10 min.","good");snd("lvl")}
    else{S.buzz=t+10*60000;S.buzzM=.85;S.rep=clamp((S.rep??50)-6,0,100);toast("😬 Cilvēkiem nepatika tava atbilde. −15% zvanu 10 min, reputācija −6.","bad");snd("bad")}}
  render()}
const REPLY_TX={thx:"🙏 Tu pateicies",sorry:"🤝 Tu atvainojies un kompensēji",snap:"😤 Tu atbildēji asi"};
function reviewsPanel(){const rt=rating(),n=S.reviews.length,mult=repMult(),pc=Math.round((mult-1)*100),sc=lotScore();
  const dist=[5,4,3,2,1].map(st=>{const k=S.reviews.filter(r=>r.s===st).length;return`<div class="rbar"><span>${st}</span><div><i style="width:${n?k/n*100:0}%"></i></div><span>${k}</span></div>`}).join("");
  const last10=S.reviews.slice(0,10),avg10=last10.length?(last10.reduce((s,r)=>s+r.s,0)/last10.length).toFixed(1):"–";
  const F={all:["Visas",()=>true],open:["Bez atbildes",r=>!r.rep],bad:["1–2 ★",r=>r.s<=2],mid:["3 ★",r=>r.s===3],good:["4–5 ★",r=>r.s>=4]};
  const f=F[S.revF]||F.all,list=S.reviews.filter(f[1]).slice(0,12);
  return `<div class="panel" id="revPanel"><div class="row between"><h3>⭐ Vērtējums un atsauksmes</h3><span class="tag ${sc>=50?"good":"bad"}">🏁 Plača reitings ${sc}/100 · ${lotTitle(sc)}</span></div>
  <div class="revtop"><div class="big1">${rt===null?"–":rt.toFixed(1)}<div class="sub2">${"★".repeat(Math.round(rt||0))}${"☆".repeat(5-Math.round(rt||0))}<br>${n} atsauksmes</div></div><div class="dist">${dist}</div></div>
  <div style="margin-top:6px"><b class="${pc>=0?"pos":"neg"}">Pircēji zvana ${pc>=0?"+":""}${pc}%</b> <span class="sub2">· pēdējās 10: ${avg10} ★${unansweredBad()?` · ${unansweredBad()} sliktas bez atbildes (−${unansweredBad()*3}%)`:""}${S.buzz>now()?` · ${S.buzzM>1?"😎 viral":"😬 atbaidīti"} ${cd(S.buzz)}`:""}</span></div>
  <div class="sub2">Atbildi uz atsauksmēm: sliktas bez atbildes atbaida pircējus. Reputācija ${Math.round(S.rep??50)}/100.</div>
  <div class="chips" style="margin-top:10px">${Object.entries(F).map(([k,[l,fn]])=>`<button class="${(S.revF||"all")===k?"on":""}" onclick="S.revF='${k}';render()">${l} <span class="sub2">${S.reviews.filter(fn).length}</span></button>`).join("")}</div>
  ${list.map(r=>`<div class="revc"><div><span class="stars">${"★".repeat(r.s)}${"☆".repeat(5-r.s)}</span> <b>${r.av||""} ${esc(r.n)}</b>${r.car?` <span class="sub2">· ${r.car}</span>`:""}</div>
    <div class="rt">„${r.t}”</div>
    ${r.rep?`<div class="sub2 rr">${REPLY_TX[r.rep]}</div>`:`<div class="ropts"><button onclick="replyRev('${r.id}','thx')"><b>🙏 Pateikties</b><span>+reputācija</span></button>
      ${r.s<=4?`<button onclick="replyRev('${r.id}','sorry')"><b>🤝 Atvainoties</b><span>${eur(40*(S.tier+1))} kompensācija, +reputācija</span></button>`:""}
      <button class="risk" onclick="replyRev('${r.id}','snap')"><b>😤 Atbildēt asi</b><span>viral (+15%) vai atbaidīs (−15%)</span></button></div>`}</div>`).join("")||`<div class="sub2" style="margin-top:8px">Nav atsauksmju šajā filtrā.</div>`}</div>`}

/* ---------------- REPUTĀCIJA ---------------- */
function addHeat(n,why){const was=S.heat;S.heat=clamp(S.heat+n,0,100);log(`🚨 Policijas uzmanība +${n} (${why}).`,"neg");
  if(!SILENT&&S.heat>=30&&!S.warned){S.warned=true;toast("🚨 Kaimiņi sāk čukstēt… Policija par tevi interesējas. Esi uzmanīgs!","bad")}}
function heatLvl(){return S.heat>=70?["🚨","Karsti!","var(--bad)"]:S.heat>=50?["🚓","Policija tuvumā","#ff8a5c"]:S.heat>=30?["👀","Kaimiņi čukst","var(--acc2)"]:["😇","Tīrs","var(--mint)"]}
function payClaim(cid){const cl=S.claims.find(x=>x.id===cid);if(!cl)return;spend(cl.amount);S.stats.refunds++;
  addReview(4,cl.who,cl.av);S.reviews[0].t="Bija problēma, bet pārdevējs samaksāja servisu. Cieņa.";S.heat=Math.max(0,S.heat-4);
  S.claims=S.claims.filter(x=>x.id!==cid);log(`🤝 Atmaksāji ${cl.who} ${eur(cl.amount)} par ${cl.fault}.`);toast("🤝 Samaksāts. Pircējs nomierinājās, atsauksme ★★★★.","good");render()}
function ignoreClaim(cid,timeout){const cl=S.claims.find(x=>x.id===cid);if(!cl)return;S.stats.ignored++;
  addReview(1,cl.who,cl.av);S.reviews[0].t=pick(["Neatbild uz zvaniem! Krāpnieks.","Pārdeva bojātu auto un pazuda.","Nekad vairs. Sūdzēšos PTAC!"]);
  addHeat(8,"ignorēta sūdzība");S.claims=S.claims.filter(x=>x.id!==cid);if(cl.trick)S.events.push({at:now()+rnd(2,5)*60000,type:"scandal",who:cl.who,car:cl.car,lied:true});
  if(Math.random()<.4)S.events.push({at:now()+rnd(3,8)*60000,type:"ptac",amount:Math.round(cl.amount*1.6+40),who:cl.who});
  log(`🙉 ${timeout?"Neatbildēji uz":"Ignorēji"} ${cl.who} sūdzību (${cl.fault}).`,"neg");
  if(!SILENT){toast(`🙉 ${cl.who} uzrakstīja ★ atsauksmi un iesniegs sūdzību.`,"bad");snd("bad");render()}}
function runEvent(ev){const t=now();
  if(ev.type==="scandal"){S.scandal=Math.max(S.scandal,t)+15*60000;for(let i=0;i<3;i++){addReview(1,pick(FOLLOWERS),"📱");S.reviews[0].t=pick(["Redzēju video. Šeit nepērc!","Kauns! Pārdod lūžņus.","Unsubscribe no šī plača 👎"])}
    if(ev.lied)addHeat(12,"skandāla video");log(`📉 ${ev.who} publicēja video „Mani apkrāpa ar ${ev.car}”. ${ri(18,90)}k skatījumu.`,"neg");
    if(!SILENT){snd("bad");dialog("📉 Skandāls internetā!",`Influenceris <b>${ev.who}</b> publicēja video <i>„Mani apkrāpa ar ${ev.car}!”</i><br>👁️ ${ri(18,90)} tūkst. skatījumu. Pircēji zvanīs <b class="neg">uz pusi retāk</b> 15 minūtes, un sekotāji raksta ★ atsauksmes.`,[{l:"Ak vai…",c:"warn"}])}}
  else if(ev.type==="viral"){S.viral=Math.max(S.viral,t)+12*60000;for(let i=0;i<2;i++){addReview(5,pick(FOLLOWERS),"📱");S.reviews[0].t=pick(["Redzēju video, pirkšu tikai te!","Godīgākais plačs Latvijā 🔥","Respekts par godīgumu!"])}
    log(`🔥 ${ev.who} video „Godīgākais tirgotājs” kļuva populārs!`,"pos");
    if(!SILENT){snd("lvl");confetti();toast(`🔥 ${ev.who} video kļuva populārs! 12 min zvanīs daudz biežāk.`,"good")}}
  else if(ev.type==="review"){addReview(ev.stars,ev.who,ev.av);const r=S.reviews[0];
    if(ev.stars>=4&&ev.clean>=90&&Math.random()<.5)r.t=pick(["Auto tīrs un smaržīgs, kā no salona!","Pat paklājiņi izmazgāti. Respekts!"]);
    r.car=ev.car;
    if(!SILENT){toast(`${ev.stars>=4?"⭐":"💢"} Jauna atsauksme: <b>${"★".repeat(ev.stars)}${"☆".repeat(5-ev.stars)}</b> ${esc(ev.who)}: „${r.t}”`,ev.stars>=4?"good":"bad");snd(ev.stars>=4?"coin":"bad")}}
  else if(ev.type==="ptac"){S.money-=ev.amount;S.stats.fines++;log(`⚖️ Patērētāju tiesību sods pēc ${ev.who} sūdzības: ${eur(ev.amount)}.`,"neg");
    if(!SILENT){snd("bad");toast(`⚖️ Patērētāju tiesību sods: −${eur(ev.amount)} (${ev.who} sūdzība)`,"bad")}}
}
function policeFine(){const hot=S.owned.filter(c=>c.faults.some(f=>f.fix==="hot"));
  const masked=S.owned.reduce((n,c)=>n+c.faults.filter(f=>f.masked&&!f.fix).length,0);
  return {hot,fine:Math.round((S.heat*7+hot.length*120+masked*60)*(1+S.tier*.5))}}
function policeArrive(){const t=now();S.police={at:t,until:t+120000,pending:true};S.stats.raids++;
  log("🚓 Policija ieradās pārbaudē!","neg");
  if(SILENT){policeResolve(false);return}
  snd("bad");policeDialog()}
function policeDialog(){if(!S.police||!S.police.pending)return;const {hot,fine}=policeFine(),law=300*(S.tier+1);
  dialog("🚓 Policija pie vārtiem!",`Saņemti ziņojumi par krāpšanos.${hot.length?` Atrastas <b>${hot.length}</b> mašīnas ar zagtām detaļām: tās tiks <b>konfiscētas</b> (vaina atkal vaļā).`:""}<br><br>Sods: <b class="neg">${eur(fine)}</b>. Vari sadarboties vai zvanīt advokātam (${eur(law)}): 50% sods uz pusi, 50% vēl lielāks.`,
    [{l:`Sadarboties (${eur(fine)})`,c:"warn",f:()=>policeResolve(false)},{l:`⚖️ Advokāts ${eur(law)}`,f:()=>policeResolve(true)}])}
function policeResolve(lawyer){if(!S.police||!S.police.pending)return;S.police.pending=false;
  let {hot,fine}=policeFine();
  if(lawyer){const law=300*(S.tier+1);S.money-=law;if(Math.random()<.5){fine=Math.round(fine*.5);if(!SILENT)toast("⚖️ Advokāts izcīnīja sodu uz pusi!","good")}else{fine=Math.round(fine*1.3);if(!SILENT)toast("⚖️ Advokāts tikai sabojāja tiesneša garastāvokli. Sods +30%.","bad")}}
  S.money-=fine;S.stats.fines++;
  hot.forEach(c=>c.faults.forEach(f=>{if(f.fix==="hot"){f.fix=null;f.known=true}}));
  S.heat=15;S.warned=false;S.scandal=Math.max(S.scandal,now())+5*60000;
  log(`🚓 Policijas sods ${eur(fine)}${hot.length?`, konfiscētas ${hot.length} zagtas detaļas`:""}.`,"neg");
  if(!SILENT)toast(`🚓 Samaksāts sods ${eur(fine)}. Uzmanība nokritās.`,"bad")}

/* ---------------- REĀLLAIKA CIKLS ---------------- */
function phase(t){return ((t-S.dayStart)%DAY_MS)/DAY_MS}
function hourOf(t){return (8+phase(t)*24)%24}
function nightF(t){const h=hourOf(t);if(h>=7&&h<18)return 0;if(h>=18&&h<21)return (h-18)/3;if(h>=21||h<5)return 1;return 1-(h-5)/2}
function tick(t){
  let ch=false;const dt=Math.max(0,t-S.last);
  // enerģija
  const mx=maxE();
  if(S.energy>=mx)S.eNext=t+eMs();
  else while(S.energy<mx&&t>=S.eNext){S.energy++;S.eNext+=eMs();ch=true}
  // izmaksas pa minūtēm
  S.money-=(TIERS[S.tier].rent+myDaily())*dt/DAY_MS;
  if(wxTick(t,dt))ch=true;if(winterTick(t))ch=true;if(luckTick(t))ch=true;
  for(const b of (S.shed||[]))if(!b.open&&!b.note&&t>=b.end){b.note=1;ch=true;if(!SILENT){snd("done");toast(`${b.ic} Konteiners atbraucis uz šķūni! Atver to.`,"good")}}
  // dienas maiņa
  while(t>=S.dayStart+DAY_MS){S.dayStart+=DAY_MS;newDay();ch=true}
  // nakts zagļi
  const h=hourOf(t);
  if(h>=1&&h<3&&S.theftNight!==S.day){S.theftNight=S.day;
    if(!has("lamp")&&!has("dog")&&S.owned.length&&Math.random()<.35){const c=pick(S.owned),k=Math.random()<.45?"cat":"mirror";if(!c.faults.some(f=>f.key===k&&!f.fix)){
      c.faults.push({key:k,known:true,fix:null,disclosed:false,scrap:true});log(k==="cat"?`🌙 Naktī ${c.make} ${c.model} nozāģēja katalizatoru.`:`🌙 Naktī no ${c.make} ${c.model} nozaga spoguli.`,"neg");
      if(!SILENT)toast(k==="cat"?`🌙 Naktī ${c.make} ${c.model} nozāģēja katalizatoru! Prožektors vai suns palīdzētu.`:"🌙 Naktī zagļi nozaga spoguli! Prožektors vai suns palīdzētu.","bad");ch=true}}}
  // tirgus
  const mb=S.market.length;
  for(const c of S.market.filter(c=>c.auction&&!c.oa&&c.oa!==0&&c.exp<=t)){ // izsoles beigas
    if(c.lastBy==="tu"){if(buy(c.id,c.bid,true)){S.stats.auctions++;checkAch();if(!SILENT){toast(`🔨 Uzvarēji izsolē! ${c.make} ${c.model} par ${eur(c.bid)}`,"good");confetti()}}
      else{S.money-=50;log("Izsolē uzvarēji, bet nevarēji samaksāt: sods €50.","neg");if(!SILENT)toast("🔨 Uzvarēji, bet nav naudas vai vietas. Sods €50.","bad")}}
  }
  S.market=S.market.filter(c=>c.exp>t);if(S.market.length!==mb)ch=true;
  for(const c of S.market)if(c.auction&&c.lastBy==="tu"&&c.npcAt&&t>=c.npcAt){
    if(c.npcMax>=c.bid+c.step){c.bid+=c.step;c.lastBy=pick(SELLERS);c.npcAt=0;if(c.exp-t<15000)c.exp=t+15000;if(!SILENT)snd("bad");ch=true}else c.npcAt=0}
  if(t>=S.nextSpawn){S.nextSpawn=t+rnd(30,70)*1000;
    if(S.market.length<6+S.tier*2){const c=genCar(t);S.market.push(c);ch=true;if(!SILENT&&c.rar){snd("coin");toast(`${RARITY[c.rar].ic} ${RARITY[c.rar].n} retums tirgū: ${c.make} ${c.model}! Pazudīs ātri.`,"good")}else if(!SILENT&&c.hot)toast(`🔥 Tirgū izdevīgs ${c.make} ${c.model} par ${eur(c.ask)}!`)}}
  // atkritumi
  if(t>=S.nextTrash){S.nextTrash=t+rnd(50,110)*1000;if(S.trash.length<7){S.trash.push(mkTrash());ch=true}if(TL("lot").auto&&S.trash.length>=3){const sv=SILENT;SILENT=true;[...S.trash].forEach(x=>collectTrash(x.id));SILENT=sv}}
  // piegādes un darbi
  for(const c of S.owned){
    if(c.arrive&&t>=c.arrive){c.arrive=0;c.arrivedAt=t;ch=true;emit("arrive");
      if(!SILENT){snd("done");toast(c.tow?`🛻 Evakuators nolaida ${c.make} ${c.model} tavā plačā!`:`🚗 ${c.seller||"Pārdevējs"} atdzina ${c.make} ${c.model} un atdeva atslēgas!`,"good")}
      if(Math.random()<.35){const tr=pick(TRUNK),isNew=!S.album.includes(tr[1]);if(isNew)S.album.push(tr[1]);gain(tr[2]);
        if(!SILENT)toast(`🧳 Bagāžniekā: ${tr[0]} ${tr[1]}${isNew?" (jauns kolekcijā!)":""} +${eur(tr[2])}`,"good");checkAch()}}
    if(c.job&&t>=c.job.end){finishJob(c);ch=true}
    if(c.taAt&&t>=c.taAt){taResult(c);ch=true}
  }
  // pircēji
  const dtMin=dt/60000;
  for(const c of S.owned.filter(c=>c.listed&&!c.arrive)){
    const lam=callsPerMin(c,c.price,c.honest);
    if(Math.random()<1-Math.exp(-lam*dtMin)&&S.offers.filter(o=>o.cid===c.id).length<4){
      const B=pickBuyer(),r=c.price/value(c,"buyer");
      const rtv=rating(),rm=rtv===null?1:.93+(rtv-1)/4*.14;
      const amt=r10(c.price*rnd(B.pay[0],B.pay[1])*(nightF(t)>.5?.96:1)*rm*Math.min(1.04,adsPay(adsOf(c)))*(r>1?rnd(.85,.97):1)*myPay(c)*CFG.pay*egPay(c));
      const o={id:id(),cid:c.id,av:B.av,type:B.type,name:pick(BUYER_NAMES),amount:Math.min(amt,c.price),max:Math.min(c.price,amt*rnd(1,1.1)),until:t+rnd(4,8)*60000*TL("phone").wait,countered:false};
      twRoll(o,c);S.offers.push(o);S.stats.calls++;ch=true;
      if(c.auto&&o.amount>=c.auto){invite(o.id,true)}
      else if(!SILENT){snd("phone");toast(`📱 ${o.av} ${o.name}: piedāvā ${eur(o.amount)} par ${c.make}`)}
      else if(AWAY)AWAY.calls++;
    }
    if(Math.random()<1-Math.exp(-.04*dtMin)){const B=pick(BUYERS);S.offers.push({id:id(),cid:c.id,av:B.av,type:B.type,name:pick(BUYER_NAMES),amount:0,note:pick(SILLY),until:t+180000});ch=true}
  }
  if(buyerTick(t))ch=true;if(myJobDone(t))ch=true;if(evTick(t))ch=true;
  const ob=S.offers.length;S.offers=S.offers.filter(o=>o.until>t&&find(o.cid));if(ob!==S.offers.length)ch=true;
  for(const m of S.inbox)if(m.until<=t&&MSGS[m.k]&&MSGS[m.k].exp){try{MSGS[m.k].exp(m)}catch(e){}}
  const ib=S.inbox.length;S.inbox=S.inbox.filter(m=>m.until>t);if(ib!==S.inbox.length)ch=true;
  if(!SILENT&&S.player&&t>=(S.nextMsg||0)){S.nextMsg=t+rnd(80,190)*1000;if(S.inbox.length<4&&spawnMsg(t))ch=true}
  // sūdzības
  for(const cp of S.complaints.filter(x=>x.at<=t)){
    if(SILENT){S.money-=cp.amount;S.stats.refunds++;addReview(3,cp.who,cp.av);log(`😡 ${cp.who} sūdzējās par ${cp.car}: ${cp.fault}. Kamēr biji prom, atmaksāji ${eur(cp.amount)}.`,"neg")}
    else{S.claims.push({...cp,id:id(),deadline:t+180000});toast(`😡 ${cp.av} ${cp.who} sūdzas: ${cp.fault}. Atbildi telefonā!`,"bad");snd("phone")}ch=true}
  S.complaints=S.complaints.filter(x=>x.at>t);
  for(const cl of S.claims.filter(x=>x.deadline<=t)){ignoreClaim(cl.id,true);ch=true}
  for(const ev of S.events.filter(x=>x.at<=t)){runEvent(ev);ch=true}
  S.events=S.events.filter(x=>x.at>t);
  // policijas uzmanība pamazām aprimst
  S.heat=Math.max(0,S.heat-dt/150000);
  if(S.heat<30)S.warned=false;
  if(S.police&&S.police.until<=t){if(S.police.pending)policeResolve(false);S.police=null;ch=true}
  if(!S.police&&S.heat>=50&&Math.random()<1-Math.exp(-((S.heat-40)/60)*dt/60000)){policeArrive();ch=true}
  // kredīts
  if(S.loan&&t>S.loan.due){S.loan.late=(S.loan.late||0)+1;
    const cars=S.owned.filter(c=>!c.arrive&&!c.job).sort((a,b)=>value(b,"true")-value(a,"true"));
    if(S.loan.late>=2&&cars.length){const c=cars[0],v=Math.round(value(c,"true")*.7);S.owned=S.owned.filter(x=>x.id!==c.id);S.offers=S.offers.filter(o=>o.cid!==c.id);
      S.loan.owe=Math.max(0,S.loan.owe-v);log(`🚛 Piedzinēji aizveda ${c.make} ${c.model} par parādu (ieskaitīja ${eur(v)}).`,"neg");if(!SILENT){toast(`🚛 Piedzinēji aizveda ${c.make} ${c.model}! Parādā ieskaitīja tikai ${eur(v)}.`,"bad");snd("bad")}
      if(S.loan.owe<=0)S.loan=null;else S.loan.due=t+DAY_MS}
    else{S.loan.owe=Math.round(S.loan.owe*1.1);S.loan.due=t+DAY_MS;log("💳 Kredīts nokavēts: +10%. Nākamreiz piedzinēji aizvedīs auto!","neg");if(!SILENT)toast("💳 Kredīts nokavēts! Parāds +10%. Nākamreiz aizvedīs auto!","bad")}ch=true}
  if(egTick(t,dt))ch=true;
  S.last=t;
  return ch;
}
function newDay(){myMorning();const nk=1+pk("smith");S.keys=(S.keys||0)+nk;if(!SILENT)setTimeout(()=>toast(`🔑 Cimdu nodalījumā atradi atslēg${nk>1?"as":"u"}! +${nk} 🔑`,"good"),400);
  S.day++;rollDaily();rollPulse();
  {const idle=S.owned.filter(c=>!c.arrive&&!c.job&&!c.listed&&!c.faults.some(f=>f.key==="mice"&&!f.fix));
    if(idle.length&&Math.random()<.18){const c=pick(idle);c.faults.push({key:"mice",known:true,fix:null,disclosed:false,scrap:true});log(`🐭 Peles sagrauza vadus ${c.make} ${c.model}.`,"neg");if(!SILENT)setTimeout(()=>toast(`🐭 Peles sagrauza vadus ${c.make} ${c.model}! Auto, kas ilgi stāv, patīk pelēm.`,"bad"),900)}}
  if((S.day-1)%7===0){ // jauna nedēļa
    const rank=topList().findIndex(r=>r.me)+1;const prize=rank===1?800:rank<=3?400:rank<=5?150:0;
    if(prize){S.money+=prize;log(`🏁 Nedēļa beigusies: ${rank}. vieta topā! +${eur(prize)}`,"pos");if(!SILENT)toast(`🏁 Nedēļas tops: ${rank}. vieta! +${eur(prize)}`,"good")}
    const tr=taxRate(),tax=Math.round(Math.max(0,S.week.profit)*tr);
    if(tax){S.money-=tax;S.stats.tax=(S.stats.tax||0)+tax;log(`🧾 Nedēļas nodoklis ${Math.round(tr*100)}% no peļņas: −${eur(tax)}.`,"neg");if(!SILENT)toast(`🧾 Nedēļas nodoklis: −${eur(tax)} (${Math.round(tr*100)}% no peļņas)`,"bad")}
    S.week={sold:0,profit:0,repair:0,claimed:[]};S.weekStart=S.dayStart;rollRivals();
  }
  paperNight();log(`🌅 ${DAYS[(S.day-1)%7]}, ${S.day}. diena.`);
  if(!SILENT)toast(`🌅 Jauna diena! Tirgū: ${BODYNAME[S.pulse.body]} ${S.pulse.mult>1?"+":"−"}${Math.round(Math.abs(S.pulse.mult-1)*100)}%`);
}
function topList(){
  const el=clamp((now()-S.weekStart)/(DAY_MS*7),0,1);
  const live=typeof onlineRivals==="function"?onlineRivals():null;
  const arr=live||S.rivals.map((r,i)=>({id:"b"+i,n:r.n,a:r.a,c:r.c,lvl:r.lvl,p:Math.round(r.rate*el*(1+S.level*.3)*(.85+.3*((r.seed%7)/7))),fun:FUN[r.fun](r.seed)+" · "+FUN[r.fun2](r.seed*3)}));
  const myFun=[S.stats.trash?`savāca ${S.stats.trash} atkritumus`:"vēl tikai sāk",S.stats.repairs?`salaboja ${S.stats.repairs} vainas`:`izdzēra ${S.stats.energy} ⚡`].join(" · ");
  arr.push({id:"me",n:"Tu · "+lotName(),a:"🙂",c:"#ff7a45",lvl:S.level,p:Math.round(S.week.profit),fun:myFun,me:true});
  return arr.sort((a,b)=>b.p-a.p);
}

/* ---------------- IZOMETRISKĀ AINA ---------------- */
const U=22,CX=.866,CY=.5,W=18.5,H=12.5;
const P=(x,y,z=0)=>[(x-y)*CX*U,(x+y)*CY*U-z*U];
const pt=a=>a.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
const poly=(a,f,ex="")=>`<polygon points="${pt(a)}" fill="${f}" ${ex}/>`;
let SNOWY=false;
function season(){const m=new Date().getMonth();
  if(m===11||m<=1)return{k:"winter",n:"❄️ Ziema",grass:"#e4ebf3",world:"#d5dde8",tree:"#2c5a48",road:"#7d8494",walk:"#c9d1dc",snow:true};
  if(m<=4)return{k:"spring",n:"🌱 Pavasaris",grass:"#7cc25a",world:"#69ad4c",tree:"#2f6b45",road:"#4a4856",walk:"#b9b3a6"};
  if(m<=7)return{k:"summer",n:"☀️ Vasara",grass:"#6cab52",world:"#5c9a46",tree:"#2f6b45",road:"#4a4856",walk:"#bdb6a8"};
  return{k:"autumn",n:"🍂 Rudens",grass:"#a5a654",world:"#8f9447",tree:"#2f5f40",road:"#4a4856",walk:"#b8ae9c"}}
function box(x,y,z,w,d,h,col,o={}){
  if(SNOWY&&z+h>=1.6&&!o.top&&!o.noTop)o={...o,top:"#eef3f9"};
  const top=[P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)];
  const left=[P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)];
  const right=[P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)];
  return poly(right,o.right||shade(col,-.3),o.ex||"")+poly(left,o.left||shade(col,-.1),o.ex||"")+(o.noTop?"":poly(top,o.top||shade(col,.12),o.ex||""));
}
const qY=(x0,x1,y,z0,z1,f,ex="")=>poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],f,ex);
const qX=(x,y0,y1,z0,z1,f,ex="")=>poly([P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),P(x,y0,z1)],f,ex);
const qZ=(x0,y0,x1,y1,z,f,ex="")=>poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],f,ex);
function roof(x,y,z,w,d,rh,col,wall){const o=.25,m=y+d/2;if(SNOWY)col="#eaf0f7";
  return poly([P(x-o,y-o,z),P(x+w+o,y-o,z),P(x+w+o,m,z+rh),P(x-o,m,z+rh)],shade(col,-.25))+
    poly([P(x+w,y,z),P(x+w,y+d,z),P(x+w,m,z+rh)],shade(wall,-.3))+
    poly([P(x-o,m,z+rh),P(x+w+o,m,z+rh),P(x+w+o,y+d+o,z),P(x-o,y+d+o,z)],col);
}
function faceText(x,y,z,txt,size,col,anchor="middle"){const p=P(x,y,z);
  return `<text transform="matrix(${CX},${CY},0,1,${p[0].toFixed(1)},${p[1].toFixed(1)})" font-size="${size}" fill="${col}" text-anchor="${anchor}" font-family="Russo One,Impact,sans-serif">${txt}</text>`}
function pine(x,y,s,col,dark){const[bx,by]=P(x,y,0);const w=U*.95*s,h=U*1.25*s;
  return `<ellipse cx="${bx}" cy="${by}" rx="${w*.55}" ry="${w*.25}" fill="rgba(0,0,0,.25)"/><rect x="${bx-2.5}" y="${by-8*s}" width="5" height="${9*s}" fill="#5b3b25"/>`+
    [0,1,2].map(i=>`<path d="M${bx-w*(1-i*.22)/2},${by-8*s-i*h*.45} L${bx},${by-8*s-h-i*h*.45} L${bx+w*(1-i*.22)/2},${by-8*s-i*h*.45} Z" fill="${shade(col,i*.06)}"/>`).join("")+
    `<path d="M${bx},${by-8*s-h*1.9} L${bx+w*.28},${by-8*s-h*.9} L${bx},${by-8*s-h*.9} Z" fill="${shade(col,.18)}" opacity=".5"/>`+
    (SNOWY?[0,1,2].map(i=>{const tb=by-8*s-i*h*.45,tt=tb-h,k=.42;return`<path d="M${bx-w*(1-i*.22)/2*k},${tt+h*k} L${bx},${tt} L${bx+w*(1-i*.22)/2*k},${tt+h*k} Q${bx},${tt+h*k-3} ${bx-w*(1-i*.22)/2*k},${tt+h*k} Z" fill="#f4f8fc"/>`}).join(""):"")}
function house(x,y,w,d,h,wall,rc,nf,seed){const win=nf>.35&&seed%3!==0?"#ffd36b":"#9fb6c9";let s=box(x,y,0,w,d,h,wall);
  for(let i=0;i<Math.floor(w/1.3);i++)s+=qY(x+.4+i*1.3,x+.4+i*1.3+.6,y+d+.001,h*.4,h*.75,win);
  for(let i=0;i<Math.floor(d/1.4);i++)s+=qX(x+w+.001,y+.4+i*1.4,y+.4+i*1.4+.6,h*.4,h*.75,win);
  let xl="";if(XM){const pal=seed%3===0?XWARM:XC,m=y+d/2;xl=xWire([x-.25,y+d+.25,h],[x+w+.25,y+d+.25,h],Math.round(w*3.4),2.2,seed,pal)+xWire([x+w+.25,y+d+.25,h],[x+w+.25,m,h+1.1],Math.round(d*1.8),1.4,seed+1,pal)+xWire([x+w+.25,m,h+1.1],[x+w+.25,y-.25,h],Math.round(d*1.8),1.4,seed+2,pal)+(()=>{const[a,b]=P(x+w*.55+.27,y+d+.003,h*.62+.22);return xWreath(a,b,.8)})()}
  return s+qY(x+w*.55,x+w*.55+.55,y+d+.002,0,h*.62,"#4a3428")+roof(x,y,h,w,d,1.1,rc,wall)+icicles(x-.25,x+w+.25,y+d+.25,h,seed)+box(x+w*.3,y+d*.25,h,.4,.4,1,"#7a3b2c")+xl+smoke(x+w*.3+.2,y+d*.25+.2,h+1,seed)}
/* skursteņa dūmi: pelēki mākonīši, kas kāpj un izplūst */
function smoke(x,y,z,seed=0){const[a,b]=P(x,y,z),d=5+(seed%3);let s="";
  for(let i=0;i<4;i++){const bg=(-(i*d/4)-(seed%5)*.7).toFixed(1);
    s+=`<circle cx="${a}" cy="${b}" r="3" fill="#e9e6ef" opacity="0"><animate attributeName="cy" values="${b};${b-46}" dur="${d}s" begin="${bg}s" repeatCount="indefinite"/><animate attributeName="cx" values="${a};${a+8};${a+20}" dur="${d}s" begin="${bg}s" repeatCount="indefinite"/><animate attributeName="r" values="3;7;12" dur="${d}s" begin="${bg}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.55;.3;0" dur="${d}s" begin="${bg}s" repeatCount="indefinite"/></circle>`}
  return `<g pointer-events="none">${s}</g>`}
/* karodziņu virtene starp diviem stabiem (x,y,z punkti), šūpojas vējā */
function bunting(p0,p1,n,cols,sway){const[a0,b0]=P(...p0),[a1,b1]=P(...p1),sag=14+n*.6,mx=(a0+a1)/2,my=(b0+b1)/2+sag;
  const q=t=>{const u=1-t;return[u*u*a0+2*u*t*mx+t*t*a1,u*u*b0+2*u*t*my+t*t*b1]};let fl="";
  for(let i=1;i<n;i++){const[x,y]=q(i/n),[x2,y2]=q((i+.5)/n);const dx=(x2-x)*.7,dy=(y2-y)*.7;
    fl+=`<path d="M${x.toFixed(1)},${y.toFixed(1)} l${dx.toFixed(1)},${dy.toFixed(1)} l${(-dx/2).toFixed(1)},${(9-dy/2).toFixed(1)} Z" fill="${cols[i%cols.length]}" stroke="rgba(0,0,0,.25)" stroke-width=".5"/>`}
  return `<g pointer-events="none"><g>${sway?`<animateTransform attributeName="transform" type="skewX" values="0;2.5;0;-1.5;0" dur="${sway}s" repeatCount="indefinite"/>`:""}<path d="M${a0},${b0} Q${mx},${my} ${a1},${b1}" stroke="#3a3346" stroke-width="1" fill="none"/>${fl}</g></g>`}
function flagPole(x,y,h){return box(x,y,0,.1,.1,h,"#55505f")+box(x-.03,y-.03,h,.16,.16,.08,"#ffc83d")}
/* laterna: stabs ar izliektu kronšteinu, kupols, gaismas konuss un aplis uz zemes */
function streetLamp(x,y,nf,g){const[pa,pb]=P(x+.06,y+.06,3.2),hx=pa+14,hy=pb-2;
  if(nf>.3){const o=nf.toFixed(2);const[ga,gb]=P(x+.06,y+.06,0);
    g.push(`<g pointer-events="none" opacity="${o}"><path d="M${hx-4},${hy+4} L${hx+4},${hy+4} L${ga+60},${gb+14} L${ga-28},${gb+14} Z" fill="url(#coneG)"/><ellipse cx="${ga+16}" cy="${gb+10}" rx="62" ry="24" fill="url(#lampG)"/><circle cx="${hx}" cy="${hy+3}" r="9" fill="url(#hlG)"/><circle cx="${hx}" cy="${hy+3}" r="2.6" fill="#fffbe6"/></g>`)}
  return box(x,y,0,.2,.2,.35,"#2a2933")+box(x+.03,y+.03,.35,.13,.13,2.85,"#3a3946",{right:"#262530",left:"#34333f"})+
    `<path d="M${pa},${pb} Q${pa+2},${pb-10} ${hx},${hy-1}" stroke="#34333f" stroke-width="2.2" fill="none"/><path d="M${hx-6},${hy+2} Q${hx},${hy-6} ${hx+6},${hy+2} Z" fill="#2c2b36"/><rect x="${hx-4}" y="${hy+2}" width="8" height="2" rx="1" fill="${nf>.3?"#fff3c4":"#9aa3b2"}"/>`+
    (SNOWY?`<path d="M${hx-6},${hy+1} Q${hx},${hy-8} ${hx+6},${hy+1} Q${hx},${hy-4} ${hx-6},${hy+1} Z" fill="#f3f7fb"/>`:"")+
    (XM?(()=>{const[wa,wb]=P(x+.1,y+.2,1.75);return xWreath(wa.toFixed(1)*1,wb.toFixed(1)*1,.9)+`<path d="M${pa-1},${pb+4} l2 3 l-2 3 l2 3 l-2 3 l2 3" stroke="#e0283c" stroke-width="1.6" fill="none" opacity=".9" pointer-events="none"/>`})():"")}
/* bērzs: balts stumbrs ar melniem plankumiem, kailie zari (ziemā) vai lapotne */
function birch(x,y,s,leaf){const[bx,by]=P(x,y,0),h=U*2.3*s;let r=`<ellipse cx="${bx}" cy="${by}" rx="${10*s}" ry="${4*s}" fill="rgba(0,0,0,.22)"/>`;
  r+=`<path d="M${bx-1.6*s},${by} L${bx-1*s},${by-h} L${bx+1*s},${by-h} L${bx+1.8*s},${by} Z" fill="#ecebe6"/>`;
  for(let i=1;i<6;i++)r+=`<rect x="${bx-(1.6-i*.08)*s}" y="${by-h*i/6.2}" width="${(1.4+(i%2))*s}" height="${1.1*s}" fill="#2b2a2f"/>`;
  const br=[[.5,-1,.38],[.62,1,.42],[.74,-1,.3],[.82,1,.3],[.9,-1,.2],[.94,1,.18]];
  for(const[k,dir,l]of br){const y0=by-h*k,x1=bx+dir*h*l*.8,y1=y0-h*l*.7;r+=`<path d="M${bx},${y0} Q${bx+dir*h*l*.4},${y0-h*l*.2} ${x1},${y1}" stroke="#4a4650" stroke-width="${1.1*s}" fill="none"/><path d="M${(bx+x1)/2},${(y0+y1)/2} l${dir*5*s},${-7*s} M${x1},${y1} l${dir*3*s},${-5*s} M${x1},${y1} l${-dir*2*s},${-6*s}" stroke="#4a4650" stroke-width=".6" fill="none"/>`;
    if(SNOWY)r+=`<path d="M${bx+dir*h*l*.2},${y0-h*l*.12} Q${bx+dir*h*l*.45},${y0-h*l*.26} ${x1},${y1}" stroke="#f4f8fc" stroke-width="${.9*s}" fill="none" opacity=".9"/>`}
  if(leaf)r+=[[0,-.95,.42],[-.35,-.78,.32],[.33,-.8,.33],[0,-.68,.3]].map(([dx,dy,rr])=>`<ellipse cx="${bx+dx*h}" cy="${by+dy*h}" rx="${h*rr}" ry="${h*rr*.8}" fill="${leaf}" opacity=".92"/>`).join("");
  return r}
/* lāstekas gar jumta malu (y skaldnē, augstumā z) */
function icicles(x0,x1,y,z,seed=1){if(!SNOWY||iceOk())return"";let s="",k=seed;for(let x=x0+.08;x<x1-.05;x+=.16){k=(k*9301+49297)%233280;const len=.08+(k%100)/100*.32;s+=poly([P(x,y,z),P(x+.09,y,z),P(x+.045,y,z-len)],"#dff0ff",'opacity=".9"')}
  return s+qY(x0,x1,y+.001,z-.04,z+.02,"#f2f7fc")}
function iciclesX(x,y0,y1,z,seed=1){if(!SNOWY||iceOk())return"";let s="",k=seed;for(let y=y0+.08;y<y1-.05;y+=.16){k=(k*9301+49297)%233280;const len=.08+(k%100)/100*.3;s+=poly([P(x,y,z),P(x,y+.09,z),P(x,y+.045,z-len)],"#d4e8fb",'opacity=".85"')}return s}
/* ===== Ziemassvētku aina: spuldzīšu virtenes, egles, Salavecis ===== */
let XM=false,XNF=0,XT=0,XGLOW=[];
const XC=["#ff4d5e","#ffd34d","#4ee08f","#5fb8ff","#ff9a3d","#ff7ad9"],XWARM=["#ffe7a8","#fff3cf","#ffd98a"];
// spuldzītes ekrāna punktos: mirgo 3 grupās (CSS), naktī spīd virs tumsas
function xBulbs(pts,r=1.7,seed=0,pal=XC){if(!pts.length)return"";const g=["","",""],gl=["","",""];
  pts.forEach(([a,b],i)=>{const c=pal[(i+seed)%pal.length],k=(i+seed)%3,A=a.toFixed(1),B=b.toFixed(1);
    g[k]+=`<circle cx="${A}" cy="${B}" r="${r}" fill="${c}"/>`;
    if(XNF>.3)gl[k]+=`<circle cx="${A}" cy="${B}" r="${(r*3.4).toFixed(1)}" fill="${c}" opacity=".3"/><circle cx="${A}" cy="${B}" r="${r}" fill="${c}"/><circle cx="${A}" cy="${B}" r="${(r*.55).toFixed(1)}" fill="#fff" opacity=".85"/>`});
  const grp=arr=>arr.map((s,k)=>s?`<g class="xtw" style="animation-delay:-${((XT/1000)%1.8+k*.6).toFixed(2)}s">${s}</g>`:"").join("");
  if(XNF>.3)XGLOW.push(`<g pointer-events="none" opacity="${Math.min(1,XNF*1.1).toFixed(2)}">${grp(gl)}</g>`);
  return `<g pointer-events="none">${grp(g)}</g>`}
// vads ar nokarenām starp p0 un p1 (x,y,z), spuldzīte katras nokares apakšā
function xWire(p0,p1,n,sag=3,seed=0,pal=XC,r=1.6){const[a0,b0]=P(...p0),[a1,b1]=P(...p1),pts=[];let d=`M${a0.toFixed(1)},${b0.toFixed(1)}`;
  for(let i=0;i<n;i++){const u1=(i+1)/n,um=(i+.5)/n,ex=a0+(a1-a0)*u1,ey=b0+(b1-b0)*u1,mx=a0+(a1-a0)*um,my=b0+(b1-b0)*um;
    d+=` Q${mx.toFixed(1)},${(my+sag*2).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;pts.push([mx,my+sag+r*.8])}
  return `<path d="${d}" stroke="#1c2a24" stroke-width=".7" fill="none" pointer-events="none" opacity=".8"/>`+xBulbs(pts,r,seed,pal)}
// egle ar virteni spirālē, rotaļlietām, zvaigzni un dāvanām (s: mērogs)
function xTree(x,y,s,o={}){const[bx,by]=P(x,y,0),w=26*s,h=74*s,t0=by-7*s;
  let r=`<g pointer-events="none"><ellipse cx="${bx}" cy="${by}" rx="${w*1.05}" ry="${w*.38}" fill="rgba(20,30,60,.28)"/><rect x="${bx-3*s}" y="${by-9*s}" width="${6*s}" height="${10*s}" fill="#5b3b25"/>`;
  if(o.pot)r+=`<path d="M${bx-9*s},${by-8*s} L${bx+9*s},${by-8*s} L${bx+7*s},${by+1*s} L${bx-7*s},${by+1*s}Z" fill="#a2382c"/><rect x="${bx-9.5*s}" y="${by-9.5*s}" width="${19*s}" height="${2.6*s}" fill="#c9a24f"/>`;
  const tiers=[[1,0,.42],[.8,.27,.4],[.6,.5,.36],[.4,.7,.32]];
  for(const[k,z,hh]of tiers){const yb=t0-h*z,yt=yb-h*hh*1.25,ww=w*k;
    r+=`<path d="M${bx-ww},${yb} Q${bx-ww*.5},${yb+3*s} ${bx},${yb+1.5*s} Q${bx+ww*.5},${yb+3*s} ${bx+ww},${yb} L${bx},${yt}Z" fill="#1f5a3c"/><path d="M${bx},${yt} L${bx+ww},${yb} Q${bx+ww*.5},${yb+3*s} ${bx},${yb+1.5*s}Z" fill="#17472f"/>`;
    if(SNOWY)r+=`<path d="M${bx-ww*.46},${yb-h*hh*.62} L${bx},${yt} L${bx+ww*.46},${yb-h*hh*.62} Q${bx+ww*.2},${yb-h*hh*.5} ${bx},${yb-h*hh*.66} Q${bx-ww*.2},${yb-h*hh*.5} ${bx-ww*.46},${yb-h*hh*.62}Z" fill="#f2f7fc" opacity=".92"/>`}
  // virtene spirālē: 3 loki no apakšas uz augšu
  const pts=[],top=t0-h*1.12;let gp="";
  for(let i=0;i<=34;i++){const u=i/34,yy=t0-4*s-(t0-4*s-top)*u,half=w*(1-u)*.92,ang=u*Math.PI*6.4,xx=bx+Math.cos(ang)*half;
    gp+=(i?" L":"M")+xx.toFixed(1)+","+(yy+Math.sin(ang)*2.4*s).toFixed(1);if(Math.sin(ang)>-.2&&i%2===0)pts.push([xx,yy+Math.sin(ang)*2.4*s])}
  r+=`<path d="${gp}" stroke="#d7b45a" stroke-width="${.7*s}" fill="none" opacity=".55"/>`;
  [[-.5,.18,"#c8102e"],[.45,.22,"#ffd34d"],[-.25,.45,"#5fb8ff"],[.3,.5,"#c8102e"],[0,.32,"#e6e9f2"],[-.12,.7,"#ffd34d"],[.15,.82,"#c8102e"]].forEach(([dx,dz,c])=>{
    const yy=t0-h*dz,half=w*(1-dz/1.12)*.8;r+=`<circle cx="${(bx+dx*half*2).toFixed(1)}" cy="${yy.toFixed(1)}" r="${2.3*s}" fill="${c}"/><circle cx="${(bx+dx*half*2-.7*s).toFixed(1)}" cy="${(yy-.8*s).toFixed(1)}" r="${.8*s}" fill="#fff" opacity=".6"/>`});
  r+=`</g>`+xBulbs(pts,1.25*s,o.seed||0);
  // zvaigzne
  const sy=top-4*s,st=(R,rr)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?rr:R;return`${(bx+Math.cos(a)*q).toFixed(1)},${(sy+Math.sin(a)*q).toFixed(1)}`}).join(" ");
  r+=`<polygon points="${st(6.5*s,2.8*s)}" fill="#ffd84a" stroke="#c99a1e" stroke-width=".6" pointer-events="none"/>`;
  XGLOW.push(`<g pointer-events="none" opacity="${(.35+XNF*.65).toFixed(2)}"><circle cx="${bx}" cy="${sy}" r="${16*s}" fill="url(#starG)"/><polygon points="${st(6.5*s,2.8*s)}" fill="#fff6c8"/></g>`);
  if(o.gifts){const G=[[-14,"#c8102e","#ffd34d",9,7],[11,"#2f6db5","#fff",8,6],[-3,"#1f8a4c","#ff4d5e",7,9],[20,"#ffd34d","#c8102e",6,5]];
    r+=G.map(([dx,c,rb,gw,gh])=>{const gx=bx+dx*s*.9,gy=by+2*s;return`<g pointer-events="none"><rect x="${(gx-gw/2*s).toFixed(1)}" y="${(gy-gh*s).toFixed(1)}" width="${(gw*s).toFixed(1)}" height="${(gh*s).toFixed(1)}" rx="${.6*s}" fill="${c}"/><rect x="${(gx-gw/2*s).toFixed(1)}" y="${(gy-gh*s).toFixed(1)}" width="${(gw*s).toFixed(1)}" height="${(1.6*s).toFixed(1)}" fill="${shade(c,.15)}"/><rect x="${(gx-.6*s).toFixed(1)}" y="${(gy-gh*s).toFixed(1)}" width="${(1.2*s).toFixed(1)}" height="${(gh*s).toFixed(1)}" fill="${rb}"/><path d="M${gx},${gy-gh*s} q-3 -3 -4 0 q2 1 4 0 q3 -3 4 0 q-2 1 -4 0" fill="${rb}"/></g>`}).join("")}
  return r}
// Salavecis ar briežiem lido pāri debesīm (tikai naktī svētku laikā)
function xSleigh(vb,t){const du=70,ph=((t/1000)%du).toFixed(1),y0=vb[1]+62,y1=vb[1]+28;
  const deer=dx=>`<g transform="translate(${dx},0)"><path d="M-9 0 Q-2 -5 7 -2 L10 -7 L12 -6 L10 -1 Q8 2 5 1 L-6 2Z" fill="#6b4a32"/><path d="M-7 1 l-3 6 M-4 1 l-1 7 M4 1 l2 6 M6 1 l4 5" stroke="#4a3222" stroke-width="1.2"><animate attributeName="d" values="M-7 1 l-3 6 M-4 1 l-1 7 M4 1 l2 6 M6 1 l4 5;M-7 1 l1 6 M-4 1 l-4 6 M4 1 l-2 6 M6 1 l1 7;M-7 1 l-3 6 M-4 1 l-1 7 M4 1 l2 6 M6 1 l4 5" dur=".6s" repeatCount="indefinite"/></path><path d="M10 -7 l-2 -5 m1 2 l-3 -1 M12 -6 l2 -5 m-1 2 l3 -1" stroke="#c9a77a" stroke-width=".9" fill="none"/></g>`;
  return `<g pointer-events="none"><animateTransform attributeName="transform" type="translate" values="${vb[0]-160} ${y0};${vb[0]+vb[2]+160} ${y1};${vb[0]+vb[2]+160} ${y1}" keyTimes="0;.42;1" dur="${du}s" begin="-${ph}s" repeatCount="indefinite"/>
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.4s" repeatCount="indefinite"/>
    <g opacity=".75">${Array.from({length:9},(_,i)=>`<circle cx="${-36-i*9}" cy="${2+Math.sin(i)*2}" r="${1.4-i*.12}" fill="#ffe9a0"><animate attributeName="opacity" values="1;.2;1" dur="${(.7+i*.1).toFixed(1)}s" repeatCount="indefinite"/></circle>`).join("")}</g>
    <path d="M-12 -2 L30 -4 M-12 -2 L52 -4" stroke="#d8c49a" stroke-width=".6"/>
    <path d="M-34 -4 Q-34 6 -22 6 L-8 6 Q-4 6 -3 2" stroke="#d8b24a" stroke-width="1.4" fill="none"/>
    <path d="M-32 -10 L-10 -10 Q-6 -10 -7 -3 L-9 3 L-30 3 Q-34 3 -32 -10Z" fill="#b3202e"/><path d="M-32 -10 L-10 -10" stroke="#ffd34d" stroke-width="1.2"/>
    <rect x="-30" y="-17" width="8" height="8" rx="1" fill="#2f6db5"/><rect x="-27" y="-17" width="1.5" height="8" fill="#ffd34d"/>
    <circle cx="-17" cy="-15" r="5" fill="#d42a35"/><circle cx="-15.5" cy="-20" r="3.4" fill="#f1c9a5"/><path d="M-17 -18 q2 4 4 0 q0 3 -2 4 q-2 -1 -2 -4" fill="#fff"/><path d="M-19 -22 Q-15 -27 -11 -23 Q-14 -24 -15 -22Z" fill="#d42a35"/><circle cx="-11" cy="-23" r="1.3" fill="#fff"/>
    ${deer(18)}${deer(40)}<circle cx="52" cy="-6.4" r="1.6" fill="#ff3030"/></g></g>`}
// vainags ar sarkanu bantīti uz staba
function xWreath(a,b,s=1){return `<g pointer-events="none"><circle cx="${a}" cy="${b}" r="${4.6*s}" fill="none" stroke="#1f5a3c" stroke-width="${2.6*s}"/><circle cx="${a}" cy="${b}" r="${4.6*s}" fill="none" stroke="#2e7d4f" stroke-width="${1.2*s}" stroke-dasharray="1.5 1.5"/>${[[-3,-2.5],[3.4,-1.6],[-1,4]].map(([dx,dy])=>`<circle cx="${a+dx*s}" cy="${b+dy*s}" r="${.9*s}" fill="#e0283c"/>`).join("")}<path d="M${a},${b+4*s} l-3 -2.4 l0 4.2z M${a},${b+4*s} l3 -2.4 l0 4.2z" fill="#d42a35"/><path d="M${a},${b+4.4*s} l-1.6 4 M${a},${b+4.4*s} l1.6 4" stroke="#d42a35" stroke-width="1.1"/></g>`}
// sniega dzirkstis uz zemes
function xSparkle(pts){return `<g pointer-events="none">${pts.map(([a,b],i)=>`<path class="xsp" style="animation-delay:-${((XT/1000+i*.73)%3.2).toFixed(2)}s" d="M${a},${b-2.6} L${a+.6},${b-.6} L${a+2.6},${b} L${a+.6},${b+.6} L${a},${b+2.6} L${a-.6},${b+.6} L${a-2.6},${b} L${a-.6},${b-.6}Z" fill="#fff"/>`).join("")}</g>`}
/* padomju laika paneļmāja: logu režģis, balkoni, naktī daļa logu deg */
function panelBlock(x,y,w,d,h,nf,seed,col="#8e929c"){let s=box(x,y,0,w,d,h,col,{left:shade(col,-.08),right:shade(col,-.28),top:shade(col,-.18)}),k=seed;
  const R=()=>{k=(k*9301+49297)%233280;return k/233280};const fl=Math.floor(h/.78);
  for(let f=0;f<fl;f++){const z=.35+f*.78;
    for(let xx=x+.3;xx<x+w-.4;xx+=.62){const on=nf>.3&&R()<.42;s+=qY(xx,xx+.32,y+d+.001,z,z+.42,on?(R()<.3?"#ffe2a0":"#ffc96a"):"#4c5564")+qY(xx-.02,xx+.34,y+d+.002,z-.03,z,"#b9bcc4");
      if(XM&&R()<.3){const k=R();if(k<.5)s+=[0,1,2,3,4].map(j=>{const[a,b]=P(xx+.05+j*.055,y+d+.003,z+.04+(2-Math.abs(2-j))*.06);return`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r=".8" fill="#ffd36b"/>`}).join("");
        else{const[a,b]=P(xx+.16,y+d+.003,z+.25);s+=`<path d="M${a.toFixed(1)},${(b-2.6).toFixed(1)} l.8,1.8 2,.2 -1.5,1.3 .5,2 -1.8,-1.1 -1.8,1.1 .5,-2 -1.5,-1.3 2,-.2z" fill="${k<.75?"#fff1b8":"#ff9ad5"}"/>`}}}
    for(let yy=y+.3;yy<y+d-.4;yy+=.62){const on=nf>.3&&R()<.35;s+=qX(x+w+.001,yy,yy+.32,z,z+.42,on?"#ffcf78":"#3f4756")}
    if(f>0&&f%1===0)s+=qY(x+.2,x+w-.2,y+d+.003,z-.12,z-.08,"rgba(0,0,0,.18)")}
  for(let xx=x+.9;xx<x+w-1;xx+=2.6)s+=box(xx,y+d,.8,.9,.25,.06,"#a8acb4")+box(xx,y+d,1.58,.9,.25,.06,"#a8acb4");
  s+=box(x+w*.45,y+d,0,.7,.08,.8,"#59606d")+(SNOWY?qZ(x,y,x+w,y+d,h+.01,"#e9eef5"):"");
  return s+icicles(x,x+w,y+d,h,seed)}
function bench(x,y){return box(x,y,0,.08,.4,.32,"#2b2a33")+box(x+1.02,y,0,.08,.4,.32,"#2b2a33")+box(x-.05,y,.32,1.2,.42,.06,"#7a5230",{top:SNOWY?"#eef3f8":"#8d6038"})+box(x-.05,y,.38,1.2,.06,.4,"#6b4628")}
function trashBin(x,y){return box(x,y,0,.42,.42,.62,"#2f5d3a",{top:SNOWY?"#eef3f8":"#244a2e"})+qY(x+.05,x+.37,y+.421,.42,.47,"rgba(255,255,255,.25)")}
function snowMound(x,y,r){if(!SNOWY)return"";const[a,b]=P(x,y,0);return`<ellipse cx="${a}" cy="${b+2}" rx="${r*1.15}" ry="${r*.42}" fill="rgba(80,96,120,.25)"/><ellipse cx="${a}" cy="${b-1}" rx="${r}" ry="${r*.45}" fill="#f1f5fa"/><ellipse cx="${a-r*.25}" cy="${b-r*.28}" rx="${r*.55}" ry="${r*.3}" fill="#fbfdff"/>`}
function picket(x0,x1,y,alongY,col){let f="";
  if(!alongY){for(let x=x0;x<x1;x+=.36)f+=box(x,y,0,.09,.06,.72,col);f+=box(x0,y-.01,.48,x1-x0,.04,.07,col)+box(x0,y-.01,.2,x1-x0,.04,.07,col)}
  else{for(let yy=x0;yy<x1;yy+=.36)f+=box(y,yy,0,.06,.09,.72,col);f+=box(y-.01,x0,.48,.04,x1-x0,.07,col)+box(y-.01,x0,.2,.04,x1-x0,.07,col)}
  return f}
const TRAFFIC=[{color:"#c7392f",make:"VW",model:"Golf IV",faults:[],clean:90},{color:"#eeeae0",make:"Volvo",model:"V70 II",faults:[],clean:90},{color:"#2f6db5",make:"Toyota",model:"RAV4 III",faults:[],clean:90},{color:"#2b2b33",make:"Audi",model:"A4 B6",faults:[],clean:90}];
function towTruck(c,x,y){const sh=shapeOf(c),Lc=clamp((sh.x2-sh.x1)/240*3.75,2.9,3.75),bl=Math.max(3.9,Lc+.4);
  let s=qZ(x-.1,y-.05,x+bl+1.7,y+1.85,.005,"rgba(0,0,0,.3)");
  s+=box(x,y+.15,.32,bl+1.5,1.4,.22,"#34323e");
  s+=box(x,y,.54,bl,1.75,.12,"#d9a520",{top:"#e8b730"});
  s+=qZ(x+.1,y+.15,x+bl-.1,y+.25,.67,"#8a6a12")+qZ(x+.1,y+1.5,x+bl-.1,y+1.6,.67,"#8a6a12");
  s+=`<g transform="translate(0,${(-.66*U).toFixed(1)})">${isoCar(c,x+(bl-Lc)/2,y+.1,{noSnow:true})}</g>`;
  s+=box(x+bl+.05,y+.05,.32,1.45,1.65,1.5,"#e05a2a");
  s+=qY(x+bl+.6,x+bl+1.35,y+1.701,1.05,1.6,"#9fd3ff")+qX(x+bl+1.501,y+.2,y+1.5,1.05,1.62,"#8cc0ee")+qX(x+bl+1.502,y+.3,y+.55,.55,.7,"#fff4c2")+qX(x+bl+1.502,y+1.15,y+1.4,.55,.7,"#fff4c2");
  s+=faceText(x+bl+.75,y+1.702,.62,"EVAK",6.5,"#fff");
  const[ba,bb]=P(x+bl+.75,y+.85,1.82);s+=`<rect x="${ba-6}" y="${bb-4}" width="12" height="5" rx="2"><animate attributeName="fill" values="#ffb020;#ff6a00;#ffb020" dur=".6s" repeatCount="indefinite"/></rect>`;
  for(const wx of [.75,bl-.6,bl+1.05])s+=isoWheel(x+wx,y+1.66,.32,.32);
  return s}
function deliverySvg(c,t,stopX,yy){
  const tow=!!c.tow,from=c.arriveFrom||c.arrive-DELIVER_MS,tot=Math.max(1,(c.arrive-from)/1000),el=clamp((t-from)/1000,0,tot);
  const startX=-7.5,dist=stopX-startX,dx=(dist*CX*U).toFixed(1),dy=(dist*CY*U).toFixed(1);
  const body=tow?towTruck(c,startX,yy):isoCar(c,startX,yy,{noSnow:true});
  const[la,lb]=P(startX+(tow?3:1.7),yy+.8,tow?3.2:2.3);
  const tag=`<g transform="translate(${la},${lb})"><rect x="-44" y="-12" width="88" height="19" rx="9.5" fill="#2b2150" stroke="${tow?"#ffb020":"#6fc3ff"}"/><text y="2.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${tow?"🛻 Evakuators":"🚗 "+esc(c.seller||"Pārdevējs")}</text></g>`;
  const blink=`<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;1;0" keyTimes="0;.74;.8;.86;.92;1" dur="${tot}s" begin="-${el.toFixed(1)}s" fill="freeze"/>${(()=>{const[a,b]=P(startX+(tow?bl0(c)+1.5:L0(c)),yy+1.6,.5);return`<circle cx="${a}" cy="${b}" r="5" fill="#ffb020"/>`})()}</g>`;
  return `<g pointer-events="none"><animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};${dx} ${dy}" keyTimes="0;.75;1" calcMode="spline" keySplines=".3 0 .4 1;0 0 1 1" dur="${tot}s" begin="-${el.toFixed(1)}s" fill="freeze"/>${body}${blink}${tag}</g>`}
const L0=c=>{const sh=shapeOf(c);return clamp((sh.x2-sh.x1)/240*3.75,2.9,3.75)};
const bl0=c=>Math.max(3.9,L0(c)+.4);
const POLICE_CAR={color:"#f2f4f8",make:"Škoda",model:"Octavia II",faults:[],clean:100};
const lerpP=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
/* ---------------- REĀLISTISKS AUTO ----------------
   Katra modeļa sānu siluets (no SHAPES) ar noapaļotiem stūriem tiek izspiests 3D: virsbūve pilnā platumā,
   salons šaurāks (sašaurinās uz augšu). Seja (lukturi, reste, bamperis), diski un sānu detaļas pēc LOOK. */
const PRF={};
function rndChain(pts){const out=[],n=pts.length;
  for(let i=0;i<n;i++){const[u,z,r]=pts[i];if(!r||i===0||i===n-1){out.push([u,z]);continue}
    const a=pts[i-1],c=pts[i+1],la=Math.hypot(a[0]-u,a[1]-z),lc=Math.hypot(c[0]-u,c[1]-z);if(la<1e-6||lc<1e-6){out.push([u,z]);continue}
    const d1=Math.min(r,la*.48),d2=Math.min(r,lc*.48),p1=[u+(a[0]-u)/la*d1,z+(a[1]-z)/la*d1],p2=[u+(c[0]-u)/lc*d2,z+(c[1]-z)/lc*d2],N=r>.12?7:4;
    for(let j=0;j<=N;j++){const t=j/N,m=1-t;out.push([m*m*p1[0]+2*m*t*u+t*t*p2[0],m*m*p1[1]+2*m*t*z+t*t*p2[1]])}}
  return out}
function dedupP(p){const o=[];for(const q of p){const l=o[o.length-1];if(!l||Math.hypot(l[0]-q[0],l[1]-q[1])>.004)o.push(q)}
  while(o.length>2&&Math.hypot(o[0][0]-o[o.length-1][0],o[0][1]-o[o.length-1][1])<=.004)o.pop();return o}
function clipP(p,f){const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],fa=f(a),fb=f(b);
  if(fa>=0)o.push(a);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return dedupP(o)}
const areaP=p=>{let A=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]}return A/2};
function insetP(p,d){p=dedupP(p);const n=p.length;if(n<3)return p;const sg=areaP(p)>0?1:-1,en=[];
  for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;en.push([-dz/l*sg,dx/l*sg])}
  return p.map((q,i)=>{const e1=en[(i-1+n)%n],e2=en[i];let vx=e1[0]+e2[0],vz=e1[1]+e2[1];const l=Math.hypot(vx,vz)||1;vx/=l;vz/=l;
    const c=Math.max(.5,vx*e2[0]+vz*e2[1]);return[q[0]+vx*d/c,q[1]+vz*d/c]})}
/* virsmas u pie augstuma z (priekšā = lielākais, aizmugurē = mazākais) */
function edgeU(p,z,front){let best=null;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];
  if((a[1]-z)*(b[1]-z)<=0&&a[1]!==b[1]){const u=a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]);if(best===null||(front?u>best:u<best))best=u}}return best}
const carDim=c=>{const s=shapeOf(c),suv=s.t==="suv"||s.t==="van";return{L:clamp((s.x2-s.x1)/240*3.75,2.9,3.75),D0:suv?1.65:1.55,D:suv?1.5:1.4}};
function carProf(c){const low=(c.tune||[]).includes("low"),key=c.make+" "+c.model+(low?"~":"");if(PRF[key])return PRF[key];
  const s=shapeOf(c),t=s.t,span=s.x2-s.x1,{L}=carDim(c),k=L/span,kz=.0168,B=s.wy+s.wr,U=v=>(v-s.x1)*k,Z=v=>(B-v)*kz;
  const bx=!!s.boxy,rd=!!s.round,sed=t==="sedan"||t==="coupe";
  let dk=s.dk;if(sed&&Math.abs(s.belt-dk)<5)dk=Math.max(dk,s.belt+.6);
  const wr=s.wr*kz,rA=wr+.075,uw=[U(s.wb[0]),U(s.wb[1])],zD=Z(dk),zR=Z(s.roof),zH=Z(s.hood),zBel=Z(s.belt),lo=low?.06:0;
  const rr=bx?.05:rd?.2:.12,rRr=bx?.1:rd?.4:.24,rRf=bx?.1:rd?.34:.2,rN=bx?.06:rd?.22:.14,hd=bx?.012:rd?.07:.035,zs=.21;
  const top=[[.06,.15,0],[0,.25,.05],[0,zD-(sed?.025:0),rr]];
  if(s.rw>s.x1+5)top.push([U(s.rw),zD,.06]);
  top.push([U(s.rx1),zR,rRr]);
  if(!bx)top.push([(U(s.rx1)+U(s.rx2))/2,zR+(rd?.045:.022),.5]);
  top.push([U(s.rx2),zR,rRf],[U(s.ws),zH,.06],[L,zH-hd,rN],[L,.25,.05],[L-.06,.15,0]);
  const arch=(uc)=>{const a=[[uc+rA,zs],[uc+rA,wr+lo]];for(let i=1;i<12;i++){const th=i/12*Math.PI;a.push([uc+rA*Math.cos(th),wr+lo+rA*Math.sin(th)])}a.push([uc-rA,wr+lo],[uc-rA,zs]);return a};
  const bot=[[uw[1]+rA+.12,.15],...arch(uw[1]),...arch(uw[0]),[uw[0]-rA-.12,.15]];
  let out=dedupP([...rndChain(top),...bot]);if(lo)out=out.map(([u,z])=>[u,z-lo]);
  if(areaP(out)<0)out.reverse();
  const zb=zBel-lo,gh=clipP(out,p=>p[1]-zb),body=clipP(out,p=>zb-p[1]);
  return PRF[key]={L,uw,wr,rA,zs:zs-lo,zBel:zb,zR:zR-lo,zH:zH-lo,zD:zD-lo,zFT:zH-hd-lo,out,gh,body,uR1:U(s.rx1),uR2:U(s.rx2),uWs:U(s.ws),uRw:U(s.rw),s,lo}}
/* izskats: lukturi, aizmugures lukturi, diski, bamperi, moldingi */
const MODEL_BY={};for(const m of MODELS)MODEL_BY[m.make+" "+m.model]=m;
const LOOK={
  "Lada 2106":{hl:"round4",bump:"chrome",rim:"steel"},"Lada 2107":{hl:"rect",bump:"chrome",rim:"steel"},"Lada Niva 4x4":{hl:"round2",bump:"chrome",rim:"steel"},
  "GAZ 24 Volga":{hl:"round4",bump:"chrome",rim:"steel"},
  "BMW 325i E30":{hl:"round4",bump:"chrome",rim:"bmw"},"BMW M3 E30":{hl:"round4",rim:"bbs"},
  "BMW 3. sērija E36":{hl:"g4",mold:"strip",rim:"bmw"},
  "BMW 3. sērija E46":{hl:"e46",tl:"L",mold:"strip",rim:"bmw"},"BMW 330Ci E46 M Sport":{hl:"e46",tl:"L",rim:"bmw",kit:1},"BMW M3 E46":{hl:"e46",tl:"L",rim:"bmw",kit:1},
  "BMW 5. sērija E39":{hl:"g4a",tl:"L",mold:"strip",rim:"bmw"},"BMW M5 E39":{hl:"g4a",tl:"L",rim:"bmw",kit:1},"BMW 750iL E38":{hl:"g4",mold:"strip",rim:"bmw"},
  "BMW X5 E53":{hl:"g4a",rim:"bmw"},"BMW 5. sērija E60":{hl:"bmw60",tl:"L",rim:"bmw"},
  "BMW 3. sērija E90":{hl:"bmwmod",tl:"L",rim:"bmw"},"BMW 5. sērija F10":{hl:"bmwmod",tl:"L",rim:"bmw"},"BMW 7. sērija F01":{hl:"bmwmod",tl:"L",rim:"bmw"},
  "BMW 5. sērija G30":{hl:"bmwmod",tl:"L",rim:"bmw"},"BMW X5 E70":{hl:"bmwmod",rim:"bmw"},"BMW X5 F15":{hl:"bmwmod",rim:"bmw"},"BMW X3 F25":{hl:"bmwmod",rim:"bmw"},
  "Mercedes W123":{hl:"rectV",bump:"chrome",mold:"chrome",rim:"merc"},"Mercedes 500 E W124":{hl:"rect",mold:"clad",rim:"merc"},"Mercedes 190E 2.5-16 Evo II":{hl:"rect",mold:"clad",rim:"multi",kit:1},
  "Mercedes C klase W202":{hl:"rect",mold:"clad",rim:"merc"},"Mercedes E klase W210":{hl:"oval4",mold:"clad",rim:"merc"},"Mercedes CLK W208":{hl:"oval4",mold:"strip",rim:"merc"},
  "Mercedes E klase W211":{hl:"oval4m",rim:"merc"},"Mercedes C klase W203":{hl:"tear",rim:"merc"},"Mercedes G klase W463":{hl:"round2",bump:"black",rim:"5",tl:"box"},
  "Mercedes G 63 AMG W463":{hl:"round2",rim:"multi",tl:"box"},
  "Audi 80 B4":{hl:"rect",mold:"strip"},"Audi 100 C4":{hl:"rect",mold:"strip"},"Audi RS4 B5":{hl:"tear",rim:"5",kit:1},"Audi TT 8N":{hl:"tear",rim:"5"},
  "Porsche 911 964":{hl:"por",rim:"5"},"Porsche 911 997":{hl:"poro",rim:"5"},"Porsche 911 991":{hl:"poro",rim:"multi"},
  "VW Golf II GTI":{hl:"round4",bump:"black",rim:"bbs"},"VW Golf III":{hl:"rect",bump:"black"},"VW Polo 6N":{hl:"round2"},
  "Toyota Land Cruiser 80":{hl:"rect"},"Toyota Supra A80":{hl:"tear",rim:"5"},"Nissan Skyline GT-R R34":{hl:"wedge",rim:"multi",kit:1},
  "Lancia Delta HF Integrale":{hl:"round4",bump:"black",rim:"5"},"Ford Sierra RS Cosworth":{hl:"rect",bump:"body",rim:"multi"},"Volvo 940":{hl:"rect",mold:"strip"},
  "Mitsubishi Lancer Evolution VI":{hl:"wedge",rim:"multi",kit:1},"Subaru Impreza WRX GD":{hl:"round2",rim:"multi"},"Subaru Impreza STI GD":{hl:"round2",rim:"bbs"},
  "Bentley Continental GT":{hl:"round4",rim:"multi"},"Tesla Model S":{hl:"slim",rim:"multi"},"Mazda MX-5 NB":{hl:"tear",rim:"5"},
  "Land Rover Discovery 3":{hl:"rect"},"Land Rover Range Rover L322":{hl:"rect"},"Opel Vectra B":{hl:"rect"},"Renault Kangoo I":{hl:"tear",bump:"black",rim:"steel"},
  "Citroën Berlingo I":{hl:"tear",bump:"black",rim:"steel"},"Ford Transit Mk6":{hl:"tear",bump:"black",rim:"steel"}};
function lookOf(c){const key=c.make+" "+c.model,m=MODEL_BY[key]||{},s=shapeOf(c),y0=m.yr?m.yr[0]:(c.year||2004),lv=m.lvl||1,era=y0<1990?0:y0<2000?1:y0<2011?2:3;
  const L0=LOOK[key]||{},suv=s.t==="suv"||s.t==="van",H=[...key].reduce((a,ch)=>a+ch.charCodeAt(0),0);
  const d={era,y0,
    hl:era===0?"rect":era===1?(s.boxy?"rect":"tear"):era===2?"wedge":"slim",
    tl:s.t==="wagon"||suv?"tall":era>=3?"wide":"h",
    bump:era===0?"chrome":era===1&&lv<=1&&s.boxy?"black":"body",
    mold:era===0?(s.chrome?"chrome":""):era===1?"strip":"",
    bp:era>=2||(["BMW","Audi"].includes(c.make)&&era>=1),
    rim:s.t==="van"&&s.tall?"steel":lv<=1&&era<=1?"steel":c.make==="BMW"?"bmw":c.make==="Mercedes"?"merc":suv?"6":m.r?"multi":["5","multi","6"][H%3]};
  return{...d,...L0}}
/* ritenis ar dažādiem diskiem */
function isoWheel(cx,Y,cz,r,rc,st="5"){const ring=(k,dy,n=18)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;a.push(P(cx+r*k*Math.cos(t),Y+dy,cz+r*k*Math.sin(t)))}return a};
  const pp=(k,t,dy)=>P(cx+r*k*Math.cos(t),Y+dy,cz+r*k*Math.sin(t));
  let s=poly(ring(1,0),"#121118")+poly(ring(.9,.004),"#23222a");
  if(st==="steel"){s+=poly(ring(.68,.008),rc||"#9ea3ad")+poly(ring(.6,.01),rc?shade(rc,-.2):"#c3c7cf");
    for(let i=0;i<10;i++){const t=i/10*Math.PI*2;s+=poly([pp(.36,t-.1,.012),pp(.54,t-.07,.012),pp(.54,t+.07,.012),pp(.36,t+.1,.012)],"#5d616c")}
    return s+poly(ring(.2,.014,10),"#8d929c")+poly(ring(.6,.011).slice(2,7),"none",'stroke="rgba(255,255,255,.5)" stroke-width=".8"')}
  const rim=rc||(st==="bbs"?"#b9bcc4":"#c3c7d1"),hub=shade(rim,-.45);
  s+=poly(ring(.7,.008),shade(rim,-.15))+poly(ring(.64,.009),"#2b2c33");
  const N={5:5,6:6,multi:10,bmw:10,bbs:14,merc:8}[st]||5,w={5:.2,6:.17,multi:.07,bmw:.06,bbs:.05,merc:.15}[st]||.2;
  if(st==="merc"){s+=poly(ring(.62,.01),rim);for(let i=0;i<N;i++){const t=i/N*Math.PI*2+.2;s+=poly([pp(.38,t-.15,.012),pp(.55,t-.11,.012),pp(.55,t+.11,.012),pp(.38,t+.15,.012)],"#2e2f36")}}
  else for(let i=0;i<N;i++){const t=i/N*Math.PI*2+.3;s+=poly([pp(.13,t-w*1.4,.012),pp(.63,t-w*.55,.012),pp(.63,t+w*.55,.012),pp(.13,t+w*1.4,.012)],rim)}
  if(st==="bmw")for(let i=0;i<5;i++){const t=i/5*Math.PI*2+.3+Math.PI/5;s+=poly([pp(.13,t-.12,.013),pp(.63,t-.05,.013),pp(.63,t+.05,.013),pp(.13,t+.12,.013)],shade(rim,-.08))}
  return s+poly(ring(.17,.014,10),hub)+poly(ring(.09,.016,8),rim)+poly(ring(.66,.011).slice(1,7),"none",'stroke="rgba(255,255,255,.4)" stroke-width=".8"')}
/* lukturu formas: t = attālums no sāna malas, z = augstums (z1 = lukturu augšmala) */
const circP=(t,z,r,rz=r,n=14)=>{const a=[];for(let i=0;i<n;i++){const q=i/n*Math.PI*2;a.push([t+r*Math.cos(q),z+rz*Math.sin(q)])}return a};
function hlParts(st,z1){const R=(t0,t1,z0,zz)=>[[t0,z0],[t1,z0],[t1,zz],[t0,zz]];
  switch(st){
    case"rect":return[{p:R(.05,.36,z1-.12,z1),f:"H"},{p:R(.07,.24,z1-.105,z1-.015),f:"L"},{p:R(.26,.34,z1-.105,z1-.015),f:"L"},{p:R(.0,.05,z1-.1,z1-.02),f:"A"}];
    case"rectV":return[{p:R(.04,.26,z1-.21,z1),f:"C"},{p:R(.06,.24,z1-.19,z1-.06),f:"L"},{p:R(.06,.24,z1-.05,z1-.015),f:"A"}];
    case"round2":return[{p:circP(.17,z1-.075,.08),f:"C"},{p:circP(.17,z1-.075,.064),f:"L"},{p:circP(.17,z1-.075,.03),f:"I"}];
    case"por":return[{p:circP(.17,z1-.04,.085,.07),f:"C"},{p:circP(.17,z1-.04,.07,.057),f:"L"},{p:circP(.17,z1-.04,.03),f:"I"}];
    case"poro":return[{p:circP(.17,z1-.045,.09,.06),f:"H"},{p:circP(.15,z1-.045,.035),f:"I"},{p:circP(.22,z1-.045,.025),f:"I"}];
    case"round4":return[{p:R(.04,.36,z1-.14,z1-.005),f:"D"},{p:circP(.11,z1-.072,.062),f:"L"},{p:circP(.11,z1-.072,.026),f:"I"},{p:circP(.27,z1-.072,.055),f:"L"},{p:circP(.27,z1-.072,.023),f:"I"}];
    case"g4":case"g4a":return[{p:R(.04,.37,z1-.13,z1-.005),f:"G"},{p:circP(.12,z1-.068,.052),f:"L",ring:st==="g4a"},{p:circP(.12,z1-.068,.022),f:"I"},{p:circP(.27,z1-.068,.048),f:"L",ring:st==="g4a"},{p:circP(.27,z1-.068,.02),f:"I"},{p:R(.05,.36,z1-.128,z1-.118),f:"A"}];
    case"e46":return[{p:[[.03,z1-.005],[.38,z1-.02],[.45,z1-.055],[.44,z1-.1],[.38,z1-.13],[.07,z1-.135],[.03,z1-.1]],f:"G"},{p:circP(.13,z1-.066,.056),f:"L",ring:1},{p:circP(.13,z1-.066,.022),f:"I"},{p:circP(.3,z1-.072,.05),f:"L",ring:1},{p:circP(.3,z1-.072,.02),f:"I"},{p:[[.06,z1-.122],[.37,z1-.12],[.35,z1-.128],[.07,z1-.13]],f:"A"}];
    case"bmw60":return[{p:[[.04,z1-.01],[.38,z1-.03],[.43,z1-.07],[.33,z1-.1],[.08,z1-.11],[.04,z1-.08]],f:"G"},{p:circP(.12,z1-.055,.042),f:"L",ring:1},{p:circP(.25,z1-.06,.038),f:"L",ring:1}];
    case"bmwmod":return[{p:[[.04,z1-.02],[.1,z1],[.42,z1-.03],[.45,z1-.065],[.36,z1-.09],[.06,z1-.1]],f:"G"},{p:circP(.13,z1-.05,.04),f:"L",ring:1},{p:circP(.26,z1-.052,.036),f:"L",ring:1},{p:[[.1,z1-.006],[.42,z1-.034],[.42,z1-.042],[.1,z1-.016]],f:"W"}];
    case"oval4":return[{p:circP(.12,z1-.066,.068,.06),f:"C"},{p:circP(.12,z1-.066,.056,.05),f:"L"},{p:circP(.12,z1-.066,.022),f:"I"},{p:circP(.28,z1-.07,.06,.054),f:"C"},{p:circP(.28,z1-.07,.05,.045),f:"L"},{p:circP(.28,z1-.07,.02),f:"I"}];
    case"oval4m":return[{p:[[.04,z1-.06],[.08,z1-.005],[.3,z1-.01],[.37,z1-.05],[.33,z1-.12],[.1,z1-.13]],f:"G"},{p:circP(.12,z1-.065,.052,.048),f:"L"},{p:circP(.27,z1-.068,.047,.043),f:"L"},{p:circP(.12,z1-.065,.02),f:"I"},{p:circP(.27,z1-.068,.018),f:"I"}];
    case"tear":return[{p:[[.04,z1-.13],[.04,z1-.045],[.1,z1],[.34,z1-.012],[.41,z1-.05],[.3,z1-.1],[.14,z1-.14]],f:"H"},{p:circP(.13,z1-.065,.046),f:"L"},{p:circP(.26,z1-.045,.03),f:"L"},{p:circP(.13,z1-.065,.018),f:"I"}];
    case"wedge":return[{p:[[.04,z1-.105],[.04,z1-.035],[.11,z1],[.42,z1-.03],[.46,z1-.06],[.34,z1-.085],[.15,z1-.1]],f:"H"},{p:circP(.13,z1-.05,.036),f:"I"},{p:circP(.24,z1-.045,.028),f:"L"},{p:[[.08,z1-.088],[.32,z1-.075],[.33,z1-.068],[.09,z1-.08]],f:"W"}];
    default:return[{p:[[.04,z1-.065],[.08,z1-.005],[.44,z1-.025],[.47,z1-.048],[.38,z1-.07]],f:"H"},{p:[[.08,z1-.054],[.42,z1-.04],[.42,z1-.032],[.08,z1-.044]],f:"W"},{p:circP(.16,z1-.03,.022),f:"I"}]}}
function tlParts(st,z1,zBel){const R=(t0,t1,z0,zz)=>[[t0,z0],[t1,z0],[t1,zz],[t0,zz]];
  switch(st){
    case"tall":return[{p:R(.03,.15,zBel-.22,zBel+.14),f:"T"},{p:R(.05,.13,zBel-.08,zBel-.04),f:"W"}];
    case"box":return[{p:R(.04,.14,zBel-.2,zBel-.06),f:"T"}];
    case"L":return[{p:[[.03,z1],[.36,z1-.01],[.36,z1-.06],[.15,z1-.06],[.13,z1-.12],[.03,z1-.12]],f:"T"},{p:R(.05,.12,z1-.1,z1-.07),f:"W"}];
    case"wide":return[{p:[[.03,z1],[.42,z1-.01],[.4,z1-.06],[.03,z1-.07]],f:"T"},{p:[[.06,z1-.03],[.38,z1-.035],[.38,z1-.042],[.06,z1-.038]],f:"W"}];
    default:return[{p:R(.03,.33,z1-.1,z1),f:"T"},{p:R(.21,.29,z1-.08,z1-.03),f:"W"},{p:R(.05,.12,z1-.08,z1-.03),f:"A"}]}}
/* izometriskais auto */
function isoCar(c,x,y,o={}){
  const pr=carProf(c),sh=pr.s,LK=lookOf(c),rv=!!o.rev,TU=c.tune||[],tu=k=>TU.includes(k),{L,D0,D}=carDim(c);y+=(D0-D)/2;
  const suv=sh.t==="suv"||sh.t==="van",col=c.color,known=k=>c.faults.some(f=>f.key===k&&f.known&&!f.fix),nf=nightF(now());
  const GR=MODEL_G[c.make+" "+c.model]||MAKE_GR[c.make]||"",bx=!!sh.boxy,kD=D/1.42;
  const X=u=>rv?x+L-u:x+u,yN=y+D,{zBel,zR,zs,uw,wr,rA}=pr,snow=SNOWY&&!o.noSnow,tpA=bx?.035:sh.round?.13:.085,tp=u=>tpA*(Math.max(0,(.5-u)/.5)**2+Math.max(0,(u-(L-.5))/.5)**2),kF=(D-2*tpA)/1.42;
  const si=suv?.1:bx?.11:sh.round?.2:.16,gi=z=>.045+clamp((z-zBel)/Math.max(.1,zR-zBel),0,1)*(si-.045);
  const dk=shade(col,-.34),md=shade(col,-.1),lt=shade(col,.2);
  const glassCol=(nz)=>tu("tint")?"#0a0c12":nf>.5?mix("#141c2a","#2a3850",nz):mix("#233650","#86aed6",clamp(nz,0,1));
  const sideCol=shade(col,-.06);
  let s=poly([P(x-.25,y-.12,0),P(x+L+.3,y-.12,0),P(x+L+.3,yN+.3,0),P(x-.25,yN+.3,0)],"rgba(0,0,0,.42)",'filter="url(#cshB)"');
  s+=qZ(x+.1,y+.08,x+L-.1,yN-.05,.004,"rgba(0,0,0,.35)");
  const NEON=["#2ef2ff","#ff3df0","#7cff4f","#5b6bff"][(c.id?c.id.charCodeAt(c.id.length-1):0)%4];
  if(tu("neon"))s+=poly([P(x-.15,y-.1,0),P(x+L+.15,y-.1,0),P(x+L+.15,yN+.12,0),P(x-.15,yN+.12,0)],NEON,`opacity="${(.35+nf*.4).toFixed(2)}" filter="url(#cshB)"`);
  s+=box(x+.15,y+.1,.1,L-.3,D-.2,zs-.08,"#15141b");
  // izspiestās virsmas (no aizmugures uz priekšu)
  const strips=(p,yl,yr,glassFn)=>{const n=p.length,sg=areaP(p)>0?1:-1,items=[];
    for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],du=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(du,dz);if(l<1e-5)continue;
      const nu=dz/l*sg,nz=-du/l*sg,nx=rv?-nu:nu;if(nx+nz<=.02)continue;
      const mz=(a[1]+b[1])/2,mu=(a[0]+b[0])/2,dark=mz<wr+rA*.95&&nz<.5&&Math.abs(mu-uw[0])<rA+.02||mz<wr+rA*.95&&nz<.5&&Math.abs(mu-uw[1])<rA+.02;
      const gl=glassFn&&glassFn(mu,nz);
      let f=dark?"#121118":gl?glassCol(nz):snow&&nz>.86?"#f2f5fa":shade(col,clamp(.24*nz-.36*Math.max(nx,0)+.04,-.5,.4));
      let q=[P(X(a[0]),yl(a[1],a[0]),a[1]),P(X(b[0]),yl(b[1],b[0]),b[1]),P(X(b[0]),yr(b[1],b[0]),b[1]),P(X(a[0]),yr(a[1],a[0]),a[1])];
      let sv=poly(q,gl?shade(col,clamp(.2*nz-.3*Math.max(nx,0),-.5,.4)):f,`stroke="${gl?shade(col,clamp(.2*nz-.3*Math.max(nx,0),-.5,.4)):f}" stroke-width=".5" stroke-linejoin="round"`);
      if(gl){const pl=.075*kD;sv+=poly([P(X(a[0]),yl(a[1],a[0])+pl,a[1]),P(X(b[0]),yl(b[1],b[0])+pl,b[1]),P(X(b[0]),yr(b[1],b[0])-pl,b[1]),P(X(a[0]),yr(a[1],a[0])-pl,a[1])],f,`stroke="${f}" stroke-width=".5"`)}
      items.push({d:X(mu)+mz,s:sv})}
    return items.sort((a,b)=>a.d-b.d).map(i=>i.s).join("")};
  s+=strips(pr.body,(z,u)=>y+tp(u),(z,u)=>yN-tp(u));
  const ghY=(z,u)=>yN-gi(z)-tp(u),ghG=(mu,nz)=>nz<.9&&(mu>pr.uR2-.05||mu<pr.uR1+.05);
  s+=strips(pr.gh,(z,u)=>y+gi(z)+tp(u),ghY,ghG);
  // vējstikla atspīdums
  {const zt=zR-.06,zb2=zBel+.06,uT=edgeU(pr.gh,zt,!0),uB=edgeU(pr.gh,zb2,!0);if(uT!==null&&uB!==null){const yy=y+D*.32;
    s+=poly([P(X(uT)+(rv?-.01:.01),yy,zt),P(X(uT)+(rv?-.01:.01),yy+.14,zt),P(X(uB)+(rv?-.01:.01),yy+.32,zb2),P(X(uB)+(rv?-.01:.01),yy+.18,zb2)],"rgba(255,255,255,.16)")}}
  // salona sāns ar logiem
  const GP=(pts,f,ex="")=>poly(pts.map(([u,z])=>P(X(u),ghY(z,u),z)),f,ex);
  s+=GP(pr.gh,shade(col,-.02),`stroke="${shade(col,-.02)}" stroke-width=".4"`);
  const dlo=clipP(insetP(pr.gh,.045),p=>p[1]-(zBel+.03));
  if(dlo.length>2){const zq=zBel+.05,a=edgeU(dlo,zq,!1),b=edgeU(dlo,zq,!0);
    if(a!==null&&b!==null){const w=b-a,t=sh.t,cuts=t==="coupe"?[b-w*.66]:t==="wagon"||suv?[a+w*.22,b-w*.5]:t==="hatch"?[b-w*.52]:[b-w*.5];
      const bounds=[a-1,...cuts,b+1],wins=[],bp=.04;
      for(let i=0;i<bounds.length-1;i++){const lo=bounds[i]+(i?bp:0),hi=bounds[i+1]-(i<bounds.length-2?bp:0);let wp=clipP(clipP(dlo,p=>p[0]-lo),p=>hi-p[0]);
        if(i===0&&sh.kink&&wp.length>2)wp=clipP(wp,p=>(p[0]-a)/.13+(p[1]-zBel-.03)/.11-1);
        if(wp.length>2)wins.push(wp)}
      if(LK.bp)s+=GP(dlo,"#15161c");
      const gl=known("glass")?"url(#glassC)":tu("tint")?"#0a0c12":"url(#glassG)",trim=LK.mold==="chrome"||sh.chrome?'stroke="#dfe3ea" stroke-width=".9"':'stroke="#101016" stroke-width=".6"';
      for(const wp of wins)s+=GP(LK.bp?insetP(wp,.012):wp,gl,trim);
      const w0=wins[wins.length-1];if(w0){const zA=zBel+.05,zB=zR-.08,u0=edgeU(w0,zA,!1),u1=edgeU(w0,zB,!1);
        if(u0!==null&&u1!==null)s+=GP([[u0+.06,zA],[u0+.16,zA],[u1+.13,zB],[u1+.07,zB]],"rgba(255,255,255,.2)")}}}
  // riteņu nišas
  for(const uc of uw){const a=[];for(let i=0;i<=12;i++){const th=i/12*Math.PI;a.push(P(X(uc+rA*Math.cos(th)),yN-.04,Math.max(zs,wr+pr.lo+rA*Math.sin(th))))}s+=poly(a,"#0d0c12")}
  // virsbūves sāns
  const SP=(pts,f,ex="")=>poly(pts.map(([u,z])=>P(X(u),yN-tp(u),z)),f,ex),band=(z0,z1,u0=-1,u1=L+1)=>clipP(clipP(clipP(clipP(pr.body,p=>p[1]-z0),p=>z1-p[1]),p=>p[0]-u0),p=>u1-p[0]);
  const bump=LK.bump,bC=bump==="chrome"?"#d6dae2":bump==="black"?"#25242b":null;
  s+=SP(pr.body,sideCol)+SP(pr.body,"url(#sideSh)");
  s+=SP(band(-1,zs+.09),"rgba(0,0,0,.22)")+SP(band(zBel-.085,zBel-.045),"rgba(255,255,255,.22)")+SP(band(zBel-.16,zBel-.15),"rgba(0,0,0,.18)");
  if(c.clean<65)s+=SP(band(-1,zs+.25),"#5a3c1f",`opacity="${((65-c.clean)/80).toFixed(2)}"`);
  if(LK.mold==="strip")s+=SP(band(zs+.13,zs+.165,uw[0]+rA+.02,uw[1]-rA-.02),"#1d1c23");
  if(LK.mold==="clad")s+=SP(band(-1,zs+.11),shade(col,-.22))+SP(band(zs+.105,zs+.113),"rgba(225,229,236,.55)");
  if(LK.mold==="chrome")s+=SP(band(zs+.15,zs+.17),"#dfe3ea");
  if(sh.chrome||LK.mold==="chrome")s+=SP(band(zBel-.02,zBel),"#dfe3ea");
  if(tu("kit")||LK.kit)s+=SP(band(-1,zs+.04,uw[0]+rA,uw[1]-rA),"#17161d");
  if(bC){s+=SP(band(.12,.32,-1,uw[0]-rA-.03),bC)+SP(band(.12,.32,uw[1]+rA+.03,L+1),bC)}
  if(o.police)s+=SP(band(zs+.1,zs+.24),"#2a55c9")+faceText(x+L/2,yN+.006,zs+.135,"POLICIJA",7,"#fff");
  if(known("rust")||known("frame"))s+=[uw[0]-rA-.15,uw[0]+rA+.12,uw[1]-rA-.2,uw[1]+rA+.08].map(u=>SP(band(zs-.04,zs+.13,u,u+.17),"#8a4a1c",'opacity=".85"')).join("");
  if(known("scratch"))s+=`<polyline points="${pt([[L*.3,zBel-.12],[L*.42,zBel-.17],[L*.55,zBel-.1],[L*.68,zBel-.15]].map(([u,z])=>P(X(u),yN+.005,z)))}" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>`;
  if(known("dent"))s+=SP(band(zs+.05,zBel-.1,uw[0]+rA+.05,uw[0]+rA+.45),"rgba(0,0,0,.28)");
  // durvju šuves, rokturi
  {const zq=zBel+.05,dl=dlo.length>2?dlo:pr.gh,a=edgeU(dl,zq,!1),b=edgeU(dl,zq,!0)||pr.uWs;
    const uF=Math.min(b+.04,uw[1]-rA-.03),w=b-(a??b-1),uB=sh.t==="coupe"?b-w*.66:sh.t==="wagon"||suv?b-w*.5:sh.t==="hatch"?b-w*.52:b-w*.5;
    const doors=sh.t==="coupe"?[uF,uB+.02]:[uF,uB,Math.max(uw[0]+rA*.7,(a??0)+.02)],ln=(u,z0)=>`<polyline points="${pt([P(X(u),yN+.003,zBel-.005),P(X(u),yN+.003,z0)])}" stroke="rgba(0,0,0,.42)" stroke-width=".7"/>`;
    doors.forEach((u,i)=>{s+=ln(u,i===doors.length-1&&sh.t!=="coupe"?wr+rA*.7:zs+.03)});
    for(let i=1;i<doors.length;i++){const u=doors[i]+.08;s+=SP([[u,zBel-.1],[u+.15,zBel-.1],[u+.15,zBel-.075],[u,zBel-.075]],LK.mold==="chrome"||sh.chrome?"#e2e5ea":shade(col,-.4))}
    s+=SP([[uw[1]+rA*.4,zs+.2],[uw[1]+rA*.4+.06,zs+.2],[uw[1]+rA*.4+.06,zs+.225],[uw[1]+rA*.4,zs+.225]],"#f0a43a")}
  s+=poly(pr.body.map(([u,z])=>P(X(u),yN-tp(u),z)),"none",'stroke="rgba(10,8,20,.45)" stroke-width=".6" stroke-linejoin="round"');
  // sejas plakne: priekša (vai aizmugure, ja brauc pretī)
  const zFT=rv?pr.zD:pr.zFT,fu=z=>{const u=edgeU(pr.out,Math.min(z,zFT-.006),!rv);return u===null?(rv?0:L):u},FX=z=>X(fu(z))+.004;
  const FP=(t,z,near)=>P(FX(z),near?yN-tpA-t*kF:y+tpA+t*kF,z),FC=(lat,z)=>P(FX(z),y+D/2+lat*kF,z);
  const both=(pts,f,ex="")=>poly(pts.map(([t,z])=>FP(t,z,0)),f,ex)+poly(pts.map(([t,z])=>FP(t,z,1)),f,ex),cen=(pts,f,ex="")=>poly(pts.map(([l,z])=>FC(l,z)),f,ex);
  const fz0=.15,fH=zFT-fz0,bt=fz0+Math.min(.2,fH*.36);
  if(bC)s+=cen([[-1,fz0],[1,fz0],[1,bt],[-1,bt]].map(([l,z])=>[l*(D/2-tpA)/kF,z]),bC);else s+=cen([[-.7,bt],[.7,bt],[.7,bt+.008],[-.7,bt+.008]],"rgba(0,0,0,.3)");
  s+=cen([[-.5,fz0+.01],[.5,fz0+.01],[.5,fz0+.025],[-.5,fz0+.025]],"rgba(0,0,0,.35)");
  if(!rv){
    const z1=zFT-.025,hl=LK.hl,lens=nf>.35?"#fffbe0":"#c8d2de",FL={H:"#8b939f",G:"#6d7581",C:"#d3d7de",D:"#2a2a31",L:lens,I:nf>.35?"#ffffff":"#eef2f7",A:"#e8a040",W:nf>.35?"#ffffff":"#f4f7fb"};
    // bampera ieplūde, numurs, miglas lukturi
    s+=cen([[-.24,fz0+.02],[.24,fz0+.02],[.22,fz0+.075],[-.22,fz0+.075]],"#141319");
    if(LK.era>=1)s+=both(circP(.13,fz0+.05,.028),"#d9dde5");
    s+=cen([[-.17,bt-.1],[.17,bt-.1],[.17,bt-.02],[-.17,bt-.02]],"#f4f5f7",'stroke="#222" stroke-width=".4"')+cen([[-.17,bt-.1],[-.135,bt-.1],[-.135,bt-.02],[-.17,bt-.02]],"#2a4fa3");
    if(tu("kit")||LK.kit)s+=cen([[-.6,fz0-.03],[.6,fz0-.03],[.6,fz0+.01],[-.6,fz0+.01]],"#15141b");
    // reste
    const gz0=Math.max(bt+.01,z1-.15),gz1=z1-.005,CH='stroke="#d9dde5" stroke-width=".8"';
    if(GR==="kidney"){const e=LK.era,h=e===0?.1:e===1?.125:.14,w=e>=2?.13:.115,ztop=gz1-(e===0?.02:0),zb3=ztop-h;
      for(const sg of [-1,1]){const l0=sg*.015,l1=sg*(.015+w);const pts=[[l0,zb3+.02],[l0,ztop-.01],[(l0+l1)/2,ztop+(e===1?.012:0)],[l1,ztop-.015],[l1,zb3+.015],[(l0+l1)/2,zb3]];
        s+=cen(pts,"#121117",'stroke="#cfd3da" stroke-width=".8" stroke-linejoin="round"');for(let i=1;i<4;i++){const l=l0+(l1-l0)*i/4;s+=`<polyline points="${pt([FC(l,zb3+.015),FC(l,ztop-.015)])}" stroke="#5a5c66" stroke-width=".7"/>`}}
      s+=cen(circP(0,zFT-.008,.022,.014,10),"#1d4fa3",'stroke="#fff" stroke-width=".5"')}
    else if(GR==="merc"||c.make==="Mercedes"&&GR!=="gkl"){const old=LK.era<=1;
      if(old){s+=cen([[-.11,gz0-.02],[.11,gz0-.02],[.11,zFT],[-.11,zFT]],"#1c1c23",'stroke="#e6e8ee" stroke-width="1.1"');for(let i=1;i<5;i++){const z=gz0-.02+(zFT+.02-gz0)*i/5;s+=cen([[-.1,z],[.1,z],[.1,z+.008],[-.1,z+.008]],"#9a9ea8")}
        s+=cen(circP(0,zFT+.045,.022),"none",'stroke="#eef0f4" stroke-width="1.2"')}
      else{s+=cen([[-.2,gz0-.03],[.2,gz0-.03],[.17,gz1],[-.17,gz1]],"#1a1a21",'stroke="#e5e7ec" stroke-width="1"');for(const z of [gz0+.02,gz0+.07])s+=cen([[-.19,z],[.19,z],[.19,z+.012],[-.19,z+.012]],"#dfe2e8");
        s+=cen(circP(0,(gz0+gz1)/2-.015,.045),"#1a1a21",'stroke="#f2f3f6" stroke-width="1.3"')+`<polyline points="${pt([FC(0,(gz0+gz1)/2+.03),FC(0,(gz0+gz1)/2-.015),FC(-.04,(gz0+gz1)/2-.04)])}" stroke="#f2f3f6" stroke-width="1" fill="none"/><polyline points="${pt([FC(0,(gz0+gz1)/2-.015),FC(.04,(gz0+gz1)/2-.04)])}" stroke="#f2f3f6" stroke-width="1"/>`}}
    else if(GR==="frame"){const sf=LK.y0>=2004;
      if(sf)s+=cen([[-.2,gz1],[.2,gz1],[.21,gz1-.06],[.18,fz0+.04],[-.18,fz0+.04],[-.21,gz1-.06]],"#141319",'stroke="#d9dde5" stroke-width="1.1" stroke-linejoin="round"');
      else s+=cen([[-.17,gz0+.02],[.17,gz0+.02],[.17,gz1-.01],[-.17,gz1-.01]],"#141319",LK.era>=1?'stroke="#d9dde5" stroke-width="1"':"");
      for(let i=1;i<5;i++){const z=(sf?fz0+.04:gz0+.02)+(gz1-(sf?fz0+.04:gz0+.02))*i/5;s+=cen([[-.16,z],[.16,z],[.16,z+.008],[-.16,z+.008]],"rgba(255,255,255,.22)")}
      for(let i=0;i<4;i++)s+=cen(circP(-.075+i*.05,gz1-.035,.026,.022,12),"none",'stroke="#e6e9ee" stroke-width=".8"')}
    else if(GR==="lada"){s+=cen([[-.36,gz0],[.36,gz0],[.36,gz1],[-.36,gz1]],"#cfd3da");for(let i=0;i<9;i++){const l=-.33+i*.0825;s+=cen([[l,gz0+.01],[l+.04,gz0+.01],[l+.04,gz1-.01],[l,gz1-.01]],"#2a2a33")}}
    else if(GR==="volvo"){s+=cen([[-.16,gz0],[.16,gz0],[.16,gz1],[-.16,gz1]],"#16151c",CH)+`<polyline points="${pt([FC(-.15,gz0+.01),FC(.15,gz1-.01)])}" stroke="#d9dde5" stroke-width="1.1"/>`}
    else if(GR==="slim")s+=cen([[-.2,gz1-.05],[.2,gz1-.05],[.2,gz1-.01],[-.2,gz1-.01]],"#18171f",CH);
    else if(GRS[GR]){const sc=(zFT-fz0)/.5;s+=grillSvg(GRS[GR],0,0,0,D,(l,v)=>FC(l/kF,fz0+.02+(v-.06)*sc*.85))}
    else{s+=cen([[-.18,gz0],[.18,gz0],[.18,gz1],[-.18,gz1]],sh.chrome||sh.grille?"#c9ced8":"#1d1c24");for(let i=1;i<4;i++){const z=gz0+(gz1-gz0)*i/4;s+=cen([[-.17,z],[.17,z],[.17,z+.01],[-.17,z+.01]],"rgba(0,0,0,.35)")}}
    // lukturi
    for(const q of hlParts(hl,z1)){s+=both(q.p,FL[q.f]||lens,q.f==="C"||q.f==="H"||q.f==="G"?'stroke="#15141b" stroke-width=".6"':"");if(q.ring)s+=both(q.p,"none",`stroke="${nf>.35?"#ffffff":"#e9eef6"}" stroke-width=".7"`)}
    if(nf>.35){const g=(nf*.95).toFixed(2);for(const near of [0,1]){const[a,b]=FP(.18,z1-.06,near);s+=`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="9" fill="url(#hlG)" opacity="${g}"/>`}}
  }else{
    const z1=sh.t==="sedan"||sh.t==="coupe"?pr.zD-.03:Math.min(pr.zD-.05,zBel+.04),red=nf>.35?"#ff4a4a":"#c42a2a",FL={T:red,W:"#eef0f4",A:"#f0a43a"};
    s+=cen([[-.17,bt+.01],[.17,bt+.01],[.17,bt+.09],[-.17,bt+.09]],"#f4f5f7",'stroke="#222" stroke-width=".4"')+cen([[-.17,bt+.01],[-.135,bt+.01],[-.135,bt+.09],[-.17,bt+.09]],"#2a4fa3");
    for(const q of tlParts(LK.tl,z1,zBel))s+=both(q.p,FL[q.f],'stroke="#3a0d0d" stroke-width=".5"');
    if(sh.spare)s+=cen(circP(0,(zBel+fz0)/2+.05,.17),"#1b1a22")+cen(circP(0,(zBel+fz0)/2+.05,.1),shade(col,-.2));
    if(nf>.35){const g=(nf*.95).toFixed(2);for(const near of [0,1]){const[a,b]=FP(.15,z1-.05,near);s+=`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="6" fill="url(#tlG)" opacity="${g}"/>`}}
  }
  // riteņi
  const rimC=tu("rims")?["#d9b54a","#1b1b22","#e8e8ee","#c0392b"][(c.year||0)%4]:null,rs=tu("rims")?"multi":LK.rim;
  for(const uc of uw)s+=`<ellipse cx="${P(X(uc),yN,0)[0].toFixed(1)}" cy="${P(X(uc),yN,0)[1].toFixed(1)}" rx="${(wr*U*1.1).toFixed(1)}" ry="${(wr*U*.35).toFixed(1)}" fill="rgba(0,0,0,.4)"/>`+isoWheel(X(uc),yN+.01,wr,wr,rimC,rs);
  // spogulis
  if(!known("mirror")){const um=pr.uWs-.12,xm=Math.min(X(um-.06),X(um+.06));s+=box(xm,yN-.03,zBel-.01,.12,.13,.09,dk,{top:lt,left:md})}
  // reliņi, spoileri, tūnings
  if(sh.rails){const zr=zR+.035,u0=pr.uR1+.08,u1=pr.uR2-.12;for(const yy of [y+gi(zR)+.08,yN-gi(zR)-.08])s+=`<polyline points="${pt([P(X(u0),yy,zr),P(X(u1),yy,zr)])}" stroke="#25242c" stroke-width="2.4" stroke-linecap="round"/>`}
  const hat=sh.t==="hatch"||sh.t==="van"||sh.t==="wagon"||suv;
  if(sh.spoiler||tu("wing")){if(hat){const u0=pr.uR1-.02;s+=box(Math.min(X(u0),X(u0+.28)),y+gi(zR)+.04,zR-.03,.28,D-2*gi(zR)-.08,.05,tu("kit")?"#111":dk,{top:tu("kit")?"#262530":md})}
    else{const big=tu("wing"),zw=pr.zD+(big?.16:.02),u0=.02,wx=Math.min(X(u0),X(u0+(big?.32:.2)));
      if(big)for(const yy of [y+.3,yN-.35])s+=box(Math.min(X(.14),X(.19)),yy,pr.zD-.02,.05,.05,.18,"#111");
      s+=box(wx,y+.08,zw,big?.32:.2,D-.16,.05,big&&tu("kit")?"#111":dk,{top:big&&tu("kit")?"#222":md})}}
  if(tu("pipe")){const[ea,eb]=P(X(rv?L+.02:-.02),yN-.35,.2);s+=`<ellipse cx="${ea.toFixed(1)}" cy="${eb.toFixed(1)}" rx="3.2" ry="2.4" fill="#2a2a2f" stroke="#cfd3da" stroke-width="1.1"/>`}
  if(o.light){const um=(pr.uR1+pr.uR2)/2,[a,b]=P(X(um),y+D/2,zR+.02);s+=`<rect x="${a-8}" y="${b-6}" width="16" height="5" rx="2"><animate attributeName="fill" values="#2f6bff;#ff3048;#2f6bff" dur=".7s" repeatCount="indefinite"/></rect>`}
  if(known("glass")){const zm=(zBel+zR)/2,um=edgeU(pr.gh,zm,!rv);if(um!==null)s+=`<polyline points="${pt([P(X(um)+(rv?-.01:.01),y+D*.4,zm+.08),P(X(um)+(rv?-.01:.01),y+D*.55,zm),P(X(um)+(rv?-.01:.01),y+D*.5,zm-.08)])}" stroke="#fff" fill="none" stroke-width="1"/>`}
  if(known("smoke")){const[px,py]=P(X(rv?L+.3:-.3),y+D*.5,.4);s+=`<g fill="#c9c4e6" opacity=".55"><circle cx="${px}" cy="${py}" r="5"/><circle cx="${px-7}" cy="${py-7}" r="7"/><circle cx="${px-15}" cy="${py-15}" r="9"/></g>`}
  return s;
}
function slotPos(i,n){if(n===2)return[[7.4,5.4],[7.4,7.9]][i];const col=Math.floor(i/4),row=i%4;return[6+col*4.1,3.9+row*2.15]}
const BUILD_POS={jack:[[.9,4.6],[2.8,4.6],[.9,5.9],[2.8,5.9]],lift:[[.9,7.3]],wash:[[.9,9.7]],coffee:[[3.3,9.8]],shelf:[[3.1,10.9]],dog:[[4.42,6.15]],lamp:[[4.6,3.9]],neon:[[13.3,H+.5]]};
function buildIcon(k){
  const DM={jack:[1.6,1,.4],shelf:[1.5,.6,1.6],wash:[1.8,1.2,1.75],coffee:[.7,.6,1.45],lamp:[.6,.6,2.75],lift:[3.6,1.8,2.3],neon:[1.75,.2,2.35],dog:[.7,.7,.9],flags:[2.4,.3,1.9]}[k];
  if(!DM)return BUILDS[k].ic;
  const[w,d,h]=DM,a=-.25,b=w+.25,ya=-.25,yb=d+.25;
  let body;
  if(k==="flags"){const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(P(t*2.4,.1,1.65-Math.sin(t*Math.PI)*.45))}
    body=box(-.05,0,0,.12,.12,1.75,"#777")+box(2.33,0,0,.12,.12,1.75,"#777")+`<polyline points="${pt(pts)}" stroke="#444" fill="none"/>`+pts.slice(1,-1).map((p,i)=>`<path d="M${(p[0]-4).toFixed(1)},${p[1].toFixed(1)} l8,0 l-4,9 Z" fill="${["#ff7a45","#3ddc97","#ffd36b","#6fc3ff"][i%4]}"/>`).join("")}
  else body=buildSvg(k,0,0,0);
  const pts=[P(a,ya,0),P(b,ya,0),P(b,yb,0),P(a,yb,0),P(a,ya,h+.2),P(b,ya,h+.2),P(0,d,0)],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  const vx=Math.min(...xs)-3,vy=Math.min(...ys)-6,vw=Math.max(...xs)-vx+3,vh=Math.max(...ys)-vy+6+(k==="dog"?8:0);
  return `<svg viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" width="56" height="48" preserveAspectRatio="xMidYMid meet" style="overflow:visible">${qZ(a,ya,b,yb,0,"#3c3f4e")+qY(a,b,yb,-.08,0,"#24252f")+qX(b,ya,yb,-.08,0,"#1c1d25")}${body}</svg>`;
}
function buildSvg(k,x,y,nf){
  switch(k){
    case"jack":return qZ(x,y,x+1.6,y+1,.01,"#3a3a46")+box(x+.2,y+.2,0,.3,.3,.35,"#c33")+box(x+1.1,y+.2,0,.3,.3,.35,"#c33")+box(x+.2,y+.6,0,.3,.3,.35,"#c33")+box(x+1.1,y+.6,0,.3,.3,.35,"#c33");
    case"shelf":return box(x,y,0,1.5,.6,1.5,"#7a6a55")+[.4,.8,1.2].map(z=>qY(x,x+1.5,y+.601,z,z+.06,"#4a3e30")).join("")+box(x+.15,y+.1,.45,.4,.4,.3,"#c9a35c")+box(x+.8,y+.1,.85,.5,.4,.3,"#5c8ac9");
    case"wash":return qZ(x-.1,y-.1,x+1.8,y+1.2,.01,"#4f8fc9")+box(x,y,0,.15,.15,1.6,"#bbb")+box(x,y,1.5,1.4,.15,.12,"#bbb")+`<g fill="#9fd8ff" opacity=".8">${[.3,.7,1.1].map(dx=>{const[a,b]=P(x+dx,y+.1,1.3);return`<circle cx="${a}" cy="${b+6}" r="2"/><circle cx="${a}" cy="${b+13}" r="1.6"/>`}).join("")}</g>`;
    case"coffee":return box(x,y,0,.7,.6,1.4,"#c2412d",{left:"#a33522"})+qY(x+.12,x+.58,y+.601,.8,1.25,nf>.4?"#ffe08a":"#2a2a33")+faceText(x+.35,y+.601,.6,"☕",9,"#fff");
    case"flags":{let s="";const a=P(5.4,3.3,1.6),b=P(18,3.3,1.6),pts=[];for(let i=0;i<=18;i++){const tt=i/18;pts.push([a[0]+(b[0]-a[0])*tt,a[1]+(b[1]-a[1])*tt+Math.sin(tt*Math.PI)*10])}
      s+=box(5.3,3.2,0,.12,.12,1.7,"#777")+box(17.9,3.2,0,.12,.12,1.7,"#777");s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" stroke="#444" fill="none"/>`;
      pts.forEach((p,i)=>{if(i%1===0)s+=`<path d="M${p[0]-4},${p[1]} l8,0 l-4,9 Z" fill="${["#ff7a45","#3ddc97","#ffd36b","#6fc3ff"][i%4]}"/>`});return s}
    case"lamp":{const[a,b]=P(x+.3,y+.3,2.6);return box(x+.25,y+.25,0,.12,.12,2.6,"#555")+box(x,y,2.5,.6,.35,.18,"#333")+(nf>.3?`<ellipse cx="${a}" cy="${b+50}" rx="70" ry="34" fill="#ffe08a" opacity="${.18*nf}"/><circle cx="${a}" cy="${b+4}" r="5" fill="#fff6c2"/>`:"")}
    case"lift":return qZ(x-.1,y,x+3.6,y+1.8,.01,"#3a3a46")+box(x,y,0,.25,.25,2.2,"#e8b730")+box(x+3.2,y,0,.25,.25,2.2,"#e8b730")+box(x,y,2.1,3.45,.25,.15,"#e8b730");
    case"neon":return box(x,y,0,.12,.12,1.8,"#555")+box(x+1.3,y,0,.12,.12,1.8,"#555")+box(x-.1,y,1.6,1.65,.18,.7,"#251a40")+faceText(x+.72,y+.181,1.78,"A-PLACIS",9,nf>.3?"#ff9bf0":"#ff7a45");
    case"dog":return box(x,y,0,.66,.7,.55,"#8a5a2e")+roof(x,y,.55,.66,.7,.3,"#6b3a20","#8a5a2e")+qY(x+.18,x+.48,y+.701,0,.36,"#2a1c12")+(()=>{const[a,b]=P(x+.3,y+1.25,0);return`<text x="${a}" y="${b}" font-size="16">🐕</text>`})();
  }
  return "";
}
function trashSvg(t){const[a,b]=P(t.x,t.y,0);const e={tire:"🛞",bottle:"🍾",bag:"🛍️",can:"🥫",box:"📦"}[t.k];
  return `<g class="trash" onclick="event.stopPropagation();collectTrash('${t.id}')"><circle cx="${a}" cy="${b-4}" r="17" fill="transparent"/><ellipse cx="${a}" cy="${b}" rx="9" ry="4" fill="rgba(0,0,0,.3)"/><text x="${a}" y="${b-1}" font-size="13" text-anchor="middle">${e}</text></g>`}
// ===== Lielās ēkas pēc ceļa uz impēriju =====
function glassHall(x,y,w,d,h,nf,o={}){const lit=nf>.35;let s=box(x,y,0,w,d,h,o.c||"#9fd3ef",{left:lit?"#ffe9a8":(o.f||"#bfe4f7"),right:o.r||"#86bcd8",top:o.t||"#dfeef7",ex:'opacity=".93"'});
  for(let i=1;i*1.12<w;i++)s+=qY(x+i*1.12,x+i*1.12+.08,y+d+.001,0,h,o.m||"#e9eef2");
  if(o.floors)for(let f=1;f<o.floors;f++)s+=qY(x,x+w,y+d+.002,h*f/o.floors-.06,h*f/o.floors+.06,o.m||"#e9eef2");
  if(o.label)s+=box(x,y,h,w,d,.55,o.band||"#2b2150")+faceText(x+w/2,y+d+.001,h+.35,o.label,o.fs||12,o.lc||"#ff7a45");
  return s}
function officeBox(x,y,w,d,h,nf,col,rows){const lit=nf>.35;let s=box(x,y,0,w,d,h,col);
  for(let r=0;r<rows;r++)for(let i=0;i<Math.floor(w/1.1);i++)s+=qY(x+.3+i*1.1,x+.9+i*1.1,y+d+.001,.7+r*(h/rows),1.4+r*(h/rows),lit&&(i+r)%3?"#ffd36b":"#9cc7e8");
  return s}
function serviceHall(x,y,w,d,h,nf,doors,label){let s=box(x,y,0,w,d,h,"#5c6a78",{top:"#46515c"});
  for(let i=0;i<doors;i++){const dx=x+.4+i*(w-.4)/doors;s+=qY(dx,dx+(w-.4)/doors-.4,y+d+.001,0,h*.62,"#3a434d")+[0,1,2,3].map(j=>qY(dx,dx+(w-.4)/doors-.4,y+d+.002,.2+j*.4,.24+j*.4,"#2a3138")).join("")}
  return s+faceText(x+w/2,y+d+.002,h*.82,label||"SERVISS",8,"#fff")}
function flagRow(x0,x1,y,n){let s="";for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/Math.max(1,n-1);s+=box(x,y,0,.06,.06,2.6,"#ddd")+qY(x+.06,x+.7,y+.03,1.9,2.55,["#ff7a45","#ffc83d","#3ddc97","#6fc3ff"][i%4])}return s}
function bigBuild(add,t,nf){const ln=esc(lotName().toUpperCase());
  if(t===3){add(5,officeBox(.8,.8,2.8,2.4,2.4,nf,"#f0ece2",1)+box(.7,.7,2.4,3,2.6,.25,"#ff7a45")+faceText(2.2,3.302,2.6,"BIROJS",8,"#2a1200"));
    add(9,serviceHall(4.6,.7,5.6,2.7,2.8,nf,2));add(11.5,flagRow(1,10,3.7,6))}
  else if(t===4){add(5.5,officeBox(.6,.6,4.6,2.8,4.4,nf,"#e9e4d6",2)+box(.5,.5,4.4,4.8,3,.3,"#3b3355")+box(1.2,1.9,4.7,3.4,.2,1.1,"#ff7a45",{left:"#ff7a45",top:"#c95a30"})+faceText(2.9,2.101,5.25,ln.slice(0,14),10,"#2a1200"));
    add(10,serviceHall(5.8,.7,5.8,2.7,3,nf,3));add(12,flagRow(.8,11.4,3.8,8))}
  else if(t===5)add(7.8,glassHall(.6,.6,12.4,3.2,3.2,nf,{label:ln+" · AUTO SALONS",fs:13}));
  else if(t===6){add(6,glassHall(.6,.6,9,3.2,3.4,nf,{label:ln,fs:12}));add(11.5,serviceHall(9.9,.6,3.4,3,3.2,nf,1,"SERVISS"))}
  else if(t===7)add(7.8,glassHall(.6,.6,12.6,3.2,5,nf,{floors:2,label:"PREMIUM · "+ln,band:"#141020",lc:"#e6c35c",m:"#e6c35c",fs:13}));
  else if(t===8){add(4,glassHall(.6,.6,3.4,3.2,7,nf,{floors:6,c:"#7fb4d6",r:"#5f93b6",label:"A",fs:16}));add(9,glassHall(4.3,.6,8.9,3.2,3.6,nf,{floors:1,label:ln+" · CENTRS",fs:12}))}
  else if(t>=9){add(4,glassHall(.6,.6,3.6,3.4,7.6,nf,{floors:7,c:"#2c3a55",f:"#4d6a9a",r:"#22304a",t:"#5a6f99",m:"#e6c35c",label:"A-P",band:"#e6c35c",lc:"#141020",fs:15}));
    add(9,glassHall(4.5,.6,8.8,3.2,4.2,nf,{floors:2,band:"#141020",lc:"#e6c35c",m:"#e6c35c",label:ln+" · BALTIJA",fs:12}));add(12.5,flagRow(5,13,3.95,6))}
}
// ===== Pagalma detaļas: mucas, riepas, malka, siltumnīca, darba vieta, plaukts, kaķis =====
function cyl(x,y,r,h,col,o={}){const[a,b]=P(x,y,0),[c,d]=P(x,y,h),rx=r*U*1.22,ry=r*U*.7;
  let s=`<ellipse cx="${a}" cy="${b+1.5}" rx="${rx*1.25}" ry="${ry*1.1}" fill="rgba(10,8,20,.28)"/>`;
  s+=`<path d="M${a-rx},${d} L${a-rx},${b} A${rx},${ry} 0 0 0 ${a},${b+ry} L${a},${d+ry} A${rx},${ry} 0 0 1 ${a-rx},${d} Z" fill="${shade(col,-.04)}"/>`;
  s+=`<path d="M${a},${d+ry} L${a},${b+ry} A${rx},${ry} 0 0 0 ${a+rx},${b} L${a+rx},${d} A${rx},${ry} 0 0 1 ${a},${d+ry} Z" fill="${shade(col,-.3)}"/>`;
  for(const k of o.bands||[])s+=`<path d="M${a-rx},${b-(b-d)*k} A${rx},${ry} 0 0 0 ${a+rx},${b-(b-d)*k}" stroke="${shade(col,-.45)}" stroke-width="1.4" fill="none"/>`;
  s+=`<ellipse cx="${c}" cy="${d}" rx="${rx}" ry="${ry}" fill="${SNOWY&&!o.noSnow?"#eef3f9":o.top||shade(col,.12)}" stroke="${shade(col,-.35)}" stroke-width=".8"/>`;
  if(o.cap)s+=`<ellipse cx="${c+rx*.4}" cy="${d}" rx="${rx*.18}" ry="${ry*.18}" fill="${shade(col,-.5)}"/>`;
  return s}
function tireStack(x,y,n){let s="";const[a,b]=P(x,y,0);s+=`<ellipse cx="${a}" cy="${b+3}" rx="13" ry="6" fill="rgba(10,8,20,.3)"/>`;
  for(let i=0;i<n;i++){const[c,d]=P(x,y,.08+i*.24);s+=`<ellipse cx="${c}" cy="${d+3.4}" rx="10.5" ry="6" fill="#16151c"/><ellipse cx="${c}" cy="${d}" rx="10.5" ry="6" fill="#27262f" stroke="#3a3944" stroke-width=".6"/><ellipse cx="${c}" cy="${d}" rx="4.6" ry="2.6" fill="#0d0c12"/>`+
    (i===n-1&&SNOWY?`<path d="M${c-10},${d} A10.5,6 0 0 1 ${c+10},${d} A4.6,2.6 0 0 0 ${c-10},${d} Z" fill="#f1f5fa"/>`:"")}
  return s}
function cone(x,y){const[a,b]=P(x,y,0);return`<ellipse cx="${a+1}" cy="${b+1}" rx="6" ry="2.6" fill="rgba(10,8,20,.3)"/><path d="M${a-5},${b} L${a+5},${b} L${a+3.5},${b+2} L${a-3.5},${b+2}Z" fill="#c2401f"/><path d="M${a-3.6},${b} L${a-.6},${b-11} L${a+.6},${b-11} L${a+3.6},${b} Z" fill="#ff5a2a"/><path d="M${a-2.4},${b-4} L${a+2.4},${b-4} L${a+1.9},${b-6.2} L${a-1.9},${b-6.2}Z" fill="#fff"/><path d="M${a+.6},${b-11} L${a+3.6},${b} L${a+1},${b} Z" fill="rgba(0,0,0,.18)"/>`}
function pallet(x,y,w,d,z=0){let s=box(x,y,z,w,d,.08,"#b08a5a")+box(x,y,z+.12,w,d,.06,"#c49a64",{top:"#d1ab76"});
  for(let i=1;i<4;i++)s+=qZ(x,y+d*i/4-.03,x+w,y+d*i/4+.03,z+.181,"rgba(70,45,20,.45)");return s}
function engineBlock(x,y){return pallet(x,y,1,.8)+box(x+.15,y+.12,.18,.7,.55,.45,"#5d636e")+box(x+.2,y+.17,.63,.6,.45,.12,"#7a828f",{top:SNOWY?"#eef3f9":"#8c94a1"})+
  [0,1,2].map(i=>box(x+.25+i*.17,y+.67,.3,.08,.04,.2,"#3a3f48")).join("")+(()=>{const[a,b]=P(x+.95,y+.4,.45);return`<circle cx="${a}" cy="${b}" r="3.4" fill="#2a2d33" stroke="#9aa1ad" stroke-width="1"/>`})()}
function tarp(x,y,w,d){const pts=[P(x,y,.01),P(x+w,y+.05,.01),P(x+w-.05,y+d,.01),P(x+.05,y+d-.05,.01)];let s=poly(pts,"#2f5fb8")+poly(pts,"none",'stroke="#1e3f80" stroke-width="1"');
  for(let i=1;i<4;i++){const[a,b]=P(x+w*i/4,y+.1,.012),[c,e]=P(x+w*i/4-.2,y+d-.1,.012);s+=`<path d="M${a},${b} Q${(a+c)/2+4},${(b+e)/2} ${c},${e}" stroke="#4c7ad0" stroke-width="1" fill="none" opacity=".7"/>`}
  if(SNOWY)s+=poly([P(x+.1,y+.1,.013),P(x+w*.45,y+.08,.013),P(x+w*.3,y+d*.45,.013)],"#e9eff6",'opacity=".8"');
  const[o1,o2]=P(x+w*.6,y+d*.55,.014);s+=`<ellipse cx="${o1}" cy="${o2}" rx="9" ry="4" fill="#0b0d1a" opacity=".55"/>`;
  const[t1,t2]=P(x+w*.25,y+d*.65,.02);s+=`<g transform="translate(${t1},${t2}) rotate(-24)"><rect x="-7" y="-1" width="12" height="2.2" rx="1" fill="#b9c0cb"/><circle cx="6" cy="0" r="2.4" fill="none" stroke="#b9c0cb" stroke-width="1.6"/></g>`;
  const[k1,k2]=P(x+w*.8,y+d*.25,.02);s+=`<rect x="${k1-6}" y="${k2-3}" width="12" height="5" rx="1" fill="#d02f2f" stroke="#7a1414" stroke-width=".6"/><rect x="${k1-2}" y="${k2-5}" width="4" height="2" fill="#333"/>`;
  return s}
function metalRack(x,y,d){let s="";for(const yy of [y,y+d-.06])for(const xx of [x,x+.44])s+=box(xx,yy,0,.06,.06,1.7,"#6d7480");
  for(const z of [.35,.85,1.35])s+=box(x,y,z,.5,d,.05,"#8a919c",{top:"#9aa2ad"});
  s+=box(x+.06,y+.1,.4,.38,.42,.32,"#b9874a")+box(x+.08,y+.62,.4,.34,.36,.24,"#c89a5a")+cyl(x+.25,y+1.25,.12,.28,"#2f8a55",{noSnow:1})+cyl(x+.25,y+.25,.11,.3,"#d9a520",{noSnow:1})+
    box(x+.06,y+.5,1.4,.38,.6,.25,"#5f7b8f")+cyl(x+.25,y+.95,.1,.26,"#c7392f",{noSnow:1});
  return s}
function woodShed(x,y,w,d){const h=1.45,hf=1.1;let s="";
  for(const[px,py]of [[x,y],[x+w-.1,y],[x,y+d-.1],[x+w-.1,y+d-.1]])s+=box(px,py,0,.1,.1,px===x&&py===y||px!==x&&py===y?h:hf,"#6b4a2e");
  s+=box(x+.08,y+.05,0,w-.16,d-.12,.95,"#8a5a33",{top:"#a06a3c",left:"#7a4e2b",right:"#5e3c22"});
  for(let r=0;r<4;r++)for(let i=0;i<Math.floor((w-.2)/.19);i++){const[a,b]=P(x+.16+i*.19+(r%2)*.09,y+d-.06,.12+r*.22);s+=`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="2.7" fill="#c79a62" stroke="#6b4527" stroke-width=".7"/><circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r=".9" fill="#a4733f"/>`}
  const rc=SNOWY?"#eef3f9":"#4b4f5c";
  s+=poly([P(x-.15,y-.15,h+.05),P(x+w+.15,y-.15,h+.05),P(x+w+.15,y+d+.25,hf),P(x-.15,y+d+.25,hf)],rc,`stroke="${SNOWY?"#c9d6e4":"#2d3039"}" stroke-width=".8"`)+
    poly([P(x+w+.15,y-.15,h+.05),P(x+w+.15,y+d+.25,hf),P(x+w+.15,y+d+.25,hf-.1),P(x+w+.15,y-.15,h-.05)],"#3a3d47");
  return s+icicles(x-.15,x+w+.15,y+d+.25,hf,9)}
function greenhouse(x,y,w,d,h,nf){const rh=.6,m=y+d/2,gl=nf>.5?"#5a7896":"#d9f0fa",op=nf>.5?.35:.38,st=`stroke="#f4f8fb" stroke-width=".9" stroke-opacity=".85"`;
  let s=qZ(x,y,x+w,y+d,.004,"#6b5236");
  for(let i=0;i<7;i++){const[a,b]=P(x+.3+(i%4)*.6,y+.35+Math.floor(i/4)*.8,0);s+=`<ellipse cx="${a}" cy="${b-3}" rx="4.5" ry="3.4" fill="${SNOWY?"#4f7a5a":"#4f9a52"}"/><ellipse cx="${a-1.5}" cy="${b-5}" rx="2.4" ry="2" fill="${SNOWY?"#6a9472":"#76c06a"}"/>`}
  if(nf>.4){const[a,b]=P(x+w/2,y+d/2,.6);s+=`<circle cx="${a}" cy="${b}" r="16" fill="#ffd36b" opacity="${(.25*nf).toFixed(2)}"/>`}
  s+=poly([P(x,y+d,0),P(x+w,y+d,0),P(x+w,y+d,h),P(x,y+d,h)],gl,`opacity="${op}"`)+poly([P(x+w,y,0),P(x+w,y+d,0),P(x+w,y+d,h),P(x+w,y,h)],gl,`opacity="${op+.08}"`);
  s+=poly([P(x+w,y,h),P(x+w,y+d,h),P(x+w,m,h+rh)],gl,`opacity="${op+.08}"`);
  s+=poly([P(x,y+d,h),P(x+w,y+d,h),P(x+w,m,h+rh),P(x,m,h+rh)],SNOWY?"#eef3f9":gl,`opacity="${SNOWY?.92:op+.12}"`)+poly([P(x,y,h),P(x+w,y,h),P(x+w,m,h+rh),P(x,m,h+rh)],gl,`opacity="${op}"`);
  for(let i=0;i<=4;i++){const xx=x+w*i/4;s+=`<polyline points="${pt([P(xx,y+d,0),P(xx,y+d,h),P(xx,m,h+rh)])}" fill="none" ${st}/>`}
  for(let i=0;i<=3;i++){const yy=y+d*i/3;s+=`<polyline points="${pt([P(x+w,yy,0),P(x+w,yy,h)])}" fill="none" ${st}/>`}
  s+=`<polyline points="${pt([P(x,y+d,h*.5),P(x+w,y+d,h*.5),P(x+w,y,h*.5)])}" fill="none" ${st}/><polyline points="${pt([P(x,y+d,0),P(x+w,y+d,0),P(x+w,y,0)])}" fill="none" ${st}/><polyline points="${pt([P(x,y+d,h),P(x+w,y+d,h),P(x+w,y,h)])}" fill="none" ${st}/><polyline points="${pt([P(x,m,h+rh),P(x+w,m,h+rh)])}" fill="none" ${st}/>`;
  const[ga,gb]=P(x+w*.2,y+d,h*.8);s+=`<path d="M${ga},${gb} l10,-5" stroke="#fff" stroke-width="2" opacity=".6"/>`;
  return s}
function manhole(x,y){const[a,b]=P(x,y,.006);return`<ellipse cx="${a}" cy="${b}" rx="13" ry="7.5" fill="#22232b"/><ellipse cx="${a}" cy="${b}" rx="10.5" ry="6" fill="#33343f"/>${[-4,0,4].map(o=>`<path d="M${a-8},${b+o*.55} L${a+8},${b+o*.55}" stroke="#2a2b34" stroke-width="1"/>`).join("")}`}
function mailbox(x,y){return box(x,y,0,.07,.07,.95,"#4a4f5a")+box(x-.12,y-.1,.95,.32,.26,.22,"#2f6db5",{top:SNOWY?"#eef3f9":"#3f7ec8"})+qY(x-.06,x+.14,y+.161,1.0,1.08,"#1d1d24")}
function jerry(x,y){return box(x,y,0,.32,.16,.38,"#c7392f",{top:"#d94a3f"})+box(x+.08,y+.04,.38,.14,.06,.06,"#2b2b33")}
function catSvg(x,y,z){const[a,b]=P(x,y,z);return`<g transform="translate(${a.toFixed(1)},${b.toFixed(1)})" pointer-events="none"><path d="M-4,0 Q-6,-7 -2,-10 L2,-10 Q6,-7 4,0 Z" fill="#2b2530"/><circle cx="0" cy="-12.5" r="3.6" fill="#2b2530"/><path d="M-3,-14.5 L-2.6,-18 L-.6,-15.6Z M3,-14.5 L2.6,-18 L.6,-15.6Z" fill="#2b2530"/><circle cx="-1.3" cy="-12.8" r=".7" fill="#ffd36b"/><circle cx="1.3" cy="-12.8" r=".7" fill="#ffd36b"/>
  <path d="M3.5,-1 Q11,0 10,-7" stroke="#2b2530" stroke-width="1.8" fill="none" stroke-linecap="round"><animate attributeName="d" values="M3.5,-1 Q11,0 10,-7;M3.5,-1 Q12,2 13,-3;M3.5,-1 Q11,0 10,-7" dur="3.2s" repeatCount="indefinite"/></path></g>`}
function groundMarks(){if(S.tier>1)return"";const col=SNOWY?"#9aa6b6":"#5a4630",op=SNOWY?.42:.3;let s="";
  const tr=(pts,dx)=>`<path d="${pts.map((p,i)=>{const[a,b]=P(p[0]+dx,p[1]+dx*.4,.055);return(i?"L":"M")+a.toFixed(1)+","+b.toFixed(1)}).join("")}" stroke="${col}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
  for(const P0 of [[[5.2,H+.3],[5.6,10.6],[6.6,9.6],[8.4,9.1],[10.6,9.0]],[[5.4,H+.3],[6,10.2],[7.4,7.6],[9.2,6.6],[10.8,6.4]],[[5.0,H+.3],[6.4,10.8],[9.5,10.6],[12.3,9.4]]])s+=tr(P0,0)+tr(P0,.32);
  // pēdas no mājas durvīm uz placi
  for(let i=0;i<10;i++){const tt=i/9,x=2.55+tt*4.6,y=3.95+tt*2.1+Math.sin(tt*5)*.25,[a,b]=P(x+(i%2?.09:-.09),y,.056);s+=`<ellipse cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="1.6" ry=".9" fill="${col}" opacity="${op+.1}"/>`}
  if(SNOWY)for(const[x,y,r]of [[11.5,4.2,18],[8.8,11.6,14],[16.4,10.8,16]]){const[a,b]=P(x,y,.055);s+=`<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r*.42}" fill="#8f8070" opacity=".18"/>`}
  return s}
function yardDecor(add,nf,glow){const T=S.tier;if(T>4)return;
  if(T===0){
    add(18.4,greenhouse(15.3,.9,2.5,1.7,1.05,nf));
    add(14.4,woodShed(11.8,.85,2.7,1.05));
    add(12.6,tireStack(10.6,1.6,4)+tireStack(10.2,2.4,2));
    add(12.2,jerry(9.55,2.35)+cyl(9.95,2.95,.17,.62,"#b23a2c",{cap:1}));
    add(H+4.3,mailbox(3.9,H-.3));
    add(H+2.6,catSvg(2.2,H-.17,.76));
    // mājas logu rāmji, lampa pie durvīm un gaisma uz zemes
    const lit=nf>.35;let fr="";
    for(const x0 of [1.0,3.4])fr+=qY(x0+.38,x0+.42,3.802,.9,1.7,"#f3ede0")+qY(x0,x0+.8,3.802,1.28,1.32,"#f3ede0")+box(x0-.06,3.8,.84,.92,.12,.06,"#f3ede0");
    fr+=qX(4.802,1.73,1.77,.9,1.7,"#f3ede0")+qX(4.802,1.3,2.2,1.28,1.32,"#f3ede0");
    const[la,lb]=P(2.55,3.82,1.72);fr+=`<rect x="${la-2.5}" y="${lb-4}" width="5" height="6" rx="1" fill="${lit?"#fff3c4":"#c9ccd6"}" stroke="#2a2930" stroke-width=".8"/>`;
    add(4.7,fr);
    if(lit){const o=nf.toFixed(2);let g=`<g pointer-events="none" opacity="${o}">`;
      for(const x0 of [1.4,3.8]){const[a,b]=P(x0,4.5,0);g+=`<ellipse cx="${a}" cy="${b}" rx="26" ry="10" fill="url(#lampG)"/>`}
      {const[a,b]=P(5.6,1.75,0);g+=`<ellipse cx="${a}" cy="${b}" rx="20" ry="9" fill="url(#lampG)"/>`}
      g+=`<circle cx="${la}" cy="${lb-1}" r="10" fill="url(#hlG)"/>`;{const[a,b]=P(2.55,4.4,0);g+=`<ellipse cx="${a}" cy="${b}" rx="34" ry="13" fill="url(#lampG)"/>`}
      glow.push(g+`</g>`)}
  }
  if(T===1)add(14,tireStack(14.6,1.2,5)+tireStack(15.3,1.6,3));
  if(T<=2){
    add(21,tarp(15.4,3.9,2.3,2.2)+cone(15.5,3.95)+cone(17.6,4.0)+cone(15.6,6.0));
    add(21.6,engineBlock(16.2,4.4));
    add(22,cyl(17.85,4.05,.2,.62,"#2f6db5",{bands:[.3,.7]})+cyl(17.85,4.6,.2,.62,"#2f6db5",{bands:[.3,.7]})+cyl(17.35,3.85,.2,.62,"#c7392f",{bands:[.3,.7]}));
    if(!has("shelf"))add(25.4,metalRack(17.6,6.6,1.5));
    add(23.6,pallet(15.6,7.2,1.1,.9)+pallet(15.6,7.2,1.1,.9,.2)+pallet(15.6,7.2,1.1,.9,.4));
  }}
function sceneSvg(){
  const t=now(),nf=nightF(t),h=hourOf(t),SEA=season(),glow=[];SNOWY=!!SEA.snow;XM=SNOWY&&xmasOn()&&!S.noXmas;XNF=nf;XT=t;XGLOW=[];
  const day={t:"#8fd3ff",b:"#fff0d6"},dusk={t:"#4a2f7a",b:"#ff9a62"},night={t:"#0b1030",b:"#2b2352"};
  const sk=nf<.5?{t:mix(day.t,dusk.t,nf*2),b:mix(day.b,dusk.b,nf*2)}:{t:mix(dusk.t,night.t,(nf-.5)*2),b:mix(dusk.b,night.b,(nf-.5)*2)};
  const vb=[-300,-165,720,585];
  let stars="";if(nf>.3){let sd=5;const R=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let i=0;i<55;i++)stars+=`<circle cx="${vb[0]+R()*vb[2]}" cy="${vb[1]+R()*230}" r="${(R()*1.3+.3).toFixed(1)}" fill="#fff" opacity="${(nf*R()).toFixed(2)}"/>`}
  // saule / mēness pa debesu loku
  const ang=((h-6)/12)*Math.PI;const sunUp=h>=6&&h<18;
  const sx=vb[0]+vb[2]*(.15+.7*((h-(sunUp?6:18)+24)%24)/12),sy=vb[1]+170-Math.sin(((h-(sunUp?6:18)+24)%24)/12*Math.PI)*140;
  const orb=sunUp?`<circle cx="${sx}" cy="${sy}" r="46" fill="#fff3b0" opacity=".25"/><circle cx="${sx}" cy="${sy}" r="20" fill="#fff1a8"/>`:`<circle cx="${sx}" cy="${sy}" r="15" fill="#f1ecff"/><circle cx="${sx+6}" cy="${sy-4}" r="13" fill="${sk.t}"/>`;
  const grass=SEA.grass,dirt="#7a5636",lot=S.tier>=2?"#5d5d68":SNOWY?"#d3d2d0":"#c2a77a";
  const items=[];const add=(k,s)=>items.push({k,s});
  // ēkas pēc vietas
  if(S.tier===0){
    add(4.6,box(.6,.6,0,4.2,3.2,2.2,"#ead7b0")+qY(1.0,1.8,3.801,.9,1.7,nf>.35?"#ffd36b":"#9cc7e8")+qY(3.4,4.2,3.801,.9,1.7,nf>.35?"#ffd36b":"#9cc7e8")+qY(2.2,2.9,3.801,0,1.5,"#6b4326")+qX(4.801,1.3,2.2,.9,1.7,nf>.35?"#ffd36b":"#9cc7e8")+
      roof(.6,.6,2.2,4.2,3.2,1.5,"#b4482f","#ead7b0")+box(1.3,1.2,3.0,.45,.45,1.2,"#8a3a2a")+smoke(1.52,1.42,4.2,2)+icicles(.35,5.05,4.05,2.2,3));
    add(8.5,box(6.2,.7,0,3,2.4,1.7,"#9a7a55")+qY(6.6,8.8,3.101,0,1.35,"#5a4632")+[0,1,2,3,4].map(i=>qY(6.6,8.8,3.102,.2+i*.25,.23+i*.25,"#4a3828")).join("")+box(6,.5,1.7,3.4,2.8,.14,"#6d6a72")+icicles(6,9.4,3.3,1.7,5));
    add(9,[0,1,2].map(i=>{const[a,b]=P(10.5,1.3,.08+i*.22);return`<ellipse cx="${a}" cy="${b+3}" rx="10" ry="6" fill="#1d1c24"/><ellipse cx="${a}" cy="${b}" rx="10" ry="6" fill="#2c2b35"/><ellipse cx="${a}" cy="${b}" rx="4.5" ry="2.6" fill="#55536a"/>`}).join(""));
  } else if(S.tier===1){
    add(6,[0,1,2,3].map(i=>box(.6+i*3.2,.6,0,3,2.6,2,"#a9b3bd",{top:"#7f8892"})+qY(.9+i*3.2,3.3+i*3.2,3.201,0,1.6,i===0&&nf>.35?"#ffd36b":"#808a95")+[0,1,2,3,4,5].map(j=>qY(.9+i*3.2,3.3+i*3.2,3.202,.15+j*.25,.18+j*.25,"#5f6873")).join("")+faceText(2.1+i*3.2,3.203,1.85,i===0?"TAVS":"Nr."+(14+i),8,"#fff")+icicles(.6+i*3.2,3.6+i*3.2,3.2,2,i+2)).join(""));
  } else if(S.tier===2){
    add(4.5,box(.8,.8,0,4,2.4,2.3,"#e6e2d8")+qY(1.2,2.6,3.201,1,1.9,nf>.35?"#ffd36b":"#9cc7e8")+qY(3.1,3.9,3.201,0,1.7,"#6b4326")+box(.7,.7,2.3,4.2,2.6,.25,"#ff7a45")+faceText(2.8,3.302,2.48,"BIROJS",9,"#2a1200"));
    add(9,box(7,1,0,3.5,1.8,1.6,"#7d8a96")+qY(7.3,10.2,2.801,0,1.3,"#59636e")+faceText(8.75,2.802,1.45,"SERVISS",8,"#fff"));
  } else {
    bigBuild(add,S.tier,nf);
  }
  yardDecor(add,nf,glow);
  // izkārtne pie iebrauktuves (tikai pirmajās vietās)
  const SGN=(()=>{const ln=lotName().toUpperCase().trim();let L=[ln];
    if(ln.length>13&&ln.includes(" ")){let best=null;ln.split("").forEach((ch,i)=>{if(ch===" "&&(best===null||Math.abs(i-ln.length/2)<Math.abs(best-ln.length/2)))best=i});L=[ln.slice(0,best),ln.slice(best+1)]}
    const mx=Math.max(...L.map(s=>s.length)),w=clamp(1.2+mx*.21,2.1,4.4),x0=4.2,x1=x0+w,cx=x0+w/2,two=L.length>1,
      fs=Math.min(two?11:13,(w*U-8)/(mx*.72)),sub="auto · pērk · pārdod",sf=Math.min(5.5,(w*U-8)/(sub.length*.58)),hh=two?1.2:.85,top=1.05+hh,ph=top+.05;
    return {x1,svg:box(x0+.15,H-.5,0,.12,.12,ph,"#4a3a2a")+box(x1-.27,H-.5,0,.12,.12,ph,"#4a3a2a")+box(x0,H-.52,1.05,w,.1,hh,"#ffd36b",{left:"#ffd36b",top:"#e8b730"})+
    qY(x0+.06,x1-.06,H-.419,1.09,top-.04,"none",'stroke="#3a2400" stroke-width="1.2"')+
    (two?faceText(cx,H-.418,1.78,esc(L[0]),fs.toFixed(1),"#3a2400")+faceText(cx,H-.418,1.47,esc(L[1]),fs.toFixed(1),"#3a2400"):faceText(cx,H-.418,1.43,esc(ln),fs.toFixed(1),"#3a2400"))+
    faceText(cx,H-.418,1.16,sub,sf.toFixed(1),"#6b4a10")}})();
  add(H+8.5,SGN.svg);
  // karodziņu virtene: īsa pie izkārtnes vienmēr, gar priekšu un sānu tikai ar būvi „Karodziņu virtene”
  if(S.tier<9){const BC=XM?["#c8102e","#1f8a4c","#ffd34d","#fff","#c8102e","#2f6db5"]:["#ff7a45","#ffc83d","#3ddc97","#6fc3ff","#ff5470","#fff"],ph=2.6,sw=S.wx?.cur==="rain"||S.wx?.cur==="snow"?2.2:4.5;
    const fl=S.builds.includes("flags");add(W+H+3.2,flagPole(9.6,H-.45,ph)+bunting([SGN.x1+.1,H-.5,1.95],[9.65,H-.4,ph],7,BC,sw)+(fl?flagPole(W-.5,H-.45,ph)+bunting([9.65,H-.4,ph],[W-.45,H-.4,ph],14,BC,sw+.7):""));
    if(fl)add(W+3.5,flagPole(W-.45,3.4,ph)+bunting([W-.4,3.45,ph],[W-.4,H-.45,ph],13,BC,sw+1.3))}
  // koki
  const backStart=S.tier>=5||S.tier===1?13.6:S.tier>=3?12.4:10.9;
  for(let x=backStart,i=0;x<W-.3;x+=1.15,i++)add(x+.1,SNOWY&&i%2?birch(x,.35+(i%2)*.2,.8+(i%3)*.1):pine(x,.25+(i%2)*.25,.9+(i%3)*.12,SEA.tree));
  for(let y=4.2,i=0;y<H-.4;y+=1.35,i++)if(!S.builds.length||y>11)add(y+.1,SNOWY&&i%3===1?birch(.3,y,.8):pine(.25+(i%2)*.2,y,.85+(i%3)*.1,SEA.tree));
  // žogs
  {const fc=S.tier>=2?"#8d93a3":SNOWY?"#d9cfbd":"#efe3c8";
    [[.3,4.1],[9.6,W-.3]].forEach(([a,b])=>add(b+H+3,picket(a,b,H-.2,false,fc)));add(W+H/2+3,picket(.3,H-.3,W-.2,true,fc))}
  // apkārtne: mežs, kaimiņi, stabi, laternas
  const Y1=H+.25,Y2=Y1+1,Y3=Y2+3.2,Y4=Y3+1,X1=W+.25,X2=X1+1,X3=X2+3.2,X4=X3+1;
  add(-40,panelBlock(-6,-13.2,8.4,2.4,5.4,nf,3)+panelBlock(4.2,-13.6,11,2.4,6.2,nf,7,"#a0958a")+panelBlock(17,-12.8,6,2.4,4.6,nf,11,"#8a96a3"));
  add(-30,Array.from({length:34},(_,i)=>pine(-7+i*1.25,-6.6+(i%3)*.35,1+(i%4)*.13,shade(SEA.tree,-.12))).join(""));
  for(let y=-5,i=0;y<9;y+=1.3,i++)add(-9+y,pine(-8.2+(i%2)*.4,y,1+(i%3)*.12,shade(SEA.tree,-.08)));
  add(-6,house(-1.6,-4.5,3.8,2.6,1.9,"#d9c9a8","#8a4a3a",nf,1)+house(4.4,-4.9,3.4,2.4,1.7,"#b8c4cf","#5b5f74",nf,2));
  add(9,house(11.2,-4.7,4,2.6,2,"#e3d6c2","#7a3a2c",nf,4));
  add(1,house(-5.2,3.6,3,3.3,1.8,"#e0d2b8","#8a4a3a",nf,8)+pine(-5.6,8.2,1.1,SEA.tree)+pine(-3.6,9.3,.9,SEA.tree));
  add(W+6.5,house(X4+.6,.8,3.2,3.4,2,"#cbb79a","#6b3a2a",nf,5));add(W+15,house(X4+.8,8,3,3,1.8,"#d6dde6","#4b5368",nf,7)+pine(X4+.9,12.4,1,SEA.tree));
  {let pl="",tops=[];for(const x of [-4,3,10,17,24]){pl+=box(x,-1.7,0,.14,.14,4.3,"#5a4634")+box(x-.4,-1.66,4.05,.94,.06,.08,"#5a4634");tops.push(P(x+.07,-1.65,4.2))}
    for(let i=0;i<tops.length-1;i++){const[a,b]=tops[i],[c,d]=tops[i+1];for(const o of [-8,0,8])pl+=`<path d="M${a+o},${b} Q${(a+c)/2+o},${(b+d)/2+14} ${c+o},${d}" stroke="#2a2733" stroke-width=".8" fill="none" opacity=".7"/>`}
    add(-1.2,pl)}
  for(const x of [-3,3.4,11,17.2])add(x+Y1+3.6,streetLamp(x,Y1+.45,nf,glow));
  add(7.3+Y1+.6,bench(7.3,Y1+.12));if(S.gate)add(9.4+Y1+1.6,gateSvg(t,9.4,Y1+.35));add(15.6+Y1+.6,trashBin(15.2,Y1+.15));add(-1.5+Y1+.6,trashBin(-1.8,Y1+.15)+bench(-.9,Y1+.12));
  if(SNOWY){for(const[mx,my,r]of [[5.6,3.9,14],[W-.7,4.1,18],[W-.8,H-.8,16],[.9,H-.7,15],[9.6,H-.7,12]])add(mx+my,snowMound(mx,my,r));for(const[mx,my,r]of [[-1,Y1+.5,12],[8,Y1+.55,16],[18.5,Y1+.5,13],[X1+.5,2,12]])add(mx+my-1,snowMound(mx,my,r))}
  for(const y of [-2,5.5])add(X1+y+3.6,streetLamp(X1+.45,y,nf,glow));
  if(XM){// pilsētas egle aiz paneļmājām, virtenes starp laternām, dzirkstis sniegā
    add(-3.4,xTree(-3.2,-1.2,2.1,{seed:2,gifts:true}));
    const LX=[-3,3.4,11,17.2];for(let i=0;i<LX.length-1;i++)add(LX[i]+Y1+3.7,xWire([LX[i]+.1,Y1+.55,3.05],[LX[i+1]+.1,Y1+.55,3.05],16,5,i*3));
    add(X1+3.7,xWire([X1+.55,-1.9,3.05],[X1+.55,5.6,3.05],18,5,5));
    let sd=21;const Rs=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
    add(-.5,xSparkle(Array.from({length:26},()=>{const[a,b]=P(-6+Rs()*30,-4+Rs()*24,.06);return[+a.toFixed(1),+b.toFixed(1)]})))}
  // būves
  const used={};
  S.builds.forEach(k=>{if(k==="flags"){add(6.4,buildSvg(k,0,0,nf));return}const n=used[k]=(used[k]||0)+1;const sp=(BUILD_POS[k]||[[1,5]])[(n-1)%(BUILD_POS[k]||[1]).length];add(sp[0]+sp[1]+.8,buildSvg(k,sp[0],sp[1],nf))});
  // stāvvietas un auto
  const n=slotsMax();let slots="",ui="";
  for(let i=0;i<n;i++){const[x,y]=slotPos(i,n);const c=S.owned[i];
    {const[oa,ob]=P(x+1.2+(i%3)*.4,y+.9,.007);slots+=`<ellipse cx="${oa.toFixed(1)}" cy="${ob.toFixed(1)}" rx="${9+(i%2)*4}" ry="${4+(i%2)*2}" fill="#1c1a22" opacity=".15"/><ellipse cx="${(oa+5).toFixed(1)}" cy="${(ob+3).toFixed(1)}" rx="4" ry="2" fill="#1c1a22" opacity=".12"/>`;
      if(S.wx?.cur==="rain"){const[pa,pb]=P(x+2.9,y+1.6,.008);slots+=`<ellipse cx="${pa.toFixed(1)}" cy="${pb.toFixed(1)}" rx="16" ry="6" fill="#9fc0e0" opacity=".45"/><ellipse cx="${(pa-3).toFixed(1)}" cy="${(pb-1).toFixed(1)}" rx="8" ry="2" fill="#fff" opacity=".35"/>${true?`<ellipse cx="${pa.toFixed(1)}" cy="${pb.toFixed(1)}" rx="2" ry="1" fill="none" stroke="#fff" stroke-width=".7" opacity="0"><animate attributeName="rx" values="2;12" dur="1.3s" begin="-${(i*.4).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="ry" values="1;4.5" dur="1.3s" begin="-${(i*.4).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="1.3s" begin="-${(i*.4).toFixed(1)}s" repeatCount="indefinite"/></ellipse>`:""}`}}
    slots+=qZ(x-.2,y-.25,x+3.6,y+1.85,.006,"none",`stroke="rgba(255,255,255,.55)" stroke-width="1.5" stroke-dasharray="${c?"0":"5 4"}"`);
    const[lx,ly]=P(x+1.7,y+.8,1.7);
    if(c&&!c.arrive){add(x+y+2.4,`<g class="car3d" onclick="openCar('${c.id}')">${isoCar(c,x,y)}</g>`);
      if(c.arrivedAt&&now()-c.arrivedAt<4000){const[pa,pb]=P(x+1.7,y+.8,.3);ui+=`<g pointer-events="none" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" fill="freeze"/><animateTransform attributeName="transform" type="scale" values=".6;1.4" dur="1.6s" additive="sum" fill="freeze"/>${[[-26,4],[0,-6],[24,5],[-10,10],[12,10]].map(([ox,oy])=>`<circle cx="${pa+ox}" cy="${pb+oy}" r="13" fill="#efe9dc" opacity=".85"/>`).join("")}</g><g transform="translate(${pa},${pb-34})" pointer-events="none"><text text-anchor="middle" font-size="14" font-weight="900" fill="#fff" stroke="#2b2150" stroke-width="3" paint-order="stroke" opacity="0">🔑 Atslēgas tavas!<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="3s" fill="freeze"/></text></g>`}
      if(c.job){const pr=c.job;ui+=`<g transform="translate(${lx},${ly-6})" onclick="openCar('${c.id}')" style="cursor:pointer"><rect x="-34" y="-13" width="68" height="22" rx="11" fill="#2b2150" stroke="#ffb347"/><text y="3" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${pr.kind==="wash"?"🧽":now()<pr.partsAt?"📦":"🔧"} <tspan data-t="${pr.end}">${fmt(pr.end-now())}</tspan></text></g>`}
      else if(c.listed){const nO=S.offers.filter(o=>o.cid===c.id&&o.amount>0).length;
        ui+=`<g transform="translate(${lx},${ly-6})" onclick="openCar('${c.id}')" style="cursor:pointer"><rect x="-30" y="-13" width="60" height="22" rx="8" fill="#ff7a45"/><text y="3" text-anchor="middle" font-size="12" font-weight="900" fill="#2a1200">${eur(c.price)}</text>${nO?`<circle cx="30" cy="-12" r="8" fill="#ff5470"/><text x="30" y="-8" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">${nO}</text>`:""}</g>`}
      else{const lb=Object.keys(c.insp).length<2?["jāpārbauda","#6fc3ff"]:c.faults.some(f=>f.known&&!f.fix&&F(f.key).cheap!==null)?["jāsalabo","#ff7a45"]:c.clean<85?["jānomazgā","#ff5470"]:["jāliek tirgū","#ffc83d"];
        ui+=`<g transform="translate(${lx},${ly-4})" onclick="openCar('${c.id}')" style="cursor:pointer"><text y="4" text-anchor="middle" font-size="13" font-weight="900" fill="${lb[1]}" stroke="rgba(0,0,0,.65)" stroke-width="3" paint-order="stroke">${lb[0]}</text></g>`}
      S.offers.filter(o=>o.cid===c.id&&(o.st==="look"||o.st==="deal"||(o.st==="coming"&&now()>o.at-WALK_S*1000))).slice(0,2).forEach((o,k)=>{
        const ex=x+3.9+k*.7,ey=y+.6+k*.5,[ea,eb]=P(ex,ey,0);
        let g=`<g transform="translate(${ea},${eb})" onclick="S.phTab='buy';setTab('phone')" style="cursor:pointer">`;
        if(o.st==="coming"){const[sa,sb]=P(ex,Y1+.6,0),el=WALK_S-(o.at-now())/1000;
          g+=`<g><animateTransform attributeName="transform" type="translate" from="${(sa-ea).toFixed(1)} ${(sb-eb).toFixed(1)}" to="0 0" dur="${WALK_S}s" begin="-${Math.max(0,el).toFixed(1)}s" fill="freeze"/>${buyerFig(o)}</g></g>`}
        else g+=buyerFig(o)+`</g>`;
        add(ex+ey+.1,g)});
      if(S.offers.some(o=>o.cid===c.id&&o.type==="Influenceris")){const[ia,ib]=P(x+3.5,y+1.9,0);ui+=`<text x="${ia}" y="${ib}" font-size="17">🤳</text>`}
    } else if(c&&c.arrive){ui+=`<g transform="translate(${lx},${ly+10})"><rect x="-38" y="-13" width="76" height="22" rx="11" fill="#2b2150" stroke="#6fc3ff"/><text y="3" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${c.tow?"🛻":"🚗"} <tspan data-t="${c.arrive}">${fmt(c.arrive-now())}</tspan></text></g>`}
  }
  if(S.my){const m=S.my,tn=now(),mx=S.tier>=3?14.2:12.3,my=S.tier>=3?9.1:8.3,[ma,mb]=P(mx+1.7,my+.8,1.7);
    const away=m.driveUntil>tn,el=(tn-(m.driveStart||0))/1000,back=!away&&m.driveUntil&&tn-m.driveUntil<9000,LY=Y2+.35;
    const roofAd=`<g>${(()=>{const[ra,rb]=P(mx+1.6,my+.9,2.05);return`<rect x="${ra-24}" y="${rb-11}" width="48" height="12" rx="3" fill="#ffc83d" stroke="#2a1200"/><text x="${ra}" y="${rb-2}" text-anchor="middle" font-size="7.5" font-weight="900" fill="#2a1200">${esc((SCENE_AD||lotName()).toUpperCase()).slice(0,12)}</text>`})()}</g>`+(SCENE_AD?(()=>{const[sa,sb]=P(mx+1.7,my+.8,2.9);return`<g transform="translate(${sa},${sb-8})"><rect x="-46" y="-12" width="92" height="20" rx="7" fill="#2b2150" stroke="#ffc83d"/><text y="2" text-anchor="middle" font-size="9.5" font-weight="900" fill="#ffc83d">Lētāk pie manis →</text></g>`})():"");
    const path=(pts)=>{const[b0,b1]=P(mx,my,0);return pts.map(([x,y])=>{const[a2,b2]=P(x,y,0);return`${(a2-b0).toFixed(1)} ${(b2-b1).toFixed(1)}`}).join(";")};
    if(!away&&!back)add(mx+my+2.4,`<g class="car3d" onclick="openMy()">${isoCar(m,mx,my)}${SCENE_AD||hasP("logo")?roofAd:""}</g>`);
    else if(away&&el<10)add(mx+my+2.4,`<g pointer-events="none"><animateTransform attributeName="transform" type="translate" values="${path([[mx,my],[mx,LY-.3],[mx-3,LY],[-14,LY]])}" keyTimes="0;.3;.45;1" dur="10s" begin="-${el.toFixed(1)}s" fill="freeze"/>${isoCar(m,mx,my)}${hasP("logo")?roofAd:""}</g>`);
    else if(back){const eb=(tn-m.driveUntil)/1000;add(mx+my+2.4,`<g class="car3d" onclick="openMy()"><animateTransform attributeName="transform" type="translate" values="${path([[-14,LY],[mx-3,LY],[mx,LY-.3],[mx,my]])}" keyTimes="0;.55;.7;1" dur="9s" begin="-${eb.toFixed(1)}s" fill="freeze"/>${isoCar(m,mx,my)}${hasP("logo")?roofAd:""}</g>`)}
    if(away&&el>=10){const per=24,ph=((el-10)%per).toFixed(1);
      add(-1,`<g pointer-events="none"><animateTransform attributeName="transform" type="translate" values="${path([[30,LY+1.6],[-20,LY+1.6]])}" dur="${per}s" begin="-${ph}s" repeatCount="indefinite"/>${isoCar(m,mx,my)}${hasP("logo")?roofAd:""}</g>`)}
    ui+=`<g transform="translate(${ma},${mb-8})" onclick="openMy()" style="cursor:pointer"><rect x="-44" y="-12" width="88" height="20" rx="10" fill="#1d1638" stroke="${away?"#5fd3a5":"#ffc83d"}"/><text y="3" text-anchor="middle" font-size="11" font-weight="900" fill="${away?"#5fd3a5":"#ffc83d"}">${away?`${(MYJOB[m.job]||{ic:"🚗"}).ic} <tspan data-t="${m.driveUntil}">${fmt(m.driveUntil-tn)}</tspan>`:"Mans auto"}</text></g>`}
  S.trash.forEach(tr=>add(tr.x+tr.y,trashSvg(tr)));
  add(999,pedsSvg(t,Y1));
  {const w=wint(),xy=xmasYear(),xm=xmasOn();
    if(w.snowman>t&&SNOWY){const[a,b]=P(W-1.1,H-.7,0);add(W-1.1+H-.7,`<g transform="translate(${a.toFixed(1)},${b.toFixed(1)})" pointer-events="none"><ellipse cx="0" cy="0" rx="11" ry="4" fill="rgba(0,0,0,.2)"/><circle cy="-9" r="10" fill="#f4f8fc" stroke="#c9d6e4"/><circle cy="-24" r="7.5" fill="#f4f8fc" stroke="#c9d6e4"/><circle cy="-35" r="5.5" fill="#f4f8fc" stroke="#c9d6e4"/><path d="M0 -35 l7 1.5 l-7 1.5z" fill="#ff8a2a"/><circle cx="-2" cy="-37" r=".9" fill="#222"/><circle cx="2" cy="-37" r=".9" fill="#222"/><rect x="-4.5" y="-45" width="9" height="6" fill="#2b2b38"/><rect x="-6.5" y="-40" width="13" height="1.6" fill="#2b2b38"/><path d="M-7 -29 q7 4 14 0" stroke="#c94f4f" stroke-width="2.5" fill="none"/></g>`)}
    if(xm&&w.tree===xy){add(W-.8+H-2.4,xTree(W-.8,H-2.4,.95,{seed:1,gifts:true,pot:true}))}
    if(xm&&w.lights===xy){let s="";const C=["#ff5470","#ffc83d","#5fd3a5","#6fc3ff"];for(let x=5.4,i=0;x<W-.3;x+=.45,i++){const[a,b]=P(x,H-.05,.95+(i%2?-.05:0));s+=`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${(1.6+nf*1.2).toFixed(1)}" fill="${C[i%4]}"><animate attributeName="opacity" values="1;.35;1" dur="1.6s" begin="${(i%4)*.4}s" repeatCount="indefinite"/></circle>`}
      add(5+H+W,`<g pointer-events="none">${s}</g>`);if(nf>.35)glow.push(`<g opacity="${(nf*.5).toFixed(2)}">${s}</g>`)}}
  items.sort((a,b)=>a.k-b.k);
  let dash="";for(let x=-16;x<W+18;x+=1.7)if(x+.9<X2||x>X3)dash+=qZ(x,(Y2+Y3)/2-.06,x+.9,(Y2+Y3)/2+.06,.004,SNOWY?"#eef2f7":"#efe9d2");
  for(let y=-9;y<H+16;y+=1.7)if(y+.9<Y2||y>Y3)dash+=qZ((X2+X3)/2-.06,y,(X2+X3)/2+.06,y+.9,.004,SNOWY?"#eef2f7":"#efe9d2");
  for(let i=0;i<6;i++)dash+=qZ(X2+.3+i*.5,Y2-.95,X2+.6+i*.5,Y2-.1,.005,"#f4f1e6");
  const flowers=SEA.k==="spring"?Array.from({length:40},(_,i)=>{const[a,b]=P(-6+((i*53)%260)/10,-3+((i*31)%160)/10,0);return`<circle cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" r="1.6" fill="${["#ffd1e8","#fff27a","#ffffff"][i%3]}"/>`}).join(""):"";
  const leaves=SEA.k==="autumn"?Array.from({length:50},(_,i)=>{const[a,b]=P(-4+((i*53)%240)/10,-2+((i*37)%150)/10,0);return`<ellipse cx="${a.toFixed(0)}" cy="${b.toFixed(0)}" rx="2.2" ry="1.2" fill="${["#e0702a","#f2b33a","#b8461f"][i%3]}"/>`}).join(""):"";
  const ground=qZ(-16,-9,W+18,H+16,-.02,SEA.world)+flowers+leaves+
    qZ(-16,Y1,W+18,Y2,0,SEA.walk)+qZ(-16,Y3,W+18,Y4,0,SEA.walk)+qZ(X1,-9,X2,H+16,0,SEA.walk)+qZ(X3,-9,X4,H+16,0,SEA.walk)+
    qZ(-16,Y2,W+18,Y3,.001,SEA.road)+qZ(X2,-9,X3,H+16,.001,SEA.road)+dash+
    (SNOWY?qZ(-16,Y2,W+18,Y2+.18,.003,"#eef2f7")+qZ(-16,Y3-.18,W+18,Y3,.003,"#eef2f7")+qZ(X2,-9,X2+.18,H+16,.003,"#eef2f7")+qZ(X3-.18,-9,X3,H+16,.003,"#eef2f7"):"")+
    qZ(4.3,H-.15,6.4,Y2,.002,lot)+
    box(0,0,0,W,H,.05,grass,{top:grass,left:shade(SEA.walk,-.2),right:shade(SEA.walk,-.3)})+qZ(5.1,3.45,W-.15,H-.15,.053,lot)+
    groundMarks()+(S.tier<=2?manhole(9.9,11.3)+manhole(14.6,11.6):"")+
    (S.tier>=2?"":`<g opacity=".25">${Array.from({length:70},(_,i)=>{const[a,b]=P(5.3+((i*37)%130)/10,3.6+((i*53)%88)/10,.004);return`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="1.2" fill="#6b5a3a"/>`}).join("")}</g>`);
  let trf="";const DX=(W+34)*CX*U,DY=(W+34)*CY*U,pol=S.police&&S.police.until>t;
  const dels=S.owned.filter(c=>c.arrive&&c.arrive>t);
  dels.forEach((c,i)=>{trf+=deliverySvg(c,t,(c.tow?4.2:5.9)-i*6.5,Y2+.08)});
  [[0,Y2+.08,false,19],[1,Y2+1.6,true,24]].forEach(([i,yy,rev,du])=>{if((pol||dels.length)&&!rev)return;const c=TRAFFIC[(Math.floor(t/(du*1000))+i)%TRAFFIC.length],ph=((t/1000)%du).toFixed(1);
    const mv=`<animateTransform attributeName="transform" type="translate" from="${rev?DX:0} ${rev?DY:0}" to="${rev?0:DX} ${rev?0:DY}" dur="${du}s" begin="-${ph}s" repeatCount="indefinite"/>`;
    trf+=`<g pointer-events="none">${mv}${isoCar(c,-16,yy,{rev})}</g>`;
    if(nf>.35){const Lc=L0(c),fx=rev?-16:-16+Lc,dir=rev?-1:1,o=(nf*.55).toFixed(2);
      glow.push(`<g pointer-events="none" opacity="${o}">${mv}${poly([P(fx,yy+.2,.3),P(fx+dir*3.2,yy-.25,0),P(fx+dir*3.2,yy+1.85,0),P(fx,yy+1.35,.3)],"url(#beamG)")}${(()=>{const bx=rev?-16+Lc:-16,[ra,rb]=P(bx,yy+.3,.4),[rc,rd]=P(bx,yy+1.25,.4);return`<circle cx="${ra}" cy="${rb}" r="3" fill="#ff3a3a"/><circle cx="${rc}" cy="${rd}" r="3" fill="#ff3a3a"/>`})()}</g>`)}});
  if(pol){trf+=isoCar(POLICE_CAR,5.4,Y2+.08,{police:true,light:true,rev:true});const[pa,pb]=P(7,H+.6,0);
    trf+=`<text x="${pa}" y="${pb}" font-size="18" text-anchor="middle">👮</text>`;const[ga,gb]=P(7,Y2+.8,0);
    glow.push(`<ellipse cx="${ga}" cy="${gb}" rx="70" ry="30" fill="#2f6bff" opacity=".0"><animate attributeName="fill" values="#2f6bff;#ff3048;#2f6bff" dur=".7s" repeatCount="indefinite"/><animate attributeName="opacity" values=".35;.15;.35" dur=".35s" repeatCount="indefinite"/></ellipse>`)}
  let wx="";
  const WXC=S.wx?.cur;if(WXC==="rain"){let sd=7;const Rr=()=>{sd=(sd*9301+49297)%233280;return sd/233280};for(let i=0;i<70;i++){const x0=vb[0]+Rr()*vb[2],d=.6+Rr()*.5,ph=((t/1000)%d).toFixed(2);wx+=`<line x1="${x0.toFixed(0)}" y1="0" x2="${(x0-4).toFixed(0)}" y2="14" stroke="#cfe3ff" stroke-width="1.2" opacity=".55"><animateTransform attributeName="transform" type="translate" from="0 ${vb[1]-20}" to="-30 ${vb[1]+vb[3]}" dur="${d.toFixed(2)}s" begin="-${ph}s" repeatCount="indefinite"/></line>`}}
  if(SEA.k==="winter"&&(WXC!=="sun"||XM)){// trīs sniega slāņi: tālais sīks un lēns, tuvais liels un ātrs
    const heavy=WXC==="snow",L=[[heavy?70:18,.5,1,16,.55],[heavy?45:12,1.1,1.8,11,.8],[heavy?18:5,2.2,3.2,7,.95]];let sd=11;const Rr=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
    for(const[nn,r0,r1,dd,op]of L)for(let i=0;i<nn;i++){const x0=vb[0]+Rr()*vb[2],d=dd+Rr()*dd*.6,r=r0+Rr()*(r1-r0),ph=((t/1000+Rr()*d)%d).toFixed(1),sw=(6+Rr()*14).toFixed(0);
      wx+=`<circle cx="${x0.toFixed(0)}" cy="${vb[1]-10}" r="${r.toFixed(1)}" fill="#fff" opacity="${op}"><animateTransform attributeName="transform" type="translate" values="0 0;${sw} ${(vb[3]/2+10).toFixed(0)};0 ${vb[3]+20}" dur="${d.toFixed(1)}s" begin="-${ph}s" repeatCount="indefinite"/></circle>`}}
  else if(SEA.k==="autumn"){const win=false,nn=12;let sd=11;const Rr=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
    for(let i=0;i<nn;i++){const x0=vb[0]+Rr()*vb[2],d=(win?7:10)+Rr()*6,r=1+Rr()*1.8,ph=((t/1000)%d).toFixed(1);
      wx+=win?`<circle cx="${x0.toFixed(0)}" cy="${vb[1]}" r="${r.toFixed(1)}" fill="#fff" opacity=".85"><animate attributeName="cy" from="${vb[1]-10}" to="${vb[1]+vb[3]+10}" dur="${d.toFixed(1)}s" begin="-${ph}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x0.toFixed(0)};${(x0+14).toFixed(0)};${x0.toFixed(0)}" dur="${(d/2).toFixed(1)}s" repeatCount="indefinite"/></circle>`
        :`<text x="${x0.toFixed(0)}" y="0" font-size="10">🍂<animate attributeName="y" from="${vb[1]-10}" to="${vb[1]+vb[3]+10}" dur="${d.toFixed(1)}s" begin="-${ph}s" repeatCount="indefinite"/></text>`}}
  if(WXC==="rain"||WXC==="fog"||WXC==="cloud"||WXC==="snow")wx=`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${WXC==="fog"?"#dfe6ee":"#5b6a80"}" opacity="${WXC==="fog"?.35:WXC==="cloud"?.08:.16}" pointer-events="none"/>`+wx;
  const lights=nf>.35?`<g opacity="${nf}">${S.tier===0?(()=>{const[a,b]=P(2.6,3.9,1.3);return`<ellipse cx="${a}" cy="${b+30}" rx="60" ry="22" fill="#ffd36b" opacity=".12"/>`})():""}</g>`:"";
  let birds="";if(nf<.4&&WXC!=="rain"&&WXC!=="snow"){for(let k=0;k<2;k++){const du=38+k*14,ph=((t/1000+k*17)%du).toFixed(1),y0=vb[1]+40+k*38;
    birds+=`<g pointer-events="none" opacity=".75"><animateTransform attributeName="transform" type="translate" from="${vb[0]-60} ${y0}" to="${vb[0]+vb[2]+60} ${y0-30}" dur="${du}s" begin="-${ph}s" repeatCount="indefinite"/>${[[0,0],[-14,6],[-12,-7],[-26,10]].slice(0,3+k).map(([bx,by],i)=>`<path d="M${bx-5},${by} Q${bx-2.5},${by-4} ${bx},${by} Q${bx+2.5},${by-4} ${bx+5},${by}" stroke="#2b2150" stroke-width="1.4" fill="none"><animate attributeName="d" values="M${bx-5},${by} Q${bx-2.5},${by-4} ${bx},${by} Q${bx+2.5},${by-4} ${bx+5},${by};M${bx-5},${by-1} Q${bx-2.5},${by+2} ${bx},${by} Q${bx+2.5},${by+2} ${bx+5},${by-1};M${bx-5},${by} Q${bx-2.5},${by-4} ${bx},${by} Q${bx+2.5},${by-4} ${bx+5},${by}" dur="${(.5+i*.07).toFixed(2)}s" repeatCount="indefinite"/></path>`).join("")}</g>`}}
  if(XM&&nf>.55)birds+=xSleigh(vb,t);
  glow.push(...XGLOW);
  const zz=S.zoom||1,fx=60,fy=178,zvb=zz<=1?vb:[clamp(fx-vb[2]/zz/2,vb[0],vb[0]+vb[2]-vb[2]/zz),clamp(fy-vb[3]/zz*.5,vb[1],vb[1]+vb[3]-vb[3]/zz),vb[2]/zz,vb[3]/zz];
  return `<svg viewBox="${zvb.map(v=>v.toFixed(1)).join(" ")}" role="img" aria-label="Tavs placis">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk.t}"/><stop offset="1" stop-color="${sk.b}"/></linearGradient>
      <linearGradient id="beamG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3c0" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c0" stop-opacity="0"/></linearGradient>
      <radialGradient id="lampG"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>
      <radialGradient id="hlG"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".35" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
      <radialGradient id="starG"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".3" stop-color="#ffd84a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient>
      <radialGradient id="tlG"><stop offset="0" stop-color="#ff6060" stop-opacity="1"/><stop offset="1" stop-color="#ff2020" stop-opacity="0"/></radialGradient>
      <linearGradient id="coneG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffefb8" stop-opacity=".45"/><stop offset="1" stop-color="#ffefb8" stop-opacity="0"/></linearGradient>
      <linearGradient id="glassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nf>.5?"#2a3850":"#a8cdee"}"/><stop offset=".45" stop-color="${nf>.5?"#16202f":"#3d5c80"}"/><stop offset="1" stop-color="#121a26"/></linearGradient>
      <linearGradient id="glassC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff"/><stop offset="1" stop-color="#6f8fb0"/></linearGradient>
      <linearGradient id="sideSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
      <filter id="cshB" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter>
      <radialGradient id="vigG" cx=".5" cy=".55" r=".75"><stop offset=".55" stop-color="#05040f" stop-opacity="0"/><stop offset="1" stop-color="#05040f" stop-opacity=".55"/></radialGradient>
      <pattern id="noiseP" width="23" height="17" patternUnits="userSpaceOnUse">${(()=>{let k=9,r="";const R=()=>{k=(k*9301+49297)%233280;return k/233280};for(let i=0;i<9;i++)r+=`<rect x="${(R()*23).toFixed(1)}" y="${(R()*17).toFixed(1)}" width="1.2" height="1" fill="${R()<.5?"#000":"#fff"}" opacity="${(.05+R()*.08).toFixed(2)}"/>`;return r})()}</pattern></defs>
    <rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="url(#sky)"/>${stars}${orb}
    <g opacity=".35">${[0,1,2].map(i=>`<ellipse cx="${vb[0]+120+i*210+((t/900)%vb[2])*(i%2?1:-1)*.2}" cy="${vb[1]+60+i*25}" rx="${50+i*10}" ry="12" fill="#fff"/>`).join("")}</g>
    ${ground}${qZ(-16,-9,W+18,H+16,.06,"url(#noiseP)",'pointer-events="none"')}${slots}${rainbowSvg(t,nf,vb)}${items.map(i=>i.s).join("")}${trf}
    <rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#0b0a2a" opacity="${(nf*.5).toFixed(2)}" pointer-events="none"/>
    <rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="url(#vigG)" pointer-events="none"/>
    ${glow.join("")}${lights}${birds}<g pointer-events="none">${wx}</g>${ui}
  </svg>`;
}

/* ---------------- SĀNSKATA AUTO (kartītēm) ---------------- */
let gid=0;
/* Katram modelim savs siluets (bez emblēmām). x1/x2 aizmugure/priekša, roof jumts, belt logu apakša,
   rw/dk aizmugurējā stikla pamats, rx1/rx2 jumta gali, ws/hood vējstikla pamats, wb riteņi, wr rādiuss */
const SHAPES={};for(const m of MODELS)SHAPES[m.make+" "+m.model]={...SHAPE_TPL[m.tpl],...(m.o||{})};
const SHAPE_DEF={sedan:"Toyota Corolla E12",hatch:"Opel Astra G",wagon:"Ford Focus I",suv:"Toyota RAV4 III",van:"VW Caddy III",coupe:"Audi TT 8N"};
function shapeOf(c){const s=SHAPES[c.make+" "+c.model]||SHAPES[SHAPE_DEF[c.body]||"Opel Astra G"];return {wy:s.t==="suv"||s.t==="van"?76:80,...s}}
const MODEL_G={};for(const m of MODELS)if(m.g)MODEL_G[m.make+" "+m.model]=m.g;
function sideGeom(s){
  const {x1,x2,roof,belt,rx1,rx2,ws,hood,wr,wb,wy}=s,dk=s.dk,R=wr+3,bx=s.boxy;
  const rw=Math.max(s.rw,x1+5);
  const rear=bx?`L${x1},${dk+3} L${x1+3},${dk}`:`L${x1},${dk+6} Q${x1},${dk} ${x1+6},${dk}`;
  const roofLn=s.round?`Q${(rx1+rx2)/2},${roof-5} ${rx2},${roof}`:`L${rx2},${roof}`;
  const nose=bx?`L${x2-3},${hood+4} L${x2},${hood+8}`:`L${x2-10},${hood+3} Q${x2},${hood+4} ${x2},${hood+13}`;
  const p=`M${x1+5},${wy} L${x1},${wy-5} ${rear} L${rw},${dk} L${rx1},${roof} ${roofLn} L${ws},${hood} ${nose} L${x2},${wy-5} L${x2-5},${wy} L${wb[1]+R},${wy} A${R},${R} 0 0 0 ${wb[1]-R},${wy} L${wb[0]+R},${wy} A${R},${R} 0 0 0 ${wb[0]-R},${wy} Z`;
  const top=roof+(s.round?2:4),bot=belt-1;
  const lerp=(xa,ya,xb,yb,y)=>ya===yb?xa:xa+(xb-xa)*clamp((y-ya)/(yb-ya),0,1);
  const rE=y=>lerp(rw,dk,rx1,roof,y),fE=y=>lerp(ws,hood,rx2,roof,y),rp=s.cpil||5;
  const a0=rE(bot)+rp,a1=rE(top)+rp,b0=fE(bot)-4,b1=fE(top)-4;
  const B=b0-(b0-a0)*.46,cuts=[B];if((s.t==="wagon"||s.t==="suv")&&!s.cpil)cuts.unshift(a0+(B-a0)*.4);
  const w=[];let L0=[a0,a1];
  cuts.forEach(cx=>{w.push(`M${L0[0].toFixed(1)},${bot} L${L0[1].toFixed(1)},${top} L${cx-2},${top} L${cx-2},${bot} Z`);L0=[cx+2,cx+2]});
  w.push(`M${L0[0].toFixed(1)},${bot} L${L0[1].toFixed(1)},${top} L${b1.toFixed(1)},${top} L${b0.toFixed(1)},${bot} Z`);
  return {p,w,door:B,belt,wy,wr,wb,a1,top};
}
function wheel(x,y,r){let sp="";for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180,b=a+.32,c=a-.32,ri=r*.2,ro=r*.56;
    sp+=`<path d="M${(x+Math.cos(c)*ri).toFixed(1)},${(y+Math.sin(c)*ri).toFixed(1)} L${(x+Math.cos(a-.14)*ro).toFixed(1)},${(y+Math.sin(a-.14)*ro).toFixed(1)} L${(x+Math.cos(a+.14)*ro).toFixed(1)},${(y+Math.sin(a+.14)*ro).toFixed(1)} L${(x+Math.cos(b)*ri).toFixed(1)},${(y+Math.sin(b)*ri).toFixed(1)} Z" fill="#e4e2ee"/>`}
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#17161d"/><circle cx="${x}" cy="${y}" r="${r-1.2}" fill="none" stroke="#2c2b36" stroke-width="1.4"/><path d="M${x-r*.72},${y-r*.62} A${r*.95},${r*.95} 0 0 1 ${x+r*.2},${y-r*.93}" stroke="rgba(255,255,255,.18)" stroke-width="1.3" fill="none"/>`+
    `<circle cx="${x}" cy="${y}" r="${r*.64}" fill="#7d7a8e"/><circle cx="${x}" cy="${y}" r="${r*.58}" fill="#3a3946"/>${sp}<circle cx="${x}" cy="${y}" r="${r*.22}" fill="#cfccdc" stroke="#55536a" stroke-width=".8"/><circle cx="${x-r*.05}" cy="${y-r*.06}" r="${r*.08}" fill="#fff" opacity=".7"/>`}
/* ---- izometriskais auto kartiņām (kā kartē) ---- */
function isoDefs(nf){
  return `<radialGradient id="hlG"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".35" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
  <radialGradient id="tlG"><stop offset="0" stop-color="#ff6060" stop-opacity="1"/><stop offset="1" stop-color="#ff2020" stop-opacity="0"/></radialGradient>
  <linearGradient id="glassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nf>.5?"#2a3850":"#a8cdee"}"/><stop offset=".45" stop-color="${nf>.5?"#16202f":"#3d5c80"}"/><stop offset="1" stop-color="#121a26"/></linearGradient>
  <linearGradient id="glassC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff"/><stop offset="1" stop-color="#6f8fb0"/></linearGradient>
  <linearGradient id="sideSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
  <filter id="cshB" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter>
  <radialGradient id="padG" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#5a5f72"/><stop offset=".7" stop-color="#3a3d4d"/><stop offset="1" stop-color="#2a2c38"/></radialGradient>`;
}
function carSvg(c,w=220){
  const sh=shapeOf(c),L=clamp((sh.x2-sh.x1)/240*3.75,2.9,3.75),D=sh.t==="suv"||sh.t==="van"?1.65:1.55;
  const x=(3.75-L)/2,a=-.3,b=4.05,ya=-.28,yb=2,th=.14;
  const pts=[P(a,ya,0),P(b,ya,0),P(b,yb,-th),P(a,yb,-th),P(0,0,2.1),P(3.75,0,2.1),P(b,yb,0)];
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),m=4;
  const vx=Math.min(...xs)-m,vy=Math.min(...ys)-m,vw=Math.max(...xs)-vx+m,vh=Math.max(...ys)-vy+m;
  const sn=SNOWY,pad=qZ(a,ya,b,yb,0,"url(#padG)")+qY(a,b,yb,-th,0,"#1f2029")+qX(b,ya,yb,-th,0,"#17181f")
    +poly([P(a+.12,ya+.12,.002),P(b-.12,ya+.12,.002),P(b-.12,yb-.12,.002),P(a+.12,yb-.12,.002)],"none",'stroke="rgba(255,255,255,.14)" stroke-width="1"')
    +(sn?qY(a,b,yb,-.02,.02,"#f3f6fb")+qX(b,ya,yb,-.02,.02,"#e3e9f2"):"");
  return `<svg class="isocar" width="${w}" height="${(w*vh/vw).toFixed(1)}" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" style="display:block;margin:0 auto;overflow:visible"><defs>${isoDefs(nightF(now()))}</defs>${pad}${isoCar(c,x,(ya+yb)/2-D/2)}</svg>`;
}
function carSvgSide(c,w=220){
  const s=shapeOf(c),G=sideGeom(s),g=++gid,col=c.color,known=k=>c.faults.some(f=>f.key===k&&f.known&&!f.fix);
  const dirtO=clamp((70-c.clean)/90,0,.6),{x1,x2,belt,wy,wr,wb,hood,dk}=s;
  const chromeC="#dfe3ea",trim=s.chrome?chromeC:"#2a2833",OF=y=>clamp((y-s.roof)/(wy-s.roof),0,1).toFixed(3),HZ=belt+(wy-belt)*.5,R=wr+3;
  return `<svg width="${w}" height="${(w*100/240).toFixed(1)}" viewBox="0 0 240 100" style="display:block;margin:0 auto;overflow:visible">
  <defs><linearGradient id="b${g}" gradientUnits="userSpaceOnUse" x1="0" y1="${s.roof}" x2="0" y2="${wy}"><stop offset="0" stop-color="${shade(col,.42)}"/><stop offset="${OF(belt-1)}" stop-color="${shade(col,.18)}"/><stop offset="${OF(belt+1)}" stop-color="${shade(col,.5)}"/><stop offset="${OF(belt+5)}" stop-color="${col}"/><stop offset="${OF(HZ-.5)}" stop-color="${shade(col,.08)}"/><stop offset="${OF(HZ+.5)}" stop-color="${shade(col,-.2)}"/><stop offset="1" stop-color="${shade(col,-.42)}"/></linearGradient>
    <radialGradient id="h${g}"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#ffe9a0"/><stop offset="1" stop-color="#e0b850"/></radialGradient>
    <clipPath id="g${g}">${G.w.map(p=>`<path d="${p}"/>`).join("")}</clipPath>
    <linearGradient id="w${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".55" stop-color="#5b88b8"/><stop offset="1" stop-color="#2a3d63"/></linearGradient>
    <linearGradient id="d${g}" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#6b4a2a" stop-opacity="0"/><stop offset="1" stop-color="#5a3c1f" stop-opacity="${dirtO}"/></linearGradient>
    <clipPath id="k${g}"><path d="${G.p}"/></clipPath></defs>
  <ellipse cx="${(x1+x2)/2}" cy="${wy+wr-1}" rx="${(x2-x1)/2}" ry="5" fill="rgba(0,0,0,.35)"/>
  ${s.spare?`<circle cx="${x1-3}" cy="${(dk+wy)/2-2}" r="13" fill="#1b1a22"/><circle cx="${x1-3}" cy="${(dk+wy)/2-2}" r="9" fill="${shade(col,-.2)}"/>`:""}
  ${wb.map(x=>`<path d="M${x-R},${wy+1} A${R},${R} 0 0 1 ${x+R},${wy+1} Z" fill="#0d0c12"/>`).join("")}
  <path d="${G.p}" fill="url(#b${g})" stroke="${shade(col,-.55)}" stroke-width="1.5"/>
  <g clip-path="url(#k${g})">
    <path d="M0,${HZ} Q120,${HZ-3} 240,${HZ}" stroke="rgba(255,255,255,.22)" stroke-width="1" fill="none"/>
    <ellipse cx="${(x1+x2)/2-20}" cy="${belt+7}" rx="46" ry="3" fill="#fff" opacity=".16"/>
    <rect x="0" y="${belt+16}" width="240" height="${wy-belt}" fill="rgba(0,0,0,.18)"/>
    <line x1="0" y1="${belt}" x2="240" y2="${belt}" stroke="${shade(col,.5)}" stroke-width="1.2" opacity=".7"/>
    <line x1="${G.door}" y1="${G.top-2}" x2="${G.door}" y2="${wy-2}" stroke="${shade(col,-.5)}" stroke-width="1.2"/>
    ${s.t!=="coupe"?`<line x1="${G.door-(G.door-wb[0])*.9}" y1="${belt+2}" x2="${G.door-(G.door-wb[0])*.9}" y2="${wy-6}" stroke="${shade(col,-.45)}" stroke-width="1" opacity=".7"/>`:""}
    <rect x="${G.door-16}" y="${belt+4}" width="9" height="2.6" rx="1.3" fill="${s.chrome?chromeC:shade(col,-.5)}"/><rect x="${G.door+20}" y="${belt+4}" width="9" height="2.6" rx="1.3" fill="${s.chrome?chromeC:shade(col,-.5)}"/>
    ${s.chrome?`<rect x="0" y="${belt+13}" width="240" height="1.6" fill="${chromeC}" opacity=".8"/>`:""}
    ${known("rust")||known("frame")?`<g fill="#8a4a1c" opacity=".85"><circle cx="${wb[0]-22}" cy="${wy-4}" r="5"/><circle cx="${(wb[0]+wb[1])/2-8}" cy="${wy-3}" r="6"/><circle cx="${(wb[0]+wb[1])/2+6}" cy="${wy-5}" r="3.5"/><circle cx="${wb[1]+25}" cy="${wy-4}" r="4"/></g>`:""}
    ${known("scratch")?`<path d="M90,${belt+10} l10,-3 l10,4 l12,-4 l14,3 l10,-2" stroke="#fff" stroke-width="1.3" fill="none" opacity=".75"/>`:""}
    ${known("dent")?`<ellipse cx="${wb[1]+14}" cy="${belt+10}" rx="9" ry="5" fill="rgba(0,0,0,.28)"/>`:""}
    <rect x="0" y="0" width="240" height="100" fill="url(#d${g})"/>
  </g>
  ${G.w.map(p=>`<path d="${p}" fill="url(#w${g})" stroke="${shade(col,-.6)}" stroke-width="1.2"/>`).join("")}
  <g clip-path="url(#g${g})" opacity=".5"><path d="M${G.a1+10},${G.top-2} l14,0 l-22,${belt-G.top+4} l-14,0 Z" fill="#fff" opacity=".45"/><path d="M${G.a1+32},${G.top-2} l5,0 l-22,${belt-G.top+4} l-5,0 Z" fill="#fff" opacity=".35"/><path d="M${G.door+6},${G.top-2} l18,0 l-22,${belt-G.top+4} l-18,0 Z" fill="#fff" opacity=".3"/><rect x="0" y="${belt-5}" width="240" height="6" fill="#1d2a44" opacity=".55"/></g>
  ${s.kink?`<path d="M${G.door-30},${G.top} l6,0 l-2,6" stroke="${shade(col,-.6)}" stroke-width="1.2" fill="none"/>`:""}
  ${known("glass")?`<path d="M${s.ws-24},${belt-14} l6,5 l-3,4 l7,5" stroke="#fff" stroke-width="1" fill="none"/>`:""}
  <path d="M${G.a1+4},${G.top+3} l14,0" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"/>
  ${s.rails?`<path d="M${s.rx1+4},${s.roof-2.5} L${s.rx2-14},${s.roof-2.5}" stroke="#2a2833" stroke-width="2.6" stroke-linecap="round"/>`:""}
  ${s.spoiler?`<path d="M${x1-2},${dk-1} l18,0" stroke="${shade(col,-.4)}" stroke-width="3" stroke-linecap="round"/>`:""}
  ${s.grille?`<rect x="${x2-4}" y="${hood+9}" width="5" height="10" fill="#cfd3da"/>`:""}
  <rect x="${x2-(s.boxy?11:10)}" y="${hood+(s.boxy?7:5)}" width="${s.boxy?10:9}" height="${s.boxy?7:6}" rx="${s.round?3:s.boxy?1:2}" fill="url(#h${g})" stroke="${shade(col,-.5)}" stroke-width=".6"/>
  <rect x="${x1-.5}" y="${dk+3}" width="${s.tall?4:5}" height="${s.tall?Math.max(14,belt-dk+6):8}" rx="1.5" fill="#e23a3a" stroke="#7a1010" stroke-width=".5"/><rect x="${x1+.5}" y="${dk+4}" width="1.6" height="${s.tall?Math.max(10,belt-dk+2):4}" rx=".8" fill="#ffb3b3" opacity=".8"/>
  <rect x="${x2-14}" y="${wy-12}" width="15" height="${s.chrome?4:5}" rx="2" fill="${trim}"/><rect x="${x1-1}" y="${wy-12}" width="15" height="${s.chrome?4:5}" rx="2" fill="${trim}"/>
  ${known("mirror")?"":`<path d="M${s.ws-12},${belt-4} l7,-3 l2,4 Z" fill="${shade(col,-.3)}"/>`}
  ${wb.map(x=>`<ellipse cx="${x}" cy="${wy+wr-1}" rx="${wr+4}" ry="2.6" fill="rgba(0,0,0,.45)"/>`).join("")}${wheel(wb[0],wy,wr)}${wheel(wb[1],wy,wr)}
  ${known("smoke")?`<g fill="#b9b4d6" opacity=".55"><circle cx="${x1-8}" cy="${wy-2}" r="5"/><circle cx="${x1-18}" cy="${wy-8}" r="7"/><circle cx="${x1-29}" cy="${wy-14}" r="8"/></g>`:""}
  </svg>`;
}

/* ---------------- UI PALĪGI ---------------- */
function toast(t,cls=""){if(SILENT)return;const el=document.createElement("div");el.className="toast "+cls;el.innerHTML=t;
  const w=document.getElementById("toasts");w.prepend(el);while(w.children.length>3)w.lastChild.remove();setTimeout(()=>el.remove(),3600)}
function floatAt(elId,txt,color){const r=document.getElementById(elId)?.getBoundingClientRect();if(!r)return;
  const el=document.createElement("div");el.className="float";el.textContent=txt;el.style.color=color;el.style.left=r.left+"px";el.style.top=(r.top+18)+"px";
  document.body.appendChild(el);setTimeout(()=>el.remove(),1300)}
function confetti(){const cols=["#ff7a45","#3ddc97","#ffd36b","#6fc3ff","#ff5470"];
  for(let i=0;i<44;i++){const el=document.createElement("div");el.className="confetti";el.style.left=rnd(5,95)+"vw";el.style.top=rnd(-10,10)+"vh";
    el.style.background=pick(cols);el.style.animationDelay=rnd(0,.4)+"s";el.style.animationDuration=rnd(1.2,2)+"s";document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}}
let DLG=[];
function dialog(title,body,btns){DLG=btns.map(b=>b.f||(()=>{}));if(S)S.open=null;
  document.getElementById("sheetRoot").innerHTML=`<div class="sheet-bg"><div class="sheet" style="max-width:460px;padding-top:16px">
    <h2>${title}</h2><div class="dlgb" style="color:#ddd3f7;margin:0 0 12px">${body}</div><div class="row" style="justify-content:flex-end">${btns.map((b,i)=>`<button class="btn ${b.c||""}" onclick="dlgRun(${i})">${b.l}</button>`).join("")}</div></div></div>`;
  document.getElementById("mentor").innerHTML=""}
function dlgRun(i){const f=DLG[i];closeSheet();f();if(S&&S.player)render()}
function closeSheet(){document.getElementById("sheetRoot").innerHTML="";if(S)S.open=null}
function setTab(t){S.tab=t;snd("click");closeSheet();render();window.scrollTo({top:0,behavior:"smooth"})}
function refresh(cid){render();if(find(cid))openCar(cid,true);else closeSheet()}
let shownMoney=null;
function animMoney(){const el=document.getElementById("hMoney");if(shownMoney===null)shownMoney=S.money;
  const step=()=>{const d=S.money-shownMoney;if(Math.abs(d)<1)shownMoney=S.money;else{shownMoney+=d*.18;requestAnimationFrame(step)}el.textContent=eur(shownMoney)};step()}
function updTimers(){
  const t=now();
  document.querySelectorAll("[data-t]").forEach(el=>el.textContent=fmt(+el.dataset.t-t));
  document.querySelectorAll("[data-s]").forEach(el=>{const s=+el.dataset.s,e=+el.dataset.e;el.style.width=clamp((t-s)/(e-s)*100,0,100)+"%"});
  document.querySelectorAll("[data-mv]").forEach(el=>{const[x0,y0,x1,y1,s,e]=el.dataset.mv.split(",").map(Number),p=clamp((t-s)/(e-s),0,1);el.setAttribute("transform",`translate(${(x0+(x1-x0)*p).toFixed(1)},${(y0+(y1-y0)*p).toFixed(1)})`)});
  const en=document.getElementById("hEnergy");if(en)en.innerHTML=`⚡ ${S.energy}/${maxE()}${S.energy<maxE()?` <span style="font-size:10px;color:var(--muted)">+1 ${fmt(S.eNext-t)}</span>`:""}`;
  const ck=document.getElementById("hClock");if(ck){const h=hourOf(t),hh=Math.floor(h),mm=Math.floor((h-hh)*60);
    ck.innerHTML=`${nightF(t)>.5?"🌙":"☀️"} <b>${String(hh).padStart(2,"0")}:${String(mm).padStart(2,"0")}</b> · ${DAYS[(S.day-1)%7]}, ${S.day}. d.`}
}

/* ---------------- RENDERĒŠANA ---------------- */
function nextStep(c){
  if(c.arrive)return["🚚","Brauc uz pagalmu"];
  if(c.job)return["🔧","Mehāniķis strādā"];
  const left=Object.keys(METHOD).filter(k=>!c.insp[k]&&methodOk(k,c));
  if(left.length&&Object.keys(c.insp).length<2)return["🔍",`Pārbaudi: ${METHOD[left[0]].name}`];
  const fx=c.faults.find(f=>f.known&&!f.fix&&F(f.key).cheap!==null);if(fx)return["🔧",`Salabo: ${F(fx.key).name}`];
  if(c.clean<85)return["🧽","Nomazgā"];
  if(!c.listed)return["📰","Ieliec sludinājumu"];
  const o=S.offers.filter(o=>o.cid===c.id&&o.amount>0).length;if(o)return["📱",`Atbildi ${o} pircējiem`];
  return["⏳","Gaidi zvanus"];
}
function renderHud(){{const ob=document.getElementById("outBtn");if(ob)ob.style.display=typeof FB!=="undefined"&&FB.on&&FB.user?"":"none"}
  document.getElementById("hLvl").textContent=S.level+". līm.";
  document.getElementById("hXp").style.width=(S.xp/xpNeed(S.level)*100)+"%";
  document.getElementById("hEbar").style.width=(S.energy/maxE()*100)+"%";
  const rt=rating(),hl=heatLvl();document.getElementById("hRate").innerHTML=(rt===null?"★ –":"★ "+rt.toFixed(1))+` · 🏁 ${lotScore()}/100`+(S.heat>=30?` <span title="${hl[1]}">${hl[0]}</span>`:"")+(S.viral>now()?" 🔥":S.scandal>now()?" 📉":"");
  document.getElementById("hWorth").textContent=eur(worth());const w2=document.getElementById("hWorth2");if(w2)w2.textContent=eur(worth());
  document.getElementById("sndBtn").textContent=S.sound?"🔊":"🔇";
  const hk=document.getElementById("hKeys");if(hk)hk.textContent="🔑 "+(S.keys||0);
  const s2=document.getElementById("sndBtn2");if(s2)s2.textContent=S.sound?"🔊":"🔇";const mb=document.getElementById("musBtn");if(mb)mb.textContent=S.music?"🎵":"🎶";
  const hb=document.getElementById("hBars");if(hb){const t=now();
    const urg=S.offers.filter(o=>o.amount>0&&find(o.cid)).sort((a,b)=>(a.st==="deal"?-1:0)-(b.st==="deal"?-1:0)||a.until-b.until)[0];
    let h="";if(urg){const c=find(urg.cid),st=urg.inv||urg.until-300000;h+=`<button class="ubar" onclick="S.phTab='buy';setTab('phone')"><span>💬 ${esc(urg.name)}: ${eur(urg.st==="deal"?dealPrice(urg):urg.amount)} · ${c.make} ${c.model}</span><b data-t="${urg.until}">${fmt(urg.until-t)}</b><i data-s="${urg.until}" data-e="${st}"></i></button>`}
    h+=paperBar()+gateBar(t)+advBar()+evBar(t);h+=buffs().map(([l,u,k])=>`<span class="bchip ${k}">${l} · <b data-t="${u}">${fmt(u-t)}</b></span>`).join("");
    hb.innerHTML=h;hb.style.display=h?"":"none"}
  const c=S.owned.find(c=>!c.arrive&&!c.job&&nextStep(c)[0]!=="⏳");
  const dl=S.offers.find(o=>o.st==="deal"&&find(o.cid));
  document.getElementById("hHint").innerHTML=dl?`· <a onclick="S.phTab='buy';setTab('phone')" style="cursor:pointer">🤝 <b>${esc(dl.name)}</b> gatavs pirkt ${find(dl.cid).model} par <b>${eur(dealPrice(dl))}</b> →</a>`:c?`· ${nextStep(c)[0]} <b>${c.make} ${c.model}:</b> ${nextStep(c)[1]}`:S.owned.length<slotsMax()?"· 🛒 <b>Brīva vieta.</b> Nopērc nākamo auto":"";
  animMoney();updTimers();
}
function renderScene(){const el=document.getElementById("scene");if(el)el.innerHTML=sceneSvg()}
function isWide(){return window.innerWidth>=1200}
let WIDE0=null;window.addEventListener("resize",()=>{const w=isWide();if(w!==WIDE0&&S&&S.player){WIDE0=w;render()}});
function render(){
  if(SILENT)return;
  if(!S.player){renderOnboard();return}
  const ob=document.getElementById("onb");if(ob)ob.remove();
  renderHud();
  const offers=S.offers.length;
  const navs=[["home","🏠","Placis"],["market","🏷️","Tirgus",pmPending()?"💬"+pmPending():S.market.filter(c=>c.hot).length?"🔥":0],["shed","🏚️","Šķūnis",(S.shed||[]).filter(b=>!b.open&&now()>=b.end).length,"desk"],["phone","📱","Telefons",offers+S.claims.length+S.inbox.length],["map","🗺️","Karte",S.owned.filter(c=>c.arrive>now()).length],["goals","🏁","Mērķi",egBadge()?"🎯"+egBadge():S.daily.tasks.filter(t=>t.done).length+"/3"],["top","🏆","Tops"],["biz","🧰","Bizness"],["shop","🛒","Veikals",0,"desk"]];
  document.getElementById("nav").innerHTML=navs.map(([k,ic,l,b,cl])=>`<button class="${S.tab===k?"on":""} ${cl||""}" onclick="setTab('${k}')"><span class="ic">${ic}</span>${l}${b&&b!=="0/3"?`<span class="dot">${b}</span>`:""}</button>`).join("");
  document.body.classList.toggle("xmas",xmasOn()&&!S.noXmas);
  document.body.classList.toggle("sidehide",!!S.sideHide);const wide=isWide()&&!S.sideHide,sd=document.getElementById("side");if(wide&&S.tab==="phone")S.tab="home";
  if(sd)sd.innerHTML=wide?vPhone():"";const sl=document.getElementById("sideLot");if(sl)sl.textContent=lotName();
  const ms0=document.querySelector(".mapscroll"),msk=ms0?[ms0.scrollLeft,ms0.scrollTop,ms0.querySelector("svg")?.clientWidth,S.tab+S.mapV]:null;
  document.getElementById("view").innerHTML=({home:vHome,market:vMarket,phone:vPhone,goals:vGoals,top:vTop,map:vMap,visit:vVisit,biz:vBiz,shed:vShed,shop:vShop}[S.tab]||vHome)();
  const ms1=document.querySelector(".mapscroll");if(ms1){const w=ms1.querySelector("svg")?.clientWidth;if(msk&&!MAPRC&&msk[3]===S.tab+S.mapV&&msk[2]===w){ms1.scrollLeft=msk[0];ms1.scrollTop=msk[1]}else mapCenter(ms1);MAPRC=0}
  renderMentor();updTimers();save();try{chatPaint()}catch(e){}

}
function renderMentor(){
  const m=document.getElementById("mentor"),step=TUT[S.tut];
  if(!step||S.mentorHidden||document.querySelector(".sheet-bg")){m.innerHTML="";return}
  m.innerHTML=`<div class="mentor"><div class="av">👨‍🔧</div><div><div class="nm">Tētis · ${S.tut+1}/${TUT.length}</div><div class="tx">${step.tx}</div></div>
    <button class="x" onclick="S.mentorHidden=true;render()">✕</button></div>`;
}
function vHome(){
  const T=TIERS[S.tier],rt=rating();
  const board=S.owned.map(c=>{const[i,t]=nextStep(c);return`<div class="li" onclick="openCar('${c.id}')"><span>${i}</span><span><b>${c.make} ${c.model}:</b> ${t}${c.job?` (${cd(c.job.end)})`:c.arrive?` (${cd(c.arrive)})`:""}</span>${c.job?skipBtn("job",c.id):c.arrive?skipBtn("arr",c.id):c.taAt?skipBtn("ta",c.id):""}</div>`}).join("")
    ||`<div class="li" onclick="setTab('market')"><span>🛒</span><span>Pagalms tukšs. <b>Ej uz tirgu →</b></span></div>`;
  const tasks=S.daily.tasks.map(dt=>{const X=TASKS.find(x=>x.key===dt.key);return`<div class="task ${dt.done?"done":""}"><div class="ic">${dt.done?"✅":X.ic}</div>
    <div style="flex:1"><div style="font-weight:800;font-size:13.5px">${X.name}</div><div class="pb"><i style="width:${Math.min(100,dt.have/X.need*100)}%"></i></div></div>
    <div class="sub2" style="font-weight:800">+${eur(Math.round(X.reward*(1+.25*(S.level-1))))}</div></div>`}).join("");
  const cars=S.owned.map(c=>carCard(c,true)).join("");
  return `${xmasCard()}<div class="scene"><div id="scene">${sceneSvg()}</div>
    <div class="scene-cap"><span>${T.name} · 🚗 ${S.owned.length}/${T.slots} · 🔧 ${busy()}/${stations()}</span>${S.my?`<button onclick="openMy()">🚗 Mans auto</button>`:""}
      <span title="Laikapstākļi">${WX[S.wx?.cur]?.ic||"☁️"} ${WX[S.wx?.cur]?.n||""} → ${WX[S.wx?.next]?.ic||""} <b data-t="${S.wx?.at||0}">${fmt((S.wx?.at||0)-now())}</b></span>
      <button onclick="openFoot()" title="Garāmgājēji: laikapstākļi un diennakts">🚶 ${Math.round(footF()*100)}%${S.wx?.rb>now()&&S.wx?.cur==="sun"?" 🌈":""}</button>
      <span title="Pievilcība un drošība">✨ ${lotStats()[3][2]} 🛡️ ${lotStats()[5][2]}</span><button onclick="openWinter()" title="Sniegs placī: tīrīšana, smiltis, lāstekas, svētki">❄️ ${Math.round(S.snowC||0)}%</button><span>🧹 ${lotClean()}%</span>
      ${S.heat>=30?`<span style="color:${heatLvl()[2]}">${heatLvl()[0]} ${heatLvl()[1]}</span>`:""}${S.trash.length?(TL("lot").sweep?`<button class="btn sm" style="padding:2px 8px" onclick="sweepLot()">🧹 Satīrīt visu · ⚡1</button>`:`<span style="color:var(--acc2)">pieskaries atkritumiem!</span>`):""}</div>
    <div class="scene-tools"><button onclick="zoom(-.3)">−</button><button onclick="zoom(.3)">+</button><button onclick="setTab('biz')">🔨 Būvēt</button></div></div>
  <div class="two">
    <div class="board"><h3>TĀFELE</h3>${board}</div>
    ${googleCard()}
  </div>
  <div class="two" style="margin-top:12px">
    <div class="panel" style="margin:0"><div class="row between"><h3>📋 Šodienas darbi</h3><span class="sub2">visi: +€60</span></div>${tasks}</div>
    ${statsPanel().replace('class="panel"','class="panel" style="margin:0"')}
  </div>
  <div class="row between" style="margin-top:14px"><h2 class="t">Tavi auto</h2><span class="sub2">★ ${rt===null?"nav atsauksmju":rt.toFixed(1)} · 📈 ${BODYNAME[S.pulse.body]} ${S.pulse.mult>1?"+":"−"}${Math.round(Math.abs(S.pulse.mult-1)*100)}%</span></div>
  ${cars?`<div class="grid">${cars}</div>`:`<div class="empty"><div class="e">🅿️</div>Pagalms tukšs.<div style="margin-top:10px"><button class="btn pri" onclick="setTab('market')">Uz tirgu →</button></div></div>`}`;
}
function carCard(c,mine){
  const known=c.faults.filter(f=>f.known&&!f.fix),offers=S.offers.filter(o=>o.cid===c.id&&o.amount>0).length,kn=kmNote(c);
  let top="";
  if(!mine&&c.pl){const r=c.pl.r,my=S.pt[c.pl.uid],mo=my&&my.lid===c.pl.lid&&my.st==="offer";top=`<div class="ribbon pl">SPĒLĒTĀJS</div><div class="timer">👤 ${esc(c.pl.nm)}${mo?(r&&r.at>=my.at?(r.st==="no"?" · ✋":" · 💬 atbilde!"):" · ⏳"):""}</div>`}
  else if(!mine){top=c.auction?`<div class="ribbon auc">${c.oa!==undefined?"ONLINE":"IZSOLE"}</div><div class="timer">🔨 ${cd(c.exp)}</div>`:`${c.hot?`<div class="ribbon">IZDEVĪGI</div>`:""}<div class="timer">⏳ ${cd(c.exp)}</div>`}
  else if(c.arrive)top=`<div class="timer" style="background:var(--sky);color:#08263f">🚚 ${cd(c.arrive)}</div>`;
  else if(c.job)top=`<div class="timer" style="background:var(--acc2);color:#2a1200">🔧 ${cd(c.job.end)}</div>`;
  else if(c.listed)top=`<div class="timer" style="background:var(--acc);color:#2a1200">📰 tirgū</div>`;
  if(c.rar&&!mine&&!c.pl)top=`<div class="ribbon rar r${c.rar}">${RARITY[c.rar].n.toUpperCase()}</div>`+top.replace(/<div class="ribbon[^"]*">[^<]*<\/div>/g,'');
  return `<div class="car${c.rar?" rar r"+c.rar:""}" onclick="openCar('${c.id}')">${top}
    <div class="stage">${carSvg(c,205)}</div>
    <div class="body"><h4${c.rar?` style="color:${RARITY[c.rar].col}"`:""}>${c.make} ${c.model}</h4>
      <div class="spec">${c.eng?c.eng+" · ":""}${c.year} · ${c.km.toLocaleString("lv-LV")} km · 🧽 ${c.clean}%</div>${carBadges(c)}
      ${mine?`<div class="row between" style="margin-top:6px"><div><div class="spec">iekšā</div><b>${eur(c.paid+c.inv)}</b></div><div style="text-align:right"><div class="spec">vērtība</div><b class="pos">${eur(value(c,"known"))}</b></div></div>
        ${c.job?`<div class="jobbar"><i data-s="${c.job.start}" data-e="${c.job.end}"></i></div>`:""}`
        :c.auction?`<div class="price" style="color:var(--sky)">${eur(c.bid)}</div><div class="quote">${c.lastBy==="tu"?"🙋 Tu esi vadībā":"Vada: "+esc(c.lastBy)}</div>`
        :`<div class="price">${eur(c.ask)}</div><div class="quote">„${c.claim}”</div>`}
      ${!mine&&c.loc?`<div class="spec mloc">📍 ${locName(c.loc)} · ${locKm(c.loc)} km</div>`:""}<div class="tags">${c.orig&&c.orig!=="lv"&&!c.reg?`<span class="tag blue">${oInfo(c).ic} ${oInfo(c).n}</span>`:""}${!mine&&Object.keys(c.insp).length?`<span class="tag">🔍 ${Object.keys(c.insp).length} pārbaudes · ${c.faults.filter(f=>f.known).length} vainas</span>`:""}${!mine&&c.hot?`<span class="tag bad">Steidzami</span>`:""}${!mine&&kn[1]?`<span class="tag ${kn[1]}">${kn[0]}</span>`:""}
        ${known.map(f=>`<span class="tag bad">${F(f.key).name}</span>`).join("")}
        ${S.pulse.body===c.body?`<span class="tag blue">📈 pieprasīts</span>`:""}
        ${offers?`<span class="tag good">📱 ${offers} piedāvājumi</span>`:""}
        ${mine&&!c.arrive?`<span class="tag hot">${nextStep(c)[0]} ${nextStep(c)[1]}</span>`:""}</div>
    </div></div>`;
}
function vMarket(){
  let list=S.market;
  if(S.mf==="hot")list=list.filter(c=>c.hot);
  if(S.mf==="afford")list=list.filter(c=>(c.auction?c.bid:c.ask)<=S.money);
  if(S.mf==="auc")list=list.filter(c=>c.auction);
  if(S.mf==="eu")list=list.filter(c=>c.eu);
  if(S.mf==="near")list=list.filter(c=>c.loc&&!c.eu).sort((a,b)=>locKm(a.loc)-locKm(b.loc));
  const f=(k,l)=>`<button class="${S.mf===k?"on":""}" onclick="S.mf='${k}';render()">${l}</button>`;
  return `<h2 class="t">Tirgus</h2><p class="lead">Jauni sludinājumi parādās visu laiku, vecie pazūd. Brīvas vietas: <b>${slotsMax()-S.owned.length}</b>.</p>
  <div class="pulsebar">📈 <b>Tirgus pulss:</b> ${BODYNAME[S.pulse.body]} šodien ${S.pulse.mult>1?"<b class='pos'>+":"<b class='neg'>−"}${Math.round(Math.abs(S.pulse.mult-1)*100)}%</b> · nākamais sludinājums pēc ${cd(S.nextSpawn)}</div>
  <div class="filters">${f("all","Visi "+S.market.length)}${f("hot","🔥 Izdevīgi")}${f("afford","💶 Pa kabatai")}${f("near","📍 Tuvākie")}${S.level>=3?f("auc","🔨 Izsoles"):`<button disabled style="opacity:.5">🔒 Izsoles no 3. līm.</button>`}${S.level>=5?f("eu","🇪🇺 Eiropa "+S.market.filter(c=>c.eu).length):`<button disabled style="opacity:.5">🔒 Eiropa no 5. līm.</button>`}<button onclick="setTab('map')">🗺️ Kartē</button><button class="plf ${S.mf==="pl"?"on":""}" onclick="S.mf='pl';render()">👥 Spēlētāji${PMK.list.length?" "+PMK.list.length:""}${pmPending()?` <span class="dot">${pmPending()}</span>`:""}</button></div>
  ${S.mf==="pl"?vPlayerMarket():list.length?`<div class="grid">${list.map(c=>carCard(c,false)).join("")}</div>`:`<div class="empty"><div class="e">📭</div>Nekā neatradu. Drīz būs jauni sludinājumi.</div>`}`;
}
function claimsHtml(){return S.claims.map(cl=>{const self=r10(cl.amount*.8),e=cl.amount>400?3:2;return`<div class="clcard">
    <div class="row between"><b>${cl.car.split(" ").slice(1).join(" ")||cl.car}: ${esc(cl.fault)}</b><span class="sub2">⏳ ${cd(cl.deadline)}</span></div>
    <div class="sub2">${cl.av} ${esc(cl.who)} zvana un grib, lai tu to sakārto.</div>
    <button class="clopt pay" onclick="payClaim('${cl.id}')"><b>Samaksāt servisa rēķinu ${eur(cl.amount)}</b><span>pircējs apmierināts; ★★★★</span></button>
    <button class="clopt" onclick="selfClaim('${cl.id}')"><b>🔧 Salabošu pats ${eur(self)} · ⚡${e}</b><span>lētāk, bet pircējs pusē nīgrs; ★★★</span></button>
    <button class="clopt no" onclick="ignoreClaim('${cl.id}')"><b>Necelt telefonu</b><span>★ atsauksme, +8 🚨${cl.trick?"; triks atklāsies: skandāls":""}</span></button></div>`}).join("")}
function selfClaim(cid){const cl=S.claims.find(x=>x.id===cid);if(!cl)return;const self=r10(cl.amount*.8),e=cl.amount>400?3:2;
  if(S.money<self){toast("Nepietiek naudas.","bad");return}if(!useE(e))return;spend(self);S.stats.refunds++;
  addReview(3,cl.who,cl.av);S.reviews[0].t=pick(["Salaboja pats, gan ar novēlošanos. Normāli.","Bija jāgaida, bet izdarīja.","Sākumā nervi, beigās salabots."]);
  S.claims=S.claims.filter(x=>x.id!==cid);log(`🔧 Pats salaboji ${cl.who} ${cl.fault} (${eur(self)}).`);toast("🔧 Salabots pašu spēkiem. Atsauksme ★★★.","good");render()}
function phTab(k){S.phTab=k;snd("click");render()}
function stLabel(o){return o.st==="coming"?`🚗 brauc · <span data-t="${o.at}">${fmt(o.at-now())}</span> ${skipBtn("buyer",o.id)}`:o.st==="look"?`🔍 apskata auto · <span data-t="${o.lookEnd}">${fmt(o.lookEnd-now())}</span> ${skipBtn("buyer",o.id)}`:o.st==="deal"?`🤝 gaida atbildi · ${cd(o.until)}`:`zaudēs interesi ${cd(o.until)}`}
function buyerRow(o,c){
  const B=BUYERS.find(b=>b.type===o.type),met=S.notes.includes(o.type);
  const eye=met&&B?(B.sharp?"🕵️ pieķer krāpšanu":B.eye>.7?"👁️ redz visu":B.eye>.45?"👁️ vidēji vērīgs":"👁️ maz pamana"):"👁️ ???";
  const chat=(o.chat||[]).slice(-4).map(([w,tx])=>`<div class="cl ${w}">${esc(tx)}</div>`).join("");
  const top=`<div class="row between"><div class="who">${o.av} ${esc(o.name)} <span>· ${o.amount?o.type:"tikai jautā"}</span> ${o.amount?`<span class="eye">${eye}</span>`:""}</div>
    <div style="text-align:right">${o.amount?`<b class="offer">${eur(o.st==="deal"?dealPrice(o):o.amount)}</b>`:`<b class="sub2">jautā</b>`}</div></div>
    <div class="sub2">${stLabel(o)} ${twBadge(o)}</div>`;
  let body="";
  if(!o.amount)body=`<div class="cl b">„${esc(o.note)}”</div><div class="row"><button class="btn sm" onclick="answerQ('${o.id}')">💬 Atbildēt</button><button class="btn ghost sm" onclick="dropOffer('${o.id}')">Ignorēt</button></div>`;
  else if(!o.st){const pr=o.amount-(o.tireCost||0)-c.paid-c.inv,fc=findChance(o,c),nt=nightF(now())>.5,w=season().k==="winter",mid=r10((o.amount+c.price)/2);
    const info=[fc.n?`🔍 Šim auto ir ${fc.n} vaina${fc.n>1?"s":""}, par ko ${esc(o.name)} nezina. Ja apskatē atradīs, prasīs atlaidi vai aizies. Iespēja, ka atradīs: <b class="${fc.p>50?"neg":""}">${fc.met?fc.p+"%":"~"+fc.p+"% (raksturu vēl nezini)"}</b>`:"🔍 Viss, ko zini, ir pateikts. Pārsteigumu nebūs.",
      B&&B.sharp&&met&&c.faults.some(fa=>!fa.fix&&!fa.disclosed&&(fa.masked||fa.known))?`<b class="neg">🕵️ Stingrs pircējs! Ja pieķers maskētu vainu vai attītu nobraukumu: aizies, ★ atsauksme, reputācija krīt un zvanu būs mazāk.</b>`:"",
      nt?"🌙 Ārā tumšs: skrāpējumus un špakteli redz sliktāk (tev par labu), bet nakts pircēji sola mazliet mazāk.":"",
      w?"❄️ Ziema: auksts dzinējs no rīta izdod savus trokšņus, braucot vainas atrod vieglāk.":""].filter(Boolean).map(x=>`<div>${x}</div>`).join("");
    body=chat+`<div class="binfo">${info}</div><div class="sub2 ${pr>=0?"pos":"neg"}" style="margin:6px 0">Ja piekrīti, peļņa ${pr>=0?"+":""}${eur(pr)}</div>
    ${o.chk?"":`<button class="btn sm ghost" style="margin-bottom:6px" onclick="twCheck('${o.id}')">📞 Pārzvanīt: vai nopietns? <span class="sub2">bez ⚡</span></button>`}<div class="bgrid"><button class="btn ok" onclick="invite('${o.id}')">🤝 Piekrist ${eur(o.amount)} · ⚡1</button><button class="btn ghost" onclick="dropOffer('${o.id}')">Atteikt</button></div>${argsHtml(o,c)}
    ${o.amount<c.price?`<div class="sub2" style="margin:8px 0 6px">Vai prasi vairāk. Ja prasīsi par daudz, aizies.</div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${mid>o.amount?`<button class="btn sm" onclick="counter('${o.id}',${mid})">Pa vidu ${eur(mid)}</button>`:""}<button class="btn sm" onclick="counter('${o.id}',${c.price})">Tava cena ${eur(c.price)}</button></div>
    <div class="row" style="gap:6px;margin-top:6px"><input class="askin" id="ask_${o.id}" type="number" inputmode="numeric" placeholder="Sava cena €"><button class="btn sm" onclick="counter('${o.id}')">Sūtīt</button></div>`:""}`}
  else if(o.st==="deal"){const fin=dealPrice(o),pr=fin-c.paid-c.inv;
    body=chat+`<label class="war ${o.war?"on":""}" onclick="toggleWar('${o.id}')">🛡️ Dot garantiju <b>+${eur(r10(o.amount*.05))}</b><span>Ja vēlāk kas atklāsies: maigāka sūdzība (★★★), bet remonts tavs.</span></label>
    <div class="row" style="margin-top:6px"><button class="btn ok sm" onclick="closeDeal('${o.id}')">🤝 Pārdot ${eur(fin)} <small>(${pr>=0?"+":""}${eur(pr)})</small></button>
    ${o.disc&&!o.hag?`<button class="btn sm" onclick="dealHaggle('${o.id}')">💬 Kaulēties par atlaidi</button>`:""}
    <button class="btn ghost sm" onclick="dropOffer('${o.id}')">Atteikt</button></div>${argsHtml(o,c)}`}
  else body=chat;
  return `<div class="brow st-${o.st||"call"}">${top}${body}</div>`;
}
function vPhone(){
  const offs=S.offers.filter(o=>find(o.cid)),tab=S.phTab||"buy";
  const n={buy:offs.length,msg:S.inbox.length,claim:S.claims.length};
  const side=isWide()?`<button class="iconbtn" style="margin-left:auto" onclick="toggleSide()" title="Paslēpt">»</button>`:"";
  const tabs=`<div class="phtabs">${[["buy","Pircēji"],["dad","Tētis"],["msg","Ziņas"],["claim","Sūdzības"]].map(([k,l])=>`<button class="${tab===k?"on":""}" onclick="phTab('${k}')">${l}${n[k]?` (${n[k]})`:""}</button>`).join("")}</div>`;
  const head=`<div class="row"><h2 class="t" style="margin:0 0 10px">📱 Telefons</h2>${side}</div>`+tabs;
  if(tab==="dad")return head+dadHtml();
  if(tab==="msg")return head+(inboxHtml()||`<div class="empty"><div class="e">📭</div>Ziņu nav.</div>`);
  if(tab==="claim")return head+(claimsHtml()||`<div class="empty"><div class="e">😌</div>Neviens nesūdzas. Pagaidām.</div><p class="sub2">Pircēji ar laiku atklāj slēptās vainas: nopietnas vainas (motors, kārba, nobraukums) servisā atklājas gandrīz vienmēr.</p>`);
  if(!offs.length)return head+`<div class="empty"><div class="e">📵</div>Pagaidām neviens neraksta. Pircēji raksta par auto, kas ielikti sludinājumos.<br><span class="sub2">Zemāka cena, tīrs auto un placis, labs ★ vērtējums: vairāk zvanu.</span></div>`;
  const order={deal:0,look:1,coming:2};
  const cars=[...new Set(offs.map(o=>o.cid))].map(find);
  return head+`<p class="lead">Zvans → apskate plačā → darījums. Apskatē pircējs pēc sava rakstura meklē vainas.</p>`+
    cars.map(c=>`<div class="pcar"><div class="row between"><b>${c.make} ${c.model}</b><span class="sub2">tava cena ${eur(c.price)}</span></div>
    ${offs.filter(o=>o.cid===c.id).sort((a,b)=>(order[a.st]??3)-(order[b.st]??3)||(b.amount-a.amount)).map(o=>buyerRow(o,c)).join("")}</div>`).join("");
}
const TASK_GO={inspect:"market",buy:"market",wash:"home",repair:"home",list:"home",sell:"phone",haggle:"market",trash:"home"};
const TASK_TAB={market:"Uz tirgu",home:"Uz placi",phone:"Uz telefonu"};
const DAD_LINES=["Nesteidzies pirkt. Vispirms paskaties zem paklājiņa.","Labs auto pats sevi pārdod. Slikts jāpārdod tev.","Rūsu nevar nomazgāt, dēls.","Kas nekaulējas, tas pārmaksā.","Tīrs placis, laipns pircējs."];
function taskDiff(r){return r>=60?["GRŪTS","hard"]:r>=35?["VIDĒJS","mid"]:["VIEGLS","easy"]}
function vGoals(){
  const nt=TIERS[S.tier+1],mult=1+.25*(S.level-1),go=k=>{const t=TASK_GO[k]||"home";return t==="phone"&&isWide()&&!S.sideHide?"home":t};
  const nDone=S.daily.tasks.filter(t=>t.done).length;
  const seg=`<div class="dseg">${S.daily.tasks.map((t,i)=>`<i class="${t.done?"on":""}">${i+1}</i>`).join("")}<i class="gift ${S.daily.bonus||nDone>=3?"on":""}">🎁</i></div>`;
  const daily=S.daily.tasks.map(dt=>{const X=TASKS.find(x=>x.key===dt.key),[dl,dc]=taskDiff(X.reward),h=Math.min(dt.have,X.need),tab=go(dt.key);
    return`<div class="gtask ${dc} ${dt.done?"done":""}"><div class="gt-top"><div><div class="gt-lbl">${X.ic} ${dl}</div><div class="gt-name">${X.name}</div></div>
      ${dt.done?`<span class="gt-ok">✓ Izdarīts</span>`:`<button class="btn ghost sm" onclick="setTab('${tab}')">${TASK_TAB[tab]} →</button>`}</div>
      <div class="gt-bar"><div class="pb"><i style="width:${h/X.need*100}%"></i></div><span>${h}/${X.need} · balva ${eur(Math.round(X.reward*mult))}</span></div></div>`}).join("");
  const wk=WEEKLY.map(w=>{const have=w.key==="profit"?Math.max(0,S.week.profit):(S.week[w.key==="sell"?"sold":w.key]||0);const done=have>=w.need,cl=S.week.claimed.includes(w.key);
    return`<div class="gtask wk ${cl?"done":""}"><div class="gt-top"><div class="gt-name">${w.ic} ${w.name}</div>
    ${done&&!cl?`<button class="btn ok sm" onclick="claimWeek('${w.key}')">Paņemt ${eur(w.reward)}</button>`:`<span class="sub2">${cl?"✓ paņemts":eur(w.reward)}</span>`}</div>
    <div class="gt-bar"><div class="pb"><i style="width:${Math.min(100,have/w.need*100)}%"></i></div><span>${w.key==="profit"?eur(Math.min(have,w.need)):Math.min(have,w.need)}/${w.key==="profit"?eur(w.need):w.need}</span></div></div>`}).join("");
  const req=nt?tierReq(nt):[],ntOk=nt&&req.every(r=>r[1]>=r[2]),ntPr=req.length?req.reduce((a,[,h,n])=>a+clamp(h/n,0,1),0)/req.length:1;
  const ct=TIERS[S.tier];let next=`<div class="nexttier"><div class="nt-k">${S.tier+1}. POSMS NO ${TIERS.length}</div><div class="nt-name">${ct.name}</div>`;
  if(nt)next+=`<div class="nt-req">${req.map(([l,h,n,fm])=>`<div class="${h>=n?"ok":""}"><span class="dot"></span><span>${l}</span><b>${fm(Math.max(0,Math.floor(Math.min(h,n))))}/${fm(n)}</b></div>`).join("")}</div>
      <div class="pb big"><i style="width:${(ntPr*100).toFixed(0)}%"></i></div>
      <button class="btn pri" style="width:100%;margin-top:10px" ${ntOk?"":"disabled"} onclick="upgrade()">🚚 Paplašināties: ${nt.name.toLowerCase()} · ${eur(nt.cost)} · no ${nt.lvl}. līm.</button></div>`;
  else next+=`<div class="sub2">Visi posmi ir tavi, bet bizness nebeidzas: 🏪 filiāles pa Eiropu, 💼 VIP pasūtījumi, 🎯 ceļa zīmes un ⭐ prasmes bez griestiem.</div></div>`;
  const miss=req.filter(r=>r[1]<r[2]).map(r=>r[0]);
  const road=TIERS.map((t,i)=>{const st=i<S.tier?"done":i===S.tier?"cur":i===S.tier+1?"nx":"far",pr=i<=S.tier?1:i===S.tier+1?ntPr:0,far=i>S.tier+1&&t.lvl>S.level+8;
    return `<button class="emp ${st}" onclick="tierInfo(${i})"><div class="en">${i+1}.</div><div class="et">${t.name}</div><div class="ep">${i===0?"sākums":i<=S.tier?"✓ tavs":far?t.lvl+". līmenī":eur(t.cost)}</div><div class="eb"><i style="width:${(pr*100).toFixed(0)}%"></i></div></button>`}).join("");
  return `<h2 class="t">Mērķi</h2>
  <div class="two gtwo"><div class="panel"><div class="row between"><h3>📋 Šodienas darbi</h3><span class="sub2">jauni pēc ${cd(S.dayStart+DAY_MS)}</span></div>${seg}
    <div class="dadq">📞 Tētis: „${DAD_LINES[S.day%DAD_LINES.length]}”</div>${daily}<div class="sub2" style="margin-top:8px;text-align:center">Visi trīs darbi: vēl +€60 klāt.</div></div>
  <div>${next}<div class="panel"><h3>📅 Šīs nedēļas mērķi</h3>${wk}</div></div></div>
  ${egPanel()}
  <div class="panel"><div class="row between" style="flex-wrap:wrap;gap:6px"><h3 style="margin:0">🛣️ Ceļš uz impēriju</h3>${miss.length?`<span class="sub2">Vēl vajag: <b style="color:var(--acc2)">${miss.join(", ")}</b></span>`:nt?`<span class="tag good">Vari pārcelties!</span>`:""}</div>
    <div class="empw"><button class="empa l" onclick="this.parentElement.querySelector('.empr').scrollBy({left:-320,behavior:'smooth'})">‹</button><div class="empr">${road}</div><button class="empa r" onclick="this.parentElement.querySelector('.empr').scrollBy({left:320,behavior:'smooth'})">›</button></div></div>
  <div class="panel"><h3>🏆 Sasniegumi <span class="sub2">${S.ach.length}/${ACH.length}</span></h3>${ACH.map(a=>`<div class="ach ${S.ach.includes(a.key)?"":"no"}"><div class="ic">${a.ic}</div><div style="flex:1"><b>${a.name}</b><div class="sub2">${a.desc}</div></div><div class="sub2">${S.ach.includes(a.key)?"✅":eur(a.reward)}</div></div>`).join("")}</div>
  <div class="panel"><div class="row between"><h3>🧳 Bagāžnieka kolekcija</h3><span class="sub2">${S.album.length}/${TRUNK.length}</span></div>
    <div class="album">${TRUNK.map(t=>`<div class="al ${S.album.includes(t[1])?"":"no"}" title="${S.album.includes(t[1])?t[1]:"???"}">${t[0]}</div>`).join("")}</div></div>`;
}
function claimWeek(k){const w=WEEKLY.find(x=>x.key===k);if(S.week.claimed.includes(k))return;S.week.claimed.push(k);gain(w.reward);addKeys(1,"nedēļas mērķis");addXp(20);confetti();render()}
function vTop(){
  const list=topList(),mi=list.findIndex(r=>r.me),me=list[mi],rt=rating(),PRZ=[800,400,400,150,150];
  const ahead=mi>0?list[mi-1]:null,tgt=mi>2?list[2]:ahead;
  const place=`<div class="myplace"><div>Tava vieta: <b>${mi+1}.</b> <span class="sub2">no ${list.length}</span></div>
    ${tgt?`<div class="mp-goal">🎯 Līdz ${mi>2?"3.":mi+". "} vietai vēl <b>${eur(Math.max(1,tgt.p-me.p+1))}</b> nedēļas peļņas</div><div class="pb big"><i style="width:${tgt.p>0?clamp(me.p/tgt.p*100,2,100):2}%"></i></div>`:`<div class="mp-goal">👑 Tu esi pirmais! Noturi vietu līdz nedēļas beigām.</div>`}</div>`;
  const tiles=[["pārdoti auto",S.stats.sold],["peļņa kopā",eur(S.stats.profit||0)],["labākais darījums",eur(S.stats.best||0)],["šonedēļ",eur(S.week.profit)],["Google",rt===null?"–":rt.toFixed(1)+"★"],["līmenis",S.level]];
  const TF=S.topF||"all",cityOf=r=>r.me?S.city:(profileOf(r.id)||{}).city;
  const shown=list.map((r,i)=>[r,i]).filter(([r])=>r.me||(!isBlocked(r.id)&&(TF==="all"||(TF==="fav"?isFav(r.id):TF==="apk"?(p=>p&&p.city==="Rīga"&&p.apk===myApk())(profileOf(r.id)):cityOf(r)===S.city))));
  const tchips=`<div class="tfilt">${[["all","🇱🇻 Visi"],["city","📍 "+esc(S.city||"Pilsēta")],...(S.city==="Rīga"?[["apk","🏘️ "+esc(myApk())]]:[]),["fav",`⭐ Izlase ${(S.favs||[]).length}`]].map(([k,l])=>`<button class="${TF===k?"on":""}" onclick="S.topF='${k}';render()">${l}</button>`).join("")}</div>`;
  const rows=tchips+(shown.length<2&&TF==="fav"?`<div class="sub2" style="padding:10px 4px">Izlasē vēl neviena. Atver kāda profilu un spied „☆ Pievienot izlasei”.</div>`:"")+shown.map(([r,i])=>`<div class="rank ${r.me?"me":""} click" onclick="openPlayer('${r.id}')"><div class="pl">${["🥇","🥈","🥉"][i]||i+1}</div><div class="av" style="background:${r.c}">${r.a}</div>
    <div style="min-width:0;flex:1"><div class="nm">${isFav(r.id)?"⭐ ":""}${esc(r.n)} <span class="lvchip">${r.lvl}. līm.</span></div><div class="fun">${r.fun}</div></div><div class="pr ${r.p>=0?"pos":"neg"}">${eur(r.p)}${PRZ[i]?`<small>balva ${eur(PRZ[i])}</small>`:""}</div></div>`).join("");
  return `<h2 class="t">Tops</h2><p class="lead">Šīs nedēļas peļņa. Nedēļa beigsies pēc ${cd(S.weekStart+DAY_MS*7)}. Pieskaries placim, lai to apskatītu.</p>
  <div class="two toptwo"><div class="panel">${place}${rows}</div>
  <div><div class="panel"><h3>📊 Mana statistika</h3><div class="stiles">${tiles.map(([l,v])=>`<div><b>${v}</b><span>${l}</span></div>`).join("")}</div></div>
    <div class="panel"><div class="row between"><h3>🗺️ Karte · ${esc(S.city||"")}</h3><button class="btn ghost sm" onclick="askLotName()">✏️ ${esc(lotName())}</button></div>${mapToggle()}${mapSvg(list)}<div class="row between" style="margin-top:6px"><span class="sub2">Tavs placis ir oranžā adata. Pieskaries placim, lai to apciemotu.</span><button class="btn ghost sm" onclick="setTab('map')">Lielā karte →</button></div></div>${visInHtml()}</div></div>`;
}
function vBiz(){
  const T=TIERS[S.tier],rt=rating();
  const bl=Object.entries(BUILDS).map(([k,B])=>{const lock=S.level<B.lvl||S.tier<B.tier,full=cnt(k)>=B.max(S.tier),noRoom=S.builds.length>=T.builds;
    return `<div class="bld"><div class="ic">${buildIcon(k)}</div><div class="tx"><div class="nm">${B.name} ${cnt(k)?`<span class="tag good">${cnt(k)}×</span>`:""}</div><div class="sub2">${B.desc}</div></div>
    ${lock?`<span class="sub2">🔒 ${S.tier<B.tier?TIERS[B.tier].name:B.lvl+". līm."}</span>`:full?`<span class="tag good">✓</span>`:`<button class="btn sm ${S.money>=B.cost&&!noRoom?"pri":""}" ${S.money>=B.cost&&!noRoom?"":"disabled"} onclick="build('${k}')">${eur(B.cost)}</button>`}</div>`}).join("");
  const dist=[5,4,3,2,1].map(s=>{const n=S.reviews.filter(r=>r.s===s).length;return`<div class="row" style="gap:6px;font-size:12px"><span style="width:14px">${s}</span><div class="task" style="flex:1;padding:0;margin:2px 0;background:none"><div style="flex:1" class="pb"><i style="width:${S.reviews.length?n/S.reviews.length*100:0}%"></i></div></div><span style="width:18px">${n}</span></div>`}).join("");
  const hl=heatLvl(),tn=now();
  const rep=`<div class="panel rep"><h3>🛡️ Reputācija</h3>
    <div class="row between"><span><b>${hl[0]} Policijas uzmanība:</b> <span style="color:${hl[2]};font-weight:900">${hl[1]}</span></span><b>${Math.round(S.heat)}/100</b></div>
    <div class="heat"><i style="width:${S.heat}%;background:${hl[2]}"></i><span style="left:30%"></span><span style="left:50%"></span><span style="left:70%"></span></div>
    <div class="sub2">Aug no: slēptām zināmām vainām (+6), attīta nobraukuma (+18), zagtām detaļām (+10), ignorētām sūdzībām (+8). No 50 var atbraukt policija. Pamazām aprimst.</div>
    ${S.police&&S.police.pending?`<button class="btn warn block" style="margin-top:8px" onclick="policeDialog()">🚓 Runāt ar policiju</button>`:""}
    <div class="row" style="margin-top:8px;gap:6px">${S.viral>tn?`<span class="tag good">🔥 Slava internetā ${cd(S.viral)}</span>`:""}${S.scandal>tn?`<span class="tag bad">📉 Skandāls ${cd(S.scandal)}</span>`:""}</div>
    <div class="stat"><span>😡 Sūdzības: atmaksātas / ignorētas</span><b>${S.stats.refunds} / ${S.stats.ignored}</b></div>
    <div class="stat"><span>🚓 Policijas pārbaudes / sodi</span><b>${S.stats.raids} / ${S.stats.fines}</b></div>
    ${S.claims.length?`<div style="margin-top:8px">${claimsHtml()}</div>`:""}</div>`;
  return `<h2 class="t">Bizness</h2><div class="quick"><button class="btn sm" onclick="document.getElementById('sndBtn').click();render()">${S.sound?'🔊':'🔇'} Skaņa</button><button class="btn sm" onclick="instGuide()">📲 Uz telefona</button><button class="btn sm" onclick="paperOpen()">🗞️ Avīze</button><button class="btn sm" onclick="newsDialog(true)">📰 Jaunumi${newsUnread()?` <b class="pos">•${newsUnread()}</b>`:""}</button><button class="btn sm" onclick="bugDialog()">🐞 Kļūda</button><button class="btn sm" onclick="setTab('shed')">🏚️ Šķūnis</button><button class="btn sm" onclick="setTab('shop')">🛒 Veikals · 🔑 ${S.keys||0}</button><button class="btn sm" onclick="openMy()">🚗 Mans auto</button><button class="btn sm" onclick="openGuide()">🧭 Ceļvedis</button><button class="btn sm" onclick="musicToggle()">${S.music?"🎵 Mūzika ieslēgta":"🎶 Mūzika"}</button></div>${rep}${toolsPanel()}
  <div class="panel"><div class="row between"><h3>🔨 Būves</h3><span class="sub2">vietas ${S.builds.length}/${T.builds} · darba vietas ${stations()}</span></div>${bl}</div>
  ${reviewsPanel()}
  <div class="two">
  <div class="panel"><h3>💶 Nauda</h3>
    <div class="stat"><span>🏠 Īre un izmaksas</span><b>${eur(T.rent)}/dienā</b></div>
    <div class="stat" onclick="openMy()" style="cursor:pointer"><span>🚗 Mans auto${S.my?" · "+S.my.make+" "+S.my.model:""} <u>atvērt</u></span><b>${eur(myDaily())}/dienā</b></div>
    <div class="stat"><span>🧾 Nedēļas nodoklis no peļņas</span><b>${Math.round((Math.min(.35,.1+.03*S.tier))*100)}% · samaksāts ${eur(S.stats.tax||0)}</b></div>
    <div class="stat"><span>📈 Nedēļas peļņa</span><b class="${S.week.profit>=0?"pos":"neg"}">${eur(S.week.profit)}</b></div>
    <div class="stat"><span>💰 Kopējā peļņa</span><b>${eur(S.stats.profit)}</b></div>
    <div class="stat"><span>🏆 Labākais darījums</span><b>${eur(S.stats.best)}</b></div>
    <div class="stat"><span>🤝 Pārdoti / nopirkti</span><b>${S.stats.sold} / ${S.stats.bought}</b></div>
    <div style="margin-top:10px;padding:10px;border-radius:14px;background:rgba(255,84,112,.08);border:1px solid rgba(255,84,112,.25)">
      <b>💳 Ātrais kredīts</b><div class="sub2">${S.loan?`Parāds <b class="neg">${eur(S.loan.owe)}</b>, termiņš ${cd(S.loan.due)}. Kavējot +10%, otrreiz piedzinēji aizved dārgāko auto.`:`Līdz ${eur(300+S.level*150)} uzreiz. Jāatdod 120% 2 dienu laikā.`}</div>
      <div style="margin-top:6px">${S.loan?`<button class="btn sm ok" onclick="repayLoan()">Atmaksāt ${eur(S.loan.owe)}</button>`:`<button class="btn sm" onclick="takeLoan()">Paņemt ${eur(300+S.level*150)}</button>`}</div></div></div>
  </div>
  <div class="panel"><h3>📒 Piezīmes par pircējiem <span class="sub2">${S.notes.length}/${BUYERS.length}</span></h3>
    ${BUYERS.map(b=>S.notes.includes(b.type)?`<div class="stat"><span>${b.av} <b>${b.type}</b> · ${b.note}</span><span class="eye">👁️ ${Math.round(b.eye*100)}%</span></div>`:`<div class="stat"><span>❔ ??? vēl nav satikts</span></div>`).join("")}</div>
  <div class="panel"><h3>📓 Žurnāls</h3><div class="log">${S.log.slice(0,25).map(l=>`<div class="${l.c}"><span class="sub2">${l.d}. d.</span> ${l.t}</div>`).join("")}</div></div>
  <div style="text-align:center"><button class="btn ghost sm" onclick="askLotName()">🪧 Pārdēvēt placi</button>${FB.on?`<button class="btn ghost sm" onclick="logout()">🚪 Iziet (${esc(FB.user&&FB.user.email||"")})</button>`:""}<button class="btn ghost sm" onclick="S.tut=0;S.mentorHidden=false;render()">🎓 Atkārtot pamācību</button>
    <button class="btn ghost sm" onclick="dialog('Sākt no jauna?','Viss progress pazudīs.',[{l:'Jā, sākt',c:'warn',f:()=>{newGame();S.tab='home'}},{l:'Nē'}])">↺ Sākt no jauna</button></div>
  <div class="copy">© ${new Date().getFullYear()} sa-mp.lv · SCOT. Visas tiesības aizsargātas.</div>`;
}

/* ---------------- AUTO KARTĪTE ---------------- */
function openCar(cid,keep){
  const c=find(cid);if(!c){closeSheet();return}
  const mine=S.owned.includes(c);if(!mine)emit("open");
  let scroll=0,pv=null,hv=null,hon=null,au=null;
  if(keep){const sh=document.querySelector(".sheet");if(sh)scroll=sh.scrollTop;pv=document.getElementById("priceIn")?.value;hv=document.getElementById("hagIn")?.value;hon=document.getElementById("honIn")?.checked;au=document.getElementById("autoIn")?.checked}
  S.open=cid;
  const kv=value(c,"known"),kn=kmNote(c),rk=riskLevel(c);
  const tiles=Object.entries(METHOD).map(([k,M])=>{const done=c.insp[k],ok=methodOk(k,c);const why=!ok?((c.auction||c.eu)&&!mine&&k!=="look"?(c.eu?"tikai bildes":"izsolē nevar"):M.build&&!has(M.build)&&S.level>=M.lvl?"vajag būvi":M.lvl+". līmenī"):"";
    return `<button class="tile ${done?"done":""}" ${done||!ok||c.arrive?"disabled":""} onclick="inspect('${c.id}','${k}')"><div class="e">${!ok?"🔒":done?"✅":M.e}</div><div class="a">${M.name}</div><div class="b">${!ok?why:done?"pārbaudīts":"⚡"+inspE(k)+" · "+M.desc}</div></button>`}).join("");
  const known=c.faults.filter(f=>f.known);
  const freeSt=busy()<stations();
  const faults=known.length?known.map(fa=>{const f=F(fa.key),[sc,sl]=sev(f),working=c.job&&c.job.key===fa.key;
    return `<div class="fault ${fa.fix?"fixed":working?"work":""}"><div class="row between"><b>${f.name}</b><span>${fa.masked?`<span class="tag bad">🎭 noslēpts</span> `:""}<span class="sev ${sc}">${sl}</span></span></div>
      <div class="sub2">${f.desc} · vērtība <span class="neg">−${eur(c.base*f.hit)}</span>${!fa.fix?` · salabojot <span class="pos">+${eur(c.base*f.hit)}</span>`:""}</div>
      ${!mine?(c.auction||fa.fix?"":argBtn(c,fa)):fa.fix?`<div class="pos" style="font-weight:800;margin-top:4px">✓ Salabots ${fa.fix==="cheap"?"ar lietotu detaļu (var atkal salūzt)":fa.fix==="hot"?"ar zagtu detaļu 🕶️ (policija var konfiscēt)":"ar jaunu detaļu"}</div>`
        :working?`<div style="margin-top:6px;font-weight:800">${now()<c.job.partsAt?"📦 Gaida kurjeru…":"🔧 Remontē…"} ${cd(c.job.end)}</div><div class="jobbar"><i data-s="${c.job.start}" data-e="${c.job.end}"></i></div>`
        :f.cheap===null?`<div class="sub2" style="margin-top:4px">Nelabojams. Pasaki godīgi vai klusē.</div>`
        :needLift(f)&&!has("lift")?`<div class="sub2" style="margin-top:6px">🏗️ Pašam šo labot vajag <b>pacēlāju</b> ${S.level<BUILDS.lift.lvl?`(atveras ${BUILDS.lift.lvl}. līmenī)`:"(Bizness → Būves)"}.</div><div class="opts"><button class="opt wide" ${c.job||c.arrive?"disabled":""} onclick="startJob('${c.id}','svc','${fa.key}')"><div class="a">🚚 Aizvest uz servisu ${eur(fixCost(c,f,"svc"))}</div><div class="b">kārtīgi, ar jaunām detaļām · ⏱ ${fmt(jobTime(c,"svc",f))} · ⚡2 · neaizņem darba vietu</div></button></div>`
        :fixOptsHtml(c,fa,f)}
    </div>`}).join(""):`<div class="sub2">${rk[2]>0?"Vainas vēl nav atrastas. Pārbaudi auto!":"Neko neatradi. Varbūt tiešām labs auto?"}</div>`;
  let h=`<div class="sheet-bg" onclick="if(event.target===this){closeSheet();render()}"><div class="sheet ${keep?"noanim":""}">
    <div class="sheet-head"><div class="grab"></div><div style="flex:1;min-width:0"><h2${c.rar?` style="color:${RARITY[c.rar].col}"`:""}>${c.make} ${c.model}</h2><div class="sub2">${c.eng?c.eng+" · ":""}${c.year} · ${c.km.toLocaleString("lv-LV")} km · 🧽 ${c.clean}%${mine?"":` · ${c.seller}`}</div>${c.loc&&(!mine||c.arrive)?`<div class="sub2">📍 ${locName(c.loc)} · ${locKm(c.loc)} km${c.eu?" · piegāde cenā":""} <button class="linkbtn" onclick="showOnMap('${c.id}')">🗺️ Rādīt kartē</button></div>`:""}</div>
      <button class="iconbtn" onclick="closeSheet();render()">✕</button></div>
    <div class="hero">${carSvg(c,330)}</div>
    <div class="tags">${c.orig&&c.orig!=="lv"?`<span class="tag ${c.reg?"good":"blue"}">${oInfo(c).ic} ${c.reg?"reģistrēts LV":oInfo(c).n}</span>`:`<span class="tag">🇱🇻 LV</span>`}${c.ta?`<span class="tag good">✅ svaiga TA</span>`:""}${kn[1]?`<span class="tag ${kn[1]}">${kn[0]}</span>`:""}<span class="tag">${BODY1[c.body]||c.body}</span>${carBadges(c,1)}
      ${S.pulse.body===c.body?`<span class="tag blue">📈 šodien pieprasīts</span>`:""}
      ${!mine?`<span class="tag">⏳ ${cd(c.exp)}</span>`:c.arrive?`<span class="tag blue">🚚 atbrauks pēc ${cd(c.arrive)}</span>${skipBtn("arr",c.id)}`:""}</div>
    ${!mine&&!c.auction?`<div class="quote" style="font-size:14px;margin-top:8px">💬 „${c.claim}” · ${c.seller}</div>`:""}${c.story?`<div class="sub2" style="margin-top:6px">📜 ${c.story}</div>`:""}
    <div class="vals">${mine?`<div class="val"><div class="l">Tu esi iekšā</div><div class="v">${eur(c.paid+c.inv)}</div><div class="sub2">pirkts ${eur(c.paid)} + ${eur(c.inv)}</div></div>
      <div class="val"><div class="l">Vērtība tagad</div><div class="v pos">${eur(kv)}</div><div class="sub2">peļņa, ja pārdod: <b class="${kv-c.paid-c.inv>=0?"pos":"neg"}">${eur(kv-c.paid-c.inv)}</b></div></div>`
      :`<div class="val"><div class="l">${c.auction?"Pašreizējā likme":"Prasa"}</div><div class="v" style="color:${c.auction?"var(--sky)":"var(--acc2)"}">${eur(c.auction?c.bid:c.ask)}</div></div>
      <div class="val"><div class="l">Vērtība pēc zināmā</div><div class="v ${kv>=(c.auction?c.bid:c.ask)?"pos":"neg"}">${eur(kv)}</div><div class="sub2">${kv>=(c.auction?c.bid:c.ask)?"izskatās pēc peļņas":"dārgi"}</div></div>`}</div>
    <div class="step"><h4><span class="n">1</span>Atrodi vainas <span class="sub2" style="margin-left:auto">⚡ ${S.energy}/${maxE()}</span></h4>
      <div class="risk">Nezināmais risks: <span style="color:${rk[1]}">${rk[0]}</span><div class="bar"><i style="width:${rk[2]*100}%;background:${rk[1]}"></i></div></div>
      <div class="tiles">${tiles}</div>${!c.arrive&&TL("insp").all&&Object.keys(METHOD).some(m=>!c.insp[m]&&methodOk(m,c))?`<button class="btn block pri" style="margin-top:8px" onclick="inspAll('${c.id}')">🔎 Pārbaudīt visu · ⚡${TL("insp").all}</button>`:""}${c.arrive?"":`<button class="opt wide" style="margin-top:8px" ${mechLeft()?"":"disabled"} onclick="askMech('${c.id}')"><div class="a">📞 Pajautāt mehāniķim Jurim · ⚡1</div><div class="b">${!mechLeft()?"Šodien zvani beigušies. Rīt atkal.":`Šodien vēl ${mechLeft()}× · nosauks dārgāko vainu, ko palaidi garām, un pateiks, vai nobraukums īsts.`}</div></button>`}<div class="sub2" style="margin-top:6px">Ko neatradīsi tu, to atradīs pircējs. Katra atrastā vaina ir arguments kaulējoties.</div></div>
    <div class="step"><h4><span class="n">2</span>${mine?"Ko darīt ar katru vainu":"Atrastās vainas"} ${mine?`<span class="sub2" style="margin-left:auto">🔧 ${busy()}/${stations()} darba vietas</span>`:""}</h4>${faults}${c.tune?tuneHtml(c,mine):""}
      ${mine&&c.job?`<div class="row" style="gap:6px;margin-top:8px"><button class="btn sm" onclick="rushJob('${c.id}')">⚡3 Pabeigt tūlīt</button>${skipBtn("job",c.id,"big")}</div>`:""}
      ${mine&&!freeSt&&!c.job?`<div class="sub2" style="margin-top:6px">Visas darba vietas aizņemtas. Bizness → 🔨 Būves.</div>`:""}</div>`;
  if(!mine&&c.oa!==undefined&&oaOn()){h+=oaHtml(c)}
  else if(!mine&&c.pl){h+=pmHtml(c)}
  else if(!mine&&c.auction){
    h+=`<div class="step"><h4><span class="n">3</span>Izsole</h4><div class="auc"><div class="sub2">${c.lastBy==="tu"?"🙋 Tu vadi!":"Vada: <b>"+c.lastBy+"</b>"}</div>
      <div class="bid">${eur(c.bid)}</div><div class="sub2">Beigsies pēc <b>${cd(c.exp)}</b> · solis ${eur(c.step)}</div>
      <button class="btn pri block" style="margin-top:10px" ${c.lastBy==="tu"?"disabled":""} onclick="bid('${c.id}')">🔨 Solīt ${eur(c.bid+c.step)} · ⚡1</button>
      <div class="sub2" style="margin-top:6px">Izsolē var tikai apskatīt. Ja uzvari, vajag naudu un brīvu vietu.</div></div></div>`;
  } else if(!mine){
    h+=hagHtml(c);
  } else if(!c.arrive){
    const fast=r10(kv*.92),mk=r10(kv),gr=r10(kv*1.12),cur=pv||(c.listed?c.price:mk),unf=c.faults.some(f=>f.known&&!f.fix);
    const washing=c.job&&(c.job.kind==="wash"||c.job.kind==="detail");
    h+=`<div class="step"><h4><span class="n">3</span>Sakop</h4><div class="sub2">Tīrība: ${c.clean}%</div>
      <div class="opts" style="margin-top:6px"><button class="opt" ${c.clean>=90||c.job?"disabled":""} onclick="startJob('${c.id}','wash')"><div class="a">🧽 Nomazgāt</div><div class="b">${has("wash")?"Savā mazgātavā":"Augstspiediena mazgātājs"} · ⚡2 · €10 · ⏱ ${fmt(jobTime(c,"wash"))}<br><span class="pos">vērtība +${eur(c.clean<90?c.base*.12*(94-c.clean)/100:0)}</span></div></button>
        <button class="opt" ${S.level<6||c.detail||c.job?"disabled":""} onclick="startJob('${c.id}','detail')"><div class="a">${S.level<6?"🔒":"✨"} Pilnā sakopšana${c.detail?" ✓":""}</div><div class="b">${S.level<6?"no 6. līm.":`salons, polirūra, motortelpa · ⚡2 · ${eur(detailCost(c))} · ⏱ ${fmt(jobTime(c,"detail"))}`}<br><span class="pos">vērtība +${eur(detailGain(c)[0])}…${eur(detailGain(c)[1])}</span></div></button></div>
      ${washing?`<div class="jobbar"><i data-s="${c.job.start}" data-e="${c.job.end}"></i></div>`:""}</div>
    ${pmSellHtml(c)}${honHtml(c)}${tricksHtml(c)}<div class="step"><h4><span class="n">6</span>Sludinājums ${c.listed?`<span class="tag good" style="margin-left:auto">aktīvs</span>`:""}</h4>
      <div class="sub2" style="margin-bottom:6px">Kur ielikt? (var vairākās vietās)</div>
      <div class="adch">${Object.entries(ADS).map(([k,A])=>{const on=adsOf(c).includes(k),lock=S.level<A.lvl;return`<button class="${on?"on":""}" ${lock?"disabled":""} onclick="toggleAd('${c.id}','${k}')"><b>${A.ic} ${A.name}</b><span>${lock?`🔒 ${A.lvl}. līm.`:(c.paidAds||[]).includes(k)?"samaksāts":A.cost?eur(A.cost):"bez maksas"}</span><span class="sub2">${A.desc}</span></button>`}).join("")}</div>
      <div class="seg" style="margin-top:10px"><button onclick="setPrice('${c.id}',${fast})">⚡ Ātri<span>${eur(fast)}</span></button><button onclick="setPrice('${c.id}',${mk})">⚖️ Tirgus<span>${eur(mk)}</span></button><button onclick="setPrice('${c.id}',${gr})">🤑 Alkatīgi<span>${eur(gr)}</span></button></div>
      <div class="big" id="prV">${eur(cur)}</div>
      <input type="range" id="priceIn" min="${r10(kv*.6)}" max="${r10(kv*1.4)}" step="10" value="${cur}" oninput="updList('${c.id}')">
      <div class="calls" id="prCalls"></div>
      <input type="checkbox" id="honIn" style="display:none" ${(hon??c.honest)?"checked":""} ${unf?"":"disabled"}>
      <div class="sub2" style="margin:12px 0 6px">Ko teikt pircējiem par vainām?</div>
      <div class="seg hon"><button class="${(hon??c.honest)?"on":""}" ${unf?"":"disabled"} onclick="setHonest('${c.id}',true)">🗣️ Pastāstīt, kā ir<span>mazāk zvanu, bez sūdzībām</span></button><button class="${(hon??c.honest)?"":"on"}" ${unf?"":"disabled"} onclick="setHonest('${c.id}',false)">🤐 Noklusēt<span>vairāk zvanu, bet risks</span></button></div>
      <label class="switch" style="margin-top:2px;display:block"><span><span class="sub2">${unf?"":"Zināmo nesalaboto vainu nav, nav ko slēpt."}</span>
        ${unf?`<br><span class="sub2" style="color:#ff9aaa">🚨 Klusējot par zināmām vainām, aug policijas uzmanība${c.faults.some(f=>f.key==="odo"&&f.known)?". <b>Attīts nobraukums ir krāpšana!</b>":"."}</span>`:""}</span></label>
      ${promoHtml(c)}
      <button class="opt wide ${c.serious?"sel":""}" style="margin-top:10px" onclick="toggleSerious('${c.id}')"><div class="a">${c.serious?"✓":"📵"} „Tikai nopietniem pircējiem”</div><div class="b">Zvanu −25%, bet laika zagļu krietni mazāk. Tagad laika zagļi: ~${Math.round(twRate(c)*100)}% zvanu.</div></button>
      <label class="switch" style="margin-top:10px"><input type="checkbox" id="autoIn" ${(au??!!c.auto)?"checked":""} onchange="updList('${c.id}')"><span class="tg"></span>
        <span><b>Pārdot pašam, kamēr esi prom</b><br><span class="sub2" id="autoTx"></span></span></label>
      <button class="btn pri block" style="margin-top:12px" onclick="list('${c.id}')">${(()=>{const nw=adsOf(c).filter(k=>!(c.paidAds||[]).includes(k)),cost=nw.reduce((s,k)=>s+ADS[k].cost,0);return c.listed?`🔄 Atjaunot sludinājumu${cost?" · "+eur(cost):""}`:`📰 Ielikt sludinājumu · ${cost?eur(cost):"bez maksas"} · ⚡1`})()}</button>
      <div class="row" style="margin-top:8px;justify-content:center">${c.listed?`<button class="btn ghost sm" onclick="unlist('${c.id}')">Noņemt no tirgus</button>`:""}
      <button class="btn ghost sm" onclick="dump('${c.id}')">🚛 Atdot uzpircējam</button>${c.listed||c.job?"":`<button class="btn ghost sm" onclick="mySwap('${c.id}')">🔑 Paturēt sev</button>`}</div></div>`;
  }
  h+=`</div></div>`;
  document.getElementById("sheetRoot").innerHTML=h;
  document.getElementById("mentor").innerHTML="";
  if(mine&&!c.arrive)updList(cid);
  if(keep){const sh=document.querySelector(".sheet");if(sh)sh.scrollTop=scroll}
  updTimers();
}
function setPrice(cid,v){document.getElementById("priceIn").value=v;updList(cid);snd("click")}
function updList(cid){
  const c=find(cid),pi=document.getElementById("priceIn");if(!pi)return;
  const p=+pi.value,hon=document.getElementById("honIn").checked,lam=callsPerMin(c,p,hon)*60,pr=p-c.paid-c.inv;
  document.getElementById("prV").textContent=eur(p);
  const lvl=lam>=40?"📞📞📞 zvanīs bieži":lam>=18?"📞📞 zvanīs":lam>=7?"📞 reti zvanīs":"🔕 gandrīz nezvanīs";
  document.getElementById("prCalls").innerHTML=`${lvl} (~${Math.round(lam)} zvani stundā) · peļņa <b class="${pr>=0?"pos":"neg"}">${pr>=0?"+":""}${eur(pr)}</b>`;
  const at=document.getElementById("autoTx");if(at)at.textContent=`Ja kāds piedāvās ≥ ${eur(r10(p*.95))}, pārdosies bez tevis.`;
}

/* ---------------- STARTS ---------------- */
document.getElementById("sndBtn").onclick=()=>{S.sound=!S.sound;renderHud()};
/* ---------------- ONLINE (Firebase) ----------------
   Ieliec šeit sava Firebase projekta iestatījumus (Project settings → Your apps → Web app → Config).
   Kamēr te ir null, spēle strādā bez konta un glabā progresu tikai šajā ierīcē. */
// ===== Servera iestatījumi, jaunumi un admina komandas (vada admin.html) =====
// config/game: grūtība visam serverim. news: jaunumu raksti. adm/{uid}: admina izmaiņas vienam spēlētājam. bans/{uid}: bloķēts.
const CFG={diff:"normal",price:1,pay:1,eReg:1,xp:1,hag:1,motd:""};
const NEWS={list:[],loaded:false,shown:false};
const hagP=p=>clamp(Math.pow(clamp(p,0,1),CFG.hag),0,.98);
function cfgApply(d){if(!d)return;const num=(v,lo,hi,def)=>{v=+v;return isFinite(v)?clamp(v,lo,hi):def};
  CFG.diff=String(d.diff||"normal");CFG.price=num(d.price,.5,2,1);CFG.pay=num(d.pay,.5,2,1);CFG.eReg=num(d.eReg,.25,4,1);CFG.xp=num(d.xp,.25,5,1);CFG.hag=num(d.hag,.4,2.5,1);
  const m=String(d.motd||"").slice(0,300);if(m&&m!==CFG.motd&&S&&S.player)setTimeout(()=>toast("📢 "+esc(m)),800);CFG.motd=m}
function cfgStart(){try{FB.db.collection("config").doc("game").onSnapshot(d=>{if(d.exists)cfgApply(d.data())},()=>{})}catch(e){}
  FB.db.collection("news").orderBy("t","desc").limit(20).get().then(q=>{NEWS.list=[];q.forEach(d=>NEWS.list.push({id:d.id,...d.data()}));NEWS.loaded=true;newsAuto()}).catch(()=>{})}
const NEWSTAG={new:["✨","Jaunums"],fix:["🔧","Salabots"],upd:["⬆️","Uzlabots"],info:["📢","Paziņojums"]};
function newsUnread(){if(!S)return 0;const seen=S.newsSeen||0;return NEWS.list.filter(n=>(n.t||0)>seen).length}
function newsAuto(){if(NEWS.shown||!S||!S.player||!FB.user)return;if(!S.newsSeen){S.newsSeen=Date.now();return}if(newsUnread()){NEWS.shown=true;setTimeout(()=>newsDialog(false),2500)}}
function newsDialog(all){const seen=S.newsSeen||0,list=all?NEWS.list:NEWS.list.filter(n=>(n.t||0)>seen);
  const d=t=>{const x=new Date(t||0);return`${x.getDate()}.${x.getMonth()+1}.${x.getFullYear()}`};
  const body=(CFG.motd?`<div class="newsmotd">📢 ${esc(CFG.motd)}</div>`:"")+(list.length?list.map(n=>{const T=NEWSTAG[n.tag]||NEWSTAG.info;
    return`<div class="newsit${(n.t||0)>seen?" unread":""}"><div class="row between"><b>${T[0]} ${esc(String(n.title||T[1]).slice(0,80))}</b><span class="sub2">${d(n.t)}</span></div><div class="newsbody">${esc(String(n.body||"").slice(0,2000)).replace(/\n/g,"<br>")}</div></div>`}).join(""):`<p class="sub2">${FB.on?"Pagaidām jaunumu nav.":"Jaunumi redzami, kad spēlē ar kontu."}</p>`);
  S.newsSeen=Math.max(seen,...NEWS.list.map(n=>n.t||0),1);save();
  dialog("📰 Kas jauns spēlē",`<div class="newslist">${body}</div>`,[{l:"Super!",c:"pri",f:()=>render()}])}
function setRating(v){v=clamp(+v||0,1,5);const lo=Math.floor(v),hi=Math.ceil(v),nHi=Math.round((v-lo)*25);
  for(let i=0;i<25;i++){const st=i<nHi?hi:lo,B=pick(BUYERS);addReview(st,pick(BUYER_NAMES),B.av)}S.reviews.sort(()=>Math.random()-.5)}
function admApply(d){if(!d||!d.id||d.id===S.admId)return;const st=d.set||{},ad=d.add||{},num=v=>v!==undefined&&v!==null&&v!==""&&isFinite(+v);
  if(d.reset){const nm=S.player,lot=S.lotName,city=S.city,ns=S.newsSeen,rb=S.refBy;newGame();S.newsSeen=ns;if(rb){S.refBy=rb;S.refTried=true}if(d.reset!=="full"){S.player=nm;S.lotName=lot;S.city=city}}
  S.admId=d.id;
  if(num(st.level)){S.level=clamp(Math.round(+st.level),1,99);S.xp=0}
  if(num(st.money))S.money=Math.round(+st.money);if(num(ad.money))S.money+=Math.round(+ad.money);
  if(num(st.keys))S.keys=Math.max(0,Math.round(+st.keys));if(num(ad.keys))S.keys=Math.max(0,(S.keys||0)+Math.round(+ad.keys));
  if(num(st.energy)){S.energy=Math.max(0,Math.round(+st.energy));S.eNext=now()+eMs()}if(num(ad.energy))S.energy=Math.max(0,S.energy+Math.round(+ad.energy));
  if(num(st.rating))setRating(+st.rating);
  if(num(st.rep))S.rep=clamp(Math.round(+st.rep),0,100);
  log("Administrācija mainīja tavu kontu.");save();if(FB.user){FB.dirty=true;cloudPush(true)}render();
  if(d.msg)dialog("📨 Ziņa no administrācijas",esc(String(d.msg).slice(0,500)).replace(/\n/g,"<br>"),[{l:"Labi",c:"pri"}]);else toast("🛠️ Administrācija atjaunoja tavu kontu.","good")}
function admBanned(d){const r=d&&d.why?esc(String(d.why).slice(0,300)):"Pārkāpi spēles noteikumus.";
  let el=document.getElementById("banScr");if(!el){el=document.createElement("div");el.id="banScr";el.className="banscr";document.body.appendChild(el)}
  el.innerHTML=`<div class="onb-card"><h2>⛔ Konts bloķēts</h2><p>${r}</p><p class="sub2">Ja domā, ka tā ir kļūda, raksti spēles autoram (sa-mp.lv).</p><button class="btn ghost block" onclick="logout()">🚪 Iziet</button></div>`}
function admStart(){if(!FB.user)return;const u=FB.user.uid;
  FB.db.collection("adm").doc(u).onSnapshot(d=>{if(d.exists)admApply(d.data())},()=>{});
  FB.db.collection("bans").doc(u).onSnapshot(d=>{if(d.exists)admBanned(d.data());else{const el=document.getElementById("banScr");if(el)el.remove()}},()=>{});
  newsAuto()}

// ===== Ziņot par kļūdu =====
// teksts tiek glabāts BUGTX, jo dialogs aizveras pirms “Nosūtīt” funkcijas (tad textarea vairs nav)
let BUGTX="";
function bugDialog(){dialog("🐞 Ziņot par kļūdu",`<textarea id="bugTx" class="bugtx" maxlength="1500" oninput="BUGTX=this.value" placeholder="Kas notika? Ko darīji un ko gaidīji? Piem.: „Nospiedu Apkope, nauda pazuda, bet stāvoklis nemainījās.”">${esc(BUGTX)}</textarea>
  <div class="sub2" style="margin-top:6px">Līdzi tiek pievienota tehniskā informācija: līmenis, ierīce, ekrāna izmērs un pēdējie notikumi žurnālā. Vārdu, e-pastu un paroles nesūtām.</div>`,
  [{l:"Nosūtīt",c:"pri",f:bugSend},{l:"Atcelt"}])}
function bugSend(){const el=document.getElementById("bugTx"),tx=((el&&el.value)||BUGTX||"").trim().slice(0,1500);if(tx.length<5){toast("Uzraksti dažus vārdus par kļūdu.","bad");setTimeout(bugDialog,50);return}
  BUGTX="";
  const rep={tx,lvl:S.level,tier:S.tier,day:S.day,money:Math.round(S.money),ua:navigator.userAgent.slice(0,160),scr:`${innerWidth}x${innerHeight}`,log:(S.log||[]).slice(0,8).map(x=>String(x.t||x[1]||x).slice(0,120)),at:Date.now()};
  try{const bugs=JSON.parse(localStorage.getItem("placisBugs")||"[]");bugs.unshift(rep);localStorage.setItem("placisBugs",JSON.stringify(bugs.slice(0,20)))}catch(e){}
  bugQ(q=>q.concat([rep]));
  if(typeof FB!=="undefined"&&FB.on&&FB.auth&&FB.auth.currentUser)bugFlush(true);
  else toast("🐞 Paldies! Ziņojums saglabāts. Tas aizies adminam, kad ielogosies kontā.","good")}
// neaizsūtīto ziņojumu rinda: glabājas ierīcē, līdz Firestore tos pieņem
function bugQ(f){let q=[];try{q=JSON.parse(localStorage.getItem("placisBugQ")||"[]")}catch(e){}if(f){q=f(q).slice(-20);try{localStorage.setItem("placisBugQ",JSON.stringify(q))}catch(e){}}return q}
let BUGBUSY=false;
async function bugFlush(loud){if(BUGBUSY||!(typeof FB!=="undefined"&&FB.on&&FB.auth&&FB.auth.currentUser))return;const q=bugQ();if(!q.length)return;BUGBUSY=true;let ok=0,fail=0;
  for(const rep of q){try{await FB.db.collection("bugs").add({...rep,uid:FB.auth.currentUser.uid,nm:String(S&&S.player||"").slice(0,40)});bugQ(x=>x.filter(r=>r.at!==rep.at));ok++}catch(e){fail++}}
  BUGBUSY=false;
  if(loud||ok)toast(fail?`🐞 Neizdevās nosūtīt (${fail}). Mēģināsim vēlreiz automātiski.`:`🐞 Paldies! ${ok>1?ok+" ziņojumi nosūtīti":"Ziņojums nosūtīts"} adminam.`,fail?"bad":"good")}
const FB_CONFIG={apiKey:"AIzaSyDn035BODRnsHJfwTWV6MGyUjSHF3sqa-U",authDomain:"a-placis-4f2a1.firebaseapp.com",projectId:"a-placis-4f2a1",storageBucket:"a-placis-4f2a1.firebasestorage.app",messagingSenderId:"497260467738",appId:"1:497260467738:web:0865f612945b5a06ce23a3"};
const FB_VER="10.12.2";
const FB={on:false,user:null,db:null,auth:null,dirty:false,players:null,lastPush:0};
function loadScript(src){return new Promise((ok,bad)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=bad;document.head.appendChild(s)})}
const AUTH_ERR={"auth/invalid-email":"Nepareiza e-pasta adrese.","auth/missing-password":"Ievadi paroli.","auth/weak-password":"Parolei vajag vismaz 6 simbolus.",
  "auth/email-already-in-use":"Šis e-pasts jau ir reģistrēts. Ieej ar to.","auth/invalid-credential":"Nepareizs e-pasts vai parole.","auth/wrong-password":"Nepareiza parole.",
  "auth/user-not-found":"Tāda konta nav. Reģistrējies.","auth/too-many-requests":"Pārāk daudz mēģinājumu. Pamēģini vēlāk.","auth/popup-closed-by-user":"Google logs tika aizvērts.",
  "auth/network-request-failed":"Nav interneta savienojuma."};
let AUTHV={mode:(()=>{try{return localStorage.getItem("ratuBode3")?"in":"up"}catch(e){return"up"}})(),email:"",err:"",msg:"",busy:false};
function renderAuth(){let el=document.getElementById("auth");if(!el){el=document.createElement("div");el.id="auth";el.className="onbwrap";document.body.appendChild(el)}
  const reg=AUTHV.mode==="up";
  el.innerHTML=`<div class="onb-in"><div class="onb-logo"><svg class="mk" aria-hidden="true"><use href="#apMark"/></svg><span>A-<b>PLACIS</b></span></div><div class="onb-tag">lietotu auto tirgotāja spēle · online</div>
  <div class="onb-card"><div class="seg2"><button class="${reg?"":"on"}" onclick="AUTHV.mode='in';AUTHV.err='';renderAuth()">Ieiet</button><button class="${reg?"on":""}" onclick="AUTHV.mode='up';AUTHV.err='';renderAuth()">Reģistrēties</button></div>
    <label class="fl">E-pasts<input id="auEmail" type="email" autocomplete="email" inputmode="email" value="${esc(AUTHV.email)}" placeholder="vards@gmail.com" oninput="AUTHV.email=this.value"></label>
    <label class="fl">Parole<input id="auPass" type="password" autocomplete="${reg?"new-password":"current-password"}" placeholder="vismaz 6 simboli"></label>
    ${reg?`<label class="fl">Parole vēlreiz<input id="auPass2" type="password" autocomplete="new-password"></label>`:""}
    ${AUTHV.err?`<div class="neg" style="margin-top:8px">${AUTHV.err}</div>`:""}${AUTHV.msg?`<div class="pos" style="margin-top:8px">${AUTHV.msg}</div>`:""}
    <button class="btn pri block" style="margin-top:14px" onclick="authEmail()" ${AUTHV.busy?"disabled":""}>${AUTHV.busy?"Lūdzu uzgaidi…":reg?"Izveidot kontu":"Ieiet"}</button>
    ${reg?"":`<button class="btn ghost sm" style="margin-top:8px" onclick="authReset()">Aizmirsi paroli?</button>`}
    <div class="sub2" style="margin-top:10px">Progress glabājas tavā kontā, un var spēlēt no telefona un datora.</div><button class="btn ghost block" style="margin-top:10px" onclick="instGuide()">📲 Uzlikt uz telefona ekrāna</button></div></div>`}
function authFail(e){AUTHV.busy=false;AUTHV.msg="";AUTHV.err=AUTH_ERR[e&&e.code]||"Neizdevās. Pamēģini vēlreiz.";renderAuth()}
function authEmail(){const em=AUTHV.email.trim(),pw=document.getElementById("auPass").value;
  if(AUTHV.mode==="up"&&pw!==document.getElementById("auPass2").value){AUTHV.err="Paroles nesakrīt.";renderAuth();return}
  AUTHV.busy=true;AUTHV.err="";renderAuth();
  (AUTHV.mode==="up"?FB.auth.createUserWithEmailAndPassword(em,pw):FB.auth.signInWithEmailAndPassword(em,pw)).catch(authFail)}
function authGoogle(){const pr=new firebase.auth.GoogleAuthProvider();AUTHV.busy=true;renderAuth();
  FB.auth.signInWithPopup(pr).catch(e=>{if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))FB.auth.signInWithRedirect(pr);else authFail(e)})}
function authReset(){const em=AUTHV.email.trim();if(!em){AUTHV.err="Ieraksti e-pastu, un aizsūtīsim saiti paroles maiņai.";renderAuth();return}
  FB.auth.sendPasswordResetEmail(em).then(()=>{AUTHV.err="";AUTHV.msg="📧 Saite paroles maiņai aizsūtīta uz "+esc(em);renderAuth()}).catch(authFail)}
function logout(){if(!FB.on)return;cloudPush(true).finally(()=>FB.auth.signOut().then(()=>location.reload()))}
function askLogout(){if(!FB.on)return;dialog("🚪 Iziet no profila?",`Tavs progress ir saglabāts kontā${FB.user&&FB.user.email?` <b>${esc(FB.user.email)}</b>`:""}. Lai turpinātu, vēlāk ielogojies ar to pašu e-pastu un paroli.`,[{l:"Iziet",c:"warn",f:()=>{toast("☁️ Saglabā un iziet…");logout()}},{l:"Palikt"}])}
// ===== Online izsole: visiem spēlētājiem viena un tā pati, likmes redz visi =====
// Bez servera: auto ģenerē no laika loga numura (visiem vienāds), likmes glabājas players/{uid}.ob
const OA_MS=15*60000,OA_GRACE=4000;
const OA={slot:-1,unsub:null,bids:[],busy:false};
const oaOn=()=>typeof FB!=="undefined"&&FB.on&&FB.user&&S&&S.player;
function oaSlot(t){return Math.floor(t/OA_MS)}
function oaRng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function oaCar(slot){const R=Math.random,lv=S.level,pu=S.pulse,ui=uid;
  Math.random=oaRng(slot*2654435761+7);S.level=7;S.pulse=null;let c;
  try{c=genCar(slot*OA_MS,false);const tv=value(c,"true");
    Object.assign(c,{id:"oa"+slot,oa:slot,auction:true,exp:(slot+1)*OA_MS,bid:r10(tv*.38),step:Math.max(20,r10(c.base*.04)),npcMax:0,npcAt:0,lastBy:"—",seller:"Online izsole",oaStart:r10(tv*.38)})}
  finally{Math.random=R;S.level=lv;S.pulse=pu;uid=ui}return c}
function oaTop(){const end=(OA.slot+1)*OA_MS;let top=null;
  for(const b of OA.bids)if(b.at<=end+1500&&(!top||b.amt>top.amt||(b.amt===top.amt&&b.at<top.at)))top=b;return top}
function oaApply(){const c=S.market.find(x=>x.oa===OA.slot);if(!c)return;const top=oaTop();
  c.bid=top?top.amt:c.oaStart;c.lastBy=top?(top.uid===FB.user.uid?"tu":top.nm):"—";c.oaN=OA.bids.length;
  if(S.open===c.id&&document.querySelector(".sheet"))openCar(c.id,true);else if(S.tab==="market")render();else renderHud()}
function oaParse(d){const o=d.data().ob;if(!o||o.s!==OA.slot)return null;const amt=Math.round(+o.amt);if(!(amt>0&&amt<1e7))return null;
  return{uid:d.id,amt,at:+o.at||0,nm:String(o.nm||"Spēlētājs").slice(0,24)}}
function oaListen(){if(OA.unsub){OA.unsub();OA.unsub=null}OA.bids=[];
  OA.unsub=FB.db.collection("players").where("ob.s","==",OA.slot).onSnapshot(q=>{const prev=oaTop();OA.bids=[];q.forEach(d=>{const b=oaParse(d);if(b)OA.bids.push(b)});
    const top=oaTop();if(prev&&prev.uid===FB.user.uid&&top&&top.uid!==FB.user.uid){snd("bad");toast(`🌐 ${esc(top.nm)} pārsolīja tevi: ${eur(top.amt)}`,"bad")}
    oaApply()},()=>{})}
function oaTick(t){if(!oaOn())return;const s=oaSlot(t);if(OA.slot<0&&S.ob&&S.ob.s<s)oaResolve(S.ob.s);
  if(s!==OA.slot){if(OA.slot>=0)oaResolve(OA.slot);OA.slot=s;oaListen()}
  if(!S.oaDone)S.oaDone=[];
  if(!S.market.some(c=>c.oa===s)&&!S.oaDone.includes(s)){S.market=S.market.filter(c=>!c.oa||c.oa>=s);S.market.unshift(oaCar(s));oaApply()}}
async function oaResolve(slot){if(S.oaDone&&S.oaDone.includes(slot))return;if(!(S.ob&&S.ob.s===slot)){S.oaDone=[...(S.oaDone||[]),slot].slice(-20);S.market=S.market.filter(c=>c.oa!==slot);return}await new Promise(r=>setTimeout(r,OA_GRACE));
  let bids=[];try{const q=await FB.db.collection("players").where("ob.s","==",slot).get();const keep=OA.slot;OA.slot=slot;q.forEach(d=>{const b=oaParse(d);if(b)bids.push(b)});OA.slot=keep}catch(e){return}
  const end=(slot+1)*OA_MS;let top=null;for(const b of bids)if(b.at<=end+1500&&(!top||b.amt>top.amt||(b.amt===top.amt&&b.at<top.at)))top=b;
  S.oaDone=[...(S.oaDone||[]),slot].slice(-20);S.market=S.market.filter(c=>c.oa!==slot);
  if(!top)return render();
  if(top.uid!==FB.user.uid){if(S.ob&&S.ob.s===slot){toast(`🌐 Online izsoli uzvarēja ${esc(top.nm)} par ${eur(top.amt)}`);log(`Online izsolē uzvarēja ${top.nm} (${eur(top.amt)}).`)}return render()}
  const c=oaCar(slot);c.exp=now()+60000;S.market.push(c);
  if(buy(c.id,top.amt,true)){S.stats.auctions++;S.stats.oaWins=(S.stats.oaWins||0)+1;checkAch();toast(`🌐🔨 Uzvarēji online izsolē! ${c.make} ${c.model} par ${eur(top.amt)}`,"good");confetti();log(`Online izsolē uzvarēji: ${c.make} ${c.model} par ${eur(top.amt)}.`,"pos")}
  else{S.market=S.market.filter(x=>x.id!==c.id);S.money-=100;S.rep=Math.max(0,(S.rep||50)-3);log("Online izsolē uzvarēji, bet nevarēji samaksāt: sods €100.","neg");toast("🌐 Uzvarēji, bet nav naudas vai vietas. Sods €100.","bad")}
  render()}
function oaBid(c,mult){if(!oaOn()){toast("Online izsole strādā tikai ar kontu.","bad");return}
  const t=now();if(t>=c.exp-1000){toast("Izsole jau beidzas.","bad");return}
  const top=oaTop();if(top&&top.uid===FB.user.uid){toast("Tu jau vadi.");return}
  const nb=(top?top.amt:c.oaStart)+c.step*(mult||1);
  if(S.money<nb){toast("💸 Nepietiek naudas šai likmei.","bad");return}
  if(S.owned.length>=slotsMax()&&!confirm("Plačā nav brīvas vietas. Ja uzvarēsi un nebūs vietas, būs sods. Solīt?"))return;
  S.ob={s:c.oa,amt:nb,at:t,nm:(S.player||"Spēlētājs").slice(0,14)+(S.lotName?" · "+S.lotName.slice(0,9):"")};
  OA.bids=OA.bids.filter(b=>b.uid!==FB.user.uid).concat([{uid:FB.user.uid,amt:nb,at:t,nm:S.ob.nm}]);oaApply();snd("pop");
  FB.db.collection("players").doc(FB.user.uid).set(publicProfile()).catch(()=>toast("Likme neaizgāja. Pārbaudi internetu.","bad"));save()}
function oaHtml(c){const top=oaTop(),me=top&&top.uid===FB.user.uid,list=[...OA.bids].sort((a,b)=>b.amt-a.amt).slice(0,6);
  return`<div class="step"><h4><span class="n">3</span>🌐 Online izsole</h4><div class="auc oa">
    <div class="sub2">${top?me?"🙋 Tu vadi!":`Vada: <b>${esc(clean(top.nm))}</b>`:"Vēl neviens nav solījis"}</div>
    <div class="bid">${eur(top?top.amt:c.oaStart)}</div><div class="sub2">Beigsies pēc <b>${cd(c.exp)}</b> · solis ${eur(c.step)} · solītāji: ${OA.bids.length}</div>
    <div class="row" style="margin-top:10px;gap:6px"><button class="btn pri" style="flex:2" ${me?"disabled":""} onclick="oaBid(S.market.find(x=>x.id==='${c.id}'),1)">🔨 ${eur((top?top.amt:c.oaStart)+c.step)}</button>
      <button class="btn" style="flex:1" ${me?"disabled":""} onclick="oaBid(S.market.find(x=>x.id==='${c.id}'),5)">+${eur(c.step*5)}</button></div>
    ${list.length?`<div class="oalist">${list.map((b,i)=>`<div class="${b.uid===FB.user.uid?"me":""}"><span>${i===0?"👑":"·"} ${esc(clean(b.nm))}</span><b>${eur(b.amt)}</b></div>`).join("")}</div>`:""}
    <div class="sub2" style="margin-top:6px">Šo auto redz un sola visi A-PLACIS spēlētāji. Uzvar augstākā likme beigu brīdī. Jauna izsole ik pēc 15 min.</div></div></div>`}
function publicProfile(){const rt=rating();return{name:S.player||"",lot:S.lotName||"",city:S.city||"",apk:S.city==="Rīga"?myApk():"",level:S.level,week:Math.round(S.week.profit),profit:Math.round(S.stats.profit),
  sold:S.stats.sold,rating:rt===null?0:Math.round(rt*10)/10,tier:S.tier,t:Date.now(),ob:S.ob&&S.ob.s>=oaSlot(Date.now())-1?S.ob:null,...pmPub(),...socialPub(),...adPub(),...refPub()}}
/* ===== Spēlētāju tirgus: auto, ko pārdod citi spēlētāji =====
   Katrs raksta tikai savā publiskajā profilā (players/{uid}), tāpēc Firestore noteikumi nav jāmaina:
   pm = mani sludinājumi, pmR = manas atbildes pircējiem, pt = mani piedāvājumi pārdevējiem ({pārdevēja uid: {...}}). */
const PM_TTL=48*3600e3,PM_MAX=3;
const PMK={list:[],inc:[],sellers:{},at:0,seenInc:{},seenR:{},busy:false};
const pmOn=()=>oaOn();
const pmKey=(b,l)=>b+"_"+l;
function pmSnap(c){return{make:c.make,model:c.model,eng:c.eng||"",rar:c.rar||0,tune:c.tune||null,body:c.body,year:c.year,km:c.km,color:c.color,clean:c.clean,orig:c.orig||"lv",reg:!!c.reg,ta:!!c.ta,base:c.base,
  faults:c.faults.map(f=>({key:f.key,fix:f.fix||null,d:!!(f.known&&!f.fix&&c.honest)}))}}
function pmPub(){const t=Date.now();if(!S.pm)return{};
  S.pm=S.pm.filter(l=>t-l.at<PM_TTL&&S.owned.some(c=>c.id===l.cid));
  S.pm.forEach(l=>{const c=S.owned.find(x=>x.id===l.cid);if(c)l.car=pmSnap(c)});
  for(const k of Object.keys(S.pmR))if(t-S.pmR[k].at>PM_TTL)delete S.pmR[k];
  return{pmOn:S.pm.length>0,pm:S.pm.map(l=>({lid:l.lid,price:l.price,at:l.at,car:l.car})),pmR:S.pmR,pt:S.pt}}
function pmSave(){FB.dirty=true;cloudPush(true)}
function pmCar(l,uid,p){const s=l.car;
  return{id:"pl_"+uid+"_"+l.lid,make:s.make,model:s.model,body:s.body,year:s.year,km:s.km,color:s.color,clean:s.clean,orig:s.orig||"lv",reg:!!s.reg,ta:!!s.ta,base:s.base,
    faults:(s.faults||[]).filter(f=>F(f.key)).map(f=>({key:f.key,known:!!(f.d||f.fix),fix:f.fix||null,disclosed:!!f.d,scrap:Math.random()<.6})),
    seller:clean(p.lot||p.name||"Spēlētājs"),claim:"Pārdodu no sava plača.",insp:{},exp:l.at+PM_TTL,paid:0,inv:0,listed:false,price:0,honest:true,haggles:0,hot:false,auto:0,arrive:0,job:null,auction:false,ask:l.price}}
async function pmPull(force){if(!pmOn())return;const t=Date.now();if(!force&&t-PMK.at<20000)return;PMK.at=t;const me=FB.user.uid;
  try{const P=FB.db.collection("players");
    const [qs,qi]=await Promise.all([P.where("pmOn","==",true).limit(40).get(),P.where(`pt.${me}.at`,">",0).get()]);
    const list=[],sellers={};
    qs.forEach(d=>{if(d.id===me)return;const p=d.data();sellers[d.id]=p;
      (p.pm||[]).forEach(l=>{if(!l||!l.car||t-l.at>PM_TTL)return;const cid="pl_"+d.id+"_"+l.lid,old=PMK.list.find(x=>x.id===cid);
        const c=old||pmCar(l,d.id,p);c.ask=l.price;c.exp=l.at+PM_TTL;
        c.pl={uid:d.id,lid:l.lid,nm:clean(p.lot||p.name||"Spēlētājs"),who:clean(p.name),lvl:p.level||1,city:p.city||"",r:(p.pmR||{})[pmKey(me,l.lid)]||null};list.push(c)})});
    // atbildes uz maniem piedāvājumiem
    for(const c of list){const r=c.pl.r,my=S.pt[c.pl.uid];if(!r||!my||my.lid!==c.pl.lid||r.at<my.at||PMK.seenR[c.id]===r.at)continue;
      if(PMK.seenR[c.id]!==undefined||Date.now()-r.at<120000){snd("pop");toast(r.st==="acc"?`🤝 ${esc(c.pl.nm)} piekrīt: ${c.make} ${c.model} par ${eur(r.amt)}!`:r.st==="cnt"?`💬 ${esc(c.pl.nm)} prasa ${eur(r.amt)} par ${c.make} ${c.model}`:`✋ ${esc(c.pl.nm)} atteica tavu piedāvājumu`,r.st==="no"?"bad":"good")}
      PMK.seenR[c.id]=r.at}
    PMK.list=list.sort((a,b)=>b.exp-a.exp);PMK.sellers=sellers;
    // manas apmaksātās / vecās vēstules: notīra, kad pārdevējs sludinājumu noņēmis
    let ch=false;for(const [su,e] of Object.entries(S.pt)){const sp=sellers[su],still=sp&&(sp.pm||[]).some(l=>l.lid===e.lid);if(!still||t-e.at>PM_TTL){delete S.pt[su];ch=true}}
    // ienākošie piedāvājumi un samaksas
    const inc=[];qi.forEach(d=>{const p=d.data(),e=(p.pt||{})[me];if(e&&e.lid)inc.push({uid:d.id,nm:e.nm||p.lot||p.name||"Spēlētājs",lid:e.lid,amt:+e.amt||0,at:e.at,st:e.st})});
    PMK.inc=inc;
    for(const e of inc){const k=pmKey(e.uid,e.lid),l=S.pm.find(x=>x.lid===e.lid);
      if(e.st==="paid"){if(S.pmDone.includes(k))continue;S.pmDone=[...S.pmDone,k].slice(-60);ch=true;const R=S.pmR[k],c=l&&S.owned.find(x=>x.id===l.cid);
        if(c&&(e.amt>=l.price||(R&&R.st!=="no"&&e.amt>=R.amt))){S.pm=S.pm.filter(x=>x.lid!==e.lid);sell(c,e.amt,{name:e.nm,av:"👤",type:"Spēlētājs"},[],false,5);toast(`👥 ${esc(e.nm)} samaksāja ${eur(e.amt)} par ${c.make} ${c.model}!`,"good")}
        delete S.pmR[k];continue}
      if(PMK.seenInc[k]!==e.at){const fresh=!S.pmR[k]||S.pmR[k].at<e.at;if(l&&fresh){snd("pop");toast(`👥 ${esc(e.nm)} piedāvā ${eur(e.amt)} par ${l.car.make} ${l.car.model}`,"good")}PMK.seenInc[k]=e.at}}
    if(ch)pmSave();
    if(!document.querySelector(".sheet-bg"))render();else if(S.open&&(S.open.startsWith("pl_")||S.pm.some(l=>l.cid===S.open)))refresh(S.open);
  }catch(e){console.warn("spēlētāju tirgus",e)}}
function pmPending(){return PMK.inc.filter(e=>e.st==="offer"&&S.pm.some(l=>l.lid===e.lid)&&!(S.pmR[pmKey(e.uid,e.lid)]&&S.pmR[pmKey(e.uid,e.lid)].at>=e.at)).length}
// pārdevējs
function pmListCar(cid){if(!pmOn())return toast("👥 Spēlētāju tirgus strādā tikai ar kontu (online).");const c=S.owned.find(x=>x.id===cid);if(!c||c.arrive)return;
  const ex=S.pm.find(l=>l.cid===cid);if(!ex&&S.pm.length>=PM_MAX)return toast(`Vienlaikus spēlētāju tirgū var būt ${PM_MAX} auto.`,"bad");
  const price=clamp(r10(+document.getElementById("pmPrice")?.value||value(c,"known")),100,500000);
  if(ex){ex.price=price;ex.at=Date.now()}else S.pm.push({lid:"L"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),cid,price,at:Date.now(),car:pmSnap(c)});
  snd("pop");toast(`👥 ${c.make} ${c.model} spēlētāju tirgū par ${eur(price)}.`,"good");pmSave();refresh(cid)}
function pmUnlist(cid){S.pm=S.pm.filter(l=>l.cid!==cid);toast("Noņemts no spēlētāju tirgus.");pmSave();refresh(cid)}
function pmRespond(bu,lid,st){const k=pmKey(bu,lid),e=PMK.inc.find(x=>x.uid===bu&&x.lid===lid);if(!e)return;let amt=e.amt;
  if(st==="cnt"){amt=r10(+document.getElementById("pmc_"+k)?.value||0);if(amt<=e.amt)return toast("Prasi vairāk, nekā piedāvāja.","bad")}
  S.pmR[k]={st,amt,at:Date.now()};snd("pop");toast(st==="acc"?`🤝 Piekriti. Kad ${esc(e.nm)} samaksās, auto aizbrauks.`:st==="cnt"?`💬 Tu prasi ${eur(amt)}.`:"✋ Atteici.");
  pmSave();if(S.open)refresh(S.open);else render()}
// pircējs
function pmOffer(cid){const c=PMK.list.find(x=>x.id===cid);if(!c)return;const amt=r10(+document.getElementById("pmOff")?.value||0);
  if(amt<50)return toast("Ievadi summu.","bad");if(amt>=c.ask)return pmPay(cid,c.ask);
  S.pt[c.pl.uid]={lid:c.pl.lid,amt,at:Date.now(),nm:lotName(),st:"offer"};snd("pop");
  toast(`💬 Piedāvājums ${eur(amt)} aizsūtīts. ${esc(c.pl.nm)} atbildēs, kad būs spēlē.`);pmSave();refresh(cid)}
async function pmPay(cid,amt){const c=PMK.list.find(x=>x.id===cid);if(!c||!pmOn()||PMK.busy)return;
  if(S.owned.length>=slotsMax()){snd("bad");return toast("🅿️ Pagalmā nav vietas. Pārdod vai paplašinies.","bad")}
  if(S.money<amt){snd("bad");return toast("💸 Nepietiek naudas.","bad")}
  PMK.busy=true;let taken=false;
  try{const q=await FB.db.collection("players").where(`pt.${c.pl.uid}.lid`,"==",c.pl.lid).get();q.forEach(d=>{const e=(d.data().pt||{})[c.pl.uid];if(d.id!==FB.user.uid&&e&&e.st==="paid")taken=true})}
  catch(e){PMK.busy=false;return toast("Nav savienojuma. Mēģini vēlreiz.","bad")}
  PMK.busy=false;
  if(taken){PMK.list=PMK.list.filter(x=>x.id!==cid);closeSheet();render();return toast("😬 Šo auto kāds jau nopirka.","bad")}
  if(S.money<amt||S.owned.length>=slotsMax())return;
  spend(amt);snd("buy");const oc={...c,id:id(),paid:amt,arriveFrom:now(),arrive:now()+DELIVER_MS*myDeliv(),tow:false,exp:0};delete oc.pl;
  S.owned.push(oc);S.stats.bought++;addXp(10);emit("buy");
  S.pt[c.pl.uid]={lid:c.pl.lid,amt,at:Date.now(),nm:lotName(),st:"paid"};PMK.list=PMK.list.filter(x=>x.id!==cid);
  log(`Nopirkts no spēlētāja ${c.pl.nm}: ${c.make} ${c.model} par ${eur(amt)}.`);
  toast(`🚗 Nopirkts no ${esc(c.pl.nm)}! ${c.make} ${c.model} atbrauks pēc ${fmt(oc.arrive-now())}.`,"good");confetti();
  pmSave();S.tab="home";closeSheet();render()}
// skati
function pmHtml(c){const P=c.pl,r=P.r,my=S.pt[P.uid],mine=my&&my.lid===P.lid&&my.st==="offer",kv=value(c,"known");let st="";
  if(mine){if(r&&r.at>=my.at)st=r.st==="acc"?`<div class="pmst ok">🤝 ${esc(P.nm)} piekrīt: <b>${eur(r.amt)}</b></div><button class="btn ok block" onclick="pmPay('${c.id}',${r.amt})">Samaksāt ${eur(r.amt)} un saņemt auto</button>`
      :r.st==="cnt"?`<div class="pmst">💬 ${esc(P.nm)} prasa <b>${eur(r.amt)}</b> (tu piedāvāji ${eur(my.amt)})</div><button class="btn ok block" onclick="pmPay('${c.id}',${r.amt})">Piekrist un samaksāt ${eur(r.amt)}</button>`
      :`<div class="pmst bad">✋ ${esc(P.nm)} atteica ${eur(my.amt)}. Piedāvā vairāk vai pērc par prasīto.</div>`;
    else st=`<div class="pmst">⏳ Tavs piedāvājums <b>${eur(my.amt)}</b> gaida atbildi. ${esc(P.nm)} atbildēs, kad būs spēlē.</div>`}
  const sug=r10(clamp(kv*.85,50,Math.max(50,c.ask-10)));
  return `<div class="step"><h4><span class="n">3</span>Darījums ar spēlētāju</h4>
    <div class="pmseller"><div class="av">${esc(((P.who||P.nm)[0]||"?").toUpperCase())}</div><div style="min-width:0"><b>${esc(P.nm)}</b><div class="sub2">${esc(P.who)} · ${P.lvl}. līm.${P.city?" · "+esc(P.city):""}</div></div><div style="margin-left:auto;text-align:right"><div class="sub2">prasa</div><div class="price" style="margin:0">${eur(c.ask)}</div></div></div>
    ${st}<button class="btn pri block" style="margin-top:8px" onclick="pmPay('${c.id}',${c.ask})">🤝 Pirkt uzreiz par ${eur(c.ask)}</button>
    <div class="sub2" style="margin:12px 0 6px">Vai piedāvā savu cenu. Pārdevējs var piekrist, atteikt vai prasīt vairāk.</div>
    <div class="row" style="gap:8px"><input id="pmOff" class="pmin" type="number" min="50" step="10" value="${mine?my.amt:sug}"><button class="btn" onclick="pmOffer('${c.id}')">💬 Piedāvāt</button></div>
    <div class="sub2" style="margin-top:8px">Pārbaudi auto augstāk. Pārdevējs pastāstīja tikai to, ko gribēja.</div></div>`}
function pmIncHtml(e){const k=pmKey(e.uid,e.lid),R=S.pmR[k],ans=R&&R.at>=e.at;
  return `<div class="pminc"><div class="row between"><b>👤 ${esc(e.nm)}</b><b class="pos">${eur(e.amt)}</b></div>
   ${ans?`<div class="sub2">${R.st==="acc"?"🤝 Tu piekriti. Gaidām samaksu.":R.st==="cnt"?`💬 Tu prasīji ${eur(R.amt)}. Gaidām atbildi.`:"✋ Tu atteici."}</div>`
   :`<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button class="btn ok sm" onclick="pmRespond('${e.uid}','${e.lid}','acc')">Piekrist</button><input id="pmc_${k}" class="pmin sm" type="number" step="10" value="${r10(e.amt*1.1)}"><button class="btn sm" onclick="pmRespond('${e.uid}','${e.lid}','cnt')">Prasīt vairāk</button><button class="btn ghost sm" onclick="pmRespond('${e.uid}','${e.lid}','no')">Atteikt</button></div>`}</div>`}
function pmSellHtml(c){
  if(!pmOn())return`<div class="step"><h4><span class="n">👥</span>Pārdot spēlētājiem</h4><div class="sub2">Pieejams, kad spēlē ar kontu (online).</div></div>`;
  const l=S.pm.find(x=>x.cid===c.id),inc=l?PMK.inc.filter(e=>e.lid===l.lid&&e.st==="offer"):[],unk=c.faults.some(f=>f.known&&!f.fix);
  return `<div class="step"><h4><span class="n">👥</span>Pārdot spēlētājiem ${l?`<span class="tag good" style="margin-left:auto">tirgū · ${eur(l.price)}</span>`:""}</h4>
   <div class="sub2" style="margin-bottom:8px">Citi spēlētāji redzēs šo auto tirgus sadaļā „👥 Spēlētāji”. Viņi var pirkt uzreiz vai kaulēties ar tevi.${unk?(c.honest?" Zināmās vainas būs redzamas.":" Zināmās vainas paliks noslēptas."):""}</div>
   <div class="row" style="gap:8px;flex-wrap:wrap"><input id="pmPrice" class="pmin" type="number" min="100" step="10" value="${l?l.price:r10(value(c,"known"))}"><button class="btn ${l?"":"pri"}" onclick="pmListCar('${c.id}')">${l?"Mainīt cenu":"👥 Likt tirgū"}</button>${l?`<button class="btn ghost" onclick="pmUnlist('${c.id}')">Noņemt</button>`:""}</div>
   ${inc.length?`<div class="sub2" style="margin-top:10px">Piedāvājumi:</div>${inc.map(pmIncHtml).join("")}`:l?`<div class="sub2" style="margin-top:8px">Piedāvājumu vēl nav.</div>`:""}</div>`}
function vPlayerMarket(){
  if(!pmOn())return`<div class="empty"><div class="e">👥</div><b>Spēlētāju tirgus strādā, kad spēlē ar kontu.</b><div class="sub2" style="margin-top:6px">Tur redzēsi auto, ko pārdod citi spēlētāji, un varēsi ar viņiem kaulēties.</div></div>`;
  pmPull();
  const mine=S.pm.map(l=>{const c=S.owned.find(x=>x.id===l.cid),n=PMK.inc.filter(e=>e.lid===l.lid&&e.st==="offer").length;
    return`<div class="pmmine" onclick="openCar('${l.cid}')"><div class="pmthumb">${c?carSvg(c,96):""}</div><div style="flex:1;min-width:0"><b>${l.car.make} ${l.car.model}</b><div class="sub2">${eur(l.price)} · vēl ${fmt(l.at+PM_TTL-Date.now())}</div></div>${n?`<span class="tag good">💬 ${n}</span>`:""}</div>`}).join("");
  return `<div class="panel pmpanel"><div class="row between"><h3>👥 Tavi auto spēlētāju tirgū</h3><span class="sub2">${S.pm.length}/${PM_MAX}</span></div>
    ${mine||`<div class="sub2">Atver savu auto un sadaļā „👥 Pārdot spēlētājiem” spied „Likt tirgū”.</div>`}</div>
   <div class="row between" style="margin:4px 0 8px"><h3 style="margin:0;font-family:var(--display);font-weight:400">Citu spēlētāju auto</h3><button class="btn ghost sm" onclick="pmPull(true)">↻ Atjaunot</button></div>
   ${PMK.list.length?`<div class="grid">${PMK.list.map(c=>carCard(c,false)).join("")}</div>`:`<div class="empty"><div class="e">📭</div>${PMK.at?"Pašlaik neviens spēlētājs neko nepārdod. Esi pirmais!":"Ielādē…"}</div>`}`}
function cloudPush(force){if(!FB.user||!S||!S.player)return Promise.resolve();if(!force&&!FB.dirty)return Promise.resolve();FB.dirty=false;FB.lastPush=Date.now();
  const uid=FB.user.uid;return Promise.all([FB.db.collection("saves").doc(uid).set({state:JSON.stringify(S),t:Date.now()}),FB.db.collection("players").doc(uid).set(publicProfile())]).catch(()=>{FB.dirty=true})}
function pullPlayers(){if(!FB.on)return;FB.db.collection("players").orderBy("week","desc").limit(30).get().then(q=>{FB.players=[];q.forEach(d=>{if(!FB.user||d.id!==FB.user.uid)FB.players.push({...d.data(),uid:d.id})});visPull();onlineCount();if(S&&S.tab==="top"&&!document.querySelector(".sheet-bg"))render()}).catch(()=>{})}
function onlineRivals(){if(!FB.players||!FB.players.length)return null;
  const col=s=>{let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))%360;return`hsl(${h},60%,55%)`};
  return FB.players.map(p=>({id:p.uid,n:clean(p.lot||p.name),a:(p.name||"?")[0].toUpperCase(),c:col(p.name||"x"),lvl:p.level||1,p:p.week||0,fun:`${esc(clean(p.name))} · ${esc(p.city||"")} · ★ ${p.rating||"–"} · pārdoti ${p.sold||0}`}))}
async function onlineBoot(){
  renderAuth();AUTHV.busy=true;renderAuth();
  try{for(const m of ["app","auth","firestore"])await loadScript(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-${m}-compat.js`)}
  catch(e){const el=document.getElementById("auth");el.innerHTML=`<div class="onb-in"><div class="onb-logo"><svg class="mk" aria-hidden="true"><use href="#apMark"/></svg><span>A-<b>PLACIS</b></span></div><div class="onb-card"><h2>Nav savienojuma</h2><p class="sub2">Neizdevās pieslēgties serverim. Pārbaudi internetu.</p><button class="btn pri block" onclick="location.reload()">Mēģināt vēlreiz</button><button class="btn ghost block" style="margin-top:8px" onclick="document.getElementById('auth').remove();offlineBoot()">Spēlēt bez konta</button></div></div>`;return}
  firebase.initializeApp(FB_CONFIG);FB.auth=firebase.auth();FB.db=firebase.firestore();FB.on=true;cfgStart();
  FB.auth.onAuthStateChanged(async u=>{
    if(!u){AUTHV.busy=false;renderAuth();return}
    if(FB.user)return;FB.user=u;
    let cloud=null;try{const d=await FB.db.collection("saves").doc(u.uid).get();if(d.exists)cloud=JSON.parse(d.data().state)}catch(e){}
    if(cloud&&cloud.v===3){S=cloud;fixState();catchUp()}
    else{newGame();if(u.displayName)ONB.nick=u.displayName.split(" ")[0]}
    const el=document.getElementById("auth");if(el)el.remove();
    FB.dirty=true;startLoop();pullPlayers();chatStart();deepLink();admStart();setTimeout(()=>{refTick();refPull();bugFlush()},4000);setInterval(()=>{refTick();refPull();bugFlush()},90000);addEventListener("online",()=>bugFlush());
    setInterval(()=>{if(FB.dirty&&Date.now()-FB.lastPush>15000)cloudPush();else if(!document.hidden&&Date.now()-FB.lastPush>90000)cloudPush(true)},5000);
    setInterval(pullPlayers,60000);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)cloudPush(true)});
  });
}

/* ===== Citu spēlētāju plači: profils, apciemojums, zīmes =====
   Profils atveras no Topa. Online spēlētāju dati nāk no publiskā profila (players/{uid}),
   konkurentu (botu) dati tiek ģenerēti no to sēklas, lai katru reizi būtu tie paši. */
const MARKS=[{k:"wave",ic:"👋",n:"Pamāt",d:"bez maksas · redzēs, ka tu biji"},{k:"coffee",ic:"☕",n:"Atstāt kafiju",d:"tev −3 ⚡ · viņam +10 ⚡",e:3},{k:"tip",ic:"📣",n:"Ieteikt draugiem",d:"bez maksas · viņam +15 XP"}];
const srng=s=>{s=(Math.abs(Math.round(s))%233280)||7;return()=>{s=(s*9301+49297)%233280;return s/233280}};
const plCol=s=>{let h=0;for(const ch of String(s||"x"))h=(h*31+ch.charCodeAt(0))%360;return`hsl(${h},60%,55%)`};
const todayKey=()=>new Date().toDateString();
const PCACHE={};
function visSnap(c){return{make:c.make,model:c.model,tune:c.tune||null,body:c.body,year:c.year,color:c.color,clean:Math.round(c.clean||80)}}
function visPub(){const t=Date.now();S.visOut=S.visOut||{};for(const k of Object.keys(S.visOut))if(t-S.visOut[k].at>3*864e5)delete S.visOut[k];return S.visOut}
function socialPub(){return{best:Math.round(S.stats.best||0),rp:S.stats.repairs||0,hon:S.stats.honest||0,tr:S.stats.trash||0,auc:S.stats.auctions||0,
  ach:(S.ach||[]).slice(0,30),builds:(S.builds||[]).slice(0,24),coll:(S.coll||[]).slice(0,12).map(x=>visSnap(x.car)),
  cars:S.owned.filter(c=>c.listed&&!c.arrive).slice(0,16).map(c=>({...visSnap(c),price:Math.round(c.price||0)})),work:workPub(),vis:visPub()}}
// auto, kas nav pārdošanā: remontā, mazgājas, brauc uz placi vai gaida
function workPub(){return S.owned.filter(c=>!c.listed||c.arrive).slice(0,16).map(c=>({...visSnap(c),st:c.arrive?"arr":c.job?(c.job.kind==="wash"?"wash":"fix"):"wait",end:Math.round(c.arrive||(c.job&&c.job.end)||0)}))}
const WST={fix:["🔧","remontā"],wash:["🧽","mazgājas"],arr:["🚚","brauc uz placi"],wait:["⏳","gaida savu kārtu"]};
function hlOf(p){return[p.sold?`pārdeva ${p.sold} auto`:"",p.rp?`salaboja ${p.rp} vainas`:"",p.hon?`godīgi pārdeva ${p.hon} auto`:"",p.auc?`uzvarēja ${p.auc} izsolēs`:"",p.tr?`savāca ${p.tr} atkritumus`:""].filter(Boolean)}
function botProfile(i){const r=S.rivals&&S.rivals[i];if(!r)return null;const R=srng(r.seed*7+i*131),pk=a=>a[Math.floor(R()*a.length)];
  const tier=clamp(Math.floor(r.lvl/3),0,4),slots=TIERS[tier].slots,row=topList().find(x=>x.id==="b"+i)||{p:0};
  const pool=MODELS.filter(m=>m.lvl<=r.lvl+1);
  const mk=m=>({make:m.make,model:m.model,body:m.body,year:m.yr[0]+Math.floor(R()*(m.yr[1]-m.yr[0]+1)),color:pk(COLORS),clean:Math.round(70+R()*30)});
  const cars=Array.from({length:1+Math.floor(R()*slots)},()=>{const m=pk(pool);return{...mk(m),price:r10((m.base[0]+R()*(m.base[1]-m.base[0]))*1.25)}});
  const rare=[...MODELS].sort((a,b)=>b.base[1]-a.base[1]).slice(0,14);
  const coll=r.lvl>=5?Array.from({length:2+Math.floor(R()*4)},()=>mk(pk(rare))):[];
  const builds=Object.entries(BUILDS).filter(([k,B])=>B.tier<=tier&&B.lvl<=r.lvl&&R()<.6).map(([k])=>k).slice(0,TIERS[tier].builds);
  const sold=Math.round(r.lvl*22+R()*160),P3=3*3600e3,s0=Math.floor(Date.now()/P3)*P3;
  const work=Array.from({length:Math.floor(R()*3)},()=>{const st=pk(["fix","fix","wash","wait"]);let end=s0+(.2+R()*.8)*P3;if(end<Date.now())end+=P3;return{...mk(pk(pool)),st,end:st==="wait"?0:Math.round(end)}});
  return{work,id:"b"+i,kind:"bot",nm:r.n,who:pk(SELLERS),city:R()<.5?"Rīga":pk(CITIES),apk:pk(APKN),a:r.a,c:r.c,lvl:r.lvl,tier,week:row.p,sold,profit:Math.round(sold*(260+R()*420)),best:Math.round(600+R()*r.lvl*700),
    rating:Math.round((3.6+R()*1.3)*10)/10,ach:ACH.filter(a=>!["salon","empire"].includes(a.key)&&R()<.2+r.lvl*.06).map(a=>a.key),builds,cars,coll,
    hl:[FUN[r.fun](r.seed),FUN[r.fun2](r.seed*3),`pārdeva ${sold} auto`]}}
function onlineProfile(p,uid){if(!p)return null;return{id:uid,kind:"pl",nm:clean(p.lot||p.name||"Spēlētājs"),who:clean(p.name),city:p.city||"",apk:p.apk||"",a:((p.name||"?")[0]||"?").toUpperCase(),c:plCol(p.name),
  lvl:p.level||1,tier:clamp(p.tier||0,0,TIERS.length-1),week:p.week||0,sold:p.sold||0,profit:p.profit||0,best:p.best||0,rating:p.rating||0,ach:p.ach||[],builds:(p.builds||[]).filter(k=>BUILDS[k]),
  cars:p.cars||[],work:p.work||[],coll:p.coll||[],hl:hlOf(p),pm:p.pm||[],t:p.t||0}}
function meProfile(){const rt=rating();return{id:"me",kind:"me",nm:lotName(),who:S.player||"",city:S.city||"",apk:myApk(),a:((S.player||"?")[0]||"?").toUpperCase(),c:"#ff7a45",lvl:S.level,tier:S.tier,
  week:Math.round(S.week.profit),sold:S.stats.sold,profit:Math.round(S.stats.profit),best:S.stats.best||0,rating:rt===null?0:Math.round(rt*10)/10,ach:S.ach||[],builds:S.builds,
  cars:S.owned.filter(c=>c.listed&&!c.arrive).map(c=>({...visSnap(c),price:c.price})),work:workPub(),coll:S.coll.map(x=>visSnap(x.car)),
  hl:hlOf({sold:S.stats.sold,rp:S.stats.repairs,hon:S.stats.honest,auc:S.stats.auctions,tr:S.stats.trash})}}
function profileOf(id){if(!id)return null;if(id==="me"||(typeof FB!=="undefined"&&FB.user&&id===FB.user.uid))return meProfile();
  if(id[0]==="b"&&/^b\d+$/.test(id))return botProfile(+id.slice(1));
  const p=(FB.players||[]).find(x=>x.uid===id)||PCACHE[id];return onlineProfile(p,id)}
async function fetchProfile(id){if(profileOf(id)||!FB.on)return profileOf(id);
  try{const d=await FB.db.collection("players").doc(id).get();if(d.exists)PCACHE[id]=d.data()}catch(e){}return profileOf(id)}
const isFav=id=>(S.favs||[]).some(f=>f.id===id);
function toggleFav(id){const p=profileOf(id);if(!p||p.kind==="me")return;S.favs=S.favs||[];
  if(isFav(id)){S.favs=S.favs.filter(f=>f.id!==id);toast("Izņemts no izlases.")}else{S.favs.push({id,nm:p.nm});toast(`⭐ ${esc(p.nm)} pievienots izlasei.`,"good")}
  snd("pop");save();if(document.querySelector(".pprof"))openPlayer(id);render()}
function gCar(c,i){return{...c,id:"g"+i,faults:[],insp:{},listed:true,price:c.price||0,km:c.km||150000,clean:c.clean||85}}
function wCar(c,i){const t=Date.now(),job=c.st==="fix"||c.st==="wash"?{kind:c.st==="wash"?"wash":"fix",end:Math.max(t+60000,c.end||0),partsAt:0}:null;
  return{...c,id:"w"+i,faults:[],insp:{a:1,b:1},listed:false,price:0,km:150000,clean:job?60:100,job,arrive:0}}
let SCENE_AD=null;
function ghostScene(p,mode){const keep=S,svc=mode==="svc",ad=svc?null:adAt(p.id)[0];let out="";
  const owned=svc?(p.work||[]).filter(c=>c.st!=="arr").slice(0,TIERS[p.tier].slots).map(wCar):(p.cars||[]).slice(0,TIERS[p.tier].slots).map(gCar);
  try{S={...keep,tier:p.tier,builds:p.builds||[],owned,offers:[],trash:[],police:null,lotName:p.nm,zoom:1,
      my:ad&&ad.car?{...ad.car,faults:[],insp:{},perks:[],driveUntil:0}:null};SCENE_AD=ad?ad.nm:null;out=sceneSvg()}
  catch(e){console.warn("apciemojums",e);out=""}finally{S=keep;SCENE_AD=null}
  return out.replace(/openCar\('g(\d+)'\)/g,`visCar('${p.id}',$1)`).replace(/openCar\('w(\d+)'\)/g,`visCar('${p.id}',$1,'w')`).replace(/openMy\(\)/g,`visAdInfo('${p.id}')`)}
function achHtml(p){const have=ACH.filter(a=>(p.ach||[]).includes(a.key));
  return`<div class="pp-ach">${ACH.map(a=>{const ok=have.includes(a);return`<div class="${ok?"on":""}" title="${esc(a.name)}: ${esc(a.desc)}"><span>${ok?a.ic:"🔒"}</span><small>${esc(a.name)}</small></div>`}).join("")}</div>`}
function ppTiles(p){return[["šonedēļ",eur(p.week)],["peļņa kopā",eur(p.profit)],["pārdoti",p.sold],["labākais",eur(p.best)],["Google",p.rating?p.rating.toFixed(1)+"★":"–"],["līmenis",p.lvl]]}
async function openPlayer(id){let p=profileOf(id);if(!p&&FB.on){p=await fetchProfile(id)}if(!p)return toast("Šo spēlētāju neizdevās atrast.","bad");snd("click");
  const hl=p.hl.length?`<ul class="pp-hl">${p.hl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<div class="sub2">Vēl nekā, ar ko lepoties.</div>`;
  const coll=p.coll.length?`<div class="pp-coll">${p.coll.map(c=>`<span>${esc(c.make)} ${esc(c.model)}</span>`).join("")}</div>`:`<div class="sub2">Kolekcija tukša.</div>`;
  const me=p.kind==="me";
  document.getElementById("sheetRoot").innerHTML=`<div class="sheet-bg" onclick="if(event.target===this)closeSheet()"><div class="sheet pprof">
    <div class="pp-hero" style="--pc:${p.c}"><div class="av">${esc(p.a)}</div><div style="min-width:0;flex:1"><h2>${esc(p.nm)}</h2>
      <div class="pp-sub">${p.who?`👤 ${esc(p.who)}`:""}${p.city?` · 📍 ${esc(p.city)}`:""} · ${p.lvl}. līm.</div><div class="pp-sub">${TIERS[p.tier].name}${p.kind==="bot"?" · konkurents":p.kind==="pl"?" · spēlētājs":" · tu"}</div></div>
      <button class="pp-x" onclick="closeSheet()" aria-label="Aizvērt">✕</button></div>
    <div class="stiles">${ppTiles(p).map(([l,v])=>`<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
    <div class="pp-sec"><h4>Ar ko lepojas</h4>${hl}</div>
    <div class="pp-sec"><h4>🏅 Sasniegumi · ${p.ach.length} no ${ACH.length}</h4>${achHtml(p)}</div>
    <div class="pp-sec"><h4>🏛️ Kolekcija · ${p.coll.length}</h4>${coll}</div>
    <div class="pp-btns"><button class="btn pri block" onclick="visitLot('${p.id}')">🚗 ${me?"Uz savu placi":"Apskatīt placi"}</button>
      ${me?"":`<button class="btn block" onclick="toggleFav('${p.id}')">${isFav(p.id)?"★ Izlasē":"☆ Pievienot izlasei"}</button>`}
      ${p.kind!=="bot"&&FB.user?`<button class="btn ghost block" onclick="shareLot('${p.id}')">🔗 ${me?"Dalīties ar savu placi":"Dalīties ar šo placi"}</button>`:""}
      ${p.kind==="pl"?`<a class="vblock" style="text-align:center" onclick="toggleBlock('${p.id}')">${isBlocked(p.id)?"Atbloķēt":"Bloķēt šo placi"}</a>`:""}</div></div></div>`;
  document.getElementById("mentor").innerHTML=""}
function visitLot(id){if(id==="me"||(FB.user&&id===FB.user.uid))return setTab("home");S.visit=id;setTab("visit")}
function visCar(pid,i,list){const p=profileOf(pid),w=list==="w",c=p&&(w?p.work:p.cars)[i];if(!c)return;const g=w?wCar(c,i):gCar(c,i);
  const pmc=!w&&p.kind==="pl"?PMK.list.find(x=>x.pl&&x.pl.uid===p.id&&x.make===c.make&&x.model===c.model):null,st=WST[c.st]||WST.wait;
  dialog(`${esc(c.make)} ${esc(c.model)}`,`<div style="text-align:center">${carSvg(g,280)}</div><div class="row between"><span>${c.year||""} · ${esc(p.nm)}</span>${w?`<b>${st[0]} ${st[1]}</b>`:`<b class="price" style="margin:0">${eur(c.price)}</b>`}</div>
    <div class="sub2" style="margin-top:8px">${w?(c.end>Date.now()?`Gatavs pēc ${fmt(c.end-Date.now())}. Tad, iespējams, nonāks pārdošanā.`:"Vēl nav pārdošanā. Ieskaties vēlāk."):pmc?"Šis auto ir spēlētāju tirgū. Vari to pirkt vai kaulēties.":p.kind==="pl"?`Šis auto stāv ${esc(p.nm)} placī. Ja viņš to liks spēlētāju tirgū, varēsi to pirkt sadaļā Tirgus → 👥 Spēlētāji.`:"Konkurenta auto. Viņš to pārdod saviem pircējiem."}</div>`,
    pmc?[{l:"👥 Atvērt sludinājumu",c:"pri",f:()=>setTimeout(()=>openCar(pmc.id),0)},{l:"Aizvērt"}]:[{l:"Labi",c:"pri"}])}
// leģenda: vērtīgākais auto plačā vai kolekcijā
const mBase=c=>{const m=MODELS.find(x=>x.make===c.make&&x.model===c.model);return m?m.base[1]:0};
function legendOf(p){const all=[...(p.coll||[]),...(p.cars||[])];if(all.length<3)return null;const top=[...all].sort((a,b)=>mBase(b)-mBase(a))[0];return mBase(top)>=4000?{car:top,n:all.length-1}:null}
// bloķēšana: paslēpj no Topa, čata, zīmēm un reklāmām
const isBlocked=id=>(S.blocked||[]).some(b=>b.id===id);
function toggleBlock(id){const p=profileOf(id);S.blocked=S.blocked||[];
  if(isBlocked(id)){S.blocked=S.blocked.filter(b=>b.id!==id);toast("Atbloķēts.")}
  else{if(!p||p.kind==="me")return;if(!confirm(`Bloķēt ${p.nm}? Tu vairs neredzēsi viņa ziņas čatā un viņu Topā.`))return;S.blocked.push({id,nm:p.nm});S.favs=(S.favs||[]).filter(f=>f.id!==id);toast(`🚫 ${esc(p.nm)} bloķēts.`);closeSheet();S.tab="top"}
  save();try{chatPaint(true)}catch(e){}render()}
// dalīšanās: saite ?lot=<uid> atver šo placi
function lotLink(id){return location.origin+location.pathname+"?lot="+encodeURIComponent(id==="me"&&FB.user?FB.user.uid:id)}
function shareLot(id){const p=profileOf(id);if(!p)return;if(p.kind==="bot")return toast("Dalīties var tikai ar īstu spēlētāju plačiem.","bad");
  if(!FB.user)return toast("Dalīties var, kad spēlē ar kontu.","bad");
  const url=lotLink(id),tx=p.kind==="me"?`Apskati manu placi „${p.nm}” A-PLACIS spēlē!`:`Apskati placi „${p.nm}” A-PLACIS spēlē!`;
  if(navigator.share)navigator.share({title:"A-PLACIS",text:tx,url}).catch(()=>{});
  else try{navigator.clipboard.writeText(tx+" "+url).then(()=>toast("🔗 Saite nokopēta","good"))}catch(e){toast(url)}}
function deepLink(){try{const sp=new URLSearchParams(location.search),id=sp.get("lot");if(sp.get("ref")&&!id)history.replaceState(null,"",location.pathname);if(!id)return;history.replaceState(null,"",location.pathname);
  if(FB.user&&id===FB.user.uid)return;S.visit=id;fetchProfile(id).then(p=>{if(p){S.tab="visit";render();window.scrollTo(0,0)}})}catch(e){}}
// reklāmas auto: tavs auto ar zīmi stāv cita plačā 3 h, tev zvani +10%
const AD_MS=3*3600e3,AD_COST=40,LOTADS={};
function adAt(id){const t=Date.now(),out=[];
  if(S.myAd&&S.myAd.id===id&&S.myAd.until>t&&S.my)out.push({nm:lotName(),car:visSnap(S.my),until:S.myAd.until,me:true});
  for(const a of (LOTADS[id]&&LOTADS[id].list)||[])if(a.until>t&&!isBlocked(a.uid))out.push(a);return out}
function adsLoad(id){if(!FB.on||!FB.user||id[0]==="b"||id==="me")return;const c=LOTADS[id];if(c&&Date.now()-c.at<60000)return;LOTADS[id]={at:Date.now(),list:(c&&c.list)||[]};
  FB.db.collection("players").where("ad.uid","==",id).limit(10).get().then(q=>{const L=[];q.forEach(d=>{if(d.id===FB.user.uid)return;const a=d.data().ad;if(a&&a.until>Date.now())L.push({uid:d.id,nm:clean(String(a.nm||d.data().lot||"").slice(0,30)),car:a.car,until:a.until})});
    LOTADS[id].list=L;if(S.tab==="visit"&&S.visit===id&&!document.querySelector(".sheet-bg"))render()}).catch(()=>{})}
function placeAd(id){const p=profileOf(id);if(!p||p.kind==="me")return;const t=Date.now();
  if(!S.my)return toast("Vajag savu auto. Atver 🚗 Mans auto.","bad");
  if((S.adsOut||{})[id]===todayKey())return toast("Šeit šodien jau stāvēja tavs auto. Rīt atkal!","bad");
  if(S.myAd&&S.myAd.until>t)return toast(`Tavs auto jau stāv pie ${esc(S.myAd.nm)} vēl ${fmt(S.myAd.until-t)}.`,"bad");
  if(S.money<AD_COST)return toast("💸 Nepietiek naudas.","bad");
  spend(AD_COST);S.adsOut=S.adsOut||{};S.adsOut[id]=todayKey();S.myAd={id,nm:p.nm,until:t+AD_MS};S.adUntil=t+AD_MS;
  if(p.kind==="pl"&&FB.user){FB.dirty=true;cloudPush(true)}
  snd("pop");toast(`📣 Tavs ${S.my.make} ${S.my.model} ar zīmi stāv pie ${esc(p.nm)} 3 h. Zvani +10%.`,"good");render()}
function adPub(){const t=Date.now();if(!S.myAd||S.myAd.until<=t||S.myAd.id[0]==="b"||!S.my)return{ad:null};return{ad:{uid:S.myAd.id,until:S.myAd.until,nm:lotName().slice(0,30),car:visSnap(S.my)}}}
function visAdInfo(id){const a=adAt(id)[0];if(!a)return;dialog("📣 Reklāmas auto",`<div style="text-align:center">${carSvg({...a.car,id:"ad",faults:[],insp:{}},260)}</div><p><b>${esc(a.nm)}</b> novietoja savu auto pie šī plača ar zīmi „Lētāk pie manis →”. Vēl ${fmt(a.until-Date.now())}.</p>`,
  a.uid?[{l:"Apskatīt viņa placi",c:"pri",f:()=>setTimeout(()=>visitLot(a.uid),0)},{l:"Aizvērt"}]:[{l:"Labi",c:"pri"}])}
function markLeft(id){const m=(S.marksOut||{})[id];return m&&m.d===todayKey()?m.k:null}
function leaveMark(id,k){const p=profileOf(id),M=MARKS.find(x=>x.k===k);if(!p||!M||p.kind==="me")return;
  if(markLeft(id))return toast("Šodien zīmi jau atstāji. Rīt atkal!","bad");
  if(M.e&&!useE(M.e))return;
  S.marksOut=S.marksOut||{};S.marksOut[id]={k,d:todayKey()};
  if(p.kind==="pl"&&FB.user){visPub()[id]={k,at:Date.now(),nm:lotName().slice(0,30)};FB.dirty=true;cloudPush(true)}
  addXp(2);snd("pop");
  toast(k==="wave"?`👋 Tu pamāji ${esc(p.nm)}.`:k==="coffee"?`☕ Kafija atstāta. ${esc(p.nm)} saņems +10 ⚡.`:`📣 Tu ieteici ${esc(p.nm)} draugiem.`,"good");
  if(p.kind==="bot"&&Math.random()<.6)setTimeout(()=>toast(`${p.a} ${esc(p.nm)}: ${pick(["Paldies, kaimiņ!","Nāc vēl!","Ha, redzēju tevi!","Kafija laba, auto vēl labāki."])}`),1400);
  render()}
// ienākošās zīmes: citi spēlētāji raksta vis.{mans uid} savā profilā
function visPull(){if(!FB.on||!FB.user||!S)return;const me=FB.user.uid;
  FB.db.collection("players").where(`vis.${me}.at`,">",Date.now()-3*864e5).get().then(q=>{let ch=false;S.visSeen=S.visSeen||{};
    q.forEach(d=>{const e=(d.data().vis||{})[me];if(!e||e.at<=(S.visSeen[d.id]||0)||isBlocked(d.id))return;S.visSeen[d.id]=e.at;ch=true;
      const nm=clean(String(e.nm||d.data().lot||"Spēlētājs").slice(0,30));
      if(e.k==="coffee")S.energy=Math.min(maxE()+10,S.energy+10);else if(e.k==="tip")addXp(15);
      S.visIn=[{uid:d.id,nm,k:e.k,at:e.at},...(S.visIn||[])].slice(0,12);
      log(`${e.k==="coffee"?"☕":e.k==="tip"?"📣":"👋"} ${nm} apciemoja tavu placi.`,"pos");
      if(!SILENT)toast(e.k==="coffee"?`☕ ${esc(nm)} atstāja tev kafiju! +10 ⚡`:e.k==="tip"?`📣 ${esc(nm)} ieteica tevi draugiem! +15 XP`:`👋 ${esc(nm)} pamāja tev no sava plača.`,"good")});
    if(ch){save();if(!document.querySelector(".sheet-bg"))render();else renderHud()}}).catch(()=>{});
  // reklāmas auto pie mana plača
  FB.db.collection("players").where("ad.uid","==",me).limit(10).get().then(q=>{let ch=false;S.visSeen=S.visSeen||{};
    q.forEach(d=>{const a=d.data().ad,k="ad_"+d.id;if(!a||a.until<=Date.now()||S.visSeen[k]===a.until||isBlocked(d.id))return;S.visSeen[k]=a.until;ch=true;
      const nm=clean(String(a.nm||d.data().lot||"Spēlētājs").slice(0,30));S.visIn=[{uid:d.id,nm,k:"ad",at:Date.now()},...(S.visIn||[])].slice(0,12);
      log(`🚘 ${nm} novietoja reklāmas auto pie tava plača.`);if(!SILENT)toast(`🚘 ${esc(nm)} novietoja savu reklāmas auto pie tava plača!`)});
    if(ch){save();if(!document.querySelector(".sheet-bg"))render()}}).catch(()=>{})}
const VIS_IC={coffee:"☕",tip:"📣",wave:"👋",ad:"🚘"};
function blockedHtml(){const b=S.blocked||[];if(!b.length)return"";
  return`<div class="panel"><h3>🚫 Bloķētie</h3>${b.map(x=>`<div class="pp-vis"><span>🚫</span><b>${esc(x.nm)}</b><button class="btn ghost sm" onclick="toggleBlock('${x.id}')">Atbloķēt</button></div>`).join("")}</div>`}
function visInHtml(){const v=(S.visIn||[]).filter(x=>!isBlocked(x.uid));if(!v.length)return blockedHtml();
  return`<div class="panel"><h3>👋 Pie tevis bija</h3>${v.slice(0,6).map(x=>`<div class="pp-vis" onclick="openPlayer('${x.uid}')"><span>${VIS_IC[x.k]||"👋"}</span><b>${esc(x.nm)}</b><span class="sub2">${fmt(Date.now()-x.at)} atpakaļ</span></div>`).join("")}</div>`+blockedHtml()}
function vVisit(){const p=profileOf(S.visit);
  if(!p||p.kind==="me")return`<div class="empty"><div class="e">🚧</div><b>Šis placis vairs nav atrodams.</b><div style="margin-top:10px"><button class="btn pri" onclick="setTab('top')">← Uz Topu</button></div></div>`;
  adsLoad(p.id);
  const left=markLeft(p.id),slots=TIERS[p.tier].slots,svc=S.vTab==="svc",lg=legendOf(p),ads=adAt(p.id),t=Date.now();
  const cars=p.cars.length?`<div class="vcars">${p.cars.map((c,i)=>`<button class="vcar" onclick="visCar('${p.id}',${i})">${carSvg(gCar(c,i),170)}<b>${esc(c.make)} ${esc(c.model)}</b><span>${c.year||""} · <em>${eur(c.price)}</em></span></button>`).join("")}</div>`
    :`<div class="sub2">Šobrīd nekas nav izlikts pārdošanā. Ieskaties vēlāk: auto te mainās ātri.</div>`;
  const work=p.work||[];
  const wlist=work.length?`<div class="vwork">${work.map((c,i)=>{const s=WST[c.st]||WST.wait;return`<button class="vw" onclick="visCar('${p.id}',${i},'w')"><span class="ic">${s[0]}</span><b>${esc(c.make)} ${esc(c.model)}</b><span class="sub2">${s[1]}${c.end>t?` · <span data-t="${c.end}">${fmt(c.end-t)}</span>`:""}</span></button>`}).join("")}</div>`
    :`<div class="sub2">Servisā šobrīd klusums. Visi auto jau ir laukumā.</div>`;
  const blds=(p.builds||[]).filter(k=>BUILDS[k]);
  const coll=p.coll.length?`<div class="vcars coll">${p.coll.map((c,i)=>`<div class="vcar">${carSvg(gCar(c,i),170)}<b>${esc(c.make)} ${esc(c.model)}</b><span>${c.year||""}</span></div>`).join("")}</div>`:"";
  const myAdHere=(S.adsOut||{})[p.id]===todayKey(),adBusy=S.myAd&&S.myAd.until>t;
  return`<div class="vhead" style="--pc:${p.c}"><button class="btn ghost sm" onclick="setTab('top')">← Tops</button>
    <div class="vban"><div class="av">${esc(p.a)}</div><div style="min-width:0"><h2>${esc(p.nm)}</h2><div class="pp-sub">${p.who?`👤 ${esc(p.who)}`:""}${p.city?` · 📍 ${esc(p.city)}`:""} · ${p.lvl}. līm. · ★ ${p.rating?p.rating.toFixed(1):"–"} · pārdoti ${p.sold}</div></div></div>
    <button class="btn sm ${isFav(p.id)?"pri":""}" onclick="toggleFav('${p.id}')">${isFav(p.id)?"★ Izlasē":"☆ Izlasei"}</button></div>
  ${lg?`<div class="vlegend" onclick="document.querySelector('.vcollp,.vcars')?.scrollIntoView({behavior:'smooth',block:'center'})"><div class="lc">${carSvg(gCar(lg.car,0),130)}</div><div style="flex:1;min-width:0"><b>✨ Šajā placī stāv leģenda</b><div class="sub2">${esc(lg.car.make)} ${esc(lg.car.model)}${lg.n?` un vēl ${lg.n} auto`:""}</div></div><span class="btn sm">Apskatīt →</span></div>`:""}
  <div class="vtabs"><button class="${svc?"":"on"}" onclick="S.vTab='lot';render()"><b>🏁 Placis (${p.cars.length})</b><span>šeit pircēji skatās un pērk</span></button>
    <button class="${svc?"on":""}" onclick="S.vTab='svc';render()"><b>🔧 Serviss (${work.length})</b><span>remonti, jaunie auto, darbi aiz žoga</span></button></div>
  <div class="scene">${ghostScene(p,svc?"svc":"lot")}<div class="scene-cap" style="right:10px"><span>${svc?"🔧 SERVISS":"🏁 "+esc(TIERS[p.tier].name.toUpperCase())}</span><span>🚗 ${svc?work.length:Math.min(p.cars.length,slots)}/${slots}</span>${!svc&&ads.length?`<span>📣 ${ads.length} reklāma</span>`:""}</div></div>
  ${svc?`<div class="panel"><h3>🔧 Servisā: ${work.length}</h3>${wlist}${blds.length?`<div class="sub2" style="margin:10px 0 6px">Aprīkojums</div><div class="pp-coll">${blds.map(k=>`<span>${BUILDS[k].ic} ${esc(BUILDS[k].name)}</span>`).join("")}</div>`:""}</div>`
    :`<div class="panel"><div class="row between"><h3 style="margin:0">🏷️ Pārdošanā: ${p.cars.length}</h3>${work.length?`<span class="sub2">vēl ${work.length} auto servisā</span>`:""}</div><div style="margin-top:8px">${cars}</div></div>`}
  ${coll?`<div class="panel vcollp"><h3>🏛️ Kolekcija <span class="sub2">nav pārdošanā</span></h3>${coll}</div>`:""}
  <div class="two"><div class="panel"><h3>Ar ko lepojas</h3>${p.hl.length?`<ul class="pp-hl">${p.hl.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<div class="sub2">Vēl nekā.</div>`}</div>
    <div class="panel"><h3>🏅 Sasniegumi · ${p.ach.length}/${ACH.length}</h3>${achHtml(p)}</div></div>
  <div class="panel"><div class="row between"><h3 style="margin:0">Atstāt zīmi</h3><span class="sub2">Reizi dienā. ${esc(p.who||p.nm)} redzēs, ka tas biji tu.</span></div>
    <div class="vmarks">${MARKS.map(M=>`<button class="vmark ${left===M.k?"on":""}" ${left?"disabled":""} onclick="leaveMark('${p.id}','${M.k}')"><b>${M.ic} ${M.n}</b><span>${left===M.k?"✓ šodien atstāts":M.d}</span></button>`).join("")}</div></div>
  <div class="panel"><button class="vmark wide ${myAdHere?"on":""}" ${myAdHere||adBusy||!S.my?"disabled":""} onclick="placeAd('${p.id}')"><b>🚘 Novietot reklāmas auto · ${eur(AD_COST)}</b>
    <span>${myAdHere?`✓ tavs auto šeit stāv${S.myAd&&S.myAd.id===p.id&&S.myAd.until>t?` vēl ${fmt(S.myAd.until-t)}`:""}`:!S.my?"vajag savu auto (🚗 Mans auto)":adBusy?`tavs auto jau stāv pie ${esc(S.myAd.nm)}`:`Tavs auto ar zīmi „Lētāk pie manis →” pie ${esc(p.nm)} plača uz 3 h. Tev zvani +10%.`}</span></button></div>
  <div class="row" style="gap:8px;margin-bottom:8px"><button class="btn pri" style="flex:2" onclick="setTab('home')">Uz savu placi</button>${p.kind==="pl"?`<button class="btn" style="flex:1" onclick="shareLot('${p.id}')">🔗 Dalīties</button>`:""}<button class="btn" style="flex:1" onclick="openPlayer('${p.id}')">Profils</button></div>
  ${p.kind==="pl"?`<div style="margin:0 4px 14px"><a class="vblock" onclick="toggleBlock('${p.id}')">${isBlocked(p.id)?"Atbloķēt šo placi":"Bloķēt šo placi"}</a></div>`:""}`}

/* ===== Čats: viena kopīga istaba visiem online spēlētājiem (kolekcija chat) ===== */
const CHAT={msgs:[],open:false,unread:0,seen:0,unsub:null,last:0,err:false};
try{CHAT.seen=+localStorage.getItem("aplChatSeen")||Date.now()}catch(e){CHAT.seen=Date.now()}
function chatStart(){if(CHAT.unsub||!FB.on||!FB.user)return;
  try{CHAT.unsub=FB.db.collection("chat").orderBy("t","desc").limit(40).onSnapshot(q=>{CHAT.err=false;const arr=[];
    q.forEach(d=>{const x=d.data({serverTimestamps:"estimate"});arr.push({uid:x.uid,nm:clean(String(x.nm||"?")),tx:clean(String(x.tx||"")),t:x.t&&x.t.toMillis?x.t.toMillis():Date.now()})});
    CHAT.msgs=arr.reverse();chatCount();chatPaint(true)},e=>{console.warn("čats",e);CHAT.err=true;chatPaint(true)})}catch(e){CHAT.err=true}
  chatPaint()}
// cik spēlētāju ir online: profils atjaunots pēdējās 3 min (spēle to atjauno ik pēc ≤90 s)
function onlineTxt(){return CHAT.online?`<i class="ondot"></i>${CHAT.online} online`:"visi A-PLACIS spēlētāji"}
function onlineCount(){if(!FB.on||!FB.user)return;const q=FB.db.collection("players").where("t",">",Date.now()-180000);
  const done=n=>{CHAT.online=Math.max(1,n);const el=document.getElementById("chOn");if(el)el.innerHTML=onlineTxt();const f=document.querySelector(".chatfab .on");if(f)f.textContent=CHAT.online};
  (q.count?q.count().get().then(s=>done(s.data().count)):q.limit(300).get().then(s=>done(s.size))).catch(()=>{})}
function chatCount(){if(CHAT.open){chatSeen();CHAT.unread=0}else CHAT.unread=CHAT.msgs.filter(m=>m.t>CHAT.seen&&m.uid!==FB.user.uid&&!isBlocked(m.uid)).length}
function chatSeen(){const t=Math.max(CHAT.seen,...CHAT.msgs.map(m=>m.t));CHAT.seen=t;try{localStorage.setItem("aplChatSeen",t)}catch(e){}}
function chatToggle(v){CHAT.open=v===undefined?!CHAT.open:v;if(CHAT.open){chatSeen();CHAT.unread=0;onlineCount()}snd("click");chatPaint();
  if(CHAT.open&&isWide())setTimeout(()=>{const i=document.getElementById("chIn");if(i)i.focus()},50)}
function chatTime(t){const d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
function chatList(){if(CHAT.err)return`<div class="chempty">Čats vēl nav ieslēgts serverī. Mēģini vēlāk.</div>`;
  if(!CHAT.msgs.length)return`<div class="chempty">Vēl neviens nav neko uzrakstījis. Esi pirmais! 👋</div>`;
  const me=FB.user&&FB.user.uid;
  return CHAT.msgs.filter(m=>!isBlocked(m.uid)).map(m=>`<div class="chm ${m.uid===me?"me":""}"><div class="chmh"><a onclick="openPlayer('${esc(m.uid)}')" style="color:${plCol(m.nm.split(" · ")[0])}">${esc(m.nm)}</a><i>${chatTime(m.t)}</i></div><div class="chtx">${esc(m.tx)}</div></div>`).join("")}
function chatPaint(listOnly){let root=document.getElementById("chat");
  if(!FB.on||!FB.user||!S||!S.player){if(root)root.innerHTML="";return}
  if(!root){root=document.createElement("div");root.id="chat";document.body.appendChild(root)}
  const badge=CHAT.unread?`<span class="dot">${CHAT.unread>9?"9+":CHAT.unread}</span>`:"",onB=CHAT.online?`<span class="on">${CHAT.online}</span>`:"";
  if(listOnly&&CHAT.open&&document.getElementById("chList")){const L=document.getElementById("chList"),near=L.scrollHeight-L.scrollTop-L.clientHeight<80;L.innerHTML=chatList();if(near)L.scrollTop=L.scrollHeight;return}
  if(listOnly&&!CHAT.open){const f=root.querySelector(".chatfab");if(f){f.innerHTML="💬"+badge+onB;return}}
  root.innerHTML=CHAT.open?`<div class="chatbox" role="dialog" aria-label="Čats"><div class="chhead"><b>💬 Čats</b><span id="chOn">${onlineTxt()}</span><button onclick="chatToggle(false)" aria-label="Aizvērt">✕</button></div>
    <div class="chlist" id="chList">${chatList()}</div>
    <form class="chform" onsubmit="chatSend(event)"><input id="chIn" maxlength="200" placeholder="Raksti ziņu…" autocomplete="off" enterkeyhint="send"><button class="btn pri sm" type="submit" aria-label="Sūtīt">➤</button></form></div>`
    :`<button class="chatfab" onclick="chatToggle(true)" title="Čats" aria-label="Atvērt čatu">💬${badge}${onB}</button>`;
  if(CHAT.open){const L=document.getElementById("chList");if(L)L.scrollTop=L.scrollHeight}}
/* Rupjību filtrs: lamuvārdus aizstāj ar zvaigznītēm. Vārdu salīdzina pēc normalizēšanas
   (mazie burti, bez garumzīmēm, 0→o, 1→i, 3→e, 4→a, @→a, $→s, kirilica → latīņu, dubultburti apvienoti). */
const BAD_SUB=["pizd","pimpi","pimpj","dirsa","dirsu","dirst","pidar","pidor","pideras","pederast","pedik","xuj","xuy","huja","huje","hujn","nahuj","nahui","blja","blya","bljad","blyat","ebat","eban","ebal","ebash","ebuch","mudak","mudil","zalup","gandon","shlux","fuck","fuk","shit","bitch","cunt","nigg","fagg","whore","slut","dick","asshol","wank","debil","kretin"];
const BAD_EXACT=new Set(["hui","huj","xui","suka","suki","suds","sudi","sudu","sudains","pist","pisu","pisies","pisties","pisiens","pohui","mauka","maukas","maukam","kuce","kuces","dauns","daunis","dauni","bla"]);
const CYR={"а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"e","ж":"zh","з":"z","и":"i","й":"j","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"c","ч":"ch","ш":"sh","щ":"sh","ы":"y","э":"e","ю":"ju","я":"ja","ъ":"","ь":""};
function badNorm(w){return w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[0134@$]/g,ch=>({"0":"o","1":"i","3":"e","4":"a","@":"a","$":"s"})[ch])
  .replace(/[а-яё]/g,ch=>CYR[ch]??ch).replace(/[^a-z]/g,"").replace(/(.)\1+/g,"$1")}
function isBad(w){const n=badNorm(w);if(n.length<3)return false;if(n==="bla"&&!/bļ|бл/i.test(w))return false;if(BAD_EXACT.has(n))return true;
  // "bla"/"pist" tikai kā atsevišķi vārdi; "bla bla" un "pistole" paliek
  return BAD_SUB.some(s=>n.includes(s))}
function clean(s){return String(s||"").replace(/[^\s.,!?;:()"'«»„“”…]+/g,w=>isBad(w)?w[0]+"*".repeat(Math.max(2,w.length-1)):w)}
function chatSend(ev){ev.preventDefault();const i=document.getElementById("chIn");if(!i||!FB.user)return;
  const tx=clean(i.value.replace(/\s+/g," ").trim().slice(0,200));if(!tx)return;
  if(Date.now()-CHAT.last<3000)return toast("Mazliet lēnāk 🙂","bad");CHAT.last=Date.now();
  const nm=((S.player||"Spēlētājs").slice(0,18)+(S.lotName?" · "+S.lotName.slice(0,18):"")).slice(0,40);
  i.value="";FB.db.collection("chat").add({uid:FB.user.uid,nm,tx,t:firebase.firestore.FieldValue.serverTimestamp()})
    .then(()=>snd("pop")).catch(()=>{i.value=tx;toast("Ziņa neaizgāja. Čats vēl nav ieslēgts vai nav interneta.","bad")})}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&CHAT.open)chatToggle(false)});

/* ---------------- BEZGALĪGS PROGRESS: prasmes, ceļa zīmes, albums, izaicinājumi, VIP, filiāles, konkurenti ---------------- */
const LEG_LVL=40; // pēc šī līmeņa pieredzes vajag arvien vairāk, bet katrs līmenis dod ⭐
// Prasmes bez griestiem: katra nākamā pakāpe dod mazliet mazāk (b × dec^pakāpe), tāpēc punkti vienmēr noder
const PERKS={
  charm:{ic:"🤝",n:"Šarms",d:"Pircēji piedāvā vairāk.",b:.02,dec:.9,s:v=>`+${(v*100).toFixed(1)}% piedāvājumos`},
  eye:{ic:"🦅",n:"Ērgļa acs",d:"Tirgū tev prasa mazāk.",b:.015,dec:.88,s:v=>`−${(v*100).toFixed(1)}% tirgus cenās`},
  will:{ic:"⚡",n:"Dzelzs griba",d:"Vairāk maksimālās enerģijas.",b:5,dec:.95,s:v=>`+${Math.round(v)} ⚡`},
  hands:{ic:"🔧",n:"Zelta rokas",d:"Remonti un mazgāšana ātrāk.",b:.05,dec:.88,s:v=>`${(Math.min(.5,v)*100).toFixed(1)}% ātrāk`},
  fame:{ic:"📣",n:"Slava",d:"Vairāk zvanu par sludinājumiem.",b:.04,dec:.9,s:v=>`+${(v*100).toFixed(1)}% zvanu`},
  smith:{ic:"🔑",n:"Atslēgu kalējs",d:"Vairāk atslēgu katru rītu.",max:5,s:v=>`+${v} 🔑 dienā`},
  acct:{ic:"💼",n:"Grāmatvedis",d:"Mazāks nedēļas nodoklis.",b:.02,dec:.85,s:v=>`−${(v*100).toFixed(1)} proc. punkti`},
  boss:{ic:"🏪",n:"Tīkla vadītājs",d:"Lielāki filiāļu ienākumi.",b:.1,dec:.93,s:v=>`+${Math.round(v*100)}% filiālēm`},
};
const pk=k=>(S&&S.perks&&S.perks[k])||0;
function pv(k){const P=PERKS[k],r=pk(k);return P.b?P.b*(1-Math.pow(P.dec,r))/(1-P.dec):r}
function pvAt(k,r){const P=PERKS[k];return P.b?P.b*(1-Math.pow(P.dec,r))/(1-P.dec):r}
const egPay=c=>(1+pv("charm"))*(c&&S.makeDone&&S.makeDone.includes(c.make)?1.03:1), egAsk=()=>1-pv("eye"), egE=()=>Math.round(pv("will")), egJob=()=>1-Math.min(.5,pv("hands")), egCalls=()=>1+pv("fame");
function taxRate(){return Math.max(.05,Math.min(.35,.1+.03*S.tier)-pv("acct"))}
const legLvl=()=>Math.max(0,S.level-LEG_LVL);
const lpFor=L=>Math.floor(Math.min(L,LEG_LVL)/5)+Math.max(0,L-LEG_LVL); // ⭐ par līmeņiem: ik 5. līmenis, pēc 40. katrs
function perkCost(k){return 1+Math.floor(pk(k)/3)}
function addLp(n,why){S.lp=(S.lp||0)+n;if(!SILENT)toast(`⭐ +${n} prasmju punkt${n>1?"i":"s"}${why?" · "+why:""}`,"good")}
function buyPerk(k){const P=PERKS[k],c=perkCost(k);if(P.max&&pk(k)>=P.max)return;if((S.lp||0)<c){toast(`⭐ Vajag ${c} prasmju punktus`,"bad");return}
  S.lp-=c;S.perks[k]=pk(k)+1;snd("lvl");toast(`${P.ic} ${P.n}: ${pk(k)}. pakāpe!`,"good");log(`Prasme: ${P.n} ${pk(k)}. pakāpe.`,"pos");perksDialog()}
function perksDialog(){const rows=Object.entries(PERKS).map(([k,P])=>{const r=pk(k),full=P.max&&r>=P.max,c=perkCost(k),can=!full&&(S.lp||0)>=c;
    return `<div class="bld"><div class="ic">${P.ic}</div><div class="tx"><div class="nm">${P.n} <span class="tag ${r?"good":""}">${r}. pak.</span></div><div class="sub2">${P.d} Tagad: <b>${r?P.s(pv(k)):"nekas"}</b>${full?"":` → ${P.s(pvAt(k,r+1))}`}</div></div>
    ${full?`<span class="tag good">✓ maks.</span>`:`<button class="btn sm ${can?"pri":""}" ${can?"":"disabled"} onclick="buyPerk('${k}')">⭐ ${c}</button>`}</div>`}).join("");
  dialog(`⭐ Prasmes`,`<div class="sub2" style="margin-bottom:8px">Prasmēm nav griestu. ⭐ punkti nāk no ik 5. līmeņa (pēc ${LEG_LVL}. no katra), ceļa zīmēm, nedēļas izaicinājumiem un ★★★ VIP pasūtījumiem.</div>
    <div class="stat"><span>Tev ir</span><b>⭐ ${S.lp||0}</b></div><div style="max-height:56vh;overflow:auto">${rows}</div>`,[{l:"Aizvērt",c:"pri"}])}

// ===== Ceļa zīmes: bezgalīgas mērķu kāpnes =====
const MILES=[
  {k:"sold",ic:"🤝",n:"Pārdoti auto",t0:5,g:1.8,get:()=>S.stats.sold},
  {k:"profit",ic:"💶",n:"Kopējā peļņa",t0:2000,g:2,get:()=>Math.max(0,S.stats.profit),m:1},
  {k:"repairs",ic:"🔧",n:"Salabotas vainas",t0:10,g:1.8,get:()=>S.stats.repairs},
  {k:"inspects",ic:"🔍",n:"Pārbaudes",t0:20,g:1.8,get:()=>S.stats.inspects},
  {k:"honest",ic:"😇",n:"Godīgi pārdoti",t0:5,g:1.8,get:()=>S.stats.honest},
  {k:"auctions",ic:"🔨",n:"Uzvarētas izsoles",t0:3,g:1.7,get:()=>S.stats.auctions},
  {k:"models",ic:"📗",n:"Dažādi modeļi pārdoti",t0:5,g:1.5,get:()=>Object.keys(S.soldM||{}).length,cap:()=>MODELS.length},
  {k:"trash",ic:"🧹",n:"Savākti atkritumi",t0:25,g:1.8,get:()=>S.stats.trash},
  {k:"vip",ic:"💼",n:"VIP pasūtījumi",t0:3,g:1.7,get:()=>S.stats.vip||0,lvl:15},
  {k:"wch",ic:"🎯",n:"Nedēļas izaicinājumi",t0:2,g:1.6,get:()=>S.stats.wch||0},
];
function niceN(x){const p=Math.pow(10,Math.floor(Math.log10(x))),f=x/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function mileT(M,i){let t=M.t0;for(let j=0;j<i;j++)t=niceN(t*M.g);if(M.cap)t=Math.min(t,M.cap());return t}
function mileStep(M){return (S.miles||{})[M.k]||0}
function mileRw(M,i){return {money:r10((150+40*S.level)*(i+1)),keys:1+Math.floor(i/3),lp:i%2===1?1:0}}
function mileDone(M){const i=mileStep(M);return M.cap&&i>0&&mileT(M,i-1)>=M.cap()}
function mileClaim(k){const M=MILES.find(x=>x.k===k),i=mileStep(M);if(mileDone(M)||M.get()<mileT(M,i))return;const R=mileRw(M,i);
  S.miles[k]=i+1;gain(R.money);addKeys(R.keys,"ceļa zīme");if(R.lp)addLp(R.lp);addXp(15+i*5);snd("lvl");confetti();log(`🎯 Ceļa zīme: ${M.n} ${M.m?eur(mileT(M,i)):mileT(M,i)}.`,"pos");render()}
function milesReady(){return MILES.filter(M=>(!M.lvl||S.level>=M.lvl)&&!mileDone(M)&&M.get()>=mileT(M,mileStep(M))).length}

// ===== Modeļu albums: pārdod katru modeli, pabeidz markas =====
function albumNote(c){S.soldM=S.soldM||{};const key=c.make+"|"+c.model,isNew=!S.soldM[key];S.soldM[key]=(S.soldM[key]||0)+1;
  if(isNew&&!SILENT)setTimeout(()=>toast(`📗 Albumā jauns modelis: ${c.make} ${c.model}!`,"good"),600);
  const all=MODELS.filter(m=>m.make===c.make);if(!S.makeDone.includes(c.make)&&all.every(m=>S.soldM[m.make+"|"+m.model])){S.makeDone.push(c.make);
    const rw=r10(400*all.length*(1+S.level*.08));gain(rw);addLp(1,`${c.make} komplekts`);addKeys(2);log(`📗 Marka pabeigta: ${c.make} (${all.length} modeļi). +${eur(rw)}`,"pos");
    if(!SILENT){toast(`📗 ${c.make} komplekts! Visi ${all.length} modeļi pārdoti. +${eur(rw)}, un ${c.make} auto turpmāk +3% cenā.`,"good");confetti()}}}
function albumDialog(mk){const makes=[...new Set(MODELS.map(m=>m.make))];
  if(mk){const ms=MODELS.filter(m=>m.make===mk);dialog(`📗 ${esc(mk)} · ${ms.filter(m=>S.soldM[m.make+"|"+m.model]).length}/${ms.length}`,`<div style="max-height:56vh;overflow:auto">${ms.map(m=>{const n=S.soldM[m.make+"|"+m.model]||0;
      return `<div class="stat"><span>${n?"✅":m.lvl>S.level+1?"🔒":"⬜"} ${m.model} <span class="sub2">${m.yr[0]}–${m.yr[1]}${m.r?" · "+RARITY[m.r].ic+" "+RARITY[m.r].n:""}${m.lvl>S.level+1?" · no "+(m.lvl-1)+". līm.":""}</span></span><b>${n?n+"×":""}</b></div>`}).join("")}</div>
      <div class="sub2" style="margin-top:8px">Pabeidz visu marku: nauda, ⭐ punkts, 2 🔑 un +3% cenā visiem šīs markas auto uz visiem laikiem.</div>`,[{l:"← Markas",f:()=>setTimeout(()=>albumDialog(),30)},{l:"Aizvērt",c:"pri"}]);return}
  dialog(`📗 Modeļu albums`,`<div class="sub2" style="margin-bottom:8px">Pārdod katru modeli vismaz reizi. Pabeigtas markas: <b>${S.makeDone.length}/${makes.length}</b></div><div style="max-height:58vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px">${makes.map(mk=>{const ms=MODELS.filter(m=>m.make===mk),h=ms.filter(m=>S.soldM[m.make+"|"+m.model]).length,done=S.makeDone.includes(mk);
    return `<button class="btn sm ${done?"ok":""}" style="justify-content:space-between;display:flex" onclick="closeSheet();albumDialog('${esc(mk).replace(/'/g,"\\'")}')"><span>${done?"✅ ":""}${esc(mk)}</span><span class="sub2">${h}/${ms.length}</span></button>`}).join("")}</div>`,[{l:"Aizvērt",c:"pri"}])}

// ===== Nedēļas izaicinājums: katru nedēļu jauns, pielāgojas tavam līmenim =====
const WCH={
  body:{ic:"🚙",t:q=>`Pārdod ${q.need} ${BODYNAME[q.body].toLowerCase()}`,need:L=>2+Math.floor(L/10),ok:(q,c)=>c.body===q.body},
  make:{ic:"🏷️",t:q=>`Pārdod ${q.need} ${q.make} auto`,need:L=>1+Math.floor(L/14),ok:(q,c)=>c.make===q.make},
  clean:{ic:"✨",t:q=>`Pārdod ${q.need} auto ar tīrību ≥95%`,need:L=>3+Math.floor(L/8),ok:(q,c)=>c.clean>=95},
  honest:{ic:"😇",t:q=>`Pārdod ${q.need} auto godīgi (bez slēptām vainām)`,need:L=>3+Math.floor(L/7),ok:(q,c,h)=>!h},
  profit:{ic:"💶",t:q=>`Nopelni ${eur(q.need)} ar auto pārdošanu`,need:L=>niceN(800*Math.pow(L,1.35)),sum:1},
  newm:{ic:"📗",t:q=>`Pārdod ${q.need} modeļus, kurus vēl nekad neesi pārdevis`,need:L=>2+Math.floor(L/15)},
  fast:{ic:"⏱️",t:q=>`Pārdod ${q.need} auto ātrāk nekā 30 min pēc nopirkšanas`,need:L=>2+Math.floor(L/12),ok:(q,c)=>c.arrivedAt&&now()-c.arrivedAt<30*60000},
};
function wchRoll(){const L=S.level,ks=Object.keys(WCH).filter(k=>k!=="newm"||Object.keys(S.soldM||{}).length<MODELS.length-5),k=pick(ks),q={k,wk:S.weekStart,have:0,claimed:false};
  if(k==="body")q.body=pick(["sedan","hatch","wagon","suv","van"]);
  if(k==="make"){const ms=MODELS.filter(m=>m.lvl<=L);q.make=pick(ms).make}
  q.need=WCH[k].need(L);q.rw={money:r10(600+L*220),keys:3,lp:1};S.wch=q}
function wchSell(c,profit,hidden,isNewM){const q=S.wch;if(!q||q.claimed)return;const W=WCH[q.k];
  if(W.sum)q.have+=Math.max(0,profit);else if(q.k==="newm"){if(isNewM)q.have++}else if(W.ok(q,c,hidden&&hidden.length))q.have++;
  if(q.have>=q.need&&!q.note){q.note=1;if(!SILENT)toast(`🎯 Nedēļas izaicinājums izpildīts! Paņem balvu Mērķos.`,"good")}}
function wchClaim(){const q=S.wch;if(!q||q.claimed||q.have<q.need)return;q.claimed=true;S.stats.wch=(S.stats.wch||0)+1;
  gain(q.rw.money);addKeys(q.rw.keys,"nedēļas izaicinājums");addLp(q.rw.lp);addXp(60);confetti();snd("lvl");render()}
function egOnSell(c,profit,hidden){paperAcc().sold.push([c.make+" "+c.model,Math.round(profit)]);const isNewM=!(S.soldM||{})[c.make+"|"+c.model];albumNote(c);wchSell(c,profit,hidden,isNewM)}

// ===== VIP pasūtījumi =====
const VIP_WHO=[["🏦","Baņķieris Ēriks"],["🩺","Ārsts Kalniņš"],["🧐","Kolekcionārs Viesturs"],["🏛️","Ministra palīgs"],["🏁","Rallija pilots Ivo"],["🏒","Hokejists Rihards"],
  ["🍽️","Restorāna īpašniece Dace"],["📸","Kāzu fotogrāfs Kārlis"],["🚕","Taksometru parks “Bulta”"],["🎤","Dziedātāja Laura"],["👨‍🌾","Zemnieku saimniecība “Ozoli”"],["⚖️","Advokāts Bērziņš"]];
const VIP_LVL=15;
let FORCE_M=null;
function vipGen(t){const L=S.level,pool=MODELS.filter(m=>m.lvl<=L&&!m.r);if(!pool.length)return null;
  const r=Math.random(),st=L>=30&&r<.3?3:L>=20&&r<.65?2:1,m=pick(st===3?(pool.filter(m=>m.lvl>=Math.max(1,L-20)).length?pool.filter(m=>m.lvl>=Math.max(1,L-20)):pool):pool);
  const minYear=ri(m.yr[0],Math.round((m.yr[0]+m.yr[1])/2)),age=Math.max(1,2026-minYear);
  const req={minYear,minClean:st===1?80:st===2?88:92,strict:st>1};
  if(st===1){req.body=m.body;req.maxKm=Math.round(clamp(age*19000,150000,420000)/10000)*10000}
  else if(st===2){req.make=m.make;req.maxKm=Math.round(clamp(age*15500,120000,360000)/10000)*10000}
  else{req.make=m.make;req.model=m.model;req.maxKm=Math.round(clamp(age*14000,100000,320000)/10000)*10000}
  const free=VIP_WHO.filter(w=>!S.vip.list.some(o=>o.who===w[1])),[av,who]=pick(free.length?free:VIP_WHO),est=r10((m.base[0]+m.base[1])/2);
  return {id:id(),st,av,who,req,mult:[0,1.25,1.42,1.65][st],keys:st,lp:st===3?1:0,est,exp:t+rnd(15,25)*60000,acc:false,due:0}}
function vipReqText(q){const a=[];if(q.model)a.push(`<b>${q.make} ${q.model}</b>`);else if(q.make)a.push(`jebkurš <b>${q.make}</b>`);else a.push(`<b>${BODYNAME[q.body].toLowerCase()}</b>`);
  a.push(`no ${q.minYear}. g.`);if(q.maxKm)a.push(`līdz ${(q.maxKm/1000).toLocaleString("lv-LV")} tūkst. km`);a.push(`tīrs ≥${q.minClean}%`);a.push(q.strict?"bez nevienas vainas (atbrauks ar savu mehāniķi)":"bez zināmām vainām");return a.join(" · ")}
function vipChecks(o,c){const q=o.req,x=[];
  if(q.model)x.push([`${q.make} ${q.model}`,c.make===q.make&&c.model===q.model]);else if(q.make)x.push([q.make,c.make===q.make]);else x.push([BODYNAME[q.body],c.body===q.body]);
  x.push([`gads ≥ ${q.minYear}`,c.year>=q.minYear]);if(q.maxKm)x.push([`nobraukums ≤ ${(q.maxKm/1000)}k`,c.km<=q.maxKm&&!c.faults.some(f=>f.key==="odo"&&f.known)]);
  x.push([`tīrība ≥ ${q.minClean}%`,c.clean>=q.minClean]);x.push(["zināmās vainas salabotas",!c.faults.some(f=>f.known&&!f.fix)]);
  x.push(["auto plačā, nestrādā",!c.arrive&&!c.job]);return x}
function vipOk(o,c){return vipChecks(o,c).every(z=>z[1])}
function vipAccept(oid){const o=S.vip.list.find(x=>x.id===oid);if(!o||o.acc)return;
  if(S.vip.list.filter(x=>x.acc).length>=2){toast("📋 Vienlaikus var pildīt tikai 2 VIP pasūtījumus.","bad");return}
  o.acc=true;o.due=now()+[0,50,70,90][o.st]*60000;snd("buy");toast(`🤝 Pieņemts! ${o.who} gaida līdz ${fmt(o.due-now())}. Nepaspēsi: sods un slikta atsauksme.`,"good");render()}
function vipDrop(oid){const o=S.vip.list.find(x=>x.id===oid);if(!o)return;
  if(o.acc){const fee=vipFee(o);dialog("❌ Atteikties?",`${o.av} ${esc(o.who)} būs vīlies: sods <b>${eur(fee)}</b> un ★ atsauksme.`,[{l:"Atteikties",c:"warn",f:()=>vipFail(o,true)},{l:"Turpināt meklēt",c:"pri"}]);return}
  S.vip.list=S.vip.list.filter(x=>x.id!==oid);render()}
const vipFee=o=>Math.max(150+S.level*10,r10(o.est*o.mult*.15));
function vipFail(o,quit){const fee=vipFee(o);S.money-=fee;addReview(1,o.who,o.av);S.vip.fail=(S.vip.fail||0)+1;S.vip.list=S.vip.list.filter(x=>x.id!==o.id);
  log(`💼 VIP pasūtījums ${quit?"atteikts":"nokavēts"} (${o.who}): sods ${eur(fee)}.`,"neg");if(!SILENT){toast(`💼 ${o.who}: „Uz tevi nevar paļauties!” Sods −${eur(fee)} un ★`,"bad");snd("bad")}}
function vipPick(oid){const o=S.vip.list.find(x=>x.id===oid);if(!o)return;
  const cars=S.owned.map(c=>[c,vipChecks(o,c)]).sort((a,b)=>b[1].filter(z=>z[1]).length-a[1].filter(z=>z[1]).length);
  const body=cars.length?cars.slice(0,6).map(([c,ch])=>{const ok=ch.every(z=>z[1]);
    return `<div class="panel" style="padding:8px;margin:6px 0"><div class="row between"><b>${c.make} ${c.model} <span class="sub2">${c.year} · ${(c.km/1000).toFixed(0)}k km</span></b>${ok?`<button class="btn sm ok" onclick="vipDeliver('${o.id}','${c.id}')">Nodot ~${eur(r10(value(c,"true")*o.mult))}</button>`:""}</div>
      <div class="sub2">${ch.map(([l,v])=>`<span style="color:${v?"var(--mint)":"var(--bad)"}">${v?"✓":"✗"} ${l}</span>`).join(" · ")}</div></div>`}).join(""):`<div class="sub2">Plačā nav neviena auto. Meklē tirgū!</div>`;
  dialog(`${o.av} ${esc(o.who)}`,`<div class="sub2" style="margin-bottom:6px">${vipReqText(o.req)}</div>${o.req.strict?`<div class="tag bad" style="margin-bottom:6px">⚠ Slēptas vainas mehāniķis atradīs. Pārbaudi visu!</div>`:""}${body}`,[{l:"Aizvērt",c:"pri"}])}
function vipDeliver(oid,cid){const o=S.vip.list.find(x=>x.id===oid),c=S.owned.find(x=>x.id===cid);if(!o||!c||!vipOk(o,c))return;closeSheet();
  const hidden=c.faults.filter(f=>!f.fix&&!f.known);
  if(o.req.strict&&hidden.length){hidden.forEach(f=>f.known=true);addReview(2,o.who,o.av);S.vip.rej=(S.vip.rej||0)+1;snd("bad");
    dialog("🔧 Mehāniķis atrada vainu!",`${o.av} ${esc(o.who)} mehāniķis atrada: <b>${hidden.map(f=>F(f.key).name).join(", ")}</b>.<br>Auto netika pieņemts, un ★★ atsauksme jau internetā. Salabo un mēģini vēlreiz, kamēr laiks nav beidzies.`,[{l:"Skaidrs",c:"pri"}]);render();return}
  const amt=r10(value(c,"true")*o.mult);S.vip.list=S.vip.list.filter(x=>x.id!==o.id);S.stats.vip=(S.stats.vip||0)+1;
  sell(c,amt,{name:o.who,av:o.av,type:"VIP"},hidden,false,5);addXp(30*o.st);addKeys(o.keys,"VIP pasūtījums");
  if(o.lp){S.lp=(S.lp||0)+o.lp;toast("⭐ +1 leģendas punkts!","good")}
  log(`💼 VIP pasūtījums izpildīts: ${o.who} paņēma ${c.make} ${c.model} par ${eur(amt)}.`,"pos");confetti();checkAch();render()}

// ===== Baltijas filiāles =====
const BR_CITIES=[["Tallina","🇪🇪"],["Viļņa","🇱🇹"],["Kauņa","🇱🇹"],["Tartu","🇪🇪"],["Liepāja","🇱🇻"],["Klaipēda","🇱🇹"],["Daugavpils","🇱🇻"],["Pērnava","🇪🇪"],
  ["Helsinki","🇫🇮"],["Varšava","🇵🇱"],["Stokholma","🇸🇪"],["Berlīne","🇩🇪"],["Prāga","🇨🇿"],["Vīne","🇦🇹"],["Amsterdama","🇳🇱"],["Parīze","🇫🇷"]];
const BR_TIER=9,BR_MAX=10;
const brCost=n=>Math.round(300000*Math.pow(1.5,n)/1000)*1000;
const brRate=b=>b.base*.04*(1+.6*(b.lvl-1))*(1+.1*pk("boss"))/(DAY_MS/60000); // €/min pie 100% stāvokļa
const brCap=b=>brRate(b)*DAY_MS/60000*2;
const BR_PR={
  boss:{ic:"🧑‍💼",n:"Vadītājs prasa algas pielikumu",pay:.02,payL:"Pielikt algu",alt:"Atteikt (stāvoklis −40)",altF:b=>{b.cond=Math.max(0,b.cond-40)}},
  vid:{ic:"🧾",n:"VID pārbaude: papīri nav kārtībā",pay:.03,payL:"Samaksāt sodu",alt:"Sakārtot pašam (⚡6)",altE:6},
  theft:{ic:"🦹",n:"Naktī no laukuma nozagts auto",pay:.015,payL:"Segt zaudējumus",alt:"Norakstīt (stāvoklis −25)",altF:b=>{b.cond=Math.max(0,b.cond-25)}},
  flood:{ic:"🌊",n:"Lietus applūdināja laukumu",pay:.012,payL:"Izsaukt sūkņus",alt:"Gaidīt (stāvoklis −30)",altF:b=>{b.cond=Math.max(0,b.cond-30)}},
  rival:{ic:"🏪",n:"Konkurenti atvēra placi blakus",pay:.025,payL:"Reklāmas kampaņa",alt:"Ignorēt (stāvoklis −35)",altF:b=>{b.cond=Math.max(0,b.cond-35)}},
};
function brTick(t){let ch=false;for(const b of S.br){const dm=Math.max(0,(t-b.at)/60000);b.at=t;
    if(!b.pr){b.cash=Math.min(brCap(b),b.cash+brRate(b)*dm*(.2+.8*b.cond/100))}
    b.cond=Math.max(0,b.cond-dm*100/48);
    if(!b.pr&&t>=b.prAt){b.pr=pick(Object.keys(BR_PR));b.prAt=t+rnd(25,45)*60000;ch=true;if(!SILENT){const P=BR_PR[b.pr];toast(`${b.f} ${b.c}: ${P.ic} ${P.n}! Filiāle stāv.`,"bad");snd("phone")}}}
  return ch}
function brOpen(){const n=S.br.length;if(n>=BR_CITIES.length||S.tier<BR_TIER)return;const cost=brCost(n);if(S.money<cost){toast("💸 Nepietiek naudas.","bad");return}
  const [c,f]=BR_CITIES[n],t=now();spend(cost);S.br.push({c,f,base:cost,lvl:1,cash:0,at:t,cond:100,pr:null,prAt:t+rnd(20,40)*60000});
  snd("buy");confetti();toast(`${f} Atvērta filiāle: ${c}!`,"good");log(`🏪 Atvērta filiāle ${c} (${eur(cost)}).`,"neg");checkAch();render()}
function brUp(i){const b=S.br[i];if(!b||b.lvl>=BR_MAX)return;const cost=Math.round(b.base*.5*b.lvl);if(S.money<cost){toast("💸 Nepietiek naudas.","bad");return}
  brTick(now());spend(cost);b.lvl++;snd("buy");toast(`${b.f} ${b.c}: ${b.lvl}. līmenis!`,"good");log(`🏪 Filiāle ${b.c} paplašināta uz ${b.lvl}. līm. (${eur(cost)}).`,"neg");checkAch();render()}
function brCollect(i){brTick(now());const list=i===undefined?S.br:[S.br[i]];let s=0;for(const b of list){s+=Math.floor(b.cash);b.cash=0}
  if(s<=0)return;gain(s);S.week.profit+=s;S.stats.profit+=s;S.stats.brInc=(S.stats.brInc||0)+s;addXp(Math.round(s/400));log(`🏪 Ieņēmumi no filiālēm: +${eur(s)}.`,"pos");render()}
function brVisit(i){const b=S.br[i];if(!b)return;const fee=Math.round(b.base*.005);if(S.money<fee){toast("💸 Nepietiek naudas.","bad");return}if(!useE(4))return;
  brTick(now());spend(fee);b.cond=100;addXp(15);toast(`${b.f} ${b.c}: apmeklēji, sapurināji komandu. Stāvoklis 100%!`,"good");render()}
function brSolve(i,alt){const b=S.br[i];if(!b||!b.pr)return;const P=BR_PR[b.pr];brTick(now());
  if(alt){if(P.altE&&!useE(P.altE))return;if(P.altF)P.altF(b)}
  else{const fee=Math.round(b.base*P.pay);if(S.money<fee){toast("💸 Nepietiek naudas.","bad");return}spend(fee)}
  b.pr=null;log(`🏪 ${b.c}: ${P.n} atrisināts.`);render()}

// ===== Konkurenti nopērk izdevīgos auto =====
function snipeTick(t,dt){if(S.level<6||!S.rivals)return false;let ch=false;const lam=(.025+Math.min(.1,S.level*.0025))*(S.spyUntil>t?2:1),p=1-Math.exp(-lam*dt/60000);
  for(const c of S.market.filter(c=>c.hot&&!c.auction&&!c.pm&&S.open!==c.id&&!(c.pat<100))){if(Math.random()<p){
    S.market=S.market.filter(x=>x.id!==c.id);const r=pick(S.rivals);S.stats.sniped=(S.stats.sniped||0)+1;ch=true;
    if(!SILENT){toast(`🏃 ${r.n} tev priekšā nopirka ${c.make} ${c.model} par ${eur(c.ask)}!${S.stats.sniped===1?" Izdevīgie auto ilgi negaida.":""}`,"bad")}}}
  return ch}

// ===== Kopējais takts, migrācija, panelis =====
function egFix(){if(!S.perks)S.perks={};if(S.lp===undefined)S.lp=lpFor(S.level);if(!S.vip)S.vip={list:[],next:now()+60000,fail:0,rej:0};if(!S.br)S.br=[];
  if(!S.miles)S.miles={};if(!S.soldM)S.soldM={};if(!S.makeDone)S.makeDone=[];if(S.mrN===undefined)S.mrN=0}
function egTick(t,dt){let ch=false;egFix();if(gateTick(t))ch=true;
  if(snipeTick(t,dt))ch=true;
  if(!S.wch||S.wch.wk!==S.weekStart){wchRoll();ch=true;if(!SILENT&&S.player)toast(`🎯 Jauns nedēļas izaicinājums: ${WCH[S.wch.k].t(S.wch)}`,"good")}
  const mr=milesReady();if(mr>S.mrN&&!SILENT)toast("🎯 Sasniegta ceļa zīme! Paņem balvu Mērķos.","good");if(mr!==S.mrN){S.mrN=mr;ch=true}
  if(S.level>=VIP_LVL){const L=S.vip.list,b=L.length;
    for(const o of L.filter(o=>o.acc&&o.due<=t))vipFail(o,false);
    S.vip.list=S.vip.list.filter(o=>o.acc||o.exp>t);
    if(t>=S.vip.next){S.vip.next=t+rnd(6,12)*60000;if(S.vip.list.length<3){const o=vipGen(t);if(o){S.vip.list.push(o);ch=true;if(!SILENT)toast(`💼 Jauns VIP pasūtījums: ${o.av} ${o.who} ${"★".repeat(o.st)} · Mērķi →`,"good")}}}
    // pieņemtam pasūtījumam tirgū reizēm parādās atbilstošs auto
    for(const o of S.vip.list.filter(o=>o.acc&&(o.req.make||o.req.model))){if(t<(o.sp||0))continue;o.sp=t+rnd(3,5)*60000;
      if(S.market.length<10+S.tier*2&&Math.random()<.4){const q=o.req,ms=MODELS.filter(m=>m.make===q.make&&(!q.model||m.model===q.model)&&!m.r&&m.lvl<=S.level+1);
        if(ms.length){FORCE_M=pick(ms);const c=genCar(t);FORCE_M=null;S.market.push(c);ch=true;if(!SILENT)toast(`🔎 Tirgū parādījies ${c.make} ${c.model}: varbūt der ${o.who}?`)}}}
    if(S.vip.list.length!==b)ch=true}
  if(S.br.length&&brTick(t,dt))ch=true;
  return ch}
function egUnlocks(L,u){if(L===5)u.push("⭐ Prasmes");if(L===VIP_LVL)u.push("💼 VIP pasūtījumi");if(L===20)u.push("💼 ★★ VIP pasūtījumi");if(L===30)u.push("💼 ★★★ VIP pasūtījumi")}
function egBadge(){return milesReady()+(S.wch&&!S.wch.claimed&&S.wch.have>=S.wch.need?1:0)}
function egPanel(){const t=now();let h="";
  // Nedēļas izaicinājums + prasmes
  const q=S.wch;if(q){const W=WCH[q.k],ok=q.have>=q.need;
    h+=`<div class="two gtwo"><div class="panel"><div class="row between"><h3 style="margin:0">🎯 Nedēļas izaicinājums</h3><span class="sub2">jauns pēc ${cd(S.weekStart+DAY_MS*7)}</span></div>
      <div class="gtask ${q.claimed?"done":""}" style="margin-top:8px"><div class="gt-top"><div class="gt-name">${W.ic} ${W.t(q)}</div>${q.claimed?`<span class="gt-ok">✓ Paņemts</span>`:ok?`<button class="btn ok sm" onclick="wchClaim()">Paņemt</button>`:""}</div>
      <div class="gt-bar"><div class="pb"><i style="width:${Math.min(100,q.have/q.need*100)}%"></i></div><span>${q.k==="profit"?eur(Math.min(q.have,q.need))+"/"+eur(q.need):Math.min(q.have,q.need)+"/"+q.need} · ${eur(q.rw.money)} · 🔑${q.rw.keys} · ⭐${q.rw.lp}</span></div></div>
      <div class="sub2">Katru nedēļu cits uzdevums, un tas aug kopā ar tevi.</div></div>
    <div class="panel"><div class="row between" style="flex-wrap:wrap;gap:6px"><h3 style="margin:0">⭐ Prasmes</h3><button class="btn sm ${(S.lp||0)>=1?"pri":""}" onclick="perksDialog()">Atvērt · ⭐ ${S.lp||0}</button></div>
      <div class="sub2" style="margin-top:6px">Bez griestiem: šarms, slava, enerģija, ātrāki remonti, mazāks nodoklis… Punkti no līmeņiem, ceļa zīmēm, izaicinājumiem un albuma.${S.level>LEG_LVL?` Pēc ${LEG_LVL}. līmeņa katrs līmenis dod ⭐ (nākamajam vajag ${xpNeed(S.level)} pieredzes).`:""}</div>
      <div class="row" style="gap:4px;flex-wrap:wrap;margin-top:6px">${Object.entries(PERKS).filter(([k])=>pk(k)).map(([k,P])=>`<span class="tag good">${P.ic} ${pk(k)}</span>`).join("")}</div></div></div>`}
  // Ceļa zīmes
  const ms=MILES.filter(M=>(!M.lvl||S.level>=M.lvl)&&!mileDone(M)).map(M=>{const i=mileStep(M),tg=mileT(M,i),hv=M.get();return [M,i,tg,hv,hv/tg]}).sort((a,b)=>(b[4]>=1)-(a[4]>=1)||b[4]-a[4]);
  const tot=Object.values(S.miles).reduce((a,b)=>a+b,0),SH=S.milesAll?ms.length:4;
  h+=`<div class="panel"><div class="row between"><h3 style="margin:0">🎯 Ceļa zīmes</h3><span class="sub2">sasniegtas ${tot} · nekad nebeidzas</span></div><div class="sub2" style="margin:4px 0 6px">Katrai zīmei ir nākamā, lielāka. Balvas aug kopā ar tavu līmeni.</div>
    ${ms.slice(0,SH).map(([M,i,tg,hv])=>{const R=mileRw(M,i),ok=hv>=tg;return `<div class="gtask ${ok?"":"wk"}"><div class="gt-top"><div class="gt-name">${M.ic} ${M.n} <span class="sub2">· ${i+1}. zīme</span></div>${ok?`<button class="btn ok sm" onclick="mileClaim('${M.k}')">Paņemt</button>`:`<span class="sub2">${eur(R.money)} · 🔑${R.keys}${R.lp?" · ⭐1":""}</span>`}</div>
      <div class="gt-bar"><div class="pb"><i style="width:${Math.min(100,hv/tg*100)}%"></i></div><span>${M.m?eur(Math.min(hv,tg))+"/"+eur(tg):Math.min(hv,tg)+"/"+tg}</span></div></div>`}).join("")}
    ${ms.length>4?`<button class="btn sm ghost block" onclick="S.milesAll=!S.milesAll;render()">${S.milesAll?"Rādīt mazāk":`Rādīt visas (${ms.length})`}</button>`:""}</div>`;
  // Modeļu albums
  {const n=Object.keys(S.soldM).length,mk=new Set(MODELS.map(m=>m.make)).size;
    h+=`<div class="panel"><div class="row between" style="flex-wrap:wrap;gap:6px"><h3 style="margin:0">📗 Modeļu albums</h3><button class="btn sm" onclick="albumDialog()">Atvērt →</button></div>
    <div class="gt-bar" style="margin-top:8px"><div class="pb"><i style="width:${n/MODELS.length*100}%"></i></div><span>${n}/${MODELS.length} modeļi · ${S.makeDone.length}/${mk} markas</span></div>
    <div class="sub2">Pārdod katru modeli. Pabeigta marka: nauda, ⭐ un +3% cenā šīs markas auto uz visiem laikiem.</div></div>`}
  // VIP
  if(S.level>=VIP_LVL){const L=S.vip.list;
    h+=`<div class="panel"><div class="row between"><h3 style="margin:0">💼 VIP pasūtījumi</h3><span class="sub2">izpildīti ${S.stats.vip||0}${S.vip.fail?` · neizdevās ${S.vip.fail}`:""}</span></div>
    <div class="sub2" style="margin:4px 0 8px">Bagāti klienti meklē konkrētu auto un maksā daudz vairāk. Pieņem, atrodi, sakārto, nodod laikā.</div>
    ${L.length?L.map(o=>`<div class="gtask ${o.acc?"":"wk"}"><div class="gt-top"><div><div class="gt-lbl">${"★".repeat(o.st)} · ${o.acc?`⏳ <b data-t="${o.due}">${fmt(o.due-t)}</b>`:`pazudīs pēc <span data-t="${o.exp}">${fmt(o.exp-t)}</span>`}</div><div class="gt-name">${o.av} ${esc(o.who)}</div></div>
      <div class="row" style="gap:4px">${o.acc?`<button class="btn sm ok" onclick="vipPick('${o.id}')">Nodot auto</button>`:`<button class="btn sm pri" onclick="vipAccept('${o.id}')">Pieņemt</button>`}<button class="btn sm ghost" onclick="vipDrop('${o.id}')">✕</button></div></div>
      <div class="sub2">${vipReqText(o.req)}</div><div class="sub2" style="margin-top:3px">💶 maksā <b>×${o.mult.toFixed(2)}</b> no vērtības (~${eur(o.est*o.mult)}) · 🔑 ${o.keys}${o.lp?" · ⭐ 1":""}${o.acc?"":` · kavējums: sods ${eur(vipFee(o))}`}</div></div>`).join(""):`<div class="sub2">Pašlaik neviena pasūtījuma. Nākamais pēc ~${fmt(S.vip.next-t)}.</div>`}</div>`}
  else h+=`<div class="panel"><h3 style="margin:0">💼 VIP pasūtījumi</h3><div class="sub2" style="margin-top:4px">🔒 No ${VIP_LVL}. līmeņa: bagāti klienti pasūtīs konkrētus auto un maksās daudz vairāk.</div></div>`;
  // Filiāles
  if(S.tier>=BR_TIER||S.level>=25){const lock=S.tier<BR_TIER,n=S.br.length,tot=S.br.reduce((a,b)=>a+b.cash,0);
    h+=`<div class="panel"><div class="row between" style="flex-wrap:wrap;gap:6px"><h3 style="margin:0">🏪 Filiāles: Baltija un Eiropa <span class="sub2">${n}/${BR_CITIES.length}</span></h3>${tot>=1?`<button class="btn sm ok" onclick="brCollect()">Savākt visu ${eur(tot)}</button>`:""}</div>
    <div class="sub2" style="margin:4px 0 8px">${lock?`Atveras posmā „${TIERS[BR_TIER].name}”.`:`Filiāles pelna pašas, bet stāvoklis krīt: apmeklē tās. Problēmas aptur ienākumus, kamēr tās neatrisini. Ieņēmumi krājas līdz 2 dienām. Paplašināt var līdz ${BR_MAX}. līmenim.`}</div>
    ${S.br.map((b,i)=>{const P=b.pr&&BR_PR[b.pr],up=Math.round(b.base*.5*b.lvl),col=b.cond>60?"var(--mint)":b.cond>30?"var(--acc2)":"var(--bad)";
      return `<div class="gtask"><div class="gt-top"><div><div class="gt-lbl">${b.lvl}. līm. · ${eur(brRate(b)*DAY_MS/60000)}/dienā</div><div class="gt-name">${b.f} ${b.c}</div></div><b style="color:var(--mint)">${eur(b.cash)}</b></div>
      <div class="gt-bar"><div class="pb"><i style="width:${b.cond}%;background:${col}"></i></div><span>stāvoklis ${Math.round(b.cond)}%</span></div>
      ${P?`<div class="tag bad" style="margin:6px 0">${P.ic} ${P.n}</div><div class="row" style="gap:4px;flex-wrap:wrap"><button class="btn sm pri" onclick="brSolve(${i},0)">${P.payL} ${eur(b.base*P.pay)}</button><button class="btn sm" onclick="brSolve(${i},1)">${P.alt}</button></div>`:
      `<div class="row" style="gap:4px;flex-wrap:wrap;margin-top:6px"><button class="btn sm" ${b.cash>=1?"":"disabled"} onclick="brCollect(${i})">Savākt</button><button class="btn sm" onclick="brVisit(${i})">Apmeklēt ⚡4 · ${eur(b.base*.005)}</button>${b.lvl<BR_MAX?`<button class="btn sm" onclick="brUp(${i})">Paplašināt ${eur(up)}</button>`:`<span class="tag good">✓ maks.</span>`}</div>`}</div>`}).join("")}
    ${n<BR_CITIES.length?`<button class="btn block ${!lock&&S.money>=brCost(n)?"pri":""}" ${!lock&&S.money>=brCost(n)?"":"disabled"} onclick="brOpen()" style="margin-top:8px">${BR_CITIES[n][1]} Atvērt filiāli: ${BR_CITIES[n][0]} · ${eur(brCost(n))}</button>`:`<div class="tag good" style="margin-top:8px">👑 Visa Eiropa ir tava!</div>`}</div>`}
  return h}
ACH.push(
  {key:"perk1",ic:"⭐",name:"Pirmā prasme",desc:"Iegādājies prasmi",test:S=>Object.values(S.perks||{}).some(v=>v>0),reward:300},
  {key:"make1",ic:"📗",name:"Markas eksperts",desc:"Pabeidz vienu marku albumā",test:S=>(S.makeDone||[]).length>=1,reward:1000},
  {key:"leg50",ic:"🌟",name:"Dzīva leģenda",desc:"Sasniedz 50. līmeni",test:S=>S.level>=50,reward:20000},
  {key:"vip10",ic:"💼",name:"VIP serviss",desc:"Izpildi 10 VIP pasūtījumus",test:S=>(S.stats.vip||0)>=10,reward:15000},
  {key:"br1",ic:"🏪",name:"Pāri robežai",desc:"Atver pirmo filiāli",test:S=>(S.br||[]).length>=1,reward:10000},
  {key:"brall",ic:"👑",name:"Baltijas karalis",desc:"8 filiāles Baltijā 5. līmenī",test:S=>(S.br||[]).length>=8&&S.br.slice(0,8).every(b=>b.lvl>=5),reward:250000},
  {key:"eu",ic:"🇪🇺",name:"Eiropas impērija",desc:"Visas 16 filiāles 10. līmenī",test:S=>(S.br||[]).length>=16&&S.br.every(b=>b.lvl>=10),reward:5000000});
/* ---------------- VARAVĪKSNE, NOTIKUMI PIE VĀRTIEM, RĪTA AVĪZE ---------------- */
// Varavīksne: kad pēc lietus vai sniega uzspīd saule (S.wx.rb), dienas laikā, pamazām izgaist
function rainbowSvg(t,nf,vb){const w=S.wx;if(!w||w.cur!=="sun"||!(w.rb>t)||nf>.45)return"";
  const left=w.rb-t,age=45*60000-left,op=Math.min(1,age/90000,left/(12*60000))*(1-nf*2)*.55;if(op<=.02)return"";
  const cx=vb[0]+vb[2]*.55,cy=vb[1]+330,R=300,cols=["#ff3b30","#ff9500","#ffd60a","#34c759","#30b0ff","#5856d6","#af52de"];
  return `<defs><linearGradient id="rbF" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="1"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="rbM"><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="url(#rbF)"/></mask><filter id="rbB"><feGaussianBlur stdDeviation="1.6"/></filter></defs>
  <g opacity="${op.toFixed(2)}" mask="url(#rbM)" filter="url(#rbB)" pointer-events="none">${cols.map((c,i)=>{const r=R-i*7;return `<path d="M${cx-r} ${cy} A${r} ${r*.92} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="${c}" stroke-width="7.5"/>`}).join("")}
  <path d="M${cx-R+60} ${cy} A${R-60} ${(R-60)*.92} 0 0 1 ${cx+R-60} ${cy}" fill="none" stroke="#fff" stroke-width="22" opacity=".12"/></g>`}

// ===== Notikumi pie vārtiem: kāds atnāk, tu izlem (vai neizlem) =====
const GATE={
  police:{ic:"🚓",fig:"police",n:"Policija pie vārtiem",tx:"„Labdien, kārtējā pārbaude. Dokumentus, lūdzu.”",ok:()=>S.level>=2&&!S.police,
    opts:[{l:"Parādīt dokumentus · ⚡1",e:1,f:()=>{const bad=S.owned.filter(c=>c.listed&&!c.honest);
        if(bad.length&&Math.random()<.55){const fine=r10(120+S.tier*160);S.money-=fine;addHeat(8,"neprecīzi sludinājumi");gateSay(`🚓 „Sludinājumā par ${bad[0].make} ${bad[0].model} nav minētas vainas.” Sods ${eur(fine)}.`,"bad")}
        else{S.heat=Math.max(0,S.heat-10);S.rep=Math.min(100,(S.rep??50)+2);gateSay("🚓 „Viss kārtībā, veiksmīgu dienu!” Aizdomas −10.","good")}}},
      {l:"Neatvērt vārtus",f:()=>{addHeat(12,"neatvēri policijai");gateSay("🚓 Policisti kaut ko pierakstīja un aizbrauca. Aizdomas +12.","bad")}}],
    ign:()=>addHeat(12,"neatvēri policijai")},
  box:{ic:"📦",fig:"box",n:"Kaste pie vārtiem",tx:"Kāds naktī atstājis kasti ar vecām detaļām. Varbūt kaut kas noder?",ok:()=>true,
    opts:[{l:"Izrakņāt · ⚡1",e:1,f:()=>{const v=r10(ri(20,70)*(1+S.tier*.6));gain(v);S.trash.push(mkTrash());gateSay(`📦 Starp krāmiem atradi ģeneratoru un sadales vārpstu: pārdevi par ${eur(v)}. Kaste palika kā atkritumi.`,"good")}},
      {l:"Aiznest uz konteineru · ⚡1",e:1,f:()=>{S.rep=Math.min(100,(S.rep??50)+1);gateSay("📦 Aiznesi. Kaimiņi redzēja: plācis tīrs.","good")}}],
    ign:()=>{S.trash.push(mkTrash(),mkTrash())}},
  press:{ic:"🎤",fig:"person",n:"Vietējās avīzes žurnāliste",tx:"„Rakstām par mazajiem uzņēmējiem. Pāris vārdi par tavu placi?”",ok:()=>S.level>=3,
    opts:[{l:"Dot interviju · ⚡3",e:3,f:()=>{S.news=Math.max(S.news||0,now())+20*60000;addXp(10);gateSay("🎤 Raksts iznāks šodien: 20 min +10% zvanu.","good")}},
      {l:"Nav laika",f:()=>gateSay("🎤 „Žēl. Uzrakstīsim par konkurentiem.”")}]},
  neighbor:{ic:"🧓",fig:"person",n:"Kaimiņš ar pretenzijām",tx:"„Jūsu pircēji atkal noparkojās uz mana zāliena!”",ok:()=>S.stats.sold>=2,
    opts:[{l:"Atvainoties ar kūku · €25",m:25,f:()=>{S.rep=Math.min(100,(S.rep??50)+3);gateSay("🧓 „Nu labi, labi… Kūka laba.” Reputācija +3.","good")}},
      {l:"Pasūtīt viņu",f:()=>{S.rep=Math.max(0,(S.rep??50)-4);addReview(2,"Kaimiņš Pēteris","🧓");gateSay("🧓 Kaimiņš uzrakstīja ★★ atsauksmi.","bad")}}],
    ign:()=>{S.rep=Math.max(0,(S.rep??50)-2)}},
  scrap:{ic:"🛻",fig:"van",n:"Metāllūžņu vīrs ar busiņu",tx:"„Vecas riepas, dzelži, akumulatori? Ņemu visu, maksāju uzreiz.”",ok:()=>S.trash.length>=2,
    opts:[{l:"Atdot visus krāmus",f:()=>{const n=S.trash.length,v=r10(n*ri(4,9)*(1+S.tier*.3));S.trash=[];gain(v);gateSay(`🛻 Aizveda ${n} krāmus un samaksāja ${eur(v)}. Plācis tīrs!`,"good")}},
      {l:"Nē, paldies",f:()=>{}}]},
  kids:{ic:"🧒",fig:"kid",n:"Bērni ar lāpstām",tx:"„Notīrīsim sniegu visā plačā par piecīti!”",ok:()=>(S.snowC||0)>=20,
    opts:[{l:"Norunāts · €5",m:5,f:()=>{S.snowC=0;gateSay("🧒 Sniegs nolāpstots. Pircēji var piebraukt!","good")}},{l:"Paši tiksim galā",f:()=>{}}]},
  tramp:{ic:"🧔",fig:"person",n:"Vīrs ar mugursomu",tx:"„Vai varu pārnakšņot kādā no tavām mašīnām? Rīt pazudīšu.”",ok:()=>S.owned.some(c=>!c.arrive&&!c.job),
    opts:[{l:"Atļaut",f:()=>{if(Math.random()<.6){S.trash=[];gateSay("🧔 No rīta viņš savāca visus atkritumus un pateicās. Labs cilvēks!","good")}else{const c=pick(S.owned.filter(c=>!c.arrive));if(c)c.clean=Math.max(10,c.clean-25);gateSay(`🧔 ${c?c.make+" "+c.model+" salons tagad smaržo pēc dūmiem. Tīrība −25.":"Viņš aizgāja."}`,"bad")}}},
      {l:"Atteikt",f:()=>gateSay("🧔 Viņš pamāja un aizgāja.")}]},
  tourist:{ic:"🧳",fig:"person",n:"Apmaldījies tūrists",tx:"„Excuse me… Vecrīga? Old town?”",ok:()=>true,
    opts:[{l:"Parādīt ceļu · ⚡1",e:1,f:()=>{const v=ri(5,20);gain(v);S.rep=Math.min(100,(S.rep??50)+1);gateSay(`🧳 „Thank you!” Iedeva ${eur(v)} dzeramnaudā.`,"good")}},{l:"No English",f:()=>{}}]},
  spy:{ic:"🕵️",fig:"person",n:"Konkurenta izlūks",tx:"Kāds ar telefonu fotografē tavas cenu zīmes un raksta piezīmes.",ok:()=>S.level>=6,
    opts:[{l:"Padzīt · ⚡1",e:1,f:()=>gateSay("🕵️ Viņš aizlaidās. Konkurenti paliks neziņā.","good")},
      {l:"Lai fotografē",f:()=>{S.spyUntil=now()+15*60000;gateSay("🕵️ Konkurenti 15 min medīs izdevīgos auto 2× aktīvāk!","bad")}}],
    ign:()=>{S.spyUntil=now()+15*60000}},
  kitten:{ic:"🐈",fig:"cat",n:"Kaķēns pie vārtiem",tx:"Pie vārtiem sēž salijis kaķēns un skatās uz tevi.",ok:()=>!S.catHome,
    opts:[{l:"Paņemt · €15 barībai",m:15,f:()=>{S.catHome=1;S.rep=Math.min(100,(S.rep??50)+3);gateSay("🐈 Tagad placim ir savs kaķis. Pircēji viņu glauda. Reputācija +3.","good")}},{l:"Aiznest uz patversmi",f:()=>gateSay("🐈 Patversmē viņam būs labi.")}]},
};
function gateSay(tx,cls){if(!SILENT)toast(tx,cls||"");log(tx,cls==="bad"?"neg":cls==="good"?"pos":"")}
function gateTick(t){let ch=false;
  if(S.gate&&t>=S.gate.until){const G=GATE[S.gate.k];if(G&&G.ign)G.ign();if(!SILENT&&G)toast(`${G.ic} ${G.n}: nesagaidīja tevi un aizgāja.`,"bad");S.gate=null;ch=true}
  if(!S.gateNext)S.gateNext=t+rnd(3,6)*60000;
  if(!S.gate&&!SILENT&&S.player&&t>=S.gateNext){S.gateNext=t+rnd(6,12)*60000;const ks=Object.keys(GATE).filter(k=>GATE[k].ok()&&k!==S.gateLast);
    if(ks.length){const k=pick(ks);S.gate={k,at:t,until:t+4*60000};S.gateLast=k;ch=true;snd("phone");toast(`${GATE[k].ic} <b>${GATE[k].n}</b> pie vārtiem! Pieskaries placī.`)}}
  return ch}
function gateOpen(){const g=S.gate;if(!g)return;const G=GATE[g.k];
  dialog(`${G.ic} ${G.n}`,`<p>${G.tx}</p><div class="sub2">Gaida vēl <span data-t="${g.until}">${fmt(g.until-now())}</span>${G.ign?" · ja neiziesi, būs sekas":""}</div>`,
    G.opts.map((o,i)=>({l:o.l,c:i===0?"pri":"",f:()=>gateDo(i)})))}
function gateDo(i){const g=S.gate;if(!g)return;const o=GATE[g.k].opts[i];
  if(o.e&&!useE(o.e))return;if(o.m){if(S.money<o.m){toast("💸 Nepietiek naudas.","bad");return}spend(o.m)}
  S.gate=null;o.f();checkAch()}
function gateBar(t){const g=S.gate;if(!g)return"";const G=GATE[g.k];
  return `<button class="ubar" onclick="gateOpen()"><span>${G.ic} Pie vārtiem: ${G.n}</span><b data-t="${g.until}">${fmt(g.until-t)}</b><i data-s="${g.until}" data-e="${g.at}"></i></button>`}
// figūra pie vārtiem ainā (uz ietves plača priekšā)
function gateSvg(t,x,y){const g=S.gate;if(!g)return"";const G=GATE[g.k],[a,b]=P(x,y,0);let s="";
  const man=(dx,dy,col,hat)=>{const[p,q]=P(x+dx,y+dy,0);return `<g transform="translate(${p.toFixed(1)} ${q.toFixed(1)})"><ellipse cx="0" cy="0" rx="7" ry="3" fill="rgba(0,0,0,.3)"/><rect x="-3.6" y="-12" width="3" height="12" rx="1.3" fill="#2a2a38"/><rect x=".6" y="-12" width="3" height="12" rx="1.3" fill="#2a2a38"/><rect x="-5.5" y="-26" width="11" height="15" rx="4" fill="${col}"/><circle cx="0" cy="-31" r="5" fill="#f2c9a0"/>${hat||""}</g>`};
  if(G.fig==="police"){s+=isoCar(POLICE_CAR,x-3.9,y+.73,{police:true,light:true,rev:true});
    s+=man(.2,.1,"#1d2a4a",`<rect x="-5.5" y="-37.5" width="11" height="3.5" rx="1" fill="#1d2a4a"/><rect x="-6.5" y="-34.6" width="13" height="1.6" rx=".8" fill="#111"/>`)}
  else if(G.fig==="van"){s+=box(x-2.8,y+.5,.18,2.4,1.1,1.05,"#c9c3b0")+box(x-2.8,y+.5,.95,.7,1.1,.02,"#6b8aa8")+man(.2,.1,"#5a6b3a",`<path d="M-5 -34 a5 5 0 0 1 10 0z" fill="#333"/>`)}
  else if(G.fig==="box"){const[p,q]=P(x,y+.1,0);s+=`<g transform="translate(${p.toFixed(1)} ${q.toFixed(1)})"><ellipse cx="0" cy="1" rx="10" ry="4" fill="rgba(0,0,0,.3)"/><path d="M-9 -2 L0 -6 L9 -2 L9 -12 L0 -16 L-9 -12Z" fill="#b98a52"/><path d="M-9 -12 L0 -8 L9 -12" stroke="#8a6334" fill="none"/><path d="M0 -8 V -2" stroke="#8a6334"/><circle cx="-3" cy="-16" r="2.5" fill="#555"/><rect x="2" y="-20" width="2" height="7" fill="#777" transform="rotate(20 3 -16)"/></g>`}
  else if(G.fig==="cat"){const[p,q]=P(x,y+.1,0);s+=`<g transform="translate(${p.toFixed(1)} ${q.toFixed(1)})"><ellipse cx="0" cy="1" rx="6" ry="2.4" fill="rgba(0,0,0,.3)"/><ellipse cx="0" cy="-4" rx="5" ry="4.5" fill="#e09a4a"/><circle cx="3" cy="-10" r="3.6" fill="#e09a4a"/><path d="M1 -13 l.8 -3 1.6 2.4z M4.2 -13.4 l1.4 -2.8 .8 3z" fill="#e09a4a"/><path d="M-5 -4 q-5 -2 -4 -8" stroke="#e09a4a" stroke-width="2" fill="none"/><circle cx="2.2" cy="-10.4" r=".7" fill="#222"/><circle cx="4.4" cy="-10.4" r=".7" fill="#222"/></g>`}
  else if(G.fig==="kid"){s+=man(0,.1,"#d14a4a",`<path d="M-5 -34 a5 5 0 0 1 10 0z" fill="#3a6ea5"/>`)+man(.55,.25,"#3aa56e",`<path d="M-5 -34 a5 5 0 0 1 10 0z" fill="#e0b02a"/>`)}
  else s+=man(0,.1,["#7a5fc9","#b86a3d","#3d4a5c","#c94f4f"][g.k.length%4],g.k==="neighbor"?`<path d="M-5.5 -33 a5.5 4 0 0 1 11 0z" fill="#6b6b6b"/>`:g.k==="spy"?`<rect x="-6" y="-37" width="12" height="3" rx="1" fill="#222"/><rect x="-4" y="-40" width="8" height="4" rx="1" fill="#222"/>`:"");
  // izsaukuma zīme virs
  const[ea,eb]=P(x,y,2.4);s+=`<g transform="translate(${ea.toFixed(1)} ${eb.toFixed(1)})"><animateTransform attributeName="transform" type="translate" values="${ea.toFixed(1)} ${eb.toFixed(1)};${ea.toFixed(1)} ${(eb-5).toFixed(1)};${ea.toFixed(1)} ${eb.toFixed(1)}" dur="1.1s" repeatCount="indefinite"/><circle r="10" fill="#ffc83d" stroke="#1a1426" stroke-width="2"/><text y="5" text-anchor="middle" font-size="15" font-weight="900" fill="#1a1426">!</text></g>`;
  return `<g style="cursor:pointer" onclick="gateOpen()">${s}</g>`}

// ===== Rīta avīze =====
const NIGHT=[
  {ok:()=>true,f:()=>{S.trash.push(mkTrash(),mkTrash());return"🦊 Naktī lapsa izraka atkritumu tvertni. No rīta pa placi mētājas papīri."}},
  {ok:()=>true,f:()=>{const v=ri(5,25);S.money+=v;return`🧤 Sargs kooperatīvā atrada tavu pazaudēto cimdu. Iekšā bija ${eur(v)}.`}},
  {ok:()=>season().k==="winter",f:()=>{S.snowC=Math.min(100,(S.snowC||0)+25);return"🚜 Sniega tīrītājs naktī aizbēra tavus vārtus. Sniegs placī +25%."}},
  {ok:()=>S.heat>5,f:()=>{S.heat=Math.max(0,S.heat-5);return"🚓 Patruļa naktī pabrauca garām, viss mierīgi. Aizdomas −5."}},
  {ok:()=>S.owned.length>0,f:()=>{const c=pick(S.owned);c.clean=Math.max(10,c.clean-8);return`🐈 Kaimiņa runcis gulēja uz ${c.make} ${c.model} jumta. Uz pārsega ķepu nospiedumi.`}},
  {ok:()=>true,f:()=>"📞 Pusnaktī zvanīja pircējs no Lietuvas, pajautāja „Ar vai bez rūsas?” un nolika klausuli."},
  {ok:()=>true,f:()=>"✍️ Kāds uz tava ziņojumu dēļa uzrakstīja „LABĀKAIS PLACIS RAJONĀ”. Pircēji smaida."},
  {ok:()=>has("dog"),f:()=>"🐕 Bārbiks naktī trīs reizes rēja uz kaut ko krūmos. No rīta viss vietā."},
  {ok:()=>S.catHome,f:()=>{S.trash=S.trash.slice(1);return"🐈 Plača kaķis naktī noķēra peli. Vadi auto palika neskarti."}},
];
const PAPER_ADS=["Pērku Golf III jebkurā stāvoklī. Zvanīt Jānim.","Mainu Audi 80 pret laivu ar motoru.","Pazudis suns, atsaucas uz vārdu „Turbo”.","Pārdodu ziemas riepas, braukts tikai vienu ziemu (2011).","Garāžā pieejama vieta. Bez pelēm!","Meklēju draugu, kas prot metināt."];
function paperAcc(){if(!S.pAcc)S.pAcc={m0:S.money,calls0:S.stats.calls,d0:S.day,sold:[],night:[]};return S.pAcc}
function paperNight(){const A=paperAcc(),ok=NIGHT.filter(n=>n.ok());if(ok.length&&Math.random()<.8)A.night.push(pick(ok).f());A.night=A.night.slice(-3);
  S.paperNew=1;if(!SILENT)setTimeout(()=>toast("🗞️ Rīta avīze atnākusi! Pieskaries joslai augšā.","good"),1500)}
function paperBar(){return S.paperNew?`<button class="ubar" onclick="paperOpen()"><span>🗞️ Rīta avīze: ${DAYS[(S.day-1)%7]}, ${S.day}. diena</span><b>lasīt →</b></button>`:""}
function paperOpen(away){const A=paperAcc(),t=now(),w=WX[S.wx?.cur]||WX.cloud,dm=S.money-A.m0,calls=S.stats.calls-A.calls0;
  const thefts=S.log.filter(l=>l.d>=A.d0&&/^(🌙|🐭)/.test(l.t)).slice(0,3).map(l=>l.t);
  const night=[...A.night,...thefts],d=new Date(),mon=["janvāris","februāris","marts","aprīlis","maijs","jūnijs","jūlijs","augusts","septembris","oktobris","novembris","decembris"][d.getMonth()];
  const win=season().k==="winter",temp=win?-(2+(S.day*7)%17):4+(S.day*5)%19,ed=evDay(),th=EVAUC[evTheme(ed)];
  const tasks=[];if(S.claims.length)tasks.push(`😡 ${S.claims.length} sūdzības gaida atbildi`);if(S.vip&&S.vip.list.some(o=>o.acc))tasks.push(`💼 ${S.vip.list.filter(o=>o.acc).length} VIP pasūtījumi procesā`);
  if(S.wch&&!S.wch.claimed)tasks.push(`🎯 Nedēļas izaicinājums: ${Math.min(S.wch.have,S.wch.need)}/${S.wch.need}`);if((S.br||[]).some(b=>b.pr))tasks.push(`🏪 Problēmas filiālēs: ${S.br.filter(b=>b.pr).length}`);
  const ready=S.owned.filter(c=>!c.listed&&!c.job&&!c.arrive).length;if(ready)tasks.push(`🚗 ${ready} auto vēl nav sludinājumā`);
  const sec=(h,b)=>`<div class="pp-sec"><div class="pp-h">${h}</div>${b}</div>`;
  const body=`<div class="paper"><div class="pp-mast">Plača Vēstis</div><div class="pp-date">${DAYS[(S.day-1)%7].toUpperCase()}, ${d.getDate()}. ${mon.toUpperCase()} · ${S.day}. DIENA</div>
    ${away?`<p class="pp-lead"><b>Tevis nebija ${fmt(away.ms)}.</b> Zvani: ${away.calls}.${away.sold.length?` Pārdoti paši: ${away.sold.join(", ")}.`:""}</p>`:""}
    <p class="pp-lead"><b>Kopš vakardienas:</b> ${A.sold.length?A.sold.slice(0,4).map(([n,p])=>`${n} (${p>=0?"+":""}${eur(p)})`).join(", ")+(A.sold.length>4?` un vēl ${A.sold.length-4}`:""):"nekas nav pārdots. Pircēji gulēja, tu arī."} Zvani: ${calls}. Kase: <b class="${dm>=0?"pp-pos":"pp-neg"}">${dm>=0?"+":""}${eur(dm)}</b>.</p>
    ${night.length?`<div class="pp-box"><div class="pp-h">🌙 Nakts ziņas</div>${night.map(n=>`<p>${n}</p>`).join("")}</div>`:""}
    ${sec("☁️ Laiks un iela",`<p>${w.ic} ${w.n}, ${temp>0?"+":""}${temp} °C. Garāmgājēji ${pctTxt(footF(t))}.${win&&temp<-12?" Daži kaimiņu auto neiedarbojās, tavi gan.":""}${(S.snowC||0)>=20?` Sniegs placī ${Math.round(S.snowC)}%.`:""}${S.wx?.rb>t&&S.wx?.cur==="sun"?" 🌈 Pēc nokrišņiem varavīksne!":""}</p>`)}
    ${sec("📈 Tirgus",`<p>${BODYNAME[S.pulse.body]} šodien ${S.pulse.mult>1?"dārgāki":"lētāki"}: ${S.pulse.mult>1?"+":"−"}${Math.round(Math.abs(S.pulse.mult-1)*100)}%.</p>`)}
    ${sec("🔨 Izsoļu nams",`<p>${ed===S.day?"<b>Šovakar 21:00</b>":`Pēc ${ed-S.day} d. 21:00`}: ${th.ic} ${th.n}. ${th.d}</p>`)}
    ${tasks.length?sec("📋 Tavā galdā",tasks.map(x=>`<p>${x}</p>`).join("")):""}
    <div class="pp-ad"><b>Sludinājums:</b> ${PAPER_ADS[S.day%PAPER_ADS.length]}</div></div>`;
  dialog("🗞️ Rīta avīze",body,[{l:"Uz darbu!",c:"pri",f:paperClose}])}
function paperClose(){S.paperNew=0;S.pAcc={m0:S.money,calls0:S.stats.calls,d0:S.day,sold:[],night:[]}}
/* ---------------- STARTS ---------------- */
function catchUp(){
  const t=now(),away=t-S.last;
  if(away>15000){
    SILENT=true;AWAY={calls:0,sold:[],money:S.money};
    const end=Math.min(t,S.last+48*3600000);let tt=S.last;
    while(tt<end){tt=Math.min(end,tt+5000);tick(tt)}
    S.last=t;SILENT=false;
    const dm=S.money-AWAY.money,A=AWAY;
    if(away>60000&&S.player)setTimeout(()=>paperOpen({ms:away,calls:A.calls,sold:A.sold}),300);
    AWAY=null;
  }
}
let lastScene=0;
function startLoop(){
  render();lastScene=now();
  setInterval(()=>{
    const t=now(),ch=tick(t);try{oaTick(t)}catch(e){}try{pmPull()}catch(e){}
    if(ch){
      if(S.open&&document.getElementById("priceIn")===document.activeElement){renderHud();}
      else{const o=S.open;render();if(o&&find(o))openCar(o,true)}
      lastScene=t;
    } else {
      renderHud();
      if(t-lastScene>8000&&S.tab==="home"&&S.player){renderScene();lastScene=t}
    }
  },1000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){tick(now());render();if(S.music&&!MUS)musicStart()}else{try{save()}catch(e){}musicStop()}});
  window.addEventListener("pagehide",()=>{try{save()}catch(e){}});
}
function offlineBoot(){if(!load())newGame();else catchUp();document.body.classList.toggle("sidehide",!!(S&&S.sideHide));startLoop()}
// ===== Uzlikt uz telefona (iPhone: Safari → Kopīgot → Pievienot sākuma ekrānam; Android: instalēšanas poga) =====
const INST={ev:null};
function instEnv(){const ua=navigator.userAgent||"";
  const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  const standalone=window.navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
  const inapp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|TikTok|Snapchat|Line\/|WhatsApp/i.test(ua);
  return {ios,android:/Android/i.test(ua),standalone,inapp}}
function instSeen(){try{return +localStorage.getItem("aplInst")||0}catch(e){return 0}}
function instHide(days){try{localStorage.setItem("aplInst",Date.now()+(days||3)*864e5)}catch(e){}const b=document.getElementById("instBar");if(b)b.remove()}
const SHARE_IC=`<svg viewBox="0 0 24 24" width="20" height="20" style="vertical-align:-4px"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" fill="none" stroke="#5ab0ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2" fill="none" stroke="#5ab0ff" stroke-width="2.2" stroke-linecap="round"/></svg>`;
function instGuide(){const E=instEnv();let body;
  if(E.inapp)body=`<p>Tu atvēri saiti no ziņu lietotnes. No šejienes spēli uzlikt nevar.</p><ol class="instol"><li>Spied <b>⋯</b> vai <b>⋮</b> augšā vai apakšā.</li><li>Izvēlies <b>Atvērt pārlūkā</b> (Safari).</li><li>Tad seko norādēm Safari.</li></ol>`;
  else if(E.ios)body=`<ol class="instol"><li>Apakšā (vai augšā) spied <b>Kopīgot</b> ${SHARE_IC}</li><li>Ritini uz leju un izvēlies <b>Pievienot sākuma ekrānam</b> ➕</li><li>Spied <b>Pievienot</b>. A-PLACIS ikona būs uz ekrāna.</li></ol><p class="sub2">Strādā Safari un Chrome uz iPhone/iPad. Konts un progress paliek tie paši.</p>`;
  else if(INST.ev)body=`<p>Spied pogu, un spēle tiks uzlikta kā lietotne.</p>`;
  else body=`<ol class="instol"><li>Pārlūkā spied <b>⋮</b> izvēlni.</li><li>Izvēlies <b>Instalēt lietotni</b> vai <b>Pievienot sākuma ekrānam</b>.</li></ol>`;
  dialog("📲 Uzliec A-PLACIS uz telefona",body+`<div class="instlink"><span>${esc(location.origin+location.pathname)}</span><button class="btn sm" onclick="instCopy()">Kopēt saiti</button></div>`,
    INST.ev&&!E.ios?[{l:"Instalēt",c:"pri",f:instAndroid},{l:"Vēlāk"}]:[{l:"Sapratu",c:"pri"}])}
function instCopy(){const u=location.origin+location.pathname;try{navigator.clipboard.writeText(u).then(()=>toast("🔗 Saite nokopēta"))}catch(e){}}
async function instAndroid(){if(!INST.ev)return;INST.ev.prompt();try{await INST.ev.userChoice}catch(e){}INST.ev=null;instHide(30)}
function instBar(){const E=instEnv();if(E.standalone||!(E.ios||E.android)||Date.now()<instSeen()||document.getElementById("instBar"))return;
  if(E.android&&!INST.ev)return;
  const d=document.createElement("div");d.id="instBar";d.className="instbar";
  d.innerHTML=`<img src="icon-192.png" alt=""><div class="tx"><b>Uzliec A-PLACIS uz ekrāna</b><span>${E.ios?"Spēlē kā lietotni, pa visu ekrānu":"Instalē kā lietotni"}</span></div><button class="btn sm pri" onclick="instGuide()">Kā?</button><button class="x" onclick="instHide(3)" aria-label="Aizvērt">✕</button>`;
  document.body.appendChild(d)}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();INST.ev=e;instBar()});
window.addEventListener("appinstalled",()=>{instHide(365);toast("📲 A-PLACIS uzlikts uz ekrāna!")});
setTimeout(instBar,1500);
(function start(){
  try{document.body.classList.toggle("xmas",xmasOn())}catch(e){}
  const unlockA=()=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume();const b=actx.createBuffer(1,1,22050),s=actx.createBufferSource();s.buffer=b;s.connect(actx.destination);s.start(0)}catch(e){}};
  ["touchend","pointerdown","click"].forEach(ev=>document.addEventListener(ev,unlockA,{once:true,passive:true}));
  if(FB_CONFIG)onlineBoot();else offlineBoot();
  document.addEventListener("pointerdown",()=>{if(S&&S.music&&!MUS)musicStart()},{once:true});
})();
