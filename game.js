import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';
import { PointerLockControls } from 'https://unpkg.com/three@0.161.0/examples/jsm/controls/PointerLockControls.js';

const ui = {
  menu: document.getElementById('menu'), hud: document.getElementById('hud'), bar: document.getElementById('bar'), overlay: document.getElementById('overlay'), overlayTitle: document.getElementById('overlayTitle'), overlayContent: document.getElementById('overlayContent'), hitFlash: document.getElementById('hitFlash'),
  stableSelect: null,
  regionTxt: document.getElementById('regionTxt'), questTxt: document.getElementById('questTxt'), levelTxt: document.getElementById('levelTxt'), powerTxt: document.getElementById('powerTxt'), healthTxt: document.getElementById('healthTxt'), foodTxt: document.getElementById('foodTxt'), ammoTxt: document.getElementById('ammoTxt'), keysTxt: document.getElementById('keysTxt'), scrapTxt: document.getElementById('scrapTxt'), bioTxt: document.getElementById('bioTxt'), railTxt: document.getElementById('railTxt'), questList: document.getElementById('questList'), unlockList: document.getElementById('unlockList'), nearbyTxt: document.getElementById('nearbyTxt'), menuPortals: document.getElementById('menuPortals')
};

const PORTALS = [
  {id:1,name:'Ash Gate',key:'ash_key',region:'Ash Barrens',color:0xff874b,spawn:[420,-240],trains:['Rust Hauler','Cinder Line'],items:['Heat Cells','Signal Shards'],desc:'A furnace desert with shattered cargo rails and glass predators.'},
  {id:2,name:'Tide Gate',key:'tide_key',region:'Drowned Metro',color:0x58d6ff,spawn:[-540,220],trains:['Blue Current','Metro-9'],items:['Flood Maps','Pressure Seals'],desc:'Submerged stations, flooded trains, and electric creatures.'},
  {id:3,name:'Vault Gate',key:'vault_key',region:'Neon Vaults',color:0xb48cff,spawn:[690,540],trains:['Archive Loop','Lumen Freight'],items:['Memory Cores','Vault Keys'],desc:'A bright data-city of dead holograms and hidden archives.'},
  {id:4,name:'Bloom Gate',key:'bloom_key',region:'Toxic Bloom',color:0x50ffb8,spawn:[-780,-620],trains:['Verdant Line','Spore Runner'],items:['Bio Resin','Antidote Pods'],desc:'A mutant green zone where roots and spores swallowed old labs.'},
  {id:5,name:'Frost Gate',key:'frost_key',region:'Cryo Scar',color:0xcde7ff,spawn:[160,930],trains:['White Rail','Cryo Transit'],items:['Cold Relics','Fusion Bearings'],desc:'Frozen reactor plains with pale beasts and ice rail wrecks.'},
  {id:6,name:'Crown Gate',key:'crown_key',region:'Orbital Crown',color:0xffc95a,spawn:[-1050,980],trains:['Halo Conveyor','Crown Lift'],items:['Star Alloy','Core Sigils'],desc:'The hardest sky-fall zone under a broken orbital ring.'}
];

const QUESTS = [
  {id:'q1',name:'Relay Core',text:'Recover the relay core in Earthfall Basin to power Ash Gate.',reward:'ash_key',needLevel:1,needPower:1,at:[90,-60],goal:{scrap:0,bio:0,rail:0},danger:'Starter scan under weak enemy pressure.'},
  {id:'q2',name:'Pump Restart',text:'Repair the drowned transit pump in Ash Barrens and bring back 4 scrap.',reward:'tide_key',needLevel:2,needPower:2,at:[420,-240],goal:{scrap:4,bio:0,rail:0},danger:'First real field mission with hotter enemies.'},
  {id:'q3',name:'Archive Decode',text:'Decode a vault pillar in Drowned Metro after collecting 4 bio matter.',reward:'vault_key',needLevel:3,needPower:2,at:[-540,220],goal:{scrap:0,bio:4,rail:0},danger:'Electric creatures and stronger patrols.'},
  {id:'q4',name:'Bloom Sample',text:'Extract toxin data in Neon Vaults after bringing 5 scrap and 3 bio matter.',reward:'bloom_key',needLevel:4,needPower:3,at:[690,540],goal:{scrap:5,bio:3,rail:0},danger:'Mixed enemy groups and longer fights.'},
  {id:'q5',name:'Cryo Coil',text:'Stabilize the cryo coil in Toxic Bloom with 4 bio matter and 4 rail parts.',reward:'frost_key',needLevel:5,needPower:4,at:[-780,-620],goal:{scrap:0,bio:4,rail:4},danger:'Heavy mutants punish low gear.'},
  {id:'q6',name:'Crown Sigil',text:'Forge the crown sigil in Cryo Scar with 6 rail parts, 5 bio matter, and 6 scrap.',reward:'crown_key',needLevel:6,needPower:5,at:[160,930],goal:{scrap:6,bio:5,rail:6},danger:'Final prep chain before the hardest zone.'}
];

