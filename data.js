/* ============================================================
   data.js — de enige databron van de poule-site.
   De ochtend-agent herschrijft ALLEEN dit bestand (uit de
   openfootball-JSON + Opta-kansen + Scorito). De pagina's
   renderen automatisch. Opmaak nooit hier aanpassen.
   Bron-feed: https://github.com/openfootball/worldcup.json
   ============================================================ */
window.WKDATA = {
  updated: "21 juni 2026",
  tz: "NL-tijd (CEST)",

  poule: {
    name: "Fajnojt WK", deelnemers: 13,
    rows: [
      { pos: 1, nm: "mmwwaa", pts: 906, me: true },
      { pos: 2, nm: "Maartenhop", pts: 872 },
      { pos: 3, nm: "TikitakaThomas", pts: 858 },
      { pos: 4, nm: "Voorspelant", pts: 800 },
      { pos: 5, nm: "IJzeren Rinus", pts: 799 }
    ],
    screenshot: null   // agent zet hier het pad naar de verse Scorito-screenshot
  },

  // status per team: "q" = al door/winnaar, "lead" = huidige koploper, "out" = uitgeschakeld, "" = neutraal
  groups: [
    { letter: "A", played: 2, status: "vast: 1e", teams: [
      { pos:1, nm:"Mexico", pts:6, mark:"q" }, { pos:2, nm:"Zuid-Korea", pts:3, mark:"lead" },
      { pos:3, nm:"Tsjechië", pts:1 }, { pos:4, nm:"Zuid-Afrika", pts:1 } ] },
    { letter: "B", played: 2, status: "open", teams: [
      { pos:1, nm:"Canada", pts:4, mark:"lead" }, { pos:2, nm:"Zwitserland", pts:4 },
      { pos:3, nm:"Qatar", pts:1 }, { pos:4, nm:"Bosnië", pts:1 } ] },
    { letter: "C", played: 2, status: "open", teams: [
      { pos:1, nm:"Brazilië", pts:4, mark:"lead" }, { pos:2, nm:"Marokko", pts:4 },
      { pos:3, nm:"Schotland", pts:3 }, { pos:4, nm:"Haïti", pts:0, mark:"out" } ] },
    { letter: "D", played: 2, status: "vast: 1e", teams: [
      { pos:1, nm:"VS", pts:6, mark:"q" }, { pos:2, nm:"Australië", pts:3, mark:"lead" },
      { pos:3, nm:"Paraguay", pts:3 }, { pos:4, nm:"Turkije", pts:0, mark:"out" } ] },
    { letter: "E", played: 1, status: "open", teams: [
      { pos:1, nm:"Duitsland", pts:3, mark:"lead" }, { pos:2, nm:"Ivoorkust", pts:3 },
      { pos:3, nm:"Ecuador", pts:0 }, { pos:4, nm:"Curaçao", pts:0 } ] },
    { letter: "F", played: 2, status: "open", teams: [
      { pos:1, nm:"Nederland", pts:4, mark:"lead" }, { pos:2, nm:"Zweden", pts:3 },
      { pos:3, nm:"Japan", pts:1 }, { pos:4, nm:"Tunesië", pts:1 } ] },
    { letter: "G", played: 1, status: "alles open", teams: [
      { pos:1, nm:"België", pts:1 }, { pos:2, nm:"Egypte", pts:1 },
      { pos:3, nm:"Iran", pts:1 }, { pos:4, nm:"Nieuw-Zeeland", pts:1 } ] },
    { letter: "H", played: 1, status: "alles open", teams: [
      { pos:1, nm:"Spanje", pts:1 }, { pos:2, nm:"Uruguay", pts:1 },
      { pos:3, nm:"Saoedi-Arabië", pts:1 }, { pos:4, nm:"Kaapverdië", pts:1 } ] },
    { letter: "I", played: 1, status: "open", teams: [
      { pos:1, nm:"Noorwegen", pts:3, mark:"lead" }, { pos:2, nm:"Frankrijk", pts:3 },
      { pos:3, nm:"Senegal", pts:0 }, { pos:4, nm:"Irak", pts:0 } ] },
    { letter: "J", played: 1, status: "open", teams: [
      { pos:1, nm:"Argentinië", pts:3, mark:"lead" }, { pos:2, nm:"Oostenrijk", pts:3 },
      { pos:3, nm:"Jordanië", pts:0 }, { pos:4, nm:"Algerije", pts:0 } ] },
    { letter: "K", played: 1, status: "open", teams: [
      { pos:1, nm:"Colombia", pts:3, mark:"lead" }, { pos:2, nm:"DR Congo", pts:1 },
      { pos:3, nm:"Portugal", pts:1 }, { pos:4, nm:"Oezbekistan", pts:0 } ] },
    { letter: "L", played: 1, status: "open", teams: [
      { pos:1, nm:"Engeland", pts:3, mark:"lead" }, { pos:2, nm:"Ghana", pts:3 },
      { pos:3, nm:"Panama", pts:0 }, { pos:4, nm:"Kroatië", pts:0 } ] }
  ],

  fixtures: [
    { date: "vr 26 jun", match: "Nederland – Tunesië", note: "groep F", nl: "~01:00" },
    { date: "wo 24 jun", match: "Canada – Zwitserland", note: "groepswinst B", nl: "n.t.b." },
    { date: "do 25 jun", match: "Australië – Paraguay", note: "plek 2 in D", nl: "n.t.b." },
    { date: "vr 26 jun", match: "Noorwegen – Frankrijk", note: "groepswinst I", nl: "n.t.b." }
  ],

  // doorgangskans per duel (samen 100); win:true = systeem tipt door; nl:true = Oranje
  bracket: {
    rounds: [
      { name: "Ronde van 32", when: "28 jun – 3 jul", meta: "12 winnaars + 12 nrs 2 + 8 beste nrs 3", cls: "r32", ties: [
        { mno:"M73", a:{seed:"2A", nm:"Zuid-Korea", prob:60, win:true, tip:"Zuid-Korea (Son) heeft meer aanvallend gewicht dan een stroef gestart Canada."}, b:{seed:"2B", nm:"Canada", prob:40} },
        { mno:"M74", a:{seed:"1E", nm:"Duitsland", prob:78, win:true, tip:"Klasseverschil; Duitsland controleert ondanks Gnabry-absentie."}, b:{seed:"3D", nm:"Paraguay", prob:22} },
        { mno:"M75", a:{seed:"1F", nm:"Nederland", prob:68, win:true, nl:true, tip:"Oranje in vorm (5–1 vs Zweden). Marokko taai, maar NL met het betere elftal."}, b:{seed:"2C", nm:"Marokko", prob:32} },
        { mno:"M76", a:{seed:"1C", nm:"Brazilië", prob:72, win:true, tip:"Brazilië te sterk voor Zweden, ook zonder Rodrygo."}, b:{seed:"2F", nm:"Zweden", prob:28} },
        { mno:"M77", a:{seed:"1I", nm:"Frankrijk", prob:80, win:true, tip:"Titelpick. Frankrijk heeft de diepste selectie; Japan mist Mitoma & Minamino."}, b:{seed:"3F", nm:"Japan", prob:20} },
        { mno:"M78", a:{seed:"2I", nm:"Senegal", prob:55, win:true, tip:"Upset-tip: Senegal heeft meer individuele klasse dan Ecuador over 120 minuten."}, b:{seed:"2E", nm:"Ecuador", prob:45} },
        { mno:"M79", a:{seed:"1A", nm:"Mexico", prob:66, win:true, tip:"Gastland Mexico (1A — al zeker) met thuispubliek te sterk voor nr. 3 Schotland."}, b:{seed:"3C", nm:"Schotland", prob:34} },
        { mno:"M80", a:{seed:"1L", nm:"Engeland", prob:70, win:true, tip:"Engeland (Kane) dieper dan Noorwegen, dat op één man (Haaland) leunt."}, b:{seed:"3I", nm:"Noorwegen", prob:30} },
        { mno:"M81", a:{seed:"1D", nm:"VS", prob:64, win:true, tip:"Gastland VS (1D — al zeker) met thuisvoordeel; Bosnië als zwakste nr. 3 binnen bereik."}, b:{seed:"3B", nm:"Bosnië", prob:36} },
        { mno:"M82", a:{seed:"1G", nm:"België", prob:74, win:true, tip:"België een maat te groot voor Tsjechië."}, b:{seed:"3A", nm:"Tsjechië", prob:26} },
        { mno:"M83", a:{seed:"2L", nm:"Kroatië", prob:52, win:true, tip:"Coin-flip; Kroatië met meer toernooi-ervaring nipt boven Colombia."}, b:{seed:"2K", nm:"Colombia", prob:48} },
        { mno:"M84", a:{seed:"1H", nm:"Spanje", prob:77, win:true, tip:"Europees kampioen Spanje rolt door tegen Oostenrijk."}, b:{seed:"2J", nm:"Oostenrijk", prob:23} },
        { mno:"M85", a:{seed:"1B", nm:"Zwitserland", prob:63, win:true, tip:"Zwitserse organisatie te degelijk voor Algerije."}, b:{seed:"3J", nm:"Algerije", prob:37} },
        { mno:"M86", a:{seed:"1J", nm:"Argentinië", prob:71, win:true, tip:"Wereldkampioen Argentinië (Messi) ruim langs Uruguay."}, b:{seed:"2H", nm:"Uruguay", prob:29} },
        { mno:"M87", a:{seed:"1K", nm:"Portugal", prob:69, win:true, tip:"Portugal met meer afronding dan nr. 3 Ivoorkust."}, b:{seed:"3E", nm:"Ivoorkust", prob:31} },
        { mno:"M88", a:{seed:"2D", nm:"Paraguay / Australië", prob:55, win:true, tip:"Actueel: Turkije is uitgeschakeld (4e in D). Nr. 2 wordt Paraguay óf Australië — beslist 25 juni."}, b:{seed:"2G", nm:"Egypte", prob:45} }
      ]},
      { name: "Achtste finales", when: "4 – 7 jul", meta: "Ronde van 16", cls: "r16", ties: [
        { mno:"M89", a:{seed:"W74", nm:"Frankrijk", prob:58, win:true, tip:"Topduel; Frankrijk met de bredere selectie voorbij Duitsland."}, b:{seed:"W77", nm:"Duitsland", prob:42} },
        { mno:"M90", a:{seed:"W73", nm:"Nederland", prob:62, win:true, nl:true, tip:"Oranje gaat door; Zuid-Korea geen blok voor dit NL."}, b:{seed:"W75", nm:"Zuid-Korea", prob:38} },
        { mno:"M91", a:{seed:"W76", nm:"Brazilië", prob:66, win:true, tip:"Brazilië te sterk voor Senegal."}, b:{seed:"W78", nm:"Senegal", prob:34} },
        { mno:"M92", a:{seed:"W79", nm:"Engeland", prob:57, win:true, tip:"Engeland nipt langs gastland Mexico."}, b:{seed:"W80", nm:"Mexico", prob:43} },
        { mno:"M93", a:{seed:"W83", nm:"Spanje", prob:70, win:true, tip:"Spanje controleert tegen Kroatië."}, b:{seed:"W84", nm:"Kroatië", prob:30} },
        { mno:"M94", a:{seed:"W81", nm:"België", prob:56, win:true, tip:"België met meer klasse dan gastland VS — al is host-bias het risico."}, b:{seed:"W82", nm:"VS", prob:44} },
        { mno:"M95", a:{seed:"W86", nm:"Argentinië", prob:72, win:true, tip:"Argentinië routineus langs de nr. 2 van groep D."}, b:{seed:"W88", nm:"Paraguay / Australië", prob:28} },
        { mno:"M96", a:{seed:"W85", nm:"Portugal", prob:60, win:true, tip:"Portugal te sterk voor Zwitserland."}, b:{seed:"W87", nm:"Zwitserland", prob:40} }
      ]},
      { name: "Kwartfinales", when: "9 – 11 jul", meta: "", cls: "qf", ties: [
        { mno:"M97", a:{seed:"W89", nm:"Frankrijk", prob:56, win:true, tip:"Het plafond van Oranje. Frankrijk net te diep — realistisch, niet overdreven."}, b:{seed:"W90", nm:"Nederland", prob:44, nl:true} },
        { mno:"M98", a:{seed:"W93", nm:"Spanje", prob:58, win:true, tip:"Spanje met meer balbezit-controle dan België."}, b:{seed:"W94", nm:"België", prob:42} },
        { mno:"M99", a:{seed:"W91", nm:"Engeland", prob:52, win:true, tip:"Engeland kantelt de coin-flip tegen Brazilië."}, b:{seed:"W92", nm:"Brazilië", prob:48} },
        { mno:"M100", a:{seed:"W95", nm:"Argentinië", prob:60, win:true, tip:"Messi-hedge: de marginale beslissingen vallen Argentinië's kant op."}, b:{seed:"W96", nm:"Portugal", prob:40} }
      ]},
      { name: "Halve finales", when: "14 – 15 jul", meta: "", cls: "qf", ties: [
        { mno:"M101", a:{seed:"W97", nm:"Frankrijk", prob:54, win:true, tip:"De echte titelclash. Frankrijk wint de coin-flip op diepte."}, b:{seed:"W98", nm:"Spanje", prob:46} },
        { mno:"M102", a:{seed:"W100", nm:"Argentinië", prob:55, win:true, tip:"Argentinië met Messi nipt voorbij Engeland."}, b:{seed:"W99", nm:"Engeland", prob:45} }
      ]}
    ],
    final: { when: "19 jul · MetLife Stadium", a:{nm:"Frankrijk", prob:53}, b:{nm:"Argentinië", prob:47},
      champ: "🏆 Frankrijk wereldkampioen",
      note: "Consistent met de gelockte kampioenpick — en met de live wedmarkt, die Frankrijk inmiddels als favoriet zet." },
    status: "<strong>Status 21 juni · live projectie.</strong> Hard en door: Mexico (winnaar A) en VS (winnaar D). Uitgeschakeld: Turkije (4e in D) en Haïti (4e in C). De rest is projectie op basis van de echte standen, elke ochtend herrekend. De nummers 3 liggen pas vast na de laatste groepsduels (27 juni)."
  }
};
