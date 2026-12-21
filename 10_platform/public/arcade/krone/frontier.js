export const ports=[[-158,0],[158,0],[0,-174],[-89,0]];
export const channel=z=>89+11*Math.sin(z*.04);
export const orders=[
 ["Hol Holz im Westen.","اجمع الخشب من بوابة الغرب.","Gather timber at the western gate.",1,d=>d.visits.includes(1)],
 ["Baue einen Bauernhof.","ابنِ مزرعة عشان نأكل النازحين.","Build a farm to feed the refugees.",-1,d=>d.lots.some(b=>b?.[0]===0)],
 ["Verkaufe drei Säcke Getreide.","بيع ٣ شكاير حبوب عشان نجهّز القافلة.","Sell three sacks of grain to fund our caravan.",-2,d=>d.sold],
 ["Baue einen Hafen am Fluss.","ابنِ مرفأ عند الجسر الغربي.","Build a harbour on the western bridge.",11,d=>d.levels[3]],
 ["Befreie den Wald von den Räubern.","حرر الغابة من قطّاع الطريق.","Free the forest from bandits.",8,d=>d.free[0]],
 ["Baue das Dorf wieder auf.","أعد بناء القرية عشان تلاقي بيضة تنين الغابة.","Rebuild the village to find the forest egg.",8,d=>d.levels[0]],
 ["Reite auf dem grünen Drachen.","اركب التنين الأخضر.","Ride the green dragon.",-2,d=>d.breed===1],
 ["Verteidige deine Burg.","احمِ قلعتك من الغزاة. ابنِ أبراجًا قبل الغارة.","Defend your keep. Build towers before calling a raid.",-3,d=>d.wave],
 ["Erobere die Festung im Osten.","استردّ حصن الشرق من حراس الرماد.","Take the eastern fort from the Ash Guard.",9,d=>d.free[1]],
 ["Entzünde das Feuer der Schmiede.","أعد بناء حصن الشرق لإشعال نار الحدادة.","Rebuild the eastern fort to relight the forge.",9,d=>d.levels[1]],
 ["Befreie die Eisstadt im Norden.","حرر مدينة الجليد في الشمال.","Free the ice city in the north.",10,d=>d.free[2]],
 ["Wecke den Eisdrachen.","أعِد بناء مدينة الجليد وأيقظ تنينها.","Restore the ice city and awaken its dragon.",10,d=>d.levels[2]],
 ["Verbinde alle vier Städte.","طوّر المرفأ والممالك الثلاث للمستوى التاني لتوحيد طرق التجارة.","Upgrade the port and all three realms to tier two to unite the trade routes.",-2,d=>d.levels.every(l=>l===2)]
];
export const companions=t=>[
 ["Neris",t("تنين المدّ · طيران سريع","Tide · swift flight","Flut · schneller Flug")],
 ["Linde",t("تنين الغابة · حصاد مضاعف","Forest · double gathering","Wald · doppelte Ernte")],
 ["Brand",t("تنين الرماد · لهب مضاعف","Ash · double damage","Asche · doppelter Schaden")],
 ["Frost",t("تنين الجليد · يبطّئ الأعداء","Ice · slows enemies","Eis · bremst Gegner")]
];
// Each call is resolved by an in-world action, with no penalty for ignoring it.
export const calls=[
 ["Greif an!","هاجم","Attack"],
 ["Steig auf!","ارتفع بالتنين","Climb"],
 ["Lande jetzt!","اهبط الآن","Land now"]
];