const STABLES = [
  {
    id:'quarterdeck',
    name:'THE QUARTERDECK',
    manager:'Captain',
    record:'4W / 1L',
    dead:0,
    trait:'Naval discipline and methodical violence.',
    stableCreature:'Leviathan',
    creatureName:'Barnacle',
    creatureRank:'Base Form',
    creatureDesc:'A fist-sized crustacean clinging to the banner.',
    creatureSkills:['Hard to Port','Brine Resolve'],
    fighters:[
      {name:'Spindrift',style:'Parry-Riposte',record:'1-0',weapon:'Scimitar',stats:'DF 17'},
      {name:'Purple Joints',style:'Parry-Lunge',record:'1-0',weapon:'Scimitar',stats:'ST 15'},
      {name:'Le Floor',style:'Basher',record:'1-0',weapon:'Maul',stats:'ST 15'},
      {name:'Jess',style:'Slasher',record:'1-0',weapon:'Scimitar',stats:'DF 15 / WL 14'},
      {name:'471kb',style:'Aimed Blow',record:'0-1',weapon:'Shortsword',stats:'DF 18'}
    ]
  },
  {
    id:'silvertongue',
    name:'THE SILVER TONGUE',
    manager:'Olorina',
    record:'5W / 5L',
    dead:0,
    trait:'Words before weapons.',
    stableCreature:'Wyrmspeaker',
    creatureName:'Silver Asp',
    creatureRank:'Base Form',
    creatureDesc:'A small serpent of polished silver coiled around the wrist.',
    creatureSkills:['Venomous Whisper','Silver Scales'],
    fighters:[
      {name:'Ironvow',style:'Parry-Lunge',record:'2-0',weapon:'Scimitar',stats:'DF 16'},
      {name:'Ashenmane',style:'Total Parry',record:'1-1',weapon:'Shortsword',stats:'SZ 17'},
      {name:'Stoneclaw',style:'Wall of Steel',record:'1-1',weapon:'Broadsword',stats:'SZ 18'},
      {name:'Tundraborn',style:'Lunger',record:'1-1',weapon:'Longsword',stats:'SZ 15'},
      {name:'Glacierheart',style:'Striker',record:'0-2',weapon:'Shortsword',stats:'SZ 20'}
    ]
  },
  {
    id:'anchorwatch',
    name:'THE ANCHOR WATCH',
    manager:'Anchor',
    record:'3W / 7L',
    dead:0,
    trait:'Slow pressure and tide-driven defense.',
    stableCreature:'Abyssal',
    creatureName:'Limpet',
    creatureRank:'Base Form',
    creatureDesc:'A bioluminescent sea slug clinging to the wall.',
    creatureSkills:['Pressure','Anchor Down'],
    fighters:[
      {name:'Saltblood',style:'Slasher',record:'1-1',weapon:'Scimitar',stats:'ST 16 / SZ 16'},
      {name:'Stormsurge',style:'Total Parry',record:'1-1',weapon:'Shortsword',stats:'WL 16'},
      {name:'Tideblade',style:'Aimed Blow',record:'1-1',weapon:'Epee',stats:'DF 16'},
      {name:'Deepwater',style:'Parry-Strike',record:'0-2',weapon:'Broadsword',stats:'DF 16'},
      {name:'Riptide',style:'Wall of Steel',record:'0-2',weapon:'Broadsword',stats:'Patient'}
    ]
  },
  {
    id:'overflow',
    name:'OVERFLOW',
    manager:'THX1138',
    record:'5W / 5L',
    dead:0,
    trait:'System overload and buffer break.',
    stableCreature:'Daemon',
    creatureName:'Glitch',
    creatureRank:'Base Form',
    creatureDesc:'A flickering presence of light and error.',
    creatureSkills:['Buffer Overflow','Error State'],
    fighters:[
      {name:'Alleycat',style:'Basher',record:'2-0',weapon:'War Hammer',stats:'Pure berserker'},
      {name:'Shadowstep',style:'Slasher',record:'2-0',weapon:'Broadsword',stats:'Honor 10'},
      {name:'Gutterknife',style:'Parry-Strike',record:'1-1',weapon:'Longsword',stats:'SZ 19'},
      {name:'Coinflip',style:'Striker',record:'0-2',weapon:'Shortsword',stats:'SP 16'},
      {name:'Rooftop',style:'Total Parry',record:'0-2',weapon:'Shortsword',stats:'Flair 10'}
    ]
  },
  {
    id:'oldguard',
    name:'THE OLD GUARD',
    manager:'Old Blood',
    record:'8W / 2L',
    dead:0,
    trait:'Ancient stone and relentless patience.',
    stableCreature:'Sentinel',
    creatureName:'Cairnstone',
    creatureRank:'Base Form',
    creatureDesc:'A small stone figure on the threshold.',
    creatureSkills:['Ancient Ward','Stone Memory'],
    fighters:[
      {name:'Cragborn',style:'Striker',record:'2-0',weapon:'Longsword',stats:'WT 16'},
      {name:'Ironpeak',style:'Wall of Steel',record:'2-0',weapon:'Broadsword',stats:'SZ 7 / DF 18'},
      {name:'Peakbreaker',style:'Parry-Riposte',record:'2-0',weapon:'Scimitar',stats:'SP 15'},
      {name:'Ridgeline',style:'Aimed Blow',record:'1-1',weapon:'Shortsword',stats:'Aggression 9'},
      {name:'Stonefist',style:'Slasher',record:'1-1',weapon:'Scimitar',stats:'WT 15'}
    ]
  },
  {
    id:'bloodpit',
    name:'THE BLOOD PIT MASTERS',
    manager:'The Arenamaster',
    record:'6W / 4L',
    dead:0,
    trait:'Born from the arena itself.',
    stableCreature:'Pit Worm',
    creatureName:'Sandgrub',
    creatureRank:'Base Form',
    creatureDesc:'A pale segmented worm that burrows in the sand.',
    creatureSkills:['Arena Born','Heat Shimmer'],
    fighters:[
      {name:'Dunewalker',style:'Slasher',record:'2-0',weapon:'Scimitar',stats:'SZ 6 / Agg 9'},
      {name:'Miragestalker',style:'Basher',record:'2-0',weapon:'Maul',stats:'Agg 9 / Hon 9'},
      {name:'Dustdevil',style:'Total Parry',record:'1-1',weapon:'Shortsword',stats:'WL 16'},
      {name:'Sandviper',style:'Aimed Blow',record:'1-1',weapon:'Shortsword',stats:'Wall'},
      {name:'Scorchblade',style:'Parry-Riposte',record:'0-2',weapon:'Scimitar',stats:'DF 16'}
    ]
  },
  {
    id:'pressedmen',
    name:'THE PRESSED MEN',
    manager:'The Conscript',
    record:'3W / 7L',
    dead:0,
    trait:'Forced fighters who refuse to die.',
    stableCreature:'Foundling',
    creatureName:'Stray',
    creatureRank:'Base Form',
    creatureDesc:'A mangy dog with one ear and three good legs.',
    creatureSkills:['Conscript's Grit','Underdog'],
    fighters:[
      {name:'Brambleclaw',style:'Striker',record:'1-1',weapon:'Longsword',stats:'Honor 10'},
      {name:'Deeproot',style:'Wall of Steel',record:'1-1',weapon:'Broadsword',stats:'Scrapper'},
      {name:'Mossheart',style:'Lunger',record:'1-1',weapon:'Broadsword',stats:'SP 15'},
      {name:'Thornwild',style:'Basher',record:'0-2',weapon:'Maul',stats:'ST 16 / SZ 16'},
      {name:'Wildhunter',style:'Parry-Riposte',record:'0-2',weapon:'Scimitar',stats:'Flair 10'}
    ]
  }
];

const CREATURES = {
  'Earthfall Basin': [
    {name:'Scrap Rat',shape:'small cube',difficulty:1,health:16,damage:4,drop:{scrap:2,food:1,ammo:1},note:'Easy starter scavenger.'},
    {name:'Glow Beetle',shape:'tiny sphere',difficulty:1,health:10,damage:2,drop:{bio:2,ammo:1},note:'Useful bio-light insect.'},
    {name:'Wreck Boar',shape:'medium capsule',difficulty:2,health:26,damage:7,drop:{food:3,scrap:1},note:'Good early food source.'}
  ],
  'Ash Barrens': [
    {name:'Glass Hound',shape:'long low box',difficulty:2,health:28,damage:9,drop:{scrap:2,rail:1},note:'Fast desert hunter.'},
    {name:'Ash Runner',shape:'lean cylinder',difficulty:2,health:24,damage:8,drop:{food:2,ammo:1},note:'Cook for speed food.'},
    {name:'Cinder Maw',shape:'large cone beast',difficulty:3,health:40,damage:12,drop:{bio:2,rail:2},note:'Early mini-boss creature.'}
  ],
  'Drowned Metro': [
    {name:'Tunnel Eel',shape:'long chain body',difficulty:3,health:30,damage:11,drop:{bio:3,ammo:2},note:'Electric flesh for charge gel.'},
    {name:'Mire Drone',shape:'hovering orb',difficulty:3,health:34,damage:12,drop:{scrap:3},note:'Armored scout machine.'},
    {name:'Flood Tortoise',shape:'wide dome',difficulty:3,health:46,damage:9,drop:{food:4,bio:1},note:'Slow but tanky.'}
  ],
  'Neon Vaults': [
    {name:'Wire Shade',shape:'thin prism',difficulty:4,health:40,damage:14,drop:{bio:2,rail:1,ammo:2},note:'Fast ghost-like predator.'},
    {name:'Pulse Spider',shape:'multi-leg star',difficulty:4,health:38,damage:15,drop:{scrap:2,bio:2},note:'Ambush unit.'},
    {name:'Vault Brute',shape:'huge block frame',difficulty:5,health:62,damage:19,drop:{scrap:5,rail:3},note:'Needs a stronger build.'}
  ],
  'Toxic Bloom': [
    {name:'Root Stag',shape:'tall branching frame',difficulty:4,health:44,damage:15,drop:{food:2,bio:4},note:'Useful alchemical meat.'},
    {name:'Spore Wasp',shape:'small dart',difficulty:3,health:20,damage:10,drop:{bio:3,ammo:1},note:'Weak alone, bad in swarms.'},
    {name:'Bloom Hulk',shape:'massive blob',difficulty:5,health:70,damage:22,drop:{bio:6,food:3},note:'Heavy mutant.'}
  ],
  'Cryo Scar': [
    {name:'Frost Wretch',shape:'thin shard body',difficulty:5,health:54,damage:18,drop:{food:2,rail:2},note:'Cold stalker.'},
    {name:'Snow Drake',shape:'winged wedge',difficulty:5,health:60,damage:19,drop:{bio:3,scrap:2},note:'Fast aerial hunter.'},
    {name:'Ice Colossus',shape:'towering pillar giant',difficulty:6,health:92,damage:26,drop:{rail:5,bio:4},note:'Very dangerous.'}
  ],
  'Orbital Crown': [
    {name:'Ring Seraph',shape:'floating diamond',difficulty:6,health:84,damage:26,drop:{bio:5,rail:4,ammo:2},note:'High-tier energy creature.'},
    {name:'Shard Titan',shape:'giant fractured tower',difficulty:7,health:130,damage:34,drop:{scrap:8,rail:6,bio:5},note:'Late-game monster.'},
    {name:'Star Leech',shape:'spinning disc',difficulty:6,health:70,damage:24,drop:{food:2,bio:6},note:'Excellent for upgrades.'}
  ]
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a10);
scene.fog = new THREE.FogExp2(0x070a10, .002);
const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, .1, 5000);
camera.position.set(0,14,40);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.body.appendChild(renderer.domElement);
const controls = new PointerLockControls(camera, document.body);
scene.add(new THREE.HemisphereLight(0x7faaff,0x281e12,1.08));
const sun = new THREE.DirectionalLight(0xb5d9ff,1.2); sun.position.set(120,180,90); scene.add(sun);


