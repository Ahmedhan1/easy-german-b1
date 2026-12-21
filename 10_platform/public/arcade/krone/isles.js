// Centres, landing sites and the three navigable rune spires (west, north, east).
export const islands=[[-378,0],[378,0],[0,-378],[0,378]];
export const spires=[[-44,0],[0,-44],[44,0]];
export const routes=[[0,1,2],[2,0,1],[1,2,0],[0,2,1]];
export const plotXY=n=>[(n%7-3)*9,(Math.floor(n/7)-3)*9];
export const islandAt=(x,z,r=84)=>islands.findIndex(([a,b])=>Math.hypot(a-x,b-z)<r);
export function shore(x,z){
 const r=Math.hypot(x,z);
 if(r<46)return 4;
 const a=Math.atan2(z,x),limit=65+5*Math.sin(5*a)+3*Math.cos(9*a);
 return Math.max(-4,4-(r-46)*.09+Math.sin(x*.4)*Math.sin(z*.23)*Math.min(3,(r-46)/4)-Math.max(0,r-limit)*1.25);
}
export function restoreIsles(list){
 return islands.map((_,i)=>{
   const v=list?.[i];
   return {stage:Number.isInteger(v?.stage)&&v.stage>=0&&v.stage<=6?v.stage:0,
     tiles:Array.from({length:49},(_,j)=>{
       const n=v?.tiles?.[j];return Number.isInteger(n)&&n>=1&&n<=32?n:0;
     })};
 });
}
export const tileType=v=>v?(v-1)%8+1:0;
export const tileNames=t=>[t("إزالة","Erase","Löschen"),t("منزل","House","Haus"),t("بستان","Garden","Garten"),t("طاحونة","Mill","Mühle"),
 t("برج","Tower","Turm"),t("سوق","Market","Markt"),t("نافورة","Fountain","Brunnen"),t("طريق","Road","Weg"),t("منارة","Beacon","Leuchtturm")];
export const journeys=[
 ["Lande auf der grünen Insel.","اهبط على الجزيرة الخضراء.","Land on the green island."],
 ["Baue zwei Häuser.","ابنِ منزلين.","Build two houses.",1,2],
 ["Lege einen Garten neben einem Haus an.","ازرع بستانًا ملاصقًا لمنزل.","Plant a garden beside a house.",2,1,true],
 ["Flieg zuerst nach Westen, dann nach Norden und zuletzt nach Osten.","حلّق للغرب ثم الشمال ثم الشرق.","Fly west, north, then east."],
 ["Baue eine Mühle neben dem Garten.","ابنِ طاحونة بجوار البستان.","Put a mill beside the garden.",3,2,true],
 ["Verbinde die Mühle und den Markt mit einer Straße.","وصّل الطاحونة بالسوق بطريق.","Connect the mill to a market by road.",3,5],
 ["Lande an der Küste aus Asche.","اهبط على ساحل الرماد.","Land on Ash Coast."],
 ["Errichte zwei Türme.","شيّد برجين.","Raise two towers.",4,2],
 ["Baue einen Leuchtturm neben einem Turm.","ابنِ منارة بجوار برج.","Place a beacon beside a tower.",8,4,true],
 ["Flieg nach Osten, dann nach Westen und schließlich nach Norden.","حلّق للشرق ثم الغرب ثم الشمال.","Fly east, west, then north."],
 ["Baue einen Markt neben einem Haus.","ابنِ سوقًا بجوار منزل.","Build a market beside a house.",5,1,true],
 ["Verbinde den Turm und den Markt mit einer Straße.","وصّل البرج بالسوق بطريق.","Link a tower and the market by road.",4,5],
 ["Lande auf der Kristallinsel.","اهبط على جزيرة البلّور.","Land on Crystal Island."],
 ["Baue drei Brunnen.","ابنِ ثلاث نوافير.","Build three fountains.",6,3],
 ["Baue einen Turm neben einem Brunnen.","ابنِ برجًا بجانب نافورة.","Build a tower next to a fountain.",4,6,true],
 ["Flieg nach Norden, nach Osten und dann nach Westen.","حلّق للشمال ثم الشرق ثم الغرب.","Fly north, east, then west."],
 ["Baue ein Haus neben dem Leuchtturm.","ابنِ منزلًا ملاصقًا للمنارة.","Place a house beside a beacon.",1,8,true],
 ["Verbinde den Brunnen und das Haus mit einer Straße.","وصّل النافورة بالمنزل بطريق.","Connect a fountain and a house by road.",6,1],
 ["Lande auf der Insel der Händler.","اهبط على جزيرة التجّار.","Land on the traders’ island."],
 ["Baue zwei Märkte.","ابنِ سوقين.","Build two markets.",5,2],
 ["Baue einen Brunnen neben einem Markt.","ابنِ نافورة بجانب سوق.","Build a fountain beside a market.",6,5,true],
 ["Flieg nach Westen, nach Osten und zuletzt nach Norden.","حلّق للغرب ثم الشرق ثم الشمال.","Fly west, east, then north."],
 ["Lege einen Garten neben dem Leuchtturm an.","ازرع بستانًا بجوار منارة.","Plant a garden by the beacon.",2,8,true],
 ["Verbinde den Markt und den Leuchtturm mit einer Straße.","وصّل السوق بالمنارة بطريق.","Connect a market to the beacon by road.",5,8]
];
function neighbours(i){
 return [i-7,i+7,...(i%7?[i-1]:[]),...(i%7<6?[i+1]:[])].filter(j=>j>=0&&j<49);
}
export function goal(i,state){
 const {stage,tiles}=state;
 if(![1,2,4,5].includes(stage))return false;
 const types=tiles.map(tileType),[,,,a,b,pair]=journeys[6*i+stage];
 const starts=types.flatMap((v,k)=>v===a?[k]:[]);
 if(stage===1)return starts.length>=b;
 if(pair)return starts.some(k=>neighbours(k).some(j=>types[j]===b));
 // A valid route requires at least one road cell between the two buildings.
 const queue=new Set(starts.flatMap(neighbours).filter(j=>types[j]===7));
 for(const k of queue)for(const j of neighbours(k)){
   if(types[j]===b)return true;
   if(types[j]===7)queue.add(j);
 }
 return false;
}
// A market and lighthouse must touch the same road component. Count each industry once.
export function exportsOf(tiles){
 const types=tiles.map(tileType),visited=new Set(),industries=new Set();
 for(let start=0;start<49;start++){
   if(types[start]!==7||visited.has(start))continue;
   const queue=new Set([start]),edges=new Set();
   for(const k of queue){
     visited.add(k);
     for(const j of neighbours(k)){
       if(types[j]===7)queue.add(j);
       else if(types[j])edges.add(types[j]);
     }
   }
   if(edges.has(5)&&edges.has(8))for(const kind of edges)industries.add(kind);
 }
 return {active:industries.size>0,goods:[Number(industries.has(2)),Number(industries.has(4)),Number(industries.has(3))]};
}
