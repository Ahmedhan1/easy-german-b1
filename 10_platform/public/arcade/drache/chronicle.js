// All progress here is local practice. It never changes account points.
export function chronicle(t){
 const heroes=[
 ["Lina",t("رسولة القمم","Sky courier","Himmelsbotin"),t("فقدتُ أختي في عاصفة. وجدتُ علامتها على أول منارة. إن أضأناها فقد تجد طريق البيت.","I lost my sister in a storm. Her mark is on the first beacon. Light it and she might find her way home.","Meine Schwester verschwand im Sturm. Ihr Zeichen ist am ersten Leuchtturm. Zeig ihr den Heimweg."),t("جذب الحلقات والبلورات من بعيد","Extended pickup range","Größere Reichweite")],
 ["Bruno",t("حدّاد الرماد","Ash smith","Ascheschmied"),t("صنعتُ الأقفال التي حبست الرياح. ظننتها تحمي الميناء. الآن يجب أن أكسرها قبل أن تتجمد السفن.","I forged the locks that bound the wind to protect the port. Now I must break them before the ships freeze.","Ich schmiedete die Windsperren zum Schutz des Hafens. Nun muss ich sie brechen, bevor die Schiffe einfrieren."),t("نار أسرع وقلب إضافي","Fast fire and an extra heart","Schnellfeuer und ein Herz mehr")],
 ["Astra",t("حارسة المرصد","Star keeper","Sternwächterin"),t("التنين يحرس آخر نجمة. الرسالة التي سمعناها ليست تهديدًا؛ إنها أخت لينا تطلب النجدة من داخل المرصد.","The dragon guards the last star. That call was no threat. Lina’s sister is trapped in the observatory.","Der Drache bewacht den letzten Stern. Das war keine Drohung. Linas Schwester ist in der Sternwarte gefangen."),t("درع أطول وإبطاء الزمن","Long shield and time dilation","Langer Schild und Zeitlupe")]
 ];
 const names=[
 ["ممر الصقور","Falkenpass","Falcon Pass"],["شفرة المرسى","Hafencode","Harbour code"],["فوانيس الضباب","Nebellaternen","Fog lanterns"],["سياج الشوك","Dornenwall","Thorn wall"],["منارة الريح","Windfeuer","Wind beacon"],["حرّاس القمم","Gipfelwache","Summit guard"],
 ["سباق الرماد","Ascherennen","Ash race"],["وعد الحدّاد","Schmiedeeid","Smith’s oath"],["سفن مفقودة","Verlorene Schiffe","Lost ships"],["قلب الأتون","Ofenherz","Furnace heart"],["قفل النحاس","Kupferschloss","Copper lock"],["آكل الجمر","Glutfresser","Ember eater"],
 ["مدار القمر","Mondbahn","Moon orbit"],["وصية النجوم","Sternenbrief","Star letter"],["نداء بعيد","Fernruf","Distant call"],["وابل الشهب","Meteorregen","Meteor rain"],["عين المرصد","Sternenauge","Observatory lens"],["آخر نجمة","Letzter Stern","The last star"]
 ].map(([a,d,e])=>t(a,e,d));
 const types=[t("سباق الحلقات","Ring race","Ringrennen"),t("فكّ الرموز","Decode","Entschlüsseln"),t("إنقاذ البلورات","Crystal rescue","Kristallrettung"),t("تدمير الألغام","Siege","Belagerung"),t("صِل الشعاع","Beam puzzle","Lichtweg"),t("مواجهة الزعيم","Boss duel","Drachenkampf")];
 const clues=[
 [["☀","☾","★"],"Der Mond kommt nach der Sonne. Der Stern ist der letzte.","القمر بعد الشمس والنجمة في الآخر.","The moon follows the sun. The star is last."],
 [["☾","✿","★","☀"],"Der Mond ist zuerst. Die Sonne kommt zuletzt. Vor dem Stern steht die Blume.","القمر أولًا والشمس أخيرًا. الزهرة قبل النجمة.","Moon first, sun last. Flower before star."],
 [["★","☀","♛","☾","♥"],"Das Herz ist zuletzt. Der Mond steht direkt davor. Die Krone ist in der Mitte. Der Stern kommt vor der Sonne.","القلب أخيرًا وقبله القمر مباشرة. التاج في الوسط والنجمة قبل الشمس.","Heart last, moon immediately before it. Crown in the middle, star before sun."]
 ];
 const relics=[t("درع الجبل · قلب إضافي","Mountain armour · +1 HP","Bergpanzer · +1 Herz"),t("نبض الطاقة · شحنة بعد كل موجة","Recharge each wave","Energie je Welle"),t("جناح الزمن · تجدد أسرع","Faster focus recovery","Schnellerer Fokus")];
 const vows=[
  [t("لينا: المنارة مطفأة وهناك سفينة تغرق. فيمَ نستخدم آخر شعلة؟","Lina: A ship is sinking below the dark beacon. Where should our last flare go?","Lina: Unter dem dunklen Turm sinkt ein Schiff. Wohin mit der letzten Leuchtrakete?"),
   t("أنقذ الطاقم · قلبان إضافيان","Rescue crew · two hearts","Crew retten · zwei Herzen"),
   t("نوّر المنارة · وقت أطول عند البوابات","Light beacon · more gate time","Turm beleuchten · mehr Zeit am Tor"),
   t("الطاقم الناجي بيدوّر على أخت لينا.","The rescued crew is searching for Lina’s sister.","Die Crew sucht Linas Schwester."),
   t("ضوء المنارة كشف طريقًا سريًا.","The beacon revealed a hidden passage.","Das Licht zeigte einen Geheimgang.")],
  [t("برونو: بقيت عندي سبيكة واحدة. أأصنع درعًا للقرية أم أقوّي لهب التنين؟","Bruno: One ingot left. Protect the village or strengthen the dragon’s flame?","Bruno: Noch ein Barren. Das Dorf schützen oder das Drachenfeuer verstärken?"),
   t("احمِ القرية · درع تلقائي لكل موجة","Guard village · automatic wave shield","Dorf schützen · Schild je Welle"),
   t("قوّي اللهب · النار بلا تكلفة طاقة","Forge embers · fire costs no energy","Glut schmieden · Feuer ohne Energie") ,
   t("أهل القرية بنوا جسرًا للمرصد.","The villagers built a bridge to the observatory.","Das Dorf baute eine Brücke zur Sternwarte."),
   t("برونو صهر أقفال المرصد.","Bruno melted the observatory locks.","Bruno schmolz die Schlösser der Sternwarte.")],
  [t("أسترا: إن فككنا اللعنة أنقذنا الحارس، وإن كسرنا البلورة حررنا أخت لينا أسرع. قرّر.","Astra: We can lift the curse to save the guardian, or break the crystal to reach Lina’s sister sooner.","Astra: Brechen wir den Fluch und retten den Wächter oder zerschlagen wir den Kristall, um schneller zu Lina zurückzukehren?"),
   t("فك اللعنة · أربع بوابات وقلب إضافي","Lift curse · four gates, one extra heart","Fluch lösen · vier Tore, ein Herz mehr"),
   t("اكسر البلورة · ثلاث بوابات أسرع","Break crystal · three faster gates","Kristall brechen · drei schnellere Tore"),
   t("رجعت أخت لينا على ظهر الحارس بعد ما تحرر من اللعنة.","Lina’s sister rode home on the freed guardian.","Linas Schwester flog auf dem befreiten Wächter heim."),
   t("خرجت أخت لينا من البلورة. اختفى الحارس وبقيت ريشة زرقاء.","Lina’s sister stepped out. The guardian vanished, leaving one blue feather.","Linas Schwester trat heraus. Vom Wächter blieb nur eine blaue Feder.")]
 ];
 return {heroes,names,types,clues,relics,vows};
}
// Incoming directions N E S W. A connection works only when both ends agree.
export function beam(tiles,n){
 let cell=0,incoming=3;
 const seen=new Set();
 while(!seen.has(cell)){
   seen.add(cell);
   const ports=tiles[cell];
   if(!ports.includes(incoming))break;
   const out=ports.find(x=>x!==incoming);
   if(cell===tiles.length-1&&out===1)return {win:true,seen};
   const col=cell%n;
   if(out===1&&col===n-1||out===3&&!col)break;
   cell+=[-n,1,n,-1][out];
   if(cell<0||cell>=tiles.length)break;
   incoming=(out+2)%4;
 }
 return {win:false,seen};
}
export function circuit(ch){
 const n=3+ch;
 const routes=[
 [0,1,4,3,6,7,8],
 [0,4,5,1,2,6,10,9,13,14,15],
 [0,1,6,5,10,15,16,11,12,7,2,3,8,13,18,17,22,23,24]
 ];
 const path=routes[ch];
 const turns=Array.from({length:n*n},(_,i)=>(i*7+ch)%3+1);
 const tiles=turns.map((amount,i)=>{
   const k=path.indexOf(i);
   const direction=d=>[-n,1,n,-1].indexOf(d);
   const pair=k<0?[0,1]:[k?direction(path[k-1]-i):3,k===path.length-1?1:direction(path[k+1]-i)];
   return pair.map(x=>(x+amount)%4);
 });
 return {n,tiles,path,turns};
}