const STABLE_BONUS = {
  quarterdeck: {power: 1, health: 10, ammo: 2, note: 'Parry walls and steady recovery'},
  silvertongue: {power: 1, health: 0, ammo: 3, note: 'Morale pressure and control'},
  anchorwatch: {power: 0, health: 15, ammo: 1, note: 'Slow, durable, tide-worn'},
  overflow: {power: 2, health: -5, ammo: 5, note: 'High-risk burst and glitches'},
  oldguard: {power: 1, health: 12, ammo: 1, note: 'Veteran balance and defense'},
  bloodpit: {power: 2, health: 5, ammo: 2, note: 'Arena aggression and momentum'},
  pressedmen: {power: 0, health: 8, ammo: 2, note: 'Underdog recovery and grit'}
};

const state = {
  started:false, paused:true, overlay:false, region:'Earthfall Basin', level:1, xp:0, power:1, health:100, food:5, ammo:8,
  loot:{scrap:0,bio:0,rail:0}, keys:new Set(), completed:new Set(), currentQuest:0, beacons:[], portals:[], creatures:[], projectiles:[], bosses:[],
  move:{f:false,b:false,l:false,r:false,s:false}, vel:new THREE.Vector3(), dir:new THREE.Vector3(), meleeCooldown:0, shootCooldown:0
};

const groundSize = 2600;
const h = (x,z)=> Math.sin(x*.006)*16 + Math.cos(z*.008)*13 + Math.sin((x+z)*.0035)*22 + Math.cos((x-z)*.002)*10;
const groundY = (x,z)=> h(x,z);
const colorForRegion = r => ({'Earthfall Basin':0x6fd0ff,'Ash Barrens':0xff8b5d,'Drowned Metro':0x55d9ff,'Neon Vaults':0xb78cff,'Toxic Bloom':0x58ffb7,'Cryo Scar':0xd8eeff,'Orbital Crown':0xffd067}[r]) || 0x87a7ff;

function flashScreen(){ ui.hitFlash.classList.add('active'); setTimeout(()=>ui.hitFlash.classList.remove('active'), 90); }
function hitFlash(mesh){ if(!mesh?.material?.emissive) return; const prev = mesh.material.emissive.getHex(); mesh.material.emissive.setHex(0xffffff); setTimeout(()=>mesh.material.emissive.setHex(prev), 90); }

function terrain(){
  const g = new THREE.PlaneGeometry(groundSize,groundSize,220,220), p = g.attributes.position, cols=[];
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getY(i), y=h(x,z); p.setZ(i,y); const s=THREE.MathUtils.clamp((y+24)/80,0,1); cols.push(.16+s*.17,.18+s*.2,.2+s*.16); }
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3)); g.computeVertexNormals(); g.rotateX(-Math.PI/2);
  scene.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.98,metalness:.02})));
  const roadMat = new THREE.MeshStandardMaterial({color:0x232932,roughness:1});
  const a = new THREE.Mesh(new THREE.PlaneGeometry(50,1800), roadMat); a.rotation.x=-Math.PI/2; a.position.set(0,1.6,0); scene.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(42,1550), roadMat); b.rotation.x=-Math.PI/2; b.rotation.z=.32; b.position.set(-600,1.7,250); scene.add(b);
}

function addBox(x,z,w,h2,d,c=0x64707b){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),new THREE.MeshStandardMaterial({color:c,roughness:.86,metalness:.14,emissive:0x081018})); m.position.set(x,groundY(x,z)+h2/2,z); scene.add(m); return m; }
function addCyl(x,z,r,h2,c=0x42505d){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h2,16),new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.22,emissive:0x081018})); m.position.set(x,groundY(x,z)+h2/2,z); scene.add(m); return m; }
function addTrain(x,z,cars,color){ for(let i=0;i<cars;i++) addBox(x+i*18,z,14,8,8,color); addCyl(x-12,z,4,12,0x4e5865); }

function worldProps(){
  for(let i=0;i<24;i++) addBox(-240+i*18,-170+(i%4)*14,12,12+(i%5)*5,12,0x62676e);
  addTrain(-150,70,5,0x83553a); addTrain(260,-190,4,0x4e5c78); addCyl(370,-310,16,42,0x4a4036); addCyl(-420,350,14,36,0x344651);
  const stars = new THREE.BufferGeometry(), count=2000, pos=new Float32Array(count*3);
  for(let i=0;i<count;i++){ pos[i*3]=(Math.random()-.5)*5000; pos[i*3+1]=Math.random()*900+180; pos[i*3+2]=(Math.random()-.5)*5000; }
  stars.setAttribute('position',new THREE.BufferAttribute(pos,3)); scene.add(new THREE.Points(stars,new THREE.PointsMaterial({color:0x8fbfff,size:2})));
}

function regionAt(x,z){ let r='Earthfall Basin', best=Infinity; PORTALS.forEach(p=>{ const d=Math.hypot(x-p.spawn[0], z-p.spawn[1]); if(d<340 && d<best){ best=d; r=p.region; } }); return r; }
function addBeacon(i,x,z,color){ const g=new THREE.Group(); const base=new THREE.Mesh(new THREE.CylinderGeometry(1.5,2.2,18,12),new THREE.MeshStandardMaterial({color:0x465466,roughness:.56,metalness:.36,emissive:0x081018})); const glow=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.2,8,12),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.84})); glow.position.y=8; g.add(base,glow); g.position.set(x,groundY(x,z)+9,z); scene.add(g); state.beacons.push({index:i,group:g,done:false}); }
function portalMesh(data){ const g=new THREE.Group(); const ring=new THREE.Mesh(new THREE.TorusGeometry(12,1.8,18,48),new THREE.MeshStandardMaterial({color:0x98a8b6,roughness:.42,metalness:.6,emissive:0x08111e})); ring.rotation.y=Math.PI/2; const core=new THREE.Mesh(new THREE.CircleGeometry(9.2,40),new THREE.MeshBasicMaterial({color:data.color,transparent:true,opacity:.3})); core.rotation.y=Math.PI/2; const light=new THREE.PointLight(data.color,8,140); g.add(ring,core,light); g.position.set(data.spawn[0],groundY(data.spawn[0],data.spawn[1])+16,data.spawn[1]); scene.add(g); state.portals.push({data,group:g,ring,core,light}); }

function creatureGeometry(shape,size){
  if(shape.includes('sphere')||shape.includes('orb')) return new THREE.SphereGeometry(size,16,16);
  if(shape.includes('cone')) return new THREE.ConeGeometry(size,size*2,16);
  if(shape.includes('capsule')) return new THREE.CapsuleGeometry(size*.6,size*1.2,4,8);
  if(shape.includes('dome')) return new THREE.SphereGeometry(size,16,12,0,Math.PI*2,0,Math.PI/2);
  if(shape.includes('diamond')) return new THREE.OctahedronGeometry(size);
  if(shape.includes('disc')) return new THREE.CylinderGeometry(size,size,size*.35,20);
  if(shape.includes('star')) return new THREE.TetrahedronGeometry(size);
  if(shape.includes('pillar')||shape.includes('tower')) return new THREE.BoxGeometry(size*.9,size*2.8,size*.9);
  if(shape.includes('cylinder')||shape.includes('chain')) return new THREE.CylinderGeometry(size*.55,size*.75,size*2,14);
  if(shape.includes('prism')||shape.includes('wedge')) return new THREE.ConeGeometry(size,size*1.6,4);
  if(shape.includes('blob')) return new THREE.SphereGeometry(size*1.1,10,10);
  return new THREE.BoxGeometry(size*1.2,size,size*.9);
}
function sizeFromDifficulty(d){ return 1.8 + d*0.8; }

function buildCreatureModel(region, template){
  const size = sizeFromDifficulty(template.difficulty);
  const group = new THREE.Group();
  const body = new THREE.Mesh(creatureGeometry(template.shape,size), new THREE.MeshStandardMaterial({color:colorForRegion(region),roughness:.72,metalness:.12,emissive:0x081018}));
  group.add(body);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(Math.max(.2, size*.16), 10, 10), new THREE.MeshBasicMaterial({color:0xffffff}));
  eye.position.set(0, size*.2, size*.8); group.add(eye);
  if(template.difficulty >= 3){
    const horn = new THREE.Mesh(new THREE.ConeGeometry(size*.22,size*.7,8), new THREE.MeshStandardMaterial({color:0xf5d07a,emissive:0x221100}));
    horn.position.set(0,size*.7,0); group.add(horn);
  }
  if(template.difficulty >= 5){
    const ring = new THREE.Mesh(new THREE.TorusGeometry(size*.9, size*.08, 8, 24), new THREE.MeshBasicMaterial({color:0xffffff}));
    ring.rotation.x = Math.PI/2; group.add(ring);
  }
  return {group, body};
}

function spawnCreature(region,x,z,template){
  const size=sizeFromDifficulty(template.difficulty);
  const built = buildCreatureModel(region, template);
  built.group.position.set(x,groundY(x,z)+size,z);
  scene.add(built.group);
  state.creatures.push({mesh:built.group, body:built.body, region, template, health:template.health, home:new THREE.Vector3(x,groundY(x,z)+size,z), alive:true,t:Math.random()*10, size});
}


function spawnBoss(region,x,z,name,difficulty,color){
  const size = 5 + difficulty;
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(size, 0), new THREE.MeshStandardMaterial({color, roughness:.45, metalness:.45, emissive:0x101820}));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(size*1.15, .35, 10, 32), new THREE.MeshBasicMaterial({color:0xffffff}));
  ring.rotation.x = Math.PI/2;
  const group = new THREE.Group();
  group.add(core, ring);
  group.position.set(x, groundY(x,z)+size, z);
  scene.add(group);
  state.bosses.push({name, region, mesh:group, core, ring, health:120 + difficulty*30, damage:18 + difficulty*4, difficulty, size, home:new THREE.Vector3(x,groundY(x,z)+size,z), t:Math.random()*10, alive:true});
}

function spawnBosses(){
  spawnBoss('Neon Vaults', 790, 650, 'Vault Warden', 5, 0xb48cff);
  spawnBoss('Cryo Scar', 280, 1080, 'Cryo Monarch', 6, 0xcde7ff);
  spawnBoss('Orbital Crown', -1200, 1140, 'Crown Engine', 7, 0xffc95a);
}

function saveDataString(){
  return JSON.stringify({
    level: state.level, xp: state.xp, power: state.power, health: state.health, food: state.food, ammo: state.ammo,
    loot: state.loot, keys:[...state.keys], completed:[...state.completed], currentQuest: state.currentQuest,
    bossState: state.bosses.map(b => ({name:b.name, alive:b.alive, health:b.health}))
  }, null, 2);
}

function exportSave(){
  const blob = new Blob([saveDataString()], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '4055-save.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function importSave(file){
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      state.level = data.level ?? 1;
      state.xp = data.xp ?? 0;
      state.power = data.power ?? 1;
      state.health = data.health ?? 100;
      state.food = data.food ?? 5;
      state.ammo = data.ammo ?? 8;
      state.loot = data.loot ?? {scrap:0,bio:0,rail:0};
      state.keys = new Set(data.keys ?? []);
      state.completed = new Set(data.completed ?? []);
      state.currentQuest = data.currentQuest ?? 0;
      (data.bossState ?? []).forEach(saved => {
        const boss = state.bosses.find(b => b.name === saved.name);
        if(!boss) return;
        boss.alive = saved.alive;
        boss.health = saved.health;
        boss.mesh.visible = saved.alive;
      });
      state.beacons.forEach((b, i) => b.done = i < state.currentQuest);
      refreshPortals();
      renderUI();
      openOverlay('Save Loaded', '<div class="box"><p class="copy">Imported save data successfully.</p></div>');
    } catch {
      openOverlay('Load Error', '<div class="box"><p class="copy">That file could not be read as a 4055 save.</p></div>');
    }
  };
  reader.readAsText(file);
}

function saveHtml(){
  return `<div class="grid">
    <div class="box"><div class="title">Export Save</div><p class="copy">Download your progress as a JSON file.</p><button id="exportSaveBtn">Export Save</button></div>
    <div class="box"><div class="title">Import Save</div><p class="copy">Load a JSON save file back into the game.</p><input id="importSaveInput" type="file" accept="application/json" /></div>
  </div>`;
}

function spawnCreatures(){
  const spots={
    'Earthfall Basin': [[60,80],[-60,-120],[140,20]], 'Ash Barrens': [[430,-200],[510,-260],[360,-330]], 'Drowned Metro':[[-540,250],[-620,180],[-460,300]],
    'Neon Vaults': [[670,520],[740,600],[610,590]], 'Toxic Bloom':[[-780,-590],[-700,-680],[-860,-640]], 'Cryo Scar':[[180,940],[90,1020],[250,870]], 'Orbital Crown':[[-1070,1000],[-980,920],[-1160,1080]]
  };
  Object.entries(CREATURES).forEach(([region,list])=> list.forEach((c,i)=>{ const [x,z]=spots[region][i]; spawnCreature(region,x,z,c); }));
}


function unlocked(p){ return state.keys.has(p.key); }
function questNow(){ return QUESTS[state.currentQuest] || null; }
function gainXP(amount){ state.xp += amount; const need = state.level * 28; if(state.xp >= need){ state.xp -= need; state.level++; state.power++; state.health = Math.min(100 + (state.level-1)*10, state.health + 18); state.ammo += 2; } }

function hasQuestResources(q){ return state.loot.scrap >= q.goal.scrap && state.loot.bio >= q.goal.bio && state.loot.rail >= q.goal.rail; }
function spendQuestResources(q){ state.loot.scrap -= q.goal.scrap; state.loot.bio -= q.goal.bio; state.loot.rail -= q.goal.rail; }

function completeQuest(){
  const q=questNow(); if(!q || state.level < q.needLevel || state.power < q.needPower || !hasQuestResources(q)) return;
  spendQuestResources(q); state.completed.add(q.id); state.keys.add(q.reward); state.currentQuest++; gainXP(20); state.loot.scrap += 2; state.loot.rail += 1; refreshPortals(); renderUI();
  const p=PORTALS.find(x=>x.key===q.reward);
  openOverlay('Portal Unlocked', `<div class="box"><div class="title">${p.name} // ${p.region}</div><p class="copy">${p.desc}</p><p class="copy">Trains: ${p.trains.join(', ')}</p><p class="copy">Items: ${p.items.join(', ')}</p><p class="copy">Quest curve: ${q.danger}</p></div>`);
}

function harvestDrop(drop){ state.loot.scrap += drop.scrap || 0; state.loot.bio += drop.bio || 0; state.loot.rail += drop.rail || 0; state.food += drop.food || 0; state.ammo += drop.ammo || 0; gainXP(8); }

function damagePlayer(amount){ state.health -= amount; flashScreen(); }

function nearestCreature(max=26){ let best=null,d=max; state.creatures.forEach(c=>{ if(!c.alive) return; const x=c.mesh.position.distanceTo(camera.position); if(x<d){ d=x; best=c; } }); return best; }

function attackNearest(){
  if(state.meleeCooldown > 0) return;
  state.meleeCooldown = .45;
  const boss = state.bosses.find(b => b.alive && b.mesh.position.distanceTo(camera.position) < 20);
  if(boss){
    if(boss.difficulty > state.power + 1){ damagePlayer(boss.damage); return; }
    boss.health -= 12 + state.level * 4;
    hitFlash(boss.core);
    if(boss.health <= 0){ boss.alive = false; boss.mesh.visible = false; gainXP(30); state.loot.rail += 4; state.loot.bio += 3; }
    else damagePlayer(Math.max(2, boss.damage - state.level));
    return;
  }
  const best = nearestCreature(18);
  if(!best) return;
  if(best.template.difficulty > state.power + 1){ damagePlayer(best.template.damage); return; }
  best.health -= 14 + state.level * 4;
  hitFlash(best.body);
  if(best.health <= 0){ best.alive=false; best.mesh.visible=false; harvestDrop(best.template.drop); playFx('loot'); }
  else damagePlayer(Math.max(1, best.template.damage - state.level));
}

function shootProjectile(){
  if(state.shootCooldown > 0 || state.ammo <= 0) return;
  state.shootCooldown = .28; state.ammo--;
  const geom = new THREE.SphereGeometry(.35, 8, 8);
  const mat = new THREE.MeshBasicMaterial({color:0x58d6ff});
  const mesh = new THREE.Mesh(geom, mat);
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir);
  mesh.position.copy(camera.position).add(dir.clone().multiplyScalar(2));
  scene.add(mesh);
  state.projectiles.push({mesh, dir, life:1.8, damage:16 + state.level * 3}); playFx('shoot');
}

function updateProjectiles(dt){
  state.projectiles = state.projectiles.filter(p => {
    p.life -= dt;
    p.mesh.position.add(p.dir.clone().multiplyScalar(240 * dt));
    let keep = p.life > 0;
    state.creatures.forEach(c => {
      if(!keep || !c.alive) return;
      if(c.mesh.position.distanceTo(p.mesh.position) < c.size + .8){
        c.health -= p.damage;
        hitFlash(c.body);
        if(c.health <= 0){ c.alive = false; c.mesh.visible = false; harvestDrop(c.template.drop); }
        keep = false;
      }
    });
    state.bosses.forEach(b => {
      if(!keep || !b.alive) return;
      if(b.mesh.position.distanceTo(p.mesh.position) < b.size + 1.4){
        b.health -= p.damage;
        hitFlash(b.core);
        if(b.health <= 0){ b.alive = false; b.mesh.visible = false; gainXP(30); state.loot.rail += 4; state.loot.bio += 3; }
        keep = false;
      }
    });
    if(!keep) scene.remove(p.mesh);
    return keep;
  });
}

function interact(){
  const q=questNow();
  const beacon=state.beacons.find(b=>b.index===state.currentQuest && !b.done);
  if(beacon && camera.position.distanceTo(beacon.group.position) < 22){
    if(state.level < q.needLevel || state.power < q.needPower || !hasQuestResources(q)){
      openOverlay('Quest Locked', `<div class="box"><p class="copy">Need level ${q.needLevel}, power ${q.needPower}, scrap ${q.goal.scrap}, bio ${q.goal.bio}, rail ${q.goal.rail}.</p><p class="copy">Current: level ${state.level}, power ${state.power}, scrap ${state.loot.scrap}, bio ${state.loot.bio}, rail ${state.loot.rail}.</p></div>`);
    } else { beacon.done=true; completeQuest(); }
    return;
  }
  for(const p of state.portals){ if(unlocked(p.data) && camera.position.distanceTo(p.group.position)<24){ travel(p.data.id); return; } }
  const best = nearestCreature(16); if(best && best.template.drop.food){ state.health=Math.min(100+state.level*10, state.health+10); state.food += 1; }
}

function travel(id){ const p=PORTALS.find(x=>x.id===id); if(!p || !unlocked(p)) return; camera.position.set(p.spawn[0]+24, groundY(p.spawn[0]+24,p.spawn[1]+8)+12, p.spawn[1]+8); state.region=p.region; renderUI(); closeOverlay(); state.paused=false; controls.lock(); }
function refreshPortals(){ state.portals.forEach(p=>{ const on=unlocked(p.data); p.core.material.opacity=on?.82:.28; p.ring.material.emissive.setHex(on?p.data.color:0x08111e); p.light.intensity=on?20:8; }); }

function renderMenuPortals(){ ui.menuPortals.innerHTML=''; PORTALS.forEach(p=>{ const d=document.createElement('div'); d.className='portal-row'; d.innerHTML=`<div class="title" style="margin:0;color:#e7f1ff">P-${p.id}</div><div><div class="title" style="margin:0 0 4px;color:#e7f1ff">${p.name}</div><div class="muted">${p.region}</div></div><div class="tag ${unlocked(p)?'ok':'danger'}">${unlocked(p)?'Unlocked':'Locked'}</div>`; ui.menuPortals.appendChild(d); }); }

function renderStableMenu(){
  const host = document.querySelector('.box');
  if(!host || document.getElementById('stableCards')) return;
  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = 'Choose Your Stable';
  const wrap = document.createElement('div');
  wrap.id = 'stableCards';
  wrap.className = 'grid';
  wrap.style.marginTop = '12px';
  wrap.innerHTML = STABLES.map((s,i)=>`
    <button class="stable-card" data-stable-index="${i}" style="text-align:left;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(18,28,48,.96),rgba(8,12,20,.98));padding:12px;border-radius:10px;display:grid;gap:6px;">
      <span class="title" style="margin:0;color:#e7f1ff">${s.name}</span>
      <span class="copy">Manager: ${s.manager}</span>
      <span class="copy">Record: ${s.record} // Dead: ${s.dead}</span>
      <span class="copy">Creature: ${s.stableCreature} — ${s.creatureName}</span>
    </button>
  `).join('');
  const preview = document.createElement('div');
  preview.id = 'stablePreview';
  preview.className = 'box';
  host.appendChild(title);
  host.appendChild(wrap);
  host.parentElement.querySelector('.stack').appendChild(preview);
  ui.stableSelect = { value: 0 };
  wrap.addEventListener('click', (e) => {
    const card = e.target.closest('[data-stable-index]');
    if(!card) return;
    ui.stableSelect.value = Number(card.dataset.stableIndex);
    [...wrap.children].forEach(el => el.style.borderColor = 'rgba(255,255,255,.12)');
    card.style.borderColor = 'var(--cyan)';
    updateStablePreview();
  });
  wrap.children[0].style.borderColor = 'var(--cyan)';
  updateStablePreview();
}

function updateStablePreview(){
  const s = STABLES[Number(ui.stableSelect?.value || 0)];
  const preview = document.getElementById('stablePreview');
  if(!preview) return;
  preview.innerHTML = `<div class="title">Stable Overview</div><p class="copy">${s.name} // ${s.manager} // ${s.record}</p><p class="copy">${s.trait}</p><p class="copy">Power Creature: ${s.stableCreature} — ${s.creatureRank}: ${s.creatureName}</p><p class="copy">${s.creatureDesc}</p><p class="copy">Abilities: ${s.creatureSkills.join(' | ')}</p><div class="grid">${s.fighters.map(f=>`<div class="creature-row"><div class="title" style="margin:0;color:#e7f1ff">${f.name}</div><div><div class="muted">${f.style} // ${f.weapon}</div><div class="muted">${f.stats} // ${f.record}</div></div><div class="tag">Ready</div></div>`).join('')}</div>`;
}



function renderUI(){
  state.region = regionAt(camera.position.x,camera.position.z); setTrackByRegion(state.region);
  const q=questNow();
  ui.regionTxt.textContent=state.region; ui.questTxt.textContent=q ? q.text : 'All portals active. Hunt the Crown beasts.'; ui.levelTxt.textContent=state.level; ui.powerTxt.textContent=state.power; ui.healthTxt.textContent=Math.max(0,Math.floor(state.health)); ui.foodTxt.textContent=state.food; ui.ammoTxt.textContent=state.ammo;
  ui.keysTxt.textContent=`${state.keys.size}/6`; ui.scrapTxt.textContent=state.loot.scrap; ui.bioTxt.textContent=state.loot.bio; ui.railTxt.textContent=state.loot.rail;
  ui.questList.innerHTML='';
  QUESTS.forEach((x,i)=>{ const done=state.completed.has(x.id); const row=document.createElement('div'); row.className='quest-row'; row.innerHTML=`<span>${i+1}. ${x.name} <span class="muted">(lvl ${x.needLevel}, pwr ${x.needPower}, s${x.goal.scrap}/b${x.goal.bio}/r${x.goal.rail})</span></span><span class="${done?'ok':i===state.currentQuest?'warn':'violet'}">${done?'DONE':i===state.currentQuest?'ACTIVE':'WAITING'}</span>`; ui.questList.appendChild(row); });
  ui.unlockList.innerHTML = PORTALS.filter(unlocked).map(p=>`<p><span class="ok">${p.name}</span> // ${p.region}</p>`).join('') || '<p>No portals unlocked yet.</p>';
  const near = nearestCreature(); ui.nearbyTxt.innerHTML = near ? `<div class="creature-row"><div class="title" style="margin:0;color:#e7f1ff">${near.template.name}</div><div><div class="muted">${near.template.note}</div><div class="muted">Shape: ${near.template.shape} // Difficulty: ${near.template.difficulty}</div></div><div class="tag ${near.template.difficulty<=state.power?'ok':'danger'}">${near.template.difficulty<=state.power?'Fightable':'Too Strong'}</div></div>` : '<p>Scan clear.</p>';
  renderMenuPortals();
}

function portalsHtml(){ return `<div class="grid">${PORTALS.map(p=>`<button data-id="${p.id}" ${unlocked(p)?'':'disabled'}><strong>P-${p.id}</strong> // ${p.name} // ${p.region}</button><div class="box"><p class="copy">${p.desc}</p><p class="copy">Trains: ${p.trains.join(', ')} | Items: ${p.items.join(', ')}</p></div>`).join('')}</div>`; }
function questsHtml(){ return `<div class="grid">${QUESTS.map(q=>`<div class="box"><div class="title">${q.name}</div><p class="copy">${q.text}</p><p class="copy">Unlock reward: ${q.reward}</p><p class="copy">Requirements: level ${q.needLevel}, power ${q.needPower}, scrap ${q.goal.scrap}, bio ${q.goal.bio}, rail ${q.goal.rail}</p><p class="copy">Difficulty curve: ${q.danger}</p></div>`).join('')}</div>`; }
function creaturesHtml(){ return `<div class="grid">${Object.entries(CREATURES).map(([region,list])=>`<div class="box"><div class="title">${region}</div>${list.map(c=>`<div class="creature-row"><div class="title" style="margin:0;color:#e7f1ff">${c.name}</div><div><div class="muted">${c.note}</div><div class="muted">Shape: ${c.shape} | Difficulty: ${c.difficulty} | Drops: ${Object.entries(c.drop).map(([k,v])=>`${k} ${v}`).join(', ')}</div></div><div class="tag">HP ${c.health}</div></div>`).join('')}</div>`).join('')}<div class="box"><div class="title">Boss Targets</div>${state.bosses.map(b=>`<div class="creature-row"><div class="title" style="margin:0;color:#e7f1ff">${b.name}</div><div><div class="muted">${b.region} boss fight.</div><div class="muted">Difficulty: ${b.difficulty}</div></div><div class="tag">HP ${b.health}</div></div>`).join('')}</div></div>`; }

function openOverlay(title, html){ state.overlay=true; state.paused=true; controls.unlock(); ui.overlayTitle.textContent=title; ui.overlayContent.innerHTML=html; ui.overlay.classList.add('active'); ui.bar.classList.add('active'); }
function closeOverlay(){ state.overlay=false; ui.overlay.classList.remove('active'); if(state.started && ui.menu.classList.contains('hidden')) ui.bar.classList.remove('active'); }
function start(){
  initAudio();
  const idx = Number(ui.stableSelect?.value || 0);
  const s = STABLES[idx];
  const b = STABLE_BONUS[s.id] || {power:0,health:0,ammo:0};
  state.started=true; state.paused=false; state.power = Math.max(1, 1 + b.power); state.health = 100 + b.health; state.ammo = 8 + b.ammo;
  ui.menu.classList.add('hidden'); ui.hud.classList.add('active'); closeOverlay(); controls.lock(); renderUI(); openOverlay('Chosen Stable', `<div class="box"><div class="title">${s.name}</div><p class="copy">Manager: ${s.manager}</p><p class="copy">Bonus: ${b.note}</p><p class="copy">Starting Power: ${state.power} | Health: ${state.health} | Cells: ${state.ammo}</p></div>`); }
function backMenu(){ state.paused=true; ui.menu.classList.remove('hidden'); ui.hud.classList.remove('active'); controls.unlock(); ui.bar.classList.remove('active'); closeOverlay(); }

function setupBindings(){
  document.getElementById('startBtn').onclick=start;
  document.getElementById('questsBtn').onclick=()=>openOverlay('Quest Guide', questsHtml());
  document.getElementById('creaturesBtn').onclick=()=>openOverlay('Creature Log', creaturesHtml());
  const runBtn = document.createElement('button'); runBtn.textContent='Feature Rundown'; document.querySelector('.menu-actions').appendChild(runBtn); runBtn.onclick=()=>openOverlay('4055 Rundown', featureRundownHtml()); const questBtn = document.createElement('button'); questBtn.textContent='Quest Journal'; document.querySelector('.menu-actions').appendChild(questBtn); questBtn.onclick=()=>openOverlay('Quest Journal', questJournalHtml());
  document.getElementById('resumeBtn').onclick=()=>{ closeOverlay(); state.paused=false; controls.lock(); ui.bar.classList.remove('active'); };
  document.getElementById('portalBtn').onclick=()=>openOverlay('Portal Map', portalsHtml());
  document.getElementById('questBtn2').onclick=()=>openOverlay('Quest Guide', questsHtml());
  document.getElementById('logBtn').onclick=()=>openOverlay('Creature Log', creaturesHtml());
  document.getElementById('menuBtn').onclick=backMenu;
  document.getElementById('questBtn2').insertAdjacentHTML('afterend','');
  ui.overlay.addEventListener('click',e=>{ if(e.target===ui.overlay) closeOverlay(); });
  ui.overlayContent.addEventListener('click',e=>{ const b=e.target.closest('[data-id]'); if(!b) return; travel(Number(b.dataset.id)); });
}

function key(e,down){
  if(e.code==='KeyW') state.move.f=down; if(e.code==='KeyS') state.move.b=down; if(e.code==='KeyA') state.move.l=down; if(e.code==='KeyD') state.move.r=down; if(e.code==='ShiftLeft'||e.code==='ShiftRight') state.move.s=down;
  if(down && e.code==='KeyE') interact(); if(down && e.code==='KeyF') attackNearest(); if(down && e.code==='KeyQ') shootProjectile(); if(down && e.code==='KeyP') openOverlay('Portal Map', portalsHtml()); if(down && e.code==='KeyM') backMenu();
  if(down && e.code==='Escape'){ state.paused=true; controls.unlock(); ui.bar.classList.add('active'); }
}
addEventListener('keydown',e=>key(e,true)); addEventListener('keyup',e=>key(e,false));

function playerUpdate(dt){
  if(state.paused || !ui.menu.classList.contains('hidden') || state.overlay) return;
  state.meleeCooldown=Math.max(0,state.meleeCooldown-dt); state.shootCooldown=Math.max(0,state.shootCooldown-dt);
  state.vel.x -= state.vel.x*8*dt; state.vel.z -= state.vel.z*8*dt; state.dir.z=Number(state.move.f)-Number(state.move.b); state.dir.x=Number(state.move.r)-Number(state.move.l); state.dir.normalize();
  const speed=state.move.s?260:170; if(state.move.f||state.move.b) state.vel.z -= state.dir.z*speed*dt; if(state.move.l||state.move.r) state.vel.x -= state.dir.x*speed*dt;
  controls.moveRight(-state.vel.x*dt); controls.moveForward(-state.vel.z*dt);
  camera.position.y += (groundY(camera.position.x,camera.position.z)+12 - camera.position.y) * Math.min(1,dt*10);
  state.health = Math.max(0, state.health - dt*.16);
  if(state.health<=0){ state.health=100; state.food=Math.max(0,state.food-2); camera.position.set(0,14,40); state.region='Earthfall Basin'; }
}

function creaturesUpdate(t,dt){
  state.creatures.forEach((c,i)=>{
    if(!c.alive) return;
    c.t += dt;
    const d=c.mesh.position.distanceTo(camera.position);
    const chase = d < 28 && c.template.difficulty >= 3;
    if(chase){
      const dir = new THREE.Vector3().subVectors(camera.position, c.mesh.position).normalize();
      c.mesh.position.x += dir.x * dt * (8 + c.template.difficulty * 1.4);
      c.mesh.position.z += dir.z * dt * (8 + c.template.difficulty * 1.4);
    } else {
      c.mesh.position.x = c.home.x + Math.sin(c.t*.8 + i) * (6 + c.template.difficulty*2);
      c.mesh.position.z = c.home.z + Math.cos(c.t*.6 + i) * (6 + c.template.difficulty*2);
    }
    c.mesh.position.y = groundY(c.mesh.position.x,c.mesh.position.z) + c.size + Math.sin(t*.002+i)*.8;
    c.mesh.rotation.y += .01;
    if(d<12 && c.template.difficulty>state.power) damagePlayer(dt * c.template.damage * .9); playFx('hit');
  });
}

function bossesUpdate(t,dt){
  state.bosses.forEach((b,i)=>{
    if(!b.alive) return;
    b.t += dt;
    b.mesh.position.x = b.home.x + Math.sin(b.t*.45 + i) * 18;
    b.mesh.position.z = b.home.z + Math.cos(b.t*.4 + i) * 18;
    b.mesh.position.y = groundY(b.mesh.position.x,b.mesh.position.z) + b.size + Math.sin(t*.003+i) * 2;
    b.ring.rotation.z += .02;
    b.ring.rotation.y += .01;
    const d = b.mesh.position.distanceTo(camera.position);
    if(d < 36){
      const dir = new THREE.Vector3().subVectors(camera.position, b.mesh.position).normalize();
      b.mesh.position.x += dir.x * dt * 10;
      b.mesh.position.z += dir.z * dt * 10;
    }
    if(d < 18) damagePlayer(dt * b.damage * .85);
  });
}

function updatePortals(t){ state.portals.forEach((p,i)=>{ p.ring.rotation.z += .004 + i*.0005; p.core.material.opacity = (unlocked(p.data)?.72:.24) + Math.sin(t*.002+i)*.07; }); }
function updateBeacons(t){ state.beacons.forEach((b,i)=>{ b.group.children[1].position.y = 8 + Math.sin(t*.003+i)*1.5; b.group.visible = !b.done; }); }

function setup(){ terrain(); worldProps(); QUESTS.forEach((q,i)=> addBeacon(i,q.at[0],q.at[1],[0xff874b,0x58d6ff,0xb48cff,0x50ffb8,0xcde7ff,0xffc95a][i])); PORTALS.forEach(portalMesh); spawnCreatures(); spawnBosses(); refreshPortals(); renderUI(); renderMenuPortals(); setupBindings(); renderStableMenu(); }

const clock = new THREE.Clock();
function loop(t){ requestAnimationFrame(loop); const dt=Math.min(.05, clock.getDelta()); playerUpdate(dt); creaturesUpdate(t,dt); bossesUpdate(t,dt); combatAIUpdate(dt); updateProjectiles(dt); updatePortals(t); updateBeacons(t); updateMinimap(); renderUI(); renderer.render(scene,camera); }
addEventListener('resize',()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); });
setup(); initAudio(); loop(0);


document.getElementById('portalBtn').insertAdjacentHTML('afterend','<button id="saveBtn">Save</button>');
document.getElementById('saveBtn').onclick=()=>openOverlay('Save / Load', saveHtml());
ui.overlayContent.addEventListener('change', e=>{ if(e.target && e.target.id==='importSaveInput' && e.target.files[0]) importSave(e.target.files[0]); });
ui.overlayContent.addEventListener('click', e=>{ if(e.target && e.target.id==='exportSaveBtn') exportSave(); });

ui.overlayContent.addEventListener('change', e=>{ if(e.target && e.target.id==='importSaveInput' && e.target.files[0]) importSave(e.target.files[0]); });
ui.overlayContent.addEventListener('click', e=>{ if(e.target && e.target.id==='exportSaveBtn') exportSave(); });


function featureRundownHtml(){
  return `<div class="grid">
    <div class="box"><div class="title">Core Loop</div><p class="copy">Explore → fight → loot → level → unlock portal → enter new biome → repeat.</p></div>
    <div class="box"><div class="title">World</div><p class="copy">Large post-apocalyptic Earth 4055 map, six portals, multiple regions, trains, ruins, beacons, bosses, and roaming creatures.</p></div>
    <div class="box"><div class="title">Combat</div><p class="copy">Melee on F, ranged shots on Q, hit-flash feedback, enemy chase logic, stronger bosses, and region difficulty scaling.</p></div>
    <div class="box"><div class="title">Progression</div><p class="copy">Level, power, resources, portal keys, increasingly harder quests, and stable-specific opening bonuses.</p></div>
    <div class="box"><div class="title">Stable System</div><p class="copy">Choose from seven stables, each with its own manager, roster, creature, tone, and starting bonus.</p></div>
    <div class="box"><div class="title">Save System</div><p class="copy">Manual export/import JSON save files instead of browser storage, which is safer for iframe-style environments.</p></div>
  </div>`;
}

function initAudio(){
  const listener = new THREE.AudioListener();
  camera.add(listener);
  const sound = new THREE.Audio(listener);
  const loader = new THREE.AudioLoader();
  const bg = document.createElement('button');
  bg.textContent = 'Toggle Music';
  bg.style.position = 'fixed'; bg.style.left = '12px'; bg.style.bottom = '12px'; bg.style.zIndex = '30';
  document.body.appendChild(bg);
  let on = false;
  bg.onclick = async () => {
    on = !on;
    if(on && !sound.isPlaying){
      try {
        await new Promise((resolve, reject) => loader.load('./music/ambient.mp3', b => { sound.setBuffer(b); sound.setLoop(true); sound.setVolume(0.35); sound.play(); resolve(); }, undefined, reject));
      } catch(e) {
        on = false;
      }
    } else if(!on && sound.isPlaying) {
      sound.stop();
    }
  };
}

function updateMinimap(){
  const mini = document.getElementById('minimap') || document.createElement('canvas');
  if(!mini.id){
    mini.id='minimap';
    mini.width=220; mini.height=220;
    mini.style.cssText='position:fixed;right:12px;top:12px;width:220px;height:220px;border:1px solid rgba(255,255,255,.15);background:rgba(0,0,0,.45);z-index:25;pointer-events:none;';
    document.body.appendChild(mini);
  }
  const ctx = mini.getContext('2d');
  ctx.clearRect(0,0,mini.width,mini.height);
  ctx.fillStyle='rgba(5,8,12,.75)'; ctx.fillRect(0,0,mini.width,mini.height);
  ctx.strokeStyle='rgba(88,214,255,.6)'; ctx.strokeRect(8,8,204,204);
  const scale = 0.06;
  state.portals.forEach(p=>{ ctx.fillStyle = unlocked(p.data)? '#50ffb8' : '#ff6e72'; ctx.beginPath(); ctx.arc(110 + p.group.position.x*scale, 110 + p.group.position.z*scale, 3, 0, Math.PI*2); ctx.fill(); });
  state.creatures.filter(c=>c.alive).slice(0,20).forEach(c=>{ ctx.fillStyle = '#ffc95a'; ctx.fillRect(110 + c.mesh.position.x*scale, 110 + c.mesh.position.z*scale, 2, 2); });
  ctx.fillStyle='#58d6ff'; ctx.beginPath(); ctx.arc(110 + camera.position.x*scale, 110 + camera.position.z*scale, 4, 0, Math.PI*2); ctx.fill();
}

const AUDIO = { music: null, fx: {} };

function initAudio(){
  if(AUDIO.music) return;
  const listener = new THREE.AudioListener();
  camera.add(listener);
  const loader = new THREE.AudioLoader();
  AUDIO.music = new THREE.Audio(listener);
  AUDIO.fx.shoot = new THREE.Audio(listener);
  AUDIO.fx.hit = new THREE.Audio(listener);
  AUDIO.fx.loot = new THREE.Audio(listener);
  AUDIO.fx.portal = new THREE.Audio(listener);
  AUDIO.fx.boss = new THREE.Audio(listener);
  const btn = document.createElement('button');
  btn.textContent = 'Toggle Music';
  btn.style.position='fixed'; btn.style.left='12px'; btn.style.bottom='12px'; btn.style.zIndex='35';
  document.body.appendChild(btn);
  let on = false;
  const load = (audio, file, loop=false, vol=.35) => loader.load(file, buffer => { audio.setBuffer(buffer); audio.setLoop(loop); audio.setVolume(vol); });
  load(AUDIO.music, './music/ambient.mp3', true, .25);
  load(AUDIO.fx.shoot, './sfx/shoot.mp3', false, .5);
  load(AUDIO.fx.hit, './sfx/hit.mp3', false, .5);
  load(AUDIO.fx.loot, './sfx/loot.mp3', false, .4);
  load(AUDIO.fx.portal, './sfx/portal.mp3', false, .45);
  load(AUDIO.fx.boss, './sfx/boss.mp3', false, .55);
  btn.onclick = () => {
    on = !on;
    if(on && AUDIO.music.buffer && !AUDIO.music.isPlaying) AUDIO.music.play();
    if(!on && AUDIO.music.isPlaying) AUDIO.music.stop();
  };
}
function playFx(name){ const a = AUDIO.fx[name]; if(a && a.buffer){ try{ a.stop(); a.play(); }catch(e){} } }

function combatAIUpdate(dt){
  state.creatures.forEach(c => {
    if(!c.alive) return;
    const d = c.mesh.position.distanceTo(camera.position);
    if(d < 26){
      c.ai = c.ai || 'wander';
      if(c.template.difficulty <= state.power) c.ai = d < 10 ? 'attack' : 'chase';
      else c.ai = d < 18 ? 'panic' : 'chase';
      if(c.ai === 'chase'){
        const dir = new THREE.Vector3().subVectors(camera.position, c.mesh.position).normalize();
        c.mesh.position.x += dir.x * dt * (4 + c.template.difficulty);
        c.mesh.position.z += dir.z * dt * (4 + c.template.difficulty);
      }
      if(c.ai === 'attack' && d < 10) damagePlayer(dt * c.template.damage * .75);
    }
  });
  state.bosses.forEach(b => {
    if(!b.alive) return;
    const d = b.mesh.position.distanceTo(camera.position);
    b.phase = b.phase || 1;
    if(b.health < 80 && b.phase === 1){ b.phase = 2; playFx('boss'); bossBanner(b.name + ' - Phase 2'); }
    if(b.health < 35 && b.phase === 2){ b.phase = 3; playFx('boss'); bossBanner(b.name + ' - Final Phase'); }
    if(d < 42){
      const dir = new THREE.Vector3().subVectors(camera.position, b.mesh.position).normalize();
      b.mesh.position.x += dir.x * dt * (5 + b.difficulty * .8);
      b.mesh.position.z += dir.z * dt * (5 + b.difficulty * .8);
      if(b.phase === 2 && Math.random() < .03) damagePlayer(4 * dt * 12);
      if(b.phase === 3 && Math.random() < .02) damagePlayer(6 * dt * 14);
    }
  });
}

function setTrackByRegion(region){
  if(!AUDIO.music || !AUDIO.music.buffer) return;
  if(AUDIO.currentRegion === region) return;
  AUDIO.currentRegion = region;
  const desired = region === 'Orbital Crown' ? './music/crown.mp3' : region === 'Cryo Scar' ? './music/frost.mp3' : region === 'Toxic Bloom' ? './music/bloom.mp3' : region === 'Neon Vaults' ? './music/neon.mp3' : region === 'Drowned Metro' ? './music/tide.mp3' : region === 'Ash Barrens' ? './music/ash.mp3' : './music/ambient.mp3';
  try{ AUDIO.music.stop(); }catch(e){}
  new THREE.AudioLoader().load(desired, buffer => { AUDIO.music.setBuffer(buffer); AUDIO.music.setLoop(true); AUDIO.music.setVolume(.25); if(document.body.contains(AUDIO.music.context.listener?.context?.destination?.parentNode || document.body)) try{ AUDIO.music.play(); }catch(e){} });
}
function bossBanner(name){
  const el = document.getElementById('bossBanner') || document.createElement('div');
  el.id = 'bossBanner';
  el.style.cssText = 'position:fixed;top:48px;left:50%;transform:translateX(-50%);z-index:40;padding:10px 18px;border:1px solid rgba(255,255,255,.2);background:rgba(10,12,18,.9);color:#ffc95a;font:700 1.1rem Orbitron,sans-serif;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 0 18px rgba(255,201,90,.18)';
  el.textContent = name;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(), 1800);
}
function questJournalHtml(){
  return `<div class="grid">${QUESTS.map((q,i)=>`<div class="box"><div class="title">${i+1}. ${q.name}</div><p class="copy">${q.text}</p><p class="copy">Need: level ${q.needLevel}, power ${q.needPower}, scrap ${q.goal.scrap}, bio ${q.goal.bio}, rail ${q.goal.rail}</p></div>`).join('')}</div>`;
}

document.body.insertAdjacentHTML('beforeend','<style>#menu .box,#hud .hud-box,.overlay-card{backdrop-filter:blur(6px)} #bossBanner{border-radius:8px}</style>');
