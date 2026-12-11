var Ed=Object.defineProperty;var Td=(i,e,t)=>e in i?Ed(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var k=(i,e,t)=>Td(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const mc=[{id:"pikachu",cost:1,rarityLabel:"Comum",role:"Atirador",basicAttackName:"Bola Elétrica",basicVfxStyle:"electric_orb",types:["Elétrico"],stages:[{name:"Pikachu",dexId:25},{name:"Raichu",dexId:26},{name:"Raichu ★",dexId:26,shiny:!0}],baseStats:{hp:325,atk:26,ap:100,armor:11,attackSpeed:.86,range:5,maxMana:60,startMana:15},skill:{name:"Choque do Trovão",description:"Dispara um raio de alta voltagem que causa dano mágico e atordoa o alvo.",targetMode:"single",basePower:95,apScale:1.05,stunSeconds:1,color:"#facc15"}},{id:"nidoran",cost:1,rarityLabel:"Comum",role:"Lutador",types:["Veneno"],stages:[{name:"Nidoran♂",dexId:32,types:["Veneno"]},{name:"Nidorino",dexId:33,types:["Veneno"]},{name:"Nidoking",dexId:34,types:["Veneno","Terra"]}],baseStats:{hp:400,atk:28,ap:100,armor:16,attackSpeed:.76,range:1,maxMana:65,startMana:15},skill:{name:"Chifre Tóxico",description:"Perfura o inimigo causando alto dano (aplica Veneno extra com a sinergia Veneno ativa).",targetMode:"single",basePower:105,apScale:.95,color:"#a855f7"}},{id:"zubat",cost:1,rarityLabel:"Comum",role:"Atirador",basicAttackName:"Espinho Venenoso",basicVfxStyle:"poison_dart",types:["Veneno","Voador"],stages:[{name:"Zubat",dexId:41},{name:"Golbat",dexId:42},{name:"Golbat ★",dexId:42,shiny:!0}],baseStats:{hp:315,atk:25,ap:100,armor:11,attackSpeed:.9,range:5,maxMana:55,startMana:15},skill:{name:"Rajada de Espinhos",description:"Ataca com Espinhos Venenosos à distância em um alvo (envenena somente com a sinergia Veneno ativa!).",targetMode:"single",basePower:100,apScale:1,color:"#a855f7"}},{id:"geodude",cost:1,rarityLabel:"Comum",role:"Tanque",basicVfxStyle:"impact_punch",types:["Pedra","Terra"],stages:[{name:"Geodude",dexId:74},{name:"Graveler",dexId:75},{name:"Golem",dexId:76}],baseStats:{hp:490,atk:7,ap:100,armor:25,attackSpeed:.62,range:1,maxMana:70,startMana:20},skill:{name:"Terremoto Rochoso",description:"Ganha um escudo rochoso espesso para segurar a linha de frente e abala levemente inimigos próximos.",targetMode:"shield_aoe",basePower:16,apScale:.45,shieldAmount:135,radius:1,color:"#d97706"}},{id:"poliwag",cost:1,rarityLabel:"Comum",role:"Lutador",basicAttackName:"Bolhas",basicVfxStyle:"bubble_stream",types:["Água"],stages:[{name:"Poliwag",dexId:60,types:["Água"]},{name:"Poliwhirl",dexId:61,types:["Água"]},{name:"Poliwrath",dexId:62,types:["Água","Lutador"]}],baseStats:{hp:390,atk:27,ap:100,armor:15,attackSpeed:.76,range:1,maxMana:60,startMana:15},skill:{name:"Soco Bolha",description:"Golpe aquático que causa dano e concede escudo protetor.",targetMode:"shield_aoe",basePower:85,apScale:.95,shieldAmount:85,radius:1,color:"#38bdf8"}},{id:"paras",cost:1,rarityLabel:"Comum",role:"Mago",basicAttackName:"Esporo Mágico",basicVfxStyle:"bug_swarm",types:["Inseto","Grama"],stages:[{name:"Paras",dexId:46},{name:"Parasect",dexId:47},{name:"Parasect ★",dexId:47,shiny:!0}],baseStats:{hp:350,atk:22,ap:102,armor:13,attackSpeed:.74,range:4,maxMana:65,startMana:15},skill:{name:"Esporo Curativo",description:"Libera esporos místicos que curam levemente aliados próximos, causam dano mágico e atordoam brevemente o alvo.",targetMode:"ally_heal_aoe",basePower:74,apScale:.98,healAmount:48,stunSeconds:.65,radius:2,color:"#84cc16"}},{id:"vulpix",cost:1,rarityLabel:"Comum",role:"Atirador",basicAttackName:"Fogo-Fátuo",basicVfxStyle:"fire_orb",types:["Fogo"],stages:[{name:"Vulpix",dexId:37},{name:"Ninetales",dexId:38},{name:"Ninetales ★",dexId:38,shiny:!0}],baseStats:{hp:315,atk:26,ap:104,armor:11,attackSpeed:.88,range:5,maxMana:60,startMana:15},skill:{name:"Rajada de Brasas",description:"Dispara chamas concentradas em um alvo causando alto dano mágico e queimadura contínua.",targetMode:"single",basePower:98,apScale:1.08,applyBurn:16,color:"#fb923c"}},{id:"tentacool",cost:1,rarityLabel:"Comum",role:"Mago",basicAttackName:"Ácido Marinho",basicVfxStyle:"bubble_stream",types:["Água","Veneno"],stages:[{name:"Tentacool",dexId:72},{name:"Tentacruel",dexId:73},{name:"Tentacruel ★",dexId:73,shiny:!0}],baseStats:{hp:345,atk:23,ap:105,armor:13,attackSpeed:.78,range:4,maxMana:60,startMana:15},skill:{name:"Onda Tóxica",description:"Libera uma onda marinha em área ao redor do alvo (envenena todos os atingidos com a sinergia Veneno ativa!).",targetMode:"aoe",basePower:84,apScale:1.04,radius:1,color:"#38bdf8"}},{id:"mankey",cost:1,rarityLabel:"Comum",role:"Lutador",basicAttackName:"Golpe Furioso",basicVfxStyle:"impact_punch",types:["Lutador"],stages:[{name:"Mankey",dexId:56},{name:"Primeape",dexId:57},{name:"Primeape ★",dexId:57,shiny:!0}],baseStats:{hp:385,atk:29,ap:100,armor:15,attackSpeed:.84,range:1,maxMana:55,startMana:15},skill:{name:"Fúria Selvagem",description:"Desfere uma sequência furiosa de socos no alvo e aumenta sua Velocidade de Ataque.",targetMode:"single",basePower:96,apScale:.95,attackSpeedBuff:.22,color:"#ef4444"}},{id:"charmander",cost:2,rarityLabel:"Incomum",role:"Mago",basicAttackName:"Brasa",basicVfxStyle:"fire_orb",types:["Fogo"],stages:[{name:"Charmander",dexId:4,types:["Fogo"]},{name:"Charmeleon",dexId:5,types:["Fogo"]},{name:"Charizard",dexId:6,types:["Fogo","Voador"]}],baseStats:{hp:385,atk:30,ap:105,armor:13,attackSpeed:.82,range:4,maxMana:65,startMana:15},skill:{name:"Lança-Chamas",description:"Explosão de fogo em área que causa dano mágico e queimadura.",targetMode:"aoe",basePower:112,apScale:1.12,radius:1,applyBurn:18,color:"#f97316"}},{id:"squirtle",cost:2,rarityLabel:"Incomum",role:"Tanque",basicVfxStyle:"bubble_stream",types:["Água"],stages:[{name:"Squirtle",dexId:7},{name:"Wartortle",dexId:8},{name:"Blastoise",dexId:9}],baseStats:{hp:540,atk:8,ap:100,armor:24,attackSpeed:.65,range:1,maxMana:70,startMana:15},skill:{name:"Hidro Bomba",description:"Ergue um escudo de casco resistente e dispara um jato d’água pressurizado de baixo dano em área.",targetMode:"shield_aoe",basePower:20,apScale:.45,shieldAmount:150,radius:1,color:"#0ea5e9"}},{id:"bulbasaur",cost:2,rarityLabel:"Incomum",role:"Tanque",basicAttackName:"Folha Navalha",basicVfxStyle:"leaf_blade",types:["Grama","Veneno"],stages:[{name:"Bulbasaur",dexId:1},{name:"Ivysaur",dexId:2},{name:"Venusaur",dexId:3}],baseStats:{hp:505,atk:7,ap:100,armor:21,attackSpeed:.66,range:2,maxMana:75,startMana:15},skill:{name:"Vinhas Espinhosas",description:"Plantas espinhosas brotam do chão prendendo inimigos (1.9s–2.7s) com dano mínimo para sua linha de trás atacar livremente, recuperando parte do HP. No 3★ (Venusaur), a área dobra!",targetMode:"self_heal_aoe",basePower:18,apScale:.45,healAmount:68,rootSeconds:1.9,radius:1,color:"#22c55e"}},{id:"abra",cost:2,rarityLabel:"Incomum",role:"Mago",basicVfxStyle:"psychic_orb",types:["Psíquico"],stages:[{name:"Abra",dexId:63},{name:"Kadabra",dexId:64},{name:"Alakazam",dexId:65}],baseStats:{hp:335,atk:25,ap:112,armor:10,attackSpeed:.8,range:5,maxMana:60,startMana:20},skill:{name:"Psíquico",description:"Concentra energia mental para explodir o alvo com enorme dano mágico.",targetMode:"single",basePower:138,apScale:1.15,color:"#ec4899"}},{id:"machop",cost:2,rarityLabel:"Incomum",role:"Lutador",basicVfxStyle:"impact_punch",types:["Lutador"],stages:[{name:"Machop",dexId:66},{name:"Machoke",dexId:67},{name:"Machamp",dexId:68}],baseStats:{hp:475,atk:34,ap:100,armor:18,attackSpeed:.78,range:1,maxMana:65,startMana:15},skill:{name:"Golpe Cruzado",description:"Desfere uma sequência brutal que causa dano maciço e atordoa.",targetMode:"single",basePower:128,apScale:.95,stunSeconds:.9,color:"#ef4444"}},{id:"voltorb",cost:2,rarityLabel:"Incomum",role:"Tanque",basicVfxStyle:"static_pulse",types:["Elétrico"],stages:[{name:"Voltorb",dexId:100},{name:"Electrode",dexId:101},{name:"Electrode ★",dexId:101,shiny:!0}],baseStats:{hp:505,atk:8,ap:100,armor:22,attackSpeed:.68,range:1,maxMana:65,startMana:15},skill:{name:"Sobrecarga Estática",description:"Gera um escudo elétrico resistente na linha de frente e emite um pulso estático curto (ricocheteia com sinergia Elétrica!).",targetMode:"single",basePower:20,apScale:.45,shieldAmount:145,color:"#facc15"}},{id:"exeggcute",cost:2,rarityLabel:"Incomum",role:"Atirador",basicAttackName:"Bomba de Semente",basicVfxStyle:"leaf_blade",types:["Grama","Psíquico"],stages:[{name:"Exeggcute",dexId:102},{name:"Exeggutor",dexId:103},{name:"Exeggutor ★",dexId:103,shiny:!0}],baseStats:{hp:355,atk:28,ap:108,armor:12,attackSpeed:.84,range:5,maxMana:65,startMana:15},skill:{name:"Barragem Psíquica",description:"Dispara sementes imbuídas de energia mental que explodem em área ao redor do alvo.",targetMode:"aoe",basePower:106,apScale:1.12,radius:1,color:"#4ade80"}},{id:"slowpoke",cost:2,rarityLabel:"Incomum",role:"Tanque",basicAttackName:"Cabeçada Zen",basicVfxStyle:"impact_punch",types:["Água","Psíquico"],stages:[{name:"Slowpoke",dexId:79},{name:"Slowbro",dexId:80},{name:"Slowbro ★",dexId:80,shiny:!0}],baseStats:{hp:530,atk:8,ap:100,armor:23,attackSpeed:.62,range:1,maxMana:70,startMana:20},skill:{name:"Amnésia Protetora",description:"Ergue um escudo mental-aquático e recupera moderadamente HP para segurar a linha de frente com dano mínimo.",targetMode:"self_heal_aoe",basePower:18,apScale:.45,shieldAmount:100,healAmount:58,radius:1,color:"#ec4899"}},{id:"rhyhorn",cost:2,rarityLabel:"Incomum",role:"Lutador",basicAttackName:"Chifre Broca",basicVfxStyle:"impact_punch",types:["Pedra","Terra"],stages:[{name:"Rhyhorn",dexId:111},{name:"Rhydon",dexId:112},{name:"Rhydon ★",dexId:112,shiny:!0}],baseStats:{hp:490,atk:34,ap:100,armor:20,attackSpeed:.76,range:1,maxMana:65,startMana:15},skill:{name:"Perfuração Sísmica",description:"Avança com seu chifre rotativo causando alto dano físico e atordoando o alvo na linha de frente.",targetMode:"single",basePower:124,apScale:.95,stunSeconds:.9,color:"#d97706"}},{id:"venonat",cost:2,rarityLabel:"Incomum",role:"Atirador",basicAttackName:"Pó Tóxico",basicVfxStyle:"bug_swarm",types:["Inseto","Veneno"],stages:[{name:"Venonat",dexId:48},{name:"Venomoth",dexId:49},{name:"Venomoth ★",dexId:49,shiny:!0}],baseStats:{hp:345,atk:28,ap:108,armor:12,attackSpeed:.9,range:5,maxMana:60,startMana:15},skill:{name:"Rajada de Escamas",description:"Dispara escamas cortantes em área ao redor do alvo (envenena todos os atingidos com a sinergia Veneno ativa!).",targetMode:"aoe",basePower:102,apScale:1.08,radius:1,color:"#a855f7"}},{id:"shellder",cost:2,rarityLabel:"Incomum",role:"Atirador",basicAttackName:"Lança de Gelo",basicVfxStyle:"ice_shard",types:["Água"],stages:[{name:"Shellder",dexId:90,types:["Água"]},{name:"Cloyster",dexId:91,types:["Água","Gelo"]},{name:"Cloyster ★",dexId:91,shiny:!0,types:["Água","Gelo"]}],baseStats:{hp:380,atk:29,ap:106,armor:17,attackSpeed:.86,range:5,maxMana:65,startMana:15},skill:{name:"Rajada de Estalactites",description:"Dispara espinhos congelantes de sua concha em área ao redor do alvo. Ao evoluir para Cloyster (2★), ganha o tipo Gelo!",targetMode:"aoe",basePower:104,apScale:1.08,radius:1,color:"#06b6d4"}},{id:"gastly",cost:3,rarityLabel:"Raro",role:"Mago",basicVfxStyle:"shadow_orb",types:["Fantasma","Veneno"],stages:[{name:"Gastly",dexId:92},{name:"Haunter",dexId:93},{name:"Gengar",dexId:94}],baseStats:{hp:420,atk:27,ap:112,armor:13,attackSpeed:.84,range:4,maxMana:65,startMana:15},skill:{name:"Bola Sombria",description:"Arremessa uma esfera espectral explosiva em área (envenena se a sinergia Veneno estiver ativa).",targetMode:"aoe",basePower:118,apScale:1.12,radius:1,color:"#7e22ce"}},{id:"growlithe",cost:3,rarityLabel:"Raro",role:"Lutador",types:["Fogo"],stages:[{name:"Growlithe",dexId:58},{name:"Arcanine",dexId:59},{name:"Arcanine ★",dexId:59,shiny:!0}],baseStats:{hp:510,atk:34,ap:102,armor:18,attackSpeed:.86,range:1,maxMana:65,startMana:15},skill:{name:"Blitz Flamejante",description:"Explode em chamas ao redor do alvo e aumenta a velocidade de ataque.",targetMode:"aoe",basePower:114,apScale:1.05,radius:1,applyBurn:20,attackSpeedBuff:.22,color:"#fb923c"}},{id:"magnemite",cost:3,rarityLabel:"Raro",role:"Mago",basicAttackName:"Esfera Magnética",basicVfxStyle:"electric_orb",types:["Elétrico"],stages:[{name:"Magnemite",dexId:81},{name:"Magneton",dexId:82},{name:"Magneton ★",dexId:82,shiny:!0}],baseStats:{hp:430,atk:28,ap:108,armor:16,attackSpeed:.84,range:5,maxMana:65,startMana:15},skill:{name:"Canhão Relâmpago",description:"Concentra um feixe eletromagnético preciso em um único alvo com alto dano.",targetMode:"single",basePower:135,apScale:1.15,color:"#fde047"}},{id:"scyther",cost:3,rarityLabel:"Raro",role:"Lutador",basicAttackName:"Corte Inseto",basicVfxStyle:"bug_swarm",types:["Inseto","Voador"],stages:[{name:"Scyther",dexId:123},{name:"Scyther+",dexId:123},{name:"Scyther ★",dexId:123,shiny:!0}],baseStats:{hp:465,atk:38,ap:100,armor:16,attackSpeed:.96,range:1,maxMana:60,startMana:15},skill:{name:"Corte Aéreo X",description:"Lâminas velozes acertam múltiplos inimigos próximos com precisão.",targetMode:"chain",basePower:105,apScale:1,chainCount:2,attackSpeedBuff:.2,color:"#86efac"}},{id:"omanyte",cost:3,rarityLabel:"Raro",role:"Atirador",basicAttackName:"Espinho de Concha",basicVfxStyle:"bubble_stream",types:["Água","Pedra"],stages:[{name:"Omanyte",dexId:138},{name:"Omastar",dexId:139},{name:"Omastar ★",dexId:139,shiny:!0}],baseStats:{hp:430,atk:31,ap:106,armor:17,attackSpeed:.88,range:5,maxMana:65,startMana:15},skill:{name:"Tiro de Rocha Marinha",description:"Dispara um jato pressurizado com fragmentos fósseis perfurantes em um único alvo.",targetMode:"single",basePower:134,apScale:1.12,color:"#0ea5e9"}},{id:"electabuzz",cost:3,rarityLabel:"Raro",role:"Lutador",basicAttackName:"Soco Trovão",basicVfxStyle:"static_pulse",types:["Elétrico"],stages:[{name:"Electabuzz",dexId:125},{name:"Electabuzz+",dexId:125},{name:"Electabuzz ★",dexId:125,shiny:!0}],baseStats:{hp:495,atk:35,ap:106,armor:18,attackSpeed:.9,range:1,maxMana:60,startMana:15},skill:{name:"Punho Relâmpago",description:"Golpe elétrico concentrado em um único alvo que causa atordoamento (ricocheteia com a sinergia Elétrica!).",targetMode:"single",basePower:132,apScale:1.1,stunSeconds:.85,color:"#facc15"}},{id:"jynx",cost:3,rarityLabel:"Raro",role:"Mago",basicAttackName:"Vento Gelado",basicVfxStyle:"ice_shard",types:["Gelo","Psíquico"],stages:[{name:"Jynx",dexId:124},{name:"Jynx+",dexId:124},{name:"Jynx ★",dexId:124,shiny:!0}],baseStats:{hp:410,atk:26,ap:114,armor:13,attackSpeed:.82,range:4,maxMana:65,startMana:15},skill:{name:"Nevasca Psíquica",description:"Libera uma rajada glacial-mental em área ao redor do alvo causando dano mágico e congelando brevemente.",targetMode:"aoe",basePower:116,apScale:1.14,radius:1,stunSeconds:.8,color:"#06b6d4"}},{id:"mew",cost:4,rarityLabel:"Mítico",role:"Mago",basicVfxStyle:"psychic_orb",types:["Psíquico","Mítico"],stages:[{name:"Mew",dexId:151},{name:"Mew+",dexId:151},{name:"Mew ★",dexId:151,shiny:!0}],baseStats:{hp:515,atk:32,ap:116,armor:17,attackSpeed:.88,range:4,maxMana:70,startMana:20},skill:{name:"Gênese Psíquica",description:"Onda mítica que cura aliados próximos moderadamente e explode inimigos com energia psíquica.",targetMode:"ally_heal_aoe",basePower:128,apScale:1.16,healAmount:76,radius:2,color:"#f472b6"}},{id:"dratini",cost:4,rarityLabel:"Mítico",role:"Mago",types:["Dragão"],stages:[{name:"Dratini",dexId:147,types:["Dragão"]},{name:"Dragonair",dexId:148,types:["Dragão"]},{name:"Dragonite",dexId:149,types:["Dragão","Voador"]}],baseStats:{hp:580,atk:36,ap:114,armor:21,attackSpeed:.86,range:3,maxMana:65,startMana:20},skill:{name:"Meteoro do Dragão",description:"Invoca um cometa dracônico que causa forte dano em grande área.",targetMode:"aoe",basePower:146,apScale:1.15,radius:2,stunSeconds:.8,color:"#6366f1"}},{id:"snorlax",cost:4,rarityLabel:"Mítico",role:"Tanque",basicVfxStyle:"impact_punch",types:["Normal"],stages:[{name:"Snorlax",dexId:143},{name:"Snorlax+",dexId:143},{name:"Snorlax ★",dexId:143,shiny:!0}],baseStats:{hp:785,atk:10,ap:100,armor:30,attackSpeed:.6,range:1,maxMana:75,startMana:20},skill:{name:"Impacto Gigante",description:"Recupera parte do HP e atordoa os inimigos ao redor com dano mínimo, comprando tempo para o time.",targetMode:"self_heal_aoe",basePower:24,apScale:.45,healAmount:118,radius:2,stunSeconds:.85,color:"#60a5fa"}},{id:"aerodactyl",cost:4,rarityLabel:"Mítico",role:"Atirador",basicAttackName:"Gume Fóssil",basicVfxStyle:"ranged_orb",types:["Pedra","Voador"],stages:[{name:"Aerodactyl",dexId:142},{name:"Aerodactyl+",dexId:142},{name:"Aerodactyl ★",dexId:142,shiny:!0}],baseStats:{hp:500,atk:38,ap:108,armor:17,attackSpeed:.96,range:5,maxMana:65,startMana:15},skill:{name:"Avalanche Aérea",description:"Lança rochas supersônicas em cadeia contra até 2 inimigos e acelera sua Velocidade de Ataque.",targetMode:"chain",basePower:132,apScale:1.1,chainCount:2,attackSpeedBuff:.2,color:"#f59e0b"}},{id:"lapras",cost:4,rarityLabel:"Mítico",role:"Tanque",basicAttackName:"Brisa Glacial",basicVfxStyle:"ice_shard",types:["Água","Gelo"],stages:[{name:"Lapras",dexId:131},{name:"Lapras+",dexId:131},{name:"Lapras ★",dexId:131,shiny:!0}],baseStats:{hp:710,atk:10,ap:105,armor:26,attackSpeed:.64,range:2,maxMana:75,startMana:20},skill:{name:"Canto da Aurora",description:"Ergue escudo glacial, cura levemente aliados próximos e atordoa brevemente o alvo com dano mínimo.",targetMode:"ally_heal_aoe",basePower:26,apScale:.45,shieldAmount:115,healAmount:64,stunSeconds:.85,radius:2,color:"#67e8f9"}},{id:"articuno",cost:5,rarityLabel:"Lendário",role:"Mago",basicAttackName:"Estilhaço Glacial",basicVfxStyle:"ice_shard",types:["Gelo","Voador","Lendário"],stages:[{name:"Articuno",dexId:144},{name:"Articuno+",dexId:144},{name:"Articuno ★",dexId:144,shiny:!0}],baseStats:{hp:600,atk:37,ap:120,armor:20,attackSpeed:.88,range:5,maxMana:90,startMana:15},skill:{name:"Nevasca Absoluta",description:"Tempestade glacial atinge todos os inimigos e os congela brevemente.",targetMode:"global",basePower:98,apScale:1.1,stunSeconds:.8,color:"#67e8f9"}},{id:"zapdos",cost:5,rarityLabel:"Lendário",role:"Atirador",basicAttackName:"Raio Veloz",basicVfxStyle:"electric_laser",types:["Elétrico","Voador","Lendário"],stages:[{name:"Zapdos",dexId:145},{name:"Zapdos+",dexId:145},{name:"Zapdos ★",dexId:145,shiny:!0}],baseStats:{hp:585,atk:41,ap:120,armor:18,attackSpeed:.98,range:5,maxMana:80,startMana:15},skill:{name:"Trovão Celestial",description:"Invoca um relâmpago lendário concentrado em um único alvo (ricocheteia com a sinergia Elétrica!).",targetMode:"single",basePower:192,apScale:1.18,stunSeconds:.8,color:"#facc15"}},{id:"moltres",cost:5,rarityLabel:"Lendário",role:"Lutador",basicAttackName:"Asa Ardente",basicVfxStyle:"fire_orb",types:["Fogo","Voador","Lendário"],stages:[{name:"Moltres",dexId:146},{name:"Moltres+",dexId:146},{name:"Moltres ★",dexId:146,shiny:!0}],baseStats:{hp:670,atk:39,ap:118,armor:23,attackSpeed:.88,range:2,maxMana:85,startMana:20},skill:{name:"Chama do Renascimento",description:"Fênix de sustentação: cura moderadamente aliados próximos (raio 2), acelera sua Vel. de Ataque e incendeia inimigos ao redor.",targetMode:"ally_heal_aoe",basePower:128,apScale:1.1,healAmount:92,radius:2,applyBurn:24,attackSpeedBuff:.22,color:"#fb7185"}},{id:"mewtwo",cost:5,rarityLabel:"Lendário",role:"Mago",basicVfxStyle:"psychic_orb",types:["Psíquico","Lendário"],stages:[{name:"Mewtwo",dexId:150},{name:"Mewtwo+",dexId:150},{name:"Mewtwo ★",dexId:150,shiny:!0}],baseStats:{hp:630,atk:43,ap:126,armor:22,attackSpeed:.92,range:5,maxMana:115,startMana:0},skill:{name:"Golpe Psíquico",description:"Começa zerado de PP e exige carga prolongada para liberar o poder genético supremo em todo o campo.",targetMode:"global",basePower:145,apScale:1.18,color:"#c084fc"}},{id:"gyarados",cost:5,rarityLabel:"Lendário",role:"Lutador",basicAttackName:"Cauda Aquática",basicVfxStyle:"bubble_stream",types:["Água","Voador"],stages:[{name:"Gyarados",dexId:130},{name:"Gyarados+",dexId:130},{name:"Gyarados ★",dexId:130,shiny:!0}],baseStats:{hp:675,atk:42,ap:118,armor:22,attackSpeed:.9,range:2,maxMana:95,startMana:10},skill:{name:"Fúria do Dragão",description:"Tempestade dracônica-aquática atinge uma grande área (raio 2) causando alto dano mágico e atordoando os inimigos.",targetMode:"aoe",basePower:162,apScale:1.18,radius:2,stunSeconds:.95,color:"#38bdf8"}},{id:"caterpie",cost:1,rarityLabel:"Selvagem",isWildOnly:!0,types:["Inseto"],stages:[{name:"Caterpie",dexId:10,types:["Inseto"]},{name:"Metapod",dexId:11,types:["Inseto"]},{name:"Butterfree",dexId:12,types:["Inseto","Voador"]}],baseStats:{hp:165,atk:12,ap:80,armor:5,attackSpeed:.62,range:1,maxMana:80,startMana:0},skill:{name:"Disparo de Teia",description:"Envolve o alvo em seda causando dano leve.",targetMode:"single",basePower:35,apScale:.6,color:"#a3e635"}},{id:"rattata",cost:1,rarityLabel:"Selvagem",isWildOnly:!0,types:["Normal"],stages:[{name:"Rattata",dexId:19},{name:"Raticate",dexId:20},{name:"Raticate",dexId:20}],baseStats:{hp:205,atk:17,ap:80,armor:6,attackSpeed:.76,range:1,maxMana:75,startMana:0},skill:{name:"Presa Rápida",description:"Mordida veloz contra o alvo.",targetMode:"single",basePower:46,apScale:.7,color:"#c084fc"}},{id:"pidgey",cost:1,rarityLabel:"Selvagem",isWildOnly:!0,types:["Normal","Voador"],stages:[{name:"Pidgey",dexId:16},{name:"Pidgeotto",dexId:17},{name:"Pidgeot",dexId:18}],baseStats:{hp:225,atk:19,ap:85,armor:7,attackSpeed:.78,range:2,maxMana:75,startMana:10},skill:{name:"Lufada de Vento",description:"Rajada aérea que atinge o oponente.",targetMode:"single",basePower:52,apScale:.75,color:"#cbd5e1"}},{id:"ekans",cost:2,rarityLabel:"Selvagem",isWildOnly:!0,types:["Veneno"],stages:[{name:"Ekans",dexId:23},{name:"Arbok",dexId:24},{name:"Arbok",dexId:24}],baseStats:{hp:385,atk:26,ap:90,armor:12,attackSpeed:.76,range:1,maxMana:70,startMana:15},skill:{name:"Presas Venenosas",description:"Ataca com veneno da Equipe Rocket.",targetMode:"single",basePower:78,apScale:.85,applyPoison:2,color:"#a855f7"}},{id:"koffing",cost:2,rarityLabel:"Selvagem",isWildOnly:!0,types:["Veneno"],stages:[{name:"Koffing",dexId:109},{name:"Weezing",dexId:110},{name:"Weezing",dexId:110}],baseStats:{hp:430,atk:24,ap:95,armor:16,attackSpeed:.72,range:2,maxMana:75,startMana:15},skill:{name:"Nuvem de Fumaça",description:"Espalha gás tóxico em área.",targetMode:"aoe",basePower:76,apScale:.9,radius:1,applyPoison:2,color:"#9333ea"}},{id:"boss_gyarados",cost:4,rarityLabel:"Selvagem",isWildOnly:!0,types:["Água","Voador"],stages:[{name:"Gyarados",dexId:130},{name:"Gyarados",dexId:130},{name:"Gyarados ★",dexId:130,shiny:!0}],baseStats:{hp:900,atk:48,ap:110,armor:22,attackSpeed:.84,range:2,maxMana:85,startMana:15},skill:{name:"Hiper Raio",description:"Raio devastador do Lago da Fúria.",targetMode:"aoe",basePower:155,apScale:1.15,radius:1,color:"#38bdf8"}}],at=Object.fromEntries(mc.map(i=>[i.id,i])),bt=mc.filter(i=>!i.isWildOnly);function Ct(i,e){return at[i].stages[e-1]}function tn(i,e=1){const t=at[i];if(!t)return[];const n=t.stages[e-1];return(n==null?void 0:n.types)??t.types}function ds(i){if(!at[i])return[];const t=new Set(tn(i,1));return tn(i,3).filter(n=>!t.has(n))}function Mn(i){const e=at[i];return e?e.role?e.role:e.baseStats.armor>=20||e.baseStats.hp>=350?"Tanque":e.baseStats.range<=1?"Lutador":e.baseStats.attackSpeed>=.85&&e.baseStats.ap<=115?"Atirador":"Mago":"Lutador"}const $a={gender:"male",skinColor:"#f5c7a3",hairColor:"#1f2937",outfitColor:"#2563eb",hatStyle:"cap",hairStyle:"spiky"},Wa=[{name:"Porcelana",hex:"#fde2cf"},{name:"Clara",hex:"#f5c7a3"},{name:"Dourada",hex:"#e2a679"},{name:"Morena",hex:"#c68655"},{name:"Bronze",hex:"#945b36"},{name:"Ébano",hex:"#5c3621"}],qa=[{name:"Preto",hex:"#1e2430"},{name:"Castanho",hex:"#5b3720"},{name:"Loiro",hex:"#eab308"},{name:"Ruivo",hex:"#c2410c"},{name:"Azul",hex:"#2563eb"},{name:"Roxo",hex:"#7c3aed"},{name:"Prata",hex:"#cbd5e1"},{name:"Verde",hex:"#15803d"}],Xa=[{name:"Vermelho Red",hex:"#dc2626"},{name:"Azul Cerulean",hex:"#2563eb"},{name:"Verde Viridian",hex:"#16a34a"},{name:"Amarelo Raio",hex:"#eab308"},{name:"Roxo Gengar",hex:"#7c3aed"},{name:"Laranja Chama",hex:"#ea580c"},{name:"Rosa Mew",hex:"#db2777"},{name:"Preto Elite",hex:"#1e293b"}],sl="poketactics_kanto_accounts_v1",Ps="poketactics_kanto_session_v1";function al(){const i=Date.now(),e={};for(const t of bt)t.cost===1&&(e[t.id]={seenNormal:!0,seenShiny:!1,timesSeen:1,firstSeenAt:i});return e}class Ad{constructor(){k(this,"accounts",{});k(this,"current",null);k(this,"listeners",new Set);this.loadFromStorage()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(const e of this.listeners)e()}loadFromStorage(){try{const e=localStorage.getItem(sl);e&&(this.accounts=JSON.parse(e));const t=localStorage.getItem(Ps);if(t&&this.accounts[t]){this.current=this.accounts[t];for(const n of bt)n.cost===1&&!this.current.pokedex[n.id]&&(this.current.pokedex[n.id]={seenNormal:!0,seenShiny:!1,timesSeen:1,firstSeenAt:Date.now()})}}catch{this.accounts={},this.current=null}}persist(){try{localStorage.setItem(sl,JSON.stringify(this.accounts)),this.current&&!this.current.isGuest?localStorage.setItem(Ps,this.current.id):localStorage.removeItem(Ps)}catch{}}get currentAccount(){return this.current}getSavedUsernames(){return Object.values(this.accounts).filter(e=>!e.isGuest).map(e=>e.username)}login(e,t){const n=e.trim();if(n.length<2)return{ok:!1,error:"Digite um nome de Treinador com pelo menos 2 caracteres."};const s=n.toLowerCase(),a=this.accounts[s];return a?(a.password??"")!==t?{ok:!1,error:"Senha incorreta para este Treinador."}:(this.current=a,this.persist(),this.emit(),{ok:!0}):{ok:!1,error:'Treinador não encontrado. Clique em "Criar Conta" para cadastrar!'}}register(e,t){const n=e.trim();if(n.length<2||n.length>20)return{ok:!1,error:"O nome de Treinador deve ter entre 2 e 20 caracteres."};const s=n.toLowerCase();if(this.accounts[s])return{ok:!1,error:"Já existe um Treinador com esse nome. Faça login!"};const a={id:s,username:n,password:t,isGuest:!1,createdAt:Date.now(),stats:{matchesPlayed:0,wins:0,bestRound:"1-1"},pokedex:al(),trainerAppearance:{...$a},extraData:{}};return this.accounts[s]=a,this.current=a,this.persist(),this.emit(),{ok:!0}}loginAsGuest(){this.current={id:`guest_${Date.now()}`,username:"Convidado",isGuest:!0,createdAt:Date.now(),stats:{matchesPlayed:0,wins:0,bestRound:"1-1"},pokedex:al(),trainerAppearance:{...$a},extraData:{}},this.persist(),this.emit()}getTrainerAppearance(){var t;const e={...$a,...((t=this.current)==null?void 0:t.trainerAppearance)??{}};return e.hairStyle==="short"&&(e.hairStyle="spiky"),e}updateTrainerAppearance(e){const t={...this.getTrainerAppearance(),...e};return this.current&&(this.current.trainerAppearance=t,this.current.isGuest||(this.accounts[this.current.id]=this.current,this.persist()),this.emit()),t}logout(){this.current=null;try{localStorage.removeItem(Ps)}catch{}this.emit()}registerSighting(e,t){if(!this.current)return{isNewNormal:!1,isNewShiny:!1};const n=at[e];if(!n||n.isWildOnly)return{isNewNormal:!1,isNewShiny:!1};let s=this.current.pokedex[e],a=!1,r=!1;return s?(s.timesSeen+=1,s.seenNormal||(s.seenNormal=!0,a=!0),t&&!s.seenShiny&&(s.seenShiny=!0,r=!0)):(s={seenNormal:!0,seenShiny:t,timesSeen:1,firstSeenAt:Date.now()},this.current.pokedex[e]=s,a=!0,t&&(r=!0)),(a||r)&&(this.current.isGuest||(this.accounts[this.current.id]=this.current,this.persist()),this.emit()),{isNewNormal:a,isNewShiny:r}}recordMatchEnd(e,t){this.current&&(this.current.stats.matchesPlayed+=1,e&&(this.current.stats.wins+=1),this.current.stats.bestRound=t,this.current.isGuest||(this.accounts[this.current.id]=this.current,this.persist()),this.emit())}getPokedexCounts(){const e=bt.length;if(!this.current)return{seenNormal:0,seenShiny:0,total:e};let t=0,n=0;for(const s of bt){const a=this.current.pokedex[s.id];a!=null&&a.seenNormal&&(t+=1),a!=null&&a.seenShiny&&(n+=1)}return{seenNormal:t,seenShiny:n,total:e}}}const Gt=new Ad,Wi=new Map,Rs=new Map;function Pd(i,e){const t=Wi.get(i);t&&URL.revokeObjectURL(t);const n=URL.createObjectURL(e);return Wi.set(i,n),n}function Rd(){return Array.from(Wi.keys())}function Cd(i){const e=Wi.get(i);e&&URL.revokeObjectURL(e),Wi.delete(i)}async function rl(i){const e=Wi.get(i);if(e)return e;if(Rs.has(i))return Rs.get(i)??null;for(const t of["mp4","webm"]){const n=`/cutins/${i}.${t}`;try{const s=await fetch(n,{method:"HEAD"}),a=s.headers.get("content-type")||"";if(s.ok&&a.startsWith("video/"))return Rs.set(i,n),n}catch{}}return Rs.set(i,null),null}const gc=[{id:"boulder_badge",name:"Insígnia da Rocha",icon:"⛰️",color:"#d97706",description:"Todo o seu time recebe +5 Armadura e +28 HP permanentemente.",applyToPlayerUnit:i=>{i.armor+=5,i.maxHp+=28,i.hp+=28}},{id:"cascade_badge",name:"Insígnia da Cascata",icon:"💧",color:"#38bdf8",description:"Seus Pokémon iniciam cada combate com +7 PP inicial.",applyToPlayerUnit:i=>{i.mana=Math.min(i.maxMana,i.mana+7)}},{id:"thunder_badge",name:"Insígnia do Trovão",icon:"⚡",color:"#facc15",description:"Todo o seu time ganha +15% Velocidade de Ataque e +8% Chance de Crítico.",applyToPlayerUnit:i=>{i.attackSpeed*=1.15,i.critChance=Math.min(.65,i.critChance+.08)}},{id:"rainbow_badge",name:"Insígnia do Arco-Íris",icon:"🌿",color:"#4ade80",description:"Todo o seu time regenera +5 HP/s durante as batalhas.",applyToPlayerUnit:i=>{i.regenPerSec+=5}},{id:"soul_badge",name:"Insígnia da Alma",icon:"🔵",color:"#60a5fa",description:"Receba imediatamente 1× Great Ball e +4 Ouro!",instantGold:4,instantPokeball:"greatball"},{id:"marsh_badge",name:"Insígnia do Pântano",icon:"🔮",color:"#ec4899",description:"Todo o seu time recebe +8 Poder de Habilidade (AP).",applyToPlayerUnit:i=>{i.ap+=8}},{id:"volcano_badge",name:"Insígnia do Vulcão",icon:"🔥",color:"#f97316",description:"Todo o seu time ganha +4 ATK e +5 AP permanentemente.",applyToPlayerUnit:i=>{i.atk+=4,i.ap+=5}},{id:"earth_badge",name:"Insígnia da Terra",icon:"⚫",color:"#a855f7",description:"Receba imediatamente 1× Ultra Ball (Duplicador de Pokémon)!",instantPokeball:"ultraball"},{id:"weather_shift",name:"Mudança Climática",icon:"🌦️",color:"#67e8f9",description:"Altera o Clima da Arena para um novo clima sorteado e concede +5 Ouro!",instantGold:5,shiftWeather:!0},{id:"shiny_relic",name:"Relíquia Brilhante",icon:"✨",color:"#facc15",description:"Ultrarraro! Receba 1× Amuleto Shiny (torna qualquer Pokémon aliado Shiny!) + 3 Ouro.",instantPokeball:"shiny_charm",instantGold:3}],Na=Object.fromEntries(gc.map(i=>[i.id,i]));function Ld(i,e=!1,t=2){const n=e&&t>=3&&Math.random()<(t>=4?.2:.12),a=[...gc.filter(o=>o.id==="shiny_relic"?!1:!i.includes(o.id))],r=[];if(n){const o=Na.shiny_relic;o&&r.push(o)}for(;r.length<3&&a.length>0;){const o=Math.floor(Math.random()*a.length);r.push(a.splice(o,1)[0])}return r.sort(()=>Math.random()-.5)}const Id=[{id:"leftovers",name:"Leftovers",icon:"🍎",color:"#4ade80",description:"+95 HP e regenera 14 HP/s em combate.",bonuses:{hp:95,regenPerSec:14}},{id:"choice_specs",name:"Choice Specs",icon:"🕶️",color:"#c084fc",description:"+35 Poder de Habilidade (AP) e +15 PP inicial.",bonuses:{ap:35,startMana:15}},{id:"quick_claw",name:"Quick Claw",icon:"⚡",color:"#facc15",description:"+30% Velocidade de Ataque e +10 ATK.",bonuses:{attackSpeed:.3,atk:10}},{id:"rocky_helmet",name:"Rocky Helmet",icon:"🛡️",color:"#d97706",description:"+22 Armadura e +85 HP.",bonuses:{armor:22,hp:85}},{id:"muscle_band",name:"Muscle Band",icon:"🥊",color:"#ef4444",description:"+18 ATK e +15% Roubo de Vida.",bonuses:{atk:18,lifesteal:.15}},{id:"focus_sash",name:"Focus Sash",icon:"🎗️",color:"#f472b6",description:"+70 HP e sobrevive 1× a um golpe fatal com 25% HP.",bonuses:{hp:70,surviveFatalOnce:!0}},{id:"charcoal",name:"Charcoal",icon:"🔥",color:"#fb923c",description:"+24 AP, +12 ATK e +12% Vel. Ataque.",bonuses:{ap:24,atk:12,attackSpeed:.12}},{id:"mystic_water",name:"Mystic Water",icon:"💧",color:"#38bdf8",description:"+30 PP inicial e +22 AP (solta a skill bem mais rápido!).",bonuses:{startMana:30,ap:22}}],Rr=Object.fromEntries(Id.map(i=>[i.id,i])),ra={pokeball:{kind:"pokeball",name:"Poké Bola",color:"#ef4444",accent:"#ffffff",description:"Clique para capturar 1 Pokémon aleatório de custo 1 ou 2 direto no seu banco!"},greatball:{kind:"greatball",name:"Great Ball",color:"#2563eb",accent:"#ef4444",description:"Encontro na grama alta! Escolha 1 entre 3 Pokémon de custo 2 ou 3 para capturar."},ultraball:{kind:"ultraball",name:"Ultra Ball",color:"#1e293b",accent:"#facc15",description:"Duplicador (1★)! Cria uma cópia 1★ de um Pokémon aliado (custo 1–4) para acelerar evoluções."},masterball:{kind:"masterball",name:"Master Ball",color:"#7c3aed",accent:"#e879f9",description:"Duplicador Supremo (Roxa)! Clona qualquer Pokémon aliado EXATAMENTE como ele está (mantendo 1★/2★/3★ e Shiny) — inclusive Lendários!"},shiny_charm:{kind:"shiny_charm",name:"Amuleto Shiny",color:"#facc15",accent:"#67e8f9",description:"Item Ultrarraro (máx. 2/partida)! Transforma qualquer Pokémon aliado em sua versão SHINY (estético por enquanto — registra o Shiny na Pokédex!)."}},vc=[{type:"Fogo",color:"#f97316",icon:"🔥",description:"Pokémon de Fogo ganham Poder de Habilidade, Queimadura contínua e vigor flamejante em composições verticais.",tiers:[{count:2,summary:"+24 AP e Queimadura (22/s)"},{count:4,summary:"+58 AP, Queimadura (48/s) e +14% HP (Fogo)"}]},{type:"Água",color:"#38bdf8",icon:"💧",description:"Pokémon de Água regeneram PP (Mana) continuamente; em composições verticais, compartilham parte da energia com o time.",tiers:[{count:2,summary:"+3.5 PP/s para aliados de Água"},{count:4,summary:"+7 PP/s e +12 AP (Água) · +1.5 PP/s p/ o time"},{count:6,summary:"+11 PP/s, +26 AP e Escudo 110 (Água) · +3 PP/s p/ o time"}]},{type:"Gelo",color:"#67e8f9",icon:"❄️",description:"Pokémon de Gelo conjuram uma barreira glacial que concede Escudo, Armadura e leve Poder de Habilidade.",tiers:[{count:2,summary:"Escudo Glacial 75, +8 Armadura e +8 AP (Gelo)"},{count:3,summary:"Escudo Glacial 135, +15 Armadura e +16 AP (Gelo)"},{count:4,summary:"Escudo Glacial 205, +22 Armadura e +26 AP (Gelo)"}]},{type:"Grama",color:"#4ade80",icon:"🌿",description:"Pokémon de Grama ganham vitalidade extra e regeneram HP continuamente no campo de batalha.",tiers:[{count:2,summary:"+10% HP Máx e regenera 2.5% HP a cada 2s"},{count:3,summary:"+22% HP Máx, +12 Armadura e regenera 5% HP a cada 2s"}]},{type:"Elétrico",color:"#facc15",icon:"⚡",description:"Pokémon Elétricos atacam 1 alvo, mas com a sinergia sua energia ricocheteia para inimigos próximos dissipando parte do dano.",tiers:[{count:2,summary:"Ricochete em +1 alvo (65% dano), +16% Vel. Atq e Escudo 80"},{count:4,summary:"Ricochete em até +3 alvos (90%➔75%➔60%), +30% Vel. Atq e Escudo 165"}]},{type:"Veneno",color:"#a855f7",icon:"☠️",description:"Ativa o envenenamento nos ataques e habilidades de Pokémon Venenosos, drenando HP contínuo (+% HP máx) a cada 0.85s.",tiers:[{count:2,summary:"Aplica +1 acúmulo de Veneno (☠️) e +6% HP (Veneno)"},{count:4,summary:"Aplica +2 acúmulos de Veneno (☠️), +12% HP e +12 AP"},{count:6,summary:"Aplica +3 acúmulos (letal), +18% HP, +22 AP e +10 Armadura"}]},{type:"Voador",color:"#93c5fd",icon:"💨",description:"Concede Esquiva, Velocidade de Ataque e um Véu de Vento protetor.",tiers:[{count:2,summary:"+15% Esquiva, +14% Vel. Atq e Escudo 60"},{count:4,summary:"+30% Esquiva, +28% Vel. Atq e Escudo 135"},{count:6,summary:"+45% Esquiva, +46% Vel. Atq e Escudo 230"}]},{type:"Psíquico",color:"#ec4899",icon:"🔮",description:"Pokémon nas 2 fileiras de trás ganham Escudo Psíquico e bônus de Poder de Habilidade.",tiers:[{count:2,summary:"2 fileiras de trás: +20 AP e Escudo 65"},{count:4,summary:"2 fileiras de trás: +42 AP e Escudo 125"},{count:6,summary:"2 fileiras de trás: +85 AP, Escudo 225 e +4 PP/s"}]},{type:"Pedra",color:"#d97706",icon:"⛰️",description:"Pokémon nas 2 fileiras da frente recebem Escudo Rochoso e Armadura extra para tancar.",tiers:[{count:2,summary:"2 fileiras da frente: +18 Armadura e Escudo 120"},{count:4,summary:"2 fileiras da frente: +36 Armadura, Escudo 240 e +22% ATK (Pedra)"}]},{type:"Terra",color:"#ca8a04",icon:"🏜️",description:"Força tectônica de Kanto fortalece Pokémon de Terra com mais HP Máximo, Armadura e Ataque.",tiers:[{count:2,summary:"+14% HP, +14 Armadura e +14 ATK (Terra)"},{count:3,summary:"+26% HP, +28 Armadura e +28 ATK (Terra)"}]},{type:"Lutador",color:"#ef4444",icon:"🥊",description:"Fortalece as 2 fileiras da frente com Armadura, HP máximo e Dano de Ataque para segurar a linha de frente.",tiers:[{count:2,summary:"2 fileiras da frente: +16 Armadura, +105 HP, +15 ATK"},{count:3,summary:"2 fileiras da frente: +30 Armadura, +210 HP, +28 ATK"}]},{type:"Inseto",color:"#84cc16",icon:"🐛",description:"Enxame de Kanto concede Velocidade de Ataque, Roubo de Vida equilibrado, Crítico e agilidade defensiva.",tiers:[{count:2,summary:"+18% Vel. Atq, +8% Roubo de Vida, +12% Crítico e +10% HP"},{count:3,summary:"+32% Vel. Atq, +15% Roubo de Vida, +24% Crítico, +20% HP e +12 Armadura"}]},{type:"Dragão",color:"#6366f1",icon:"🐉",description:"Linhagem Dracônica única de Kanto: concede Escamas resistentes, vigor extra e alto Poder de Habilidade.",tiers:[{count:1,summary:"+16% HP, +26 Armadura e +28% AP (Dragão)"}]},{type:"Normal",color:"#cbd5e1",icon:"⭐",description:"Colosso de Kanto: robustez natural extraordinária na linha de frente.",tiers:[{count:1,summary:"+15% HP Máximo e +10 Armadura"}]},{type:"Lendário",color:"#fbbf24",icon:"👑",description:"Presença mística dos Lendários de Kanto amplifica seus atributos.",tiers:[{count:1,summary:"+10% HP, ATK e AP (Lendários)"},{count:2,summary:"+20% HP, ATK e AP (Lendários)"},{count:3,summary:"+35% HP, ATK e AP (Lendários)"}]}],mi=Object.fromEntries(vc.map(i=>[i.type,i])),Hn={Fogo:"#f97316",Água:"#38bdf8",Gelo:"#06b6d4",Grama:"#4ade80",Elétrico:"#facc15",Veneno:"#a855f7",Voador:"#93c5fd",Psíquico:"#ec4899",Pedra:"#d97706",Terra:"#ca8a04",Lutador:"#ef4444",Inseto:"#84cc16",Fantasma:"#7e22ce",Dragão:"#6366f1",Mítico:"#f472b6",Lendário:"#fbbf24",Normal:"#cbd5e1"},ga=[{id:"wind",name:"Ventos de Kanto",icon:"💨",favoredTypes:["Voador","Dragão"],bonusSummary:"+6% Vel. Atq e +4% Esquiva",description:"Correntes de ar favorecem ligeiramente Pokémon Voadores e Dragões.",accentColor:"#67e8f9",skyHex:662562,fogHex:662562,sunHex:14742270,particleHex:12248829,particleMode:"wind",applyToUnit:i=>{i.attackSpeed*=1.06,i.dodgeChance=Math.min(.6,i.dodgeChance+.04)}},{id:"sun",name:"Sol Forte",icon:"☀️",favoredTypes:["Fogo","Grama"],bonusSummary:"+8% AP e +5% HP",description:"Luz solar intensa dá uma leve vantagem a Pokémon de Fogo e Grama.",accentColor:"#fb923c",skyHex:1971728,fogHex:1971728,sunHex:16772565,particleHex:16628340,particleMode:"sun",applyToUnit:i=>{i.ap=Math.round(i.ap*1.08);const e=Math.round(i.maxHp*.05);i.maxHp+=e,i.hp+=e}},{id:"rain",name:"Chuva de Cerulean",icon:"🌧️",favoredTypes:["Água","Elétrico"],bonusSummary:"+5% Vel. Atq e +1.5 PP/s",description:"Chuva constante carrega sutilmente Pokémon de Água e Elétricos.",accentColor:"#38bdf8",skyHex:529700,fogHex:529700,sunHex:12248829,particleHex:8246268,particleMode:"rain",applyToUnit:i=>{i.attackSpeed*=1.05,i.manaPerSec+=1.5}},{id:"sandstorm",name:"Tempestade de Areia",icon:"🏜️",favoredTypes:["Pedra","Terra","Lutador"],bonusSummary:"+6 Armadura e +5% HP",description:"Grãos de areia fortalecem levemente a resistência de Pedra, Terra e Lutador.",accentColor:"#f59e0b",skyHex:1972240,fogHex:1972240,sunHex:16708551,particleHex:16569165,particleMode:"sand",applyToUnit:i=>{i.armor+=6;const e=Math.round(i.maxHp*.05);i.maxHp+=e,i.hp+=e}},{id:"mist",name:"Névoa de Lavender",icon:"🌫️",favoredTypes:["Fantasma","Psíquico","Veneno"],bonusSummary:"+6 AP e +3% Esquiva",description:"Bruma mística favorece discretamente Fantasmas, Psíquicos e Venenosos.",accentColor:"#c084fc",skyHex:1314337,fogHex:1314337,sunHex:15984895,particleHex:14202110,particleMode:"mist",applyToUnit:i=>{i.ap+=6,i.dodgeChance=Math.min(.6,i.dodgeChance+.03)}},{id:"hail",name:"Brisa Glacial",icon:"❄️",favoredTypes:["Gelo","Água","Lendário"],bonusSummary:"+3 Armadura e +4% HP",description:"Vento gélido concede leve robustez a Gelo, Água e Lendários.",accentColor:"#a5f3fc",skyHex:727588,fogHex:727588,sunHex:14742270,particleHex:14742270,particleMode:"snow",applyToUnit:i=>{i.armor+=3;const e=Math.round(i.maxHp*.04);i.maxHp+=e,i.hp+=e}}];Object.fromEntries(ga.map(i=>[i.id,i]));function Ya(i){const e=i?ga.filter(t=>t.id!==i):ga;return e[Math.floor(Math.random()*e.length)]}function Cr(i,e){e&&i.types.some(t=>e.favoredTypes.includes(t))&&e.applyToUnit(i)}function Dd(){return[{id:"player",name:"Você (Red)",title:"Treinador de Pallet",avatarDexId:25,isPlayer:!0,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:[]},{id:"bot_brock",name:"Brock",title:"Líder de Pewter",avatarDexId:76,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Pedra","Terra","Lutador"]},{id:"bot_misty",name:"Misty",title:"Líder de Cerulean",avatarDexId:9,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Água","Gelo"]},{id:"bot_surge",name:"Lt. Surge",title:"Líder de Vermilion",avatarDexId:26,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Elétrico","Voador"]},{id:"bot_erika",name:"Erika",title:"Líder de Celadon",avatarDexId:3,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Grama","Inseto","Veneno"]},{id:"bot_sabrina",name:"Sabrina",title:"Líder de Saffron",avatarDexId:65,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Psíquico","Fantasma"]},{id:"bot_blaine",name:"Blaine",title:"Líder de Cinnabar",avatarDexId:6,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Fogo","Voador"]},{id:"bot_gary",name:"Gary (Blue)",title:"Rival Campeão",avatarDexId:149,isPlayer:!1,hp:100,maxHp:100,level:2,gold:6,streak:0,eliminated:!1,preferredTypes:["Dragão","Lendário","Fogo"]}]}function Rt(i,e,t,n,s){return{uid:i,speciesId:e,stars:t,items:[],location:"board",row:n,col:s,benchIndex:-1}}function Ud(i,e){return i===1?!0:e===5}function Mi(i){const e=i.reduce((n,[,s])=>n+s,0);let t=Math.random()*e;for(const[n,s]of i)if(t-=s,t<=0)return n;return i[0][0]}function Nd(i,e){if(i===1&&e===1)return[Mi([["pokeball",85],["greatball",15]])];if(i===1&&e===2){const s=Math.random()<.35?2:1,a=[["pokeball",72],["greatball",26],["ultraball",2]];return Array.from({length:s},()=>Mi(a))}if(i===1){const s=Math.random()<.5?2:1,a=[["pokeball",52],["greatball",40],["ultraball",8]];return Array.from({length:s},()=>Mi(a))}if(i===2){const s=Math.random()<.55?2:1,a=[["greatball",68],["ultraball",28],["masterball",4]];return Array.from({length:s},()=>Mi(a))}if(i===3){const s=Math.random()<.6?2:1,a=[["greatball",42],["ultraball",48],["masterball",10]];return Array.from({length:s},()=>Mi(a))}const t=Math.random()<.65?2:1,n=[["greatball",22],["ultraball",54],["masterball",24]];return Array.from({length:t},()=>Mi(n))}function va(i,e){return i===1&&e===1?{title:"Rota 1 — Caterpies Selvagens",subtitle:"PvE 1-1 • Dropa Ouro + 1 Pokébola (Poké / chance de Great)",units:[Rt("pve_1_1_a","caterpie",1,2,2),Rt("pve_1_1_b","caterpie",1,2,4)],rewardGold:2,rewardItems:[],rewardPokeballs:["pokeball"]}:i===1&&e===2?{title:"Rota 1 — Emboscada de Rattata",subtitle:"PvE 1-2 • Dropa Ouro + 1–2 Pokébolas (Poké / Great)",units:[Rt("pve_1_2_a","rattata",1,2,1),Rt("pve_1_2_b","rattata",1,2,5),Rt("pve_1_2_c","caterpie",1,1,3)],rewardGold:2,rewardItems:[],rewardPokeballs:["pokeball"]}:i===1&&e===3?{title:"Rota 1 — Bando de Pidgey",subtitle:"PvE 1-3 • Dropa Ouro + 1–2 Pokébolas (Poké / Great / rara Ultra)",units:[Rt("pve_1_3_a","rattata",1,2,2),Rt("pve_1_3_b","rattata",1,2,4),Rt("pve_1_3_c","pidgey",1,0,1),Rt("pve_1_3_d","pidgey",1,0,5)],rewardGold:3,rewardItems:[],rewardPokeballs:["greatball"]}:i===2?{title:"Invasão da Equipe Rocket!",subtitle:"PvE 2-5 • Dropa 1–2 Pokébolas (mín. Great Ball!)",units:[Rt("pve_2_a","ekans",1,2,2),Rt("pve_2_b","ekans",1,2,4),Rt("pve_2_c","koffing",1,1,3),Rt("pve_2_d","rattata",2,2,0)],rewardGold:4,rewardItems:[],rewardPokeballs:["greatball"]}:i===3?{title:"Lago da Fúria — Gyarados Furioso!",subtitle:"Chefe PvE 3-5 • Dropa 1–2 Pokébolas (Great / Ultra / chance Master!)",units:[Rt("pve_3_boss","boss_gyarados",2,1,3),Rt("pve_3_a","poliwag",2,2,1),Rt("pve_3_b","poliwag",2,2,5)],rewardGold:5,rewardItems:[],rewardPokeballs:["ultraball"]}:{title:"Guardiões de Cerulean Cave",subtitle:`Chefe PvE ${i}-5 • Dropa 1–2 Pokébolas (mín. Great · alta chance Ultra/Master!)`,units:[Rt("pve_boss_1","boss_gyarados",2,1,2),Rt("pve_boss_2","snorlax",2,2,4),Rt("pve_boss_3","gastly",2,0,3)],rewardGold:6,rewardItems:[],rewardPokeballs:["ultraball"]}}function ol(i,e,t,n){const s=e===1?t:3+(e-2)*5+t,a=Math.min(10,Math.max(2,i.level)),r=s<=5?2:s<=8?3:s<=12?4:5,o=n?new Map(n):null,c=(d,p=1)=>!o||(o.get(d)??0)>=p,l=[],h=new Set;for(let d=0;d<a;d++){const p=bt.filter(C=>C.cost<=r&&C.types.some(O=>i.preferredTypes.includes(O))&&c(C.id,1)),f=bt.filter(C=>C.cost<=r&&c(C.id,1)),x=f.length>0?f:bt.filter(C=>c(C.id,1)),m=p.length>0&&Math.random()<.72?p:x;if(m.length===0)break;const u=m[Math.floor(Math.random()*m.length)];let v=1;const M=Math.min(.8,Math.max(0,(s-4)*.1)),y=Math.min(.24,Math.max(0,(s-11)*.055)),E=Math.random();if(E<y&&u.cost<=3&&c(u.id,9)?v=3:E<y+M&&c(u.id,3)&&(v=2),o){const C=v===3?9:v===2?3:1;o.set(u.id,Math.max(0,(o.get(u.id)??0)-C))}const T=u.role==="Tanque"||u.baseStats.range<=1;let g=T?3:0,S=3,L=!1;const R=T?[3,2,1,0]:[0,1,2,3],A=[3,2,4,1,5,0,6];for(const C of R){for(const O of A){const D=`${C},${O}`;if(!h.has(D)){g=C,S=O,h.add(D),L=!0;break}}if(L)break}l.push(Rt(`bot_${i.id}_${s}_${d}`,u.id,v,g,S))}return l}function kd(i,e,t){const n=i.filter(a=>!a.isPlayer&&!a.eliminated);for(const a of n){const r=Math.min(10,Math.max(2,t+2+(Math.random()<.28?1:0)));a.level<r&&(a.level=Math.min(10,a.level+1))}const s=n.filter(a=>a.id!==e);for(let a=0;a+1<s.length;a+=2){const r=s[a],o=s[a+1],c=Math.random()<.5,l=c?o:r,h=c?r:o,d=Math.max(4,Math.round(t*3+2+Math.random()*5));l.hp=Math.max(0,l.hp-d),l.streak=l.streak<0?l.streak-1:-1,h.streak=h.streak>0?h.streak+1:1,l.hp<=0&&(l.eliminated=!0)}}const zn=8,ms=7,nn=4;function ll(i,e){const t=e-(i-(i&1)>>1),n=i,s=-t-n;return{q:t,r:n,s}}function an(i,e){const t=ll(i.row,i.col),n=ll(e.row,e.col);return Math.max(Math.abs(t.q-n.q),Math.abs(t.r-n.r),Math.abs(t.s-n.s))}function Fd(i,e){return i>=0&&i<zn&&e>=0&&e<ms}function Od(i,e){const n=(i&1)===1?[[0,1],[0,-1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,1],[0,-1],[-1,-1],[-1,0],[1,-1],[1,0]],s=[];for(const[a,r]of n){const o=i+a,c=e+r;Fd(o,c)&&s.push({row:o,col:c})}return s}function zi(i,e){return`${i},${e}`}function Bd(i,e,t){const n=zi(e.row,e.col),s=[{coord:i,firstStep:null}],a=new Set([zi(i.row,i.col)]);let r=null,o=an(i,e);for(;s.length>0;){const c=s.shift(),l=Od(c.coord.row,c.coord.col);l.sort((h,d)=>an(h,e)-an(d,e));for(const h of l){const d=zi(h.row,h.col);if(d===n)return c.firstStep;if(a.has(d)||t.has(d))continue;a.add(d);const p=c.firstStep??h,f=an(h,e);f<o&&(o=f,r=p),s.push({coord:h,firstStep:p})}}return r}function xa(i){const e=new Map;for(const s of i){const a=e.get(s.speciesId);(!a||s.stars>a)&&e.set(s.speciesId,s.stars)}const t=new Map;for(const[s,a]of e){const r=tn(s,a);for(const o of r)t.set(o,(t.get(o)??0)+1)}const n=[];for(const s of vc){const a=t.get(s.type)??0;if(a===0)continue;let r=-1,o=null;for(let c=0;c<s.tiers.length;c++)a>=s.tiers[c].count?r=c:o===null&&(o=s.tiers[c].count);n.push({type:s.type,count:a,activeTierIndex:r,nextThreshold:o,def:s})}return n.sort((s,a)=>{const r=s.activeTierIndex>=0?1:0,o=a.activeTierIndex>=0?1:0;return r!==o?o-r:s.activeTierIndex!==a.activeTierIndex?a.activeTierIndex-s.activeTierIndex:a.count-s.count}),n}function Hd(i,e){const t=a=>i.types.includes(a),n=i.team==="player"?i.row===4||i.row===5:i.row===2||i.row===3,s=i.team==="player"?i.row===6||i.row===7:i.row===0||i.row===1;for(const a of e){if(a.activeTierIndex<0)continue;const r=a.activeTierIndex;switch(a.type){case"Fogo":if(t("Fogo")&&(i.ap+=r===0?24:58,i.burnOnHit=Math.max(i.burnOnHit,r===0?22:48),r>=1)){const o=Math.round(i.maxHp*.14);i.maxHp+=o,i.hp+=o}break;case"Água":r===0&&t("Água")?i.manaPerSec+=3.5:r===1?(i.manaPerSec+=t("Água")?7:1.5,t("Água")&&(i.ap+=12)):r>=2&&(i.manaPerSec+=t("Água")?11:3,t("Água")&&(i.ap+=26,i.shield+=110));break;case"Gelo":t("Gelo")&&(i.shield+=r===0?75:r===1?135:205,i.armor+=r===0?8:r===1?15:22,i.ap+=r===0?8:r===1?16:26);break;case"Grama":if(t("Grama")){const o=Math.round(i.maxHp*(r===0?.1:.22));i.maxHp+=o,i.hp+=o,r>=1&&(i.armor+=12);const c=r===0?.0125:.025;i.regenPerSec+=i.maxHp*c}break;case"Elétrico":t("Elétrico")&&(r===0?(i.attackSpeed*=1.16,i.electricBounceCount=1,i.electricBounceDecay=.65,i.shield+=80):(i.attackSpeed*=1.3,i.electricBounceCount=3,i.electricBounceDecay=.9,i.shield+=165));break;case"Veneno":if(t("Veneno")){i.poisonOnHit+=r===0?1:r===1?2:3;const o=Math.round(i.maxHp*(r===0?.06:r===1?.12:.18));i.maxHp+=o,i.hp+=o,r===1?i.ap+=12:r>=2&&(i.ap+=22,i.armor+=10)}break;case"Voador":t("Voador")&&(i.dodgeChance=Math.min(.6,i.dodgeChance+(r===0?.15:r===1?.3:.45)),i.attackSpeed*=r===0?1.14:r===1?1.28:1.46,i.shield+=r===0?60:r===1?135:230);break;case"Psíquico":s&&(i.shield+=r===0?65:r===1?125:225,i.ap+=r===0?20:r===1?42:85,r>=2&&(i.manaPerSec+=4));break;case"Pedra":n&&(i.armor+=r===0?18:36,i.shield+=r===0?120:240,i.frontlineGuardTimer=Math.max(i.frontlineGuardTimer,7),i.aggroPriority+=1.5),r>=1&&t("Pedra")&&(i.atk=Math.round(i.atk*1.22));break;case"Terra":if(t("Terra")){const o=Math.round(i.maxHp*(r===0?.14:.26));i.maxHp+=o,i.hp+=o,i.armor+=r===0?14:28,i.atk+=r===0?14:28}break;case"Lutador":if(n){i.armor+=r===0?16:30,i.atk+=r===0?15:28;const o=r===0?105:210;i.maxHp+=o,i.hp+=o,i.frontlineGuardTimer=Math.max(i.frontlineGuardTimer,7),i.aggroPriority+=1.2}break;case"Inseto":if(t("Inseto")){i.attackSpeed*=r===0?1.18:1.32,i.lifesteal+=r===0?.08:.15,i.critChance=Math.min(.75,i.critChance+(r===0?.12:.24));const o=Math.round(i.maxHp*(r===0?.1:.2));i.maxHp+=o,i.hp+=o,r>=1&&(i.armor+=12)}break;case"Dragão":if(t("Dragão")){const o=Math.round(i.maxHp*.16);i.maxHp+=o,i.hp+=o,i.armor+=26,i.ap=Math.round(i.ap*1.28)}break;case"Normal":if(t("Normal")){const o=Math.round(i.maxHp*.15);i.maxHp+=o,i.hp+=o,i.armor+=10}break;case"Lendário":if(t("Lendário")){const o=r===0?1.1:r===1?1.2:1.35;i.maxHp=Math.round(i.maxHp*o),i.hp=i.maxHp,i.atk=Math.round(i.atk*o),i.ap=Math.round(i.ap*o)}break}}}let Gd=1;function Ao(i){return`${i}_${Gd++}`}function Lr(i,e,t){const n=at[i.speciesId],s=Ct(i.speciesId,i.stars),a=i.stars===1?1:i.stars===2?1.7:2.65,r=i.stars===1?1:i.stars===2?1.5:2.2;let o=Math.round(n.baseStats.hp*a),c=Math.round(n.baseStats.atk*r),l=n.baseStats.ap+(i.stars-1)*10,h=n.baseStats.armor+(i.stars-1)*4,d=n.baseStats.attackSpeed,p=n.baseStats.startMana,f=0,x=0,_=!1;for(const y of i.items){const E=Rr[y];E&&(E.bonuses.hp&&(o+=E.bonuses.hp),E.bonuses.atk&&(c+=E.bonuses.atk),E.bonuses.ap&&(l+=E.bonuses.ap),E.bonuses.armor&&(h+=E.bonuses.armor),E.bonuses.attackSpeed&&(d*=1+E.bonuses.attackSpeed),E.bonuses.startMana&&(p+=E.bonuses.startMana),E.bonuses.regenPerSec&&(f+=E.bonuses.regenPerSec),E.bonuses.lifesteal&&(x+=E.bonuses.lifesteal),E.bonuses.surviveFatalOnce&&(_=!0))}const m=Mn(i.speciesId),u=e==="player"&&(i.row===nn||i.row===nn+1)||e==="enemy"&&(i.row===nn-1||i.row===nn-2),v=m==="Tanque"?1:m==="Lutador"?.5:0,M={uid:i.uid,speciesId:i.speciesId,team:e,stars:i.stars,name:s.name,dexId:s.dexId,shiny:!!(i.isShiny||s.shiny),types:[...tn(i.speciesId,i.stars)],items:[...i.items],row:i.row,col:i.col,x:i.col,y:i.row,hp:o,maxHp:o,shield:0,mana:Math.min(n.baseStats.maxMana,p),maxMana:n.baseStats.maxMana,atk:c,ap:l,armor:h,attackSpeed:d,range:n.baseStats.range,isFrontline:u,aggroPriority:v,frontlineGuardTimer:0,critChance:m==="Tanque"?.05:m==="Atirador"?.24:m==="Lutador"?.2:.14,dodgeChance:0,lifesteal:x,regenPerSec:f,manaPerSec:0,burnOnHit:0,poisonOnHit:0,electricBounceCount:0,electricBounceDecay:.55,focusSashReady:_,attackCooldown:.25+Math.random()*.2,moveCooldown:0,stunTimer:0,rootTimer:0,poisonStacks:0,poisonTickTimer:.85,lastPoisonerUid:null,burnTimer:0,burnDps:0,regenTimer:1,castFlash:0,hitFlash:0,lungeTimer:0,lungeTargetX:i.col,lungeTargetY:i.row,animState:"idle",animTimer:0,animDuration:0,attackKind:n.baseStats.range>1?"ranged":"melee",walkCycle:0,facing:e==="player"?-1:1,alive:!0,damageDealt:0};return Hd(M,t),M}function cl(i,e,t,n,s,a=null,r=[]){const o=xa(i),c=t?[]:xa(e),l=i.map(x=>{var m,u;const _=Lr(x,"player",o);Cr(_,a);for(const v of r)(u=(m=Na[v])==null?void 0:m.applyToPlayerUnit)==null||u.call(m,_);return _}),h=e.map(x=>{const _=Lr(x,"enemy",c);return Cr(_,a),_}),d=[...l,...h],p={isPve:t,opponentName:n,opponentSubtitle:s,units:d,projectiles:[],floatingTexts:[],rings:[],vfxQueue:[],elapsed:0,maxDuration:50,finished:!1,winner:null,playerSynergies:o,enemySynergies:c},f=(x,_)=>{const m=new Set(_.filter(u=>u.activeTierIndex>=0).map(u=>u.type));for(const u of x){const v=u.team==="player"?u.row===4||u.row===5:u.row===2||u.row===3,M=u.team==="player"?u.row===6||u.row===7:u.row===0||u.row===1;m.has("Gelo")&&u.types.includes("Gelo")?wt(p,"frost_barrier",u.x,u.y,u.x,u.y,"#67e8f9",1,1.1):m.has("Terra")&&u.types.includes("Terra")?wt(p,"earth_spike",u.x,u.y,u.x,u.y,"#ca8a04",.9,.9):m.has("Inseto")&&u.types.includes("Inseto")?wt(p,"bug_swarm",u.x,u.y,u.x,u.y,"#84cc16",.9,.9):(m.has("Pedra")||m.has("Lutador"))&&v?wt(p,"shield_dome",u.x,u.y,u.x,u.y,"#f59e0b",.85,.85):m.has("Psíquico")&&M&&wt(p,"shield_dome",u.x,u.y,u.x,u.y,"#ec4899",.85,.85)}};return f(l,o),f(h,c),p}function wt(i,e,t,n,s,a,r,o=1,c=1){i.vfxQueue.push({id:Ao("vfx"),style:e,fromX:t,fromY:n,toX:s,toY:a,color:r,radius:o,intensity:c})}function zd(i){switch(i){case"pikachu":return"lightning";case"voltorb":case"electabuzz":return"static_pulse";case"magnemite":return"electric_laser";case"zapdos":return"sky_thunder";case"charmander":case"vulpix":return"flamethrower";case"growlithe":return"fire_burst";case"moltres":return"phoenix_blessing";case"poliwag":case"tentacool":return"bubble_stream";case"squirtle":case"omanyte":case"gyarados":case"boss_gyarados":return"water_splash";case"shellder":return"icicle_barrage";case"articuno":case"lapras":case"jynx":return"ice_storm";case"bulbasaur":return"vine_snare";case"paras":return"pollen_bloom";case"venonat":return"bug_swarm";case"exeggcute":return"solar_beam";case"abra":case"slowpoke":case"mew":case"mewtwo":return"psychic_wave";case"gastly":return"shadow_blast";case"rhyhorn":return"earth_spike";case"geodude":case"snorlax":return"rock_quake";case"machop":case"mankey":case"scyther":case"aerodactyl":case"pidgey":case"rattata":return"cross_slash";case"dratini":return"meteor";case"zubat":return"poison_dart";case"nidoran":case"ekans":case"koffing":case"caterpie":return"poison_burst";default:return"psychic_wave"}}function xc(i,e,t,n,s){if(e.electricBounceCount<=0||n<=0)return;const a=new Set([t.uid]);let r=t;const o=e.electricBounceCount>=3?[.8,.65,.5]:[e.electricBounceDecay];for(let c=0;c<o.length;c++){const l=i.units.filter(d=>d.alive&&d.team!==e.team&&!a.has(d.uid)&&an({row:r.row,col:r.col},{row:d.row,col:d.col})<=2).sort((d,p)=>an({row:r.row,col:r.col},{row:d.row,col:d.col})-an({row:r.row,col:r.col},{row:p.row,col:p.col}))[0];if(!l)break;a.add(l.uid);const h=Math.max(8,Math.round(n*o[c]));wt(i,"lightning",r.x,r.y,l.x,l.y,"#fde047",.7,.85),Gn(i,e,l,h,s,"#fde047",!1),r=l}}function gi(i,e,t,n,s,a=!1){i.floatingTexts.push({id:Ao("ft"),x:e+(Math.random()-.5)*.25,y:t-.2,text:n,color:s,life:1,big:a})}function Gn(i,e,t,n,s,a,r=!1,o){if(!t.alive)return 0;let c=!1,l=n;r&&e&&Math.random()<e.critChance&&(c=!0,l=Math.round(n*1.45));const d=i.elapsed>=25?1.45:1,p=s?100/(100+t.armor*.45):100/(100+t.armor);let f=Math.max(5,Math.round(l*p*d));if(t.shield>0){const _=Math.min(t.shield,f);t.shield-=_,f-=_}t.hp-=f,o||(t.hitFlash=.16);const x=o?1:t.aggroPriority>=1?6:4;if(t.mana=Math.min(t.maxMana,t.mana+x),e&&(e.damageDealt+=f,e.lifesteal>0&&f>0&&!o)){const _=i.elapsed>=25?.45:1,m=Math.min(Math.round(e.maxHp*.14),Math.round(f*e.lifesteal*_));m>0&&(e.hp=Math.min(e.maxHp,e.hp+m),e.types.includes("Inseto")&&m>=4&&wt(i,"heal_sparkle",e.x,e.y,e.x,e.y,"#84cc16",.6,.7))}return gi(i,t.x,t.y,c?`💥${f}!`:o?`${o}-${f}`:`-${f}`,c?"#facc15":a??(s?"#f472b6":"#f8fafc"),c||f>=220),c&&wt(i,"crit_spark",t.x,t.y,t.x,t.y,"#facc15",1,1.5),t.hp<=0&&(t.focusSashReady?(t.focusSashReady=!1,t.hp=Math.max(1,Math.round(t.maxHp*.25)),gi(i,t.x,t.y-.35,"FOCUS SASH!","#f472b6",!0)):(t.hp=0,t.alive=!1)),f}function oa(i,e,t){if(!e.alive||t<=0)return;const n=i.elapsed>=25?.45:1,s=Math.min(t*n,e.maxHp*.3),a=Math.min(e.maxHp-e.hp,Math.round(s));a<=0||(e.hp+=a,gi(i,e.x,e.y,`+${a}`,"#4ade80"),wt(i,"heal_sparkle",e.x,e.y,e.x,e.y,"#4ade80",.85,.9))}function Vd(i,e){const t=e.filter(o=>o.alive&&o.team!==i.team);if(t.length===0)return null;const n=t.filter(o=>an({row:i.row,col:i.col},{row:o.row,col:o.col})<=i.range),s=n.length>0?n:t;let a=null,r=1/0;for(const o of s){const l=an({row:i.row,col:i.col},{row:o.row,col:o.col})-o.aggroPriority*.25;l<r&&(r=l,a=o)}return a}function $d(i,e,t,n){var _,m;const s=at[e.speciesId],a=s.skill;e.mana=0,e.castFlash=.6,e.animState="cast",e.animDuration=.6,e.animTimer=.6;const r=e.stars===1?1:e.stars===2?1.45:2.15,o=e.stars===1?1:e.stars===2?1.32:1.72,c=1+Math.max(0,(e.ap-100)/100)*.55,l=Math.round(a.basePower*r*(e.ap/100)*a.apScale);(_=n.onSfx)==null||_.call(n,"skill"),gi(i,e.x,e.y-.45,`${a.name}!`,a.color,!0),(e.team==="player"||s.cost>=4)&&((m=n.onCutIn)==null||m.call(n,{id:Ao("cutin"),kind:"ultimate",speciesId:e.speciesId,pokemonName:e.name,dexId:e.dexId,shiny:e.shiny,stars:e.stars,title:a.name.toUpperCase(),subtitle:`${e.name} (${e.stars}★) • ${s.types.join(" / ")}`,accentColor:a.color,videoKey:`ult-${e.speciesId}`}));const h=i.units.filter(u=>u.alive&&u.team!==e.team),d=i.units.filter(u=>u.alive&&u.team===e.team),p=zd(e.speciesId),f=s.cost>=4||e.stars>=3?2:1.35;a.shieldAmount&&(e.shield+=Math.round(a.shieldAmount*r*(e.ap/100)),wt(i,"shield_dome",e.x,e.y,e.x,e.y,a.color,1.1,1.2)),a.attackSpeedBuff&&(e.attackSpeed=Math.min(3.5,e.attackSpeed*(1+a.attackSpeedBuff)));const x=u=>{var v;if(a.stunSeconds&&(u.stunTimer=Math.max(u.stunTimer,a.stunSeconds)),a.rootSeconds){const M=e.stars===3?a.rootSeconds*1.45:e.stars===2?a.rootSeconds*1.15:a.rootSeconds;u.rootTimer=Math.max(u.rootTimer,M),gi(i,u.x,u.y-.3,"🌿 PRESO!","#4ade80")}e.poisonOnHit>0?(u.poisonStacks=Math.min(12,u.poisonStacks+e.poisonOnHit),u.lastPoisonerUid=e.uid):a.applyPoison&&((v=at[e.speciesId])!=null&&v.isWildOnly)&&(u.poisonStacks=Math.min(12,u.poisonStacks+a.applyPoison),u.lastPoisonerUid=e.uid),a.applyBurn&&(u.burnTimer=Math.max(u.burnTimer,4),u.burnDps=Math.max(u.burnDps,a.applyBurn))};switch(e.lungeTimer=.28,e.lungeTargetX=t.x,e.lungeTargetY=t.y,a.targetMode){case"single":{wt(i,p,e.x,e.y,t.x,t.y,a.color,1.1,f);const u=Gn(i,e,t,l,!0,a.color);x(t),e.electricBounceCount>0&&u>0&&xc(i,e,t,l,!0),a.healAmount&&oa(i,e,a.healAmount*r);break}case"aoe":case"self_heal_aoe":case"shield_aoe":{const u=e.speciesId==="bulbasaur"&&e.stars>=3,v=a.targetMode==="shield_aoe"||a.targetMode==="self_heal_aoe"&&!a.rootSeconds?{row:e.row,col:e.col}:{row:t.row,col:t.col},M=(a.radius??1)+(u?1:0);wt(i,p,e.x,e.y,v.col,v.row,a.color,M+.7,u?2.1:f),a.targetMode==="self_heal_aoe"&&a.healAmount&&oa(i,e,a.healAmount*o*c);for(const y of h)an(v,{row:y.row,col:y.col})<=M&&(Gn(i,e,y,l,!0,a.color),x(y));break}case"ally_heal_aoe":{const u=a.radius??2;wt(i,p,e.x,e.y,t.x,t.y,a.color,u+.5,f);for(const v of d)an({row:e.row,col:e.col},{row:v.row,col:v.col})<=u&&oa(i,v,(a.healAmount??80)*o*c);Gn(i,e,t,l,!0,a.color),x(t);break}case"chain":{const u=a.chainCount??3,v=[...h].sort((E,T)=>an({row:t.row,col:t.col},{row:E.row,col:E.col})-an({row:t.row,col:t.col},{row:T.row,col:T.col}));let M=e.x,y=e.y;for(const E of v.slice(0,u))wt(i,p,M,y,E.x,E.y,a.color,1,f),Gn(i,e,E,l,!0,a.color),x(E),M=E.x,y=E.y;break}case"global":{wt(i,p,e.x,e.y,3,3.5,a.color,3.6,2.2);for(const u of h)wt(i,p,e.x,e.y,u.x,u.y,a.color,1.2,1.6),Gn(i,e,u,l,!0,a.color),x(u);break}}}function Wd(i,e,t={}){var c,l,h;if(i.finished)return;const n=i.elapsed>=25;i.elapsed+=e,!n&&i.elapsed>=25&&gi(i,3,3.5,"⚡ FRENESI! +VELOCIDADE & DANO!","#facc15",!0);for(const d of i.projectiles)d.progress+=e*(d.isSkill?3.2:4.5);i.projectiles=i.projectiles.filter(d=>d.progress<1);for(const d of i.rings)d.progress+=e*2.2;i.rings=i.rings.filter(d=>d.progress<1);for(const d of i.floatingTexts)d.life-=e*1.15,d.y-=e*.55;i.floatingTexts=i.floatingTexts.filter(d=>d.life>0);const s=i.elapsed>=25?1.65:1,a=new Set;for(const d of i.units)d.alive&&a.add(zi(d.row,d.col));for(const d of i.units){if(!d.alive)continue;d.x+=(d.col-d.x)*Math.min(1,e*7.4),d.y+=(d.row-d.y)*Math.min(1,e*7.4),d.hitFlash>0&&(d.hitFlash=Math.max(0,d.hitFlash-e)),d.castFlash>0&&(d.castFlash=Math.max(0,d.castFlash-e)),d.lungeTimer>0&&(d.lungeTimer=Math.max(0,d.lungeTimer-e)),d.animTimer>0&&(d.animTimer=Math.max(0,d.animTimer-e)),d.frontlineGuardTimer>0&&(d.frontlineGuardTimer=Math.max(0,d.frontlineGuardTimer-e));const p=Math.hypot(d.col-d.x,d.row-d.y);if(d.animTimer<=0&&(p>.045?(d.animState="walk",d.walkCycle+=e):d.animState="idle"),d.manaPerSec>0&&(d.mana=Math.min(d.maxMana,d.mana+d.manaPerSec*e)),d.regenPerSec>0&&(d.regenTimer-=e,d.regenTimer<=0&&(d.regenTimer=1,oa(i,d,d.regenPerSec))),d.poisonStacks>0&&(d.poisonTickTimer-=e,d.poisonTickTimer<=0)){d.poisonTickTimer=.85;const _=d.lastPoisonerUid?i.units.find(v=>v.uid===d.lastPoisonerUid)??null:null,m=Math.round(d.maxHp*.012*Math.min(d.poisonStacks,6)),u=d.poisonStacks*11+m;if(wt(i,"poison_tick",d.x,d.y,d.x,d.y,"#c084fc",.6,.8),Gn(i,_,d,u,!0,"#c084fc",!1,"☠️"),!d.alive)continue}if(d.burnTimer>0&&(d.burnTimer-=e,Math.floor(d.burnTimer+e)!==Math.floor(d.burnTimer)&&(Gn(i,null,d,d.burnDps,!0,"#fb923c",!1,"🔥"),!d.alive)))continue;if(d.rootTimer>0&&(d.rootTimer=Math.max(0,d.rootTimer-e)),d.stunTimer>0){d.stunTimer=Math.max(0,d.stunTimer-e);continue}const f=Vd(d,i.units);if(!f)continue;d.facing=f.col>=d.col?1:-1;const x=an({row:d.row,col:d.col},{row:f.row,col:f.col});if(d.mana>=d.maxMana&&x<=d.range){$d(i,d,f,t);continue}if(x<=d.range){if(d.attackCooldown-=e*s,d.attackCooldown<=0){d.attackCooldown=1/Math.max(.25,d.attackSpeed),d.mana=Math.min(d.maxMana,d.mana+10);const _=Math.min(.38,.72/Math.max(.5,d.attackSpeed));d.animState="attack",d.animDuration=_,d.animTimer=_,d.lungeTimer=_,d.lungeTargetX=f.x,d.lungeTargetY=f.y;const m=((c=at[d.speciesId])==null?void 0:c.skill.color)??"#f8fafc";if(f.dodgeChance>0&&Math.random()<f.dodgeChance)gi(i,f.x,f.y,"ESQUIVA!","#93c5fd");else{const u=(l=at[d.speciesId])==null?void 0:l.basicVfxStyle;u?wt(i,u,d.x,d.y,f.x,f.y,m,.75,.95):d.range>1?wt(i,"ranged_orb",d.x,d.y,f.x,f.y,m,.7,.9):wt(i,"melee_slash",d.x,d.y,f.x,f.y,m,.75,.9),(h=t.onSfx)==null||h.call(t,"hit"),Gn(i,d,f,d.atk,!1,void 0,!0),d.poisonOnHit>0&&f.alive&&(f.poisonStacks=Math.min(12,f.poisonStacks+d.poisonOnHit),f.lastPoisonerUid=d.uid),d.burnOnHit>0&&f.alive&&(f.burnTimer=Math.max(f.burnTimer,3),f.burnDps=Math.max(f.burnDps,d.burnOnHit)),d.electricBounceCount>0&&xc(i,d,f,d.atk,!1)}}}else{if(d.rootTimer>0)continue;if(d.moveCooldown-=e,d.moveCooldown<=0){const _=Bd({row:d.row,col:d.col},{row:f.row,col:f.col},a);_?(wt(i,"walk_dust",d.x,d.y,d.x,d.y,"#cbd5e1",.4,.5),a.delete(zi(d.row,d.col)),d.row=_.row,d.col=_.col,a.add(zi(d.row,d.col)),d.moveCooldown=.5,d.animTimer<=0&&(d.animState="walk")):d.moveCooldown=.25}}}const r=i.units.filter(d=>d.team==="player"&&d.alive).length,o=i.units.filter(d=>d.team==="enemy"&&d.alive).length;if(r===0||o===0||i.elapsed>=i.maxDuration)if(i.finished=!0,o===0&&r>0)i.winner="player";else if(r===0)i.winner="enemy";else{const d=i.units.filter(f=>f.team==="player"&&f.alive).reduce((f,x)=>f+x.hp,0),p=i.units.filter(f=>f.team==="enemy"&&f.alive).reduce((f,x)=>f+x.hp,0);i.winner=d>=p?"player":"enemy"}}const Ir=9,On=10,Ka={1:26,2:22,3:18,4:12,5:10},_a={1:2,2:2,3:6,4:10,5:20,6:32,7:48,8:68,9:84,10:0},ya={1:[100,0,0,0,0],2:[100,0,0,0,0],3:[75,25,0,0,0],4:[55,30,15,0,0],5:[45,33,20,2,0],6:[30,40,25,5,0],7:[19,30,35,14,2],8:[15,22,28,28,7],9:[10,16,24,34,16],10:[5,10,20,37,28]};class qd{constructor(e){k(this,"isMultiplayer",!1);k(this,"stage",1);k(this,"subRound",1);k(this,"phase","prep");k(this,"prepTimer",30);k(this,"prepMaxDuration",30);k(this,"trainers",[]);k(this,"botBoards",new Map);k(this,"xp",0);k(this,"units",[]);k(this,"shop",[]);k(this,"shopLocked",!1);k(this,"unitPool",new Map);k(this,"pokeballs",[]);k(this,"maxShinyCharmsPerMatch",2);k(this,"shinyCharmsGranted",0);k(this,"itemBag",[]);k(this,"pendingGreatBall",null);k(this,"pendingStarterChoices",null);k(this,"starterPickTimer",10);k(this,"weather",Ya());k(this,"ownedBadges",[]);k(this,"pendingBadgeChoices",null);k(this,"combat",null);k(this,"currentPve",null);k(this,"currentOpponentBotId",null);k(this,"lastRoundSummary",null);k(this,"roundEndTimer",0);k(this,"uidSeq",1);k(this,"listeners",new Set);k(this,"cutInListener");k(this,"sfxListener");k(this,"toastListener");k(this,"pokeballGainListener");k(this,"pendingPokeballEvents",[]);k(this,"pokemonSeenListener");k(this,"matchEndListener");k(this,"playerDisplayName","Você (Red)");e&&(this.playerDisplayName=e),this.startNewMatch()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setCallbacks(e){var t;if(this.cutInListener=e.onCutIn,this.sfxListener=e.onSfx,this.toastListener=e.onToast,this.pokeballGainListener=e.onPokeballGained,this.pokemonSeenListener=e.onPokemonSeen,this.matchEndListener=e.onMatchEnd,this.pokeballGainListener&&this.pendingPokeballEvents.length>0){const n=[...this.pendingPokeballEvents];this.pendingPokeballEvents=[];for(const s of n)this.pokeballGainListener(s)}for(const n of this.boardUnits){const s=Ct(n.speciesId,n.stars);(t=this.pokemonSeenListener)==null||t.call(this,n.speciesId,!!s.shiny)}}emit(){for(const e of this.listeners)e()}toast(e,t="info"){var n;(n=this.toastListener)==null||n.call(this,{text:e,tone:t})}sfx(e){var t;(t=this.sfxListener)==null||t.call(this,e)}nextUid(e){return`${e}_${this.uidSeq++}`}get player(){return this.trainers[0]}get roundLabel(){return`${this.stage}-${this.subRound}`}get boardUnits(){return this.units.filter(e=>e.location==="board")}get benchUnits(){return this.units.filter(e=>e.location==="bench")}get activeSynergies(){return xa(this.boardUnits)}get nextRoundIsPve(){return Ud(this.stage,this.subRound)}get nextOpponentPreview(){if(this.nextRoundIsPve){const t=va(this.stage,this.subRound);return{title:t.title,subtitle:t.subtitle,isPve:!0}}const e=this.pickNextBotOpponent();return{title:`Duelo vs ${e?e.name:"Treinador"}`,subtitle:e?`${e.title} • Nível ${e.level}`:"Batalha da Liga",isPve:!1}}grantPokeball(e,t){if(e==="shiny_charm"){if(this.shinyCharmsGranted>=this.maxShinyCharmsPerMatch)return!1;this.shinyCharmsGranted+=1}const n=this.nextUid("pb");this.pokeballs.push({id:n,kind:e});const s=ra[e],a=e==="masterball"||e==="shiny_charm"?"legendary":e==="ultraball"?"epic":e==="greatball"?"uncommon":"common",r=e==="shiny_charm"?`Torna qualquer Pokémon SHINY! (${this.shinyCharmsGranted}/${this.maxShinyCharmsPerMatch} na partida)`:e==="masterball"?"Clona qualquer Pokémon mantendo as estrelas (até Lendários!)":e==="ultraball"?"Cria 1 cópia 1★ de um Pokémon aliado (Custo 1–4)":e==="greatball"?"Escolha 1 entre 3 Pokémon (Custo 2–3)":"Captura 1 Pokémon aleatório (Custo 1–2)",o={id:n,kind:e,name:s.name,subtitle:r,rarity:a,color:s.color,accent:s.accent,source:t};return this.pokeballGainListener?this.pokeballGainListener(o):this.pendingPokeballEvents.push(o),!0}rollStarterChoices(){const t=[...bt.filter(r=>r.cost===1)].sort(()=>Math.random()-.5),n=[],s=new Set,a=new Set;for(const r of t){if(n.length>=3)break;if(a.has(r.id))continue;const o=tn(r.id,1);if(o.some(l=>s.has(l)))continue;a.add(r.id);for(const l of o)s.add(l);const c=o[0];n.push({id:this.nextUid("sb"),speciesId:r.id,primaryType:c,types:[...o],color:Hn[c]??"#ef4444"})}return n}confirmStarterChoice(e){var c;if(!this.pendingStarterChoices)return!1;const t=this.pendingStarterChoices.find(l=>l.speciesId===e);if(!t)return!1;this.pendingStarterChoices=null,this.starterPickTimer=0,this.takeFromPool(t.speciesId,1);const n=Mn(t.speciesId),s=n==="Tanque"||n==="Lutador"?nn:nn+2;this.units.push({uid:this.nextUid("u"),speciesId:t.speciesId,stars:1,items:[],location:"board",row:s,col:3,benchIndex:-1}),this.takeFromPool(t.speciesId,1);const a=Ct(t.speciesId,1);(c=this.pokemonSeenListener)==null||c.call(this,t.speciesId,!!a.shiny),this.grantPokeball("pokeball","Kit Inicial");const r=Math.random()<.4?2:0;r>0&&(this.player.gold+=r);const o=r>0?"1 Poké Bola + 2g bônus":"1 Poké Bola inicial";return this.toast(`Clima da Arena: ${this.weather.icon} ${this.weather.name} (${this.weather.favoredTypes.join("/")} ${this.weather.bonusSummary})!`,"info"),this.toast(`Inicial escolhido: ${a.name} + ${o}!`,"success"),this.emit(),!0}copiesForStars(e){return e===1?1:e===2?3:9}releaseBotBoardToPool(e){const t=this.botBoards.get(e);if(t){for(const n of t)this.returnToPool(n.speciesId,this.copiesForStars(n.stars));this.botBoards.delete(e)}}refreshBotBoards(){for(const e of[...this.botBoards.keys()])this.releaseBotBoardToPool(e);for(const e of this.trainers){if(e.isPlayer||e.eliminated)continue;const t=ol(e,this.stage,this.subRound,this.unitPool);for(const n of t)this.takeFromPool(n.speciesId,this.copiesForStars(n.stars));this.botBoards.set(e.id,t)}}getRemainingPoolCount(e){return this.unitPool.get(e)??0}getMaxPoolCount(e){const t=at[e];return t?Ka[t.cost]:0}getBotBoard(e){return this.botBoards.get(e)??[]}getBotBoardForScouting(e){return(this.botBoards.get(e)??[]).map(n=>({...n,row:Math.max(nn,Math.min(zn-1,zn-1-n.row))}))}getBotSynergies(e){return xa(this.getBotBoard(e))}startNewMatch(){this.stage=1,this.subRound=1,this.phase="prep",this.prepMaxDuration=30,this.prepTimer=30,this.trainers=Dd(),this.trainers[0].name=this.playerDisplayName,this.xp=0,this.units=[],this.pokeballs=[],this.shinyCharmsGranted=0,this.pendingPokeballEvents=[],this.itemBag=[],this.pendingGreatBall=null,this.weather=Ya(),this.ownedBadges=[],this.pendingBadgeChoices=null,this.combat=null,this.currentPve=null,this.currentOpponentBotId=null,this.lastRoundSummary=null,this.shopLocked=!1,this.botBoards.clear(),this.unitPool.clear();for(const e of bt)this.unitPool.set(e.id,Ka[e.cost]);this.pendingStarterChoices=this.rollStarterChoices(),this.starterPickTimer=10,this.refreshBotBoards(),this.rollShop(!0),this.emit()}confirmStageBadgePick(e){if(!this.pendingBadgeChoices)return!1;const t=this.pendingBadgeChoices.find(n=>n.id===e);return t?(this.pendingBadgeChoices=null,t.shiftWeather||this.ownedBadges.push(t.id),t.instantGold&&(this.player.gold+=t.instantGold),t.instantPokeball&&this.grantPokeball(t.instantPokeball,t.name),t.shiftWeather?(this.weather=Ya(this.weather.id),this.toast(`${this.weather.icon} Novo Clima: ${this.weather.name} (${this.weather.favoredTypes.join("/")} ${this.weather.bonusSummary}) +5g!`,"legendary")):this.toast(`🏅 ${t.name} ativada: ${t.description}`,"legendary"),this.sfx("victory"),this.emit(),!0):!1}takeFromPool(e,t=1){const n=this.unitPool.get(e)??0;this.unitPool.set(e,Math.max(0,n-t))}returnToPool(e,t=1){const n=at[e];if(!n||n.isWildOnly)return;const s=Ka[n.cost],a=this.unitPool.get(e)??0;this.unitPool.set(e,Math.min(s,a+t))}pickSpeciesByOdds(){const e=ya[this.player.level]??ya[On],t=Math.random()*100;let n=0,s=1;for(let l=0;l<5;l++)if(n+=e[l],t<=n){s=l+1;break}let a=bt.filter(l=>l.cost===s&&(this.unitPool.get(l.id)??0)>0);if(a.length===0){const l=[1,2,3,4,5].sort((h,d)=>Math.abs(h-s)-Math.abs(d-s));for(const h of l){const d=bt.filter(p=>p.cost===h&&(this.unitPool.get(p.id)??0)>0);if(d.length>0){a=d;break}}}const r=a.length>0?a:bt.filter(l=>l.cost===s),o=r.reduce((l,h)=>l+Math.max(1,this.unitPool.get(h.id)??0),0);let c=Math.random()*o;for(const l of r)if(c-=Math.max(1,this.unitPool.get(l.id)??0),c<=0)return l.id;return r[0].id}rollShop(e=!1){if(this.phase==="victory"||this.phase==="defeat")return!1;if(!e){if(this.player.gold<2)return this.toast("Ouro insuficiente para atualizar a loja (custa 2g).","warning"),!1;this.player.gold-=2,this.sfx("reroll")}return this.shop=Array.from({length:5},()=>({speciesId:this.pickSpeciesByOdds(),purchased:!1})),this.shopLocked=!1,this.emit(),!0}toggleShopLock(){this.shopLocked=!this.shopLocked,this.sfx("click"),this.emit()}buyXp(){return this.player.level>=On?(this.toast(`Você já atingiu o Nível Máximo (${On})!`,"info"),!1):this.player.gold<4?(this.toast("Você precisa de 4 de ouro para comprar XP.","warning"),!1):(this.player.gold-=4,this.gainXp(4),this.sfx("buy"),this.emit(),!0)}gainXp(e){if(!(this.player.level>=On)){for(this.xp+=e;this.player.level<On&&this.xp>=_a[this.player.level];)this.xp-=_a[this.player.level],this.player.level+=1,this.toast(`Subiu para Nível ${this.player.level}! Agora você pode colocar ${this.player.level} Pokémon em campo.`,"success");this.player.level>=On&&(this.xp=0)}}findFreeBenchSlot(){const e=new Set(this.benchUnits.map(t=>t.benchIndex));for(let t=0;t<Ir;t++)if(!e.has(t))return t;return-1}wouldCompleteEvolution(e,t=1){return t>=3?!1:this.units.filter(s=>s.speciesId===e&&s.stars===t&&!(this.phase==="combat"&&s.location==="board")).length>=2}buyShopSlot(e){const t=this.shop[e];if(!t||t.purchased)return!1;const n=at[t.speciesId];if(this.player.gold<n.cost)return this.toast(`Ouro insuficiente! ${n.stages[0].name} custa ${n.cost}g.`,"warning"),!1;const s=this.findFreeBenchSlot(),a=this.wouldCompleteEvolution(n.id);return s===-1&&!a?(this.toast("Banco cheio! Venda um Pokémon ou coloque alguém no tabuleiro.","warning"),!1):(this.player.gold-=n.cost,t.purchased=!0,this.takeFromPool(n.id,1),this.addUnitToBench(n.id,s),this.sfx("buy"),this.checkEvolutions(),this.emit(),!0)}addUnitToBench(e,t,n=1,s=!1){const a={uid:this.nextUid("u"),speciesId:e,stars:n,isShiny:s||void 0,items:[],location:"bench",row:-1,col:-1,benchIndex:t};return this.units.push(a),a}getSellValue(e){const t=at[e.speciesId];return e.stars===1?t.cost:e.stars===2?Math.max(2,t.cost*3-(t.cost>1?1:0)):t.cost*9-2}sellUnit(e){const t=this.units.findIndex(r=>r.uid===e);if(t===-1)return!1;const n=this.units[t];if(this.phase==="combat"&&n.location==="board")return this.toast("Não é possível vender Pokémon que estão lutando em campo!","warning"),!1;const s=this.getSellValue(n);this.player.gold+=s;const a=n.stars===1?1:n.stars===2?3:9;this.returnToPool(n.speciesId,a);for(const r of n.items)this.itemBag.push({id:this.nextUid("it"),itemId:r});return this.units.splice(t,1),this.sfx("sell"),this.toast(`Vendeu ${Ct(n.speciesId,n.stars).name} por +${s}g.`,"info"),this.emit(),!0}checkEvolutions(){var t,n;let e=!0;for(;e;){e=!1;const s=new Map;for(const a of this.units){if(a.stars>=3||this.phase==="combat"&&a.location==="board")continue;const r=`${a.speciesId}::${a.stars}`,o=s.get(r)??[];o.push(a),s.set(r,o)}for(const[,a]of s){if(a.length<3)continue;a.sort((M,y)=>(M.location==="board"?0:1)-(y.location==="board"?0:1));const[r,o,c]=a,l=Ct(r.speciesId,r.stars),h=r.stars+1,d=Ct(r.speciesId,h),p=[...r.items,...o.items,...c.items];r.items=p.slice(0,3);for(const M of p.slice(3))this.itemBag.push({id:this.nextUid("it"),itemId:M});r.stars=h,(r.isShiny||o.isShiny||c.isShiny)&&(r.isShiny=!0),this.units=this.units.filter(M=>M.uid!==o.uid&&M.uid!==c.uid),r.location==="bench"&&r.benchIndex<0&&(r.benchIndex=Math.max(0,this.findFreeBenchSlot()));const f=at[r.speciesId],x=tn(r.speciesId,h-1),m=tn(r.speciesId,h).filter(M=>!x.includes(M)),u=m.length>0?` (+tipo ${m.join("/")}!)`:"",v=!!(r.isShiny||d.shiny);this.sfx("evolve"),r.location==="board"&&((t=this.pokemonSeenListener)==null||t.call(this,r.speciesId,v)),this.toast(`✨ EVOLUÇÃO! ${l.name} evoluiu para ${d.name}${v&&!d.shiny?" ★":""} (${h}★)${u}`,h===3||v?"legendary":"success"),(n=this.cutInListener)==null||n.call(this,{id:this.nextUid("evo"),kind:"evolution",speciesId:r.speciesId,pokemonName:d.name,fromName:l.name,dexId:d.dexId,fromDexId:l.dexId,shiny:v,stars:h,title:`EVOLUÇÃO ${h}★!`,subtitle:`${l.name} ➔ ${d.name}`,accentColor:f.skill.color,videoKey:`evo-${r.speciesId}-${h}`}),e=!0;break}}}moveUnitToBoard(e,t,n){var o,c;if(this.phase!=="prep")return this.toast("Aguarde o fim do combate para reposicionar o tabuleiro.","warning"),!1;if(t<nn||t>=zn||n<0||n>=ms)return!1;const s=this.units.find(l=>l.uid===e);if(!s)return!1;const a=this.units.find(l=>l.location==="board"&&l.row===t&&l.col===n&&l.uid!==e);if(a){if(s.location==="board"){const l=s.row,h=s.col;s.row=t,s.col=n,a.row=l,a.col=h}else{const l=s.benchIndex;s.location="board",s.row=t,s.col=n,s.benchIndex=-1,a.location="bench",a.row=-1,a.col=-1,a.benchIndex=l;const h=Ct(s.speciesId,s.stars);(o=this.pokemonSeenListener)==null||o.call(this,s.speciesId,!!(s.isShiny||h.shiny))}return this.sfx("click"),this.emit(),!0}if(s.location==="bench"&&this.boardUnits.length>=this.player.level)return this.toast(`Limite de ${this.player.level} Pokémon em campo atingido! Compre XP ou troque com um aliado no tabuleiro.`,"warning"),!1;s.location="board",s.row=t,s.col=n,s.benchIndex=-1;const r=Ct(s.speciesId,s.stars);return(c=this.pokemonSeenListener)==null||c.call(this,s.speciesId,!!(s.isShiny||r.shiny)),this.sfx("click"),this.emit(),!0}moveUnitToBench(e,t){var r;const n=this.units.find(o=>o.uid===e);if(!n)return!1;if(this.phase==="combat"&&n.location==="board")return this.toast("Não é possível retirar Pokémon em combate.","warning"),!1;const s=t!==void 0?t:this.findFreeBenchSlot();if(s<0||s>=Ir)return this.toast("Banco cheio!","warning"),!1;const a=this.units.find(o=>o.location==="bench"&&o.benchIndex===s&&o.uid!==e);if(a)if(n.location==="bench"){const o=n.benchIndex;n.benchIndex=s,a.benchIndex=o}else{const o=n.row,c=n.col;n.location="bench",n.row=-1,n.col=-1,n.benchIndex=s,a.location="board",a.row=o,a.col=c,a.benchIndex=-1;const l=Ct(a.speciesId,a.stars);(r=this.pokemonSeenListener)==null||r.call(this,a.speciesId,!!(a.isShiny||l.shiny))}else n.location="bench",n.row=-1,n.col=-1,n.benchIndex=s;return this.sfx("click"),this.emit(),!0}openPokeball(e){const t=this.pokeballs.findIndex(s=>s.id===e);if(t===-1)return!1;const n=this.pokeballs[t];if(n.kind==="pokeball"){const s=bt.filter(l=>(l.cost===1||l.cost===2)&&(this.unitPool.get(l.id)??0)>0),a=s.length>0?s:bt.filter(l=>l.cost===1||l.cost===2),r=a[Math.floor(Math.random()*a.length)],o=this.findFreeBenchSlot(),c=this.wouldCompleteEvolution(r.id);return this.pokeballs.splice(t,1),this.sfx("pokeball"),o===-1&&!c?(this.player.gold+=r.cost+1,this.toast(`Poké Bola capturou ${r.stages[0].name}, mas o banco estava cheio (+${r.cost+1}g)!`,"info")):(this.takeFromPool(r.id,1),this.addUnitToBench(r.id,o),this.toast(`🔴 Poké Bola capturou ${r.stages[0].name}!`,"success"),this.checkEvolutions()),this.emit(),!0}if(n.kind==="greatball"){const s=bt.filter(o=>(o.cost===2||o.cost===3)&&(this.unitPool.get(o.id)??0)>0),a=[...s.length>=3?s:bt.filter(o=>o.cost===2||o.cost===3)],r=[];for(;r.length<3&&a.length>0;){const o=Math.floor(Math.random()*a.length);r.push(a.splice(o,1)[0].id)}return this.pendingGreatBall={ballId:e,options:r},this.sfx("pokeball"),this.emit(),!0}return!1}confirmGreatBallPick(e){if(!this.pendingGreatBall)return!1;const{ballId:t,options:n}=this.pendingGreatBall;if(!n.includes(e))return!1;const s=this.findFreeBenchSlot(),a=this.wouldCompleteEvolution(e);return s===-1&&!a?(this.toast("Libere 1 espaço no banco antes de capturar com a Great Ball!","warning"),!1):(this.pokeballs=this.pokeballs.filter(r=>r.id!==t),this.pendingGreatBall=null,this.takeFromPool(e,1),this.addUnitToBench(e,s),this.sfx("pokeball"),this.toast(`🔵 Great Ball capturou ${at[e].stages[0].name}!`,"success"),this.checkEvolutions(),this.emit(),!0)}useClonerBallOnUnit(e,t){var m;const n=this.pokeballs.findIndex(u=>u.id===e);if(n===-1)return!1;const s=this.pokeballs[n];if(s.kind!=="ultraball"&&s.kind!=="masterball"&&s.kind!=="shiny_charm")return!1;const a=this.units.find(u=>u.uid===t);if(!a)return!1;const r=at[a.speciesId],o=Ct(a.speciesId,a.stars);if(s.kind==="shiny_charm")return a.isShiny||o.shiny?(this.toast(`${o.name} já é Shiny! Guarde o Amuleto Shiny para outro Pokémon aliado.`,"warning"),!1):(this.pokeballs.splice(n,1),a.isShiny=!0,(m=this.pokemonSeenListener)==null||m.call(this,a.speciesId,!0),this.sfx("shiny_sparkle"),this.toast(`✨ BRILHANTE! ${o.name} tornou-se SHINY!`,"legendary"),this.emit(),!0);if(s.kind==="ultraball"&&r.cost>=5)return this.toast("Ultra Ball só clona Pokémon de custo 1 a 4! Use uma Master Ball em Lendários.","warning"),!1;const c=s.kind==="masterball",l=c?a.stars:1,h=c?!!a.isShiny:!1,d=this.findFreeBenchSlot(),p=this.wouldCompleteEvolution(r.id,l);if(d===-1&&!p)return this.toast("Banco cheio! Libere 1 espaço para clonar este Pokémon.","warning"),!1;this.pokeballs.splice(n,1);const f=this.copiesForStars(l),x=this.unitPool.get(r.id)??0;x>0&&this.takeFromPool(r.id,Math.min(x,f)),this.addUnitToBench(r.id,d,l,h),this.sfx(c?"loot_masterball":"pokeball");const _=Ct(r.id,l);return this.toast(c?`🟣 Master Ball clonou ${_.name} (${"★".repeat(l)}${h?" ✨":""}) exatamente como está!`:`⚫ Ultra Ball clonou ${r.stages[0].name} (1★)!`,c?"legendary":"success"),this.checkEvolutions(),this.emit(),!0}equipItemToUnit(e,t){return!1}autoDeployIfNeeded(){for(;this.boardUnits.length<this.player.level&&this.benchUnits.length>0;){const e=this.benchUnits[0];let t=!1;for(let n=nn;n<zn&&!t;n++)for(let s=0;s<ms&&!t;s++)this.boardUnits.some(r=>r.row===n&&r.col===s)||(e.location="board",e.row=n,e.col=s,e.benchIndex=-1,t=!0);if(!t)break}}pickNextBotOpponent(){const e=this.trainers.filter(n=>!n.isPlayer&&!n.eliminated);if(e.length===0)return null;const t=(this.stage*5+this.subRound)%e.length;return e[t]}startCombatNow(e=!1){var t;if(this.phase==="prep"&&!this.pendingStarterChoices&&!(!e&&this.isMultiplayer)){if(this.autoDeployIfNeeded(),this.pendingGreatBall=null,this.pendingBadgeChoices&&this.pendingBadgeChoices.length>0&&this.confirmStageBadgePick(this.pendingBadgeChoices[0].id),this.nextRoundIsPve){const n=va(this.stage,this.subRound);this.currentPve=n,this.currentOpponentBotId=null,this.combat=cl(this.boardUnits,n.units,!0,n.title,n.subtitle,this.weather,this.ownedBadges)}else{const n=this.pickNextBotOpponent();if(this.currentPve=null,!n){this.phase="victory",this.emit();return}this.currentOpponentBotId=n.id;const s=this.botBoards.get(n.id),a=s&&s.length>0?s.map(r=>({...r})):ol(n,this.stage,this.subRound);this.combat=cl(this.boardUnits,a,!1,`${n.name} (${n.title})`,`Nível ${n.level} • ${n.hp} HP`,this.weather,this.ownedBadges)}if(this.phase="combat",this.combat)for(const n of this.combat.units)(t=this.pokemonSeenListener)==null||t.call(this,n.speciesId,n.shiny);this.sfx("click"),this.emit()}}tick(e){if(this.pendingStarterChoices){this.starterPickTimer=Math.max(0,this.starterPickTimer-e);return}if(this.phase==="prep"){this.prepTimer-=e,this.prepTimer<=0&&this.startCombatNow(!0);return}if(this.phase==="combat"&&this.combat){const t=Math.min(.08,e);Wd(this.combat,t,{onCutIn:this.cutInListener,onSfx:this.sfxListener}),this.combat.finished&&this.resolveCombat();return}this.phase==="round_end"&&(this.roundEndTimer-=e,this.roundEndTimer<=0&&this.beginNextPrepPhase())}resolveCombat(){var f,x;if(!this.combat)return;const e=this.combat.winner==="player",t=this.combat.isPve,n=this.combat.units.filter(_=>_.team==="enemy"&&_.alive).length,s=this.combat.units.filter(_=>_.team==="player"&&_.alive).length;let a=0;const r=[];if(t)if(e&&this.currentPve){this.player.gold+=this.currentPve.rewardGold,this.currentPve.rewardGold>0&&r.push(`+${this.currentPve.rewardGold} Ouro`);const _=Nd(this.stage,this.subRound);for(const v of _){this.grantPokeball(v,this.currentPve.title);const M=v==="pokeball"?"🔴 Poké Bola":v==="greatball"?"🔵 Great Ball":v==="ultraball"?"⚫ Ultra Ball":"🟣 Master Ball";r.push(M)}const m=Math.random(),u=this.stage>=4?.055:this.stage>=2?.032:0;this.shinyCharmsGranted<this.maxShinyCharmsPerMatch&&u>0&&m<u&&this.grantPokeball("shiny_charm","Orbe Prismático PvE")&&r.push("✨ ULTRARRARO: Amuleto Shiny!"),Math.random()<.2&&(this.player.gold+=3,r.push("ORBE DOURADO: +3 Ouro")),this.sfx("victory")}else a=Math.max(2,n*2),this.player.hp=Math.max(0,this.player.hp-a),this.stage===1&&(this.grantPokeball("pokeball","Consolação Rota 1"),r.push("🔴 Poké Bola (consolação)")),this.sfx("defeat");else{const _=this.trainers.find(m=>m.id===this.currentOpponentBotId);if(e){if(this.player.streak=this.player.streak>0?this.player.streak+1:1,this.player.gold+=1,r.push("+1g Vitória"),_){const m=Math.max(5,this.stage*3+s*3);_.hp=Math.max(0,_.hp-m),_.streak=_.streak<0?_.streak-1:-1,_.hp<=0&&(_.eliminated=!0,this.releaseBotBoardToPool(_.id),this.toast(`🏆 Você eliminou ${_.name}! Os Pokémon dele voltaram para o pool da partida.`,"legendary"))}this.sfx("victory")}else this.player.streak=this.player.streak<0?this.player.streak-1:-1,a=Math.max(4,this.stage*2+n*3),this.player.hp=Math.max(0,this.player.hp-a),_&&(_.streak=_.streak>0?_.streak+1:1),this.sfx("defeat")}t||kd(this.trainers,this.currentOpponentBotId,this.stage);const o=this.stage===1?4:5,c=Math.min(5,Math.floor(this.player.gold/10)),l=Math.abs(this.player.streak),h=l>=5?3:l>=4?2:l>=2?1:0,d=o+c+h;if(this.player.gold+=d,this.lastRoundSummary={won:e,isPve:t,opponentName:this.combat.opponentName,damageTaken:a,goldEarned:d,lootText:r},this.player.hp<=0){this.player.eliminated=!0,this.phase="defeat",(f=this.matchEndListener)==null||f.call(this,!1,this.roundLabel),this.emit();return}if(this.trainers.filter(_=>!_.isPlayer&&!_.eliminated).length===0){this.phase="victory",(x=this.matchEndListener)==null||x.call(this,!0,this.roundLabel),this.emit();return}this.phase="round_end",this.roundEndTimer=2.6,this.emit()}beginNextPrepPhase(){const e=this.stage;if(this.stage===1?this.subRound<3?this.subRound+=1:(this.stage=2,this.subRound=1):this.subRound<5?this.subRound+=1:(this.stage+=1,this.subRound=1),this.gainXp(2),this.combat=null,this.phase="prep",this.prepMaxDuration=this.nextRoundIsPve?30:15,this.prepTimer=this.prepMaxDuration,this.stage>e&&this.stage<=4){const t=Ld(this.ownedBadges,this.shinyCharmsGranted<this.maxShinyCharmsPerMatch,this.stage);t.length>0&&(this.pendingBadgeChoices=t)}this.shopLocked||this.rollShop(!0),this.refreshBotBoards(),this.checkEvolutions(),this.emit()}}class Xd{constructor(){k(this,"ctx",null);k(this,"muted",!1);k(this,"lastHitAt",0)}ensureContext(){if(this.muted)return null;if(!this.ctx&&typeof window<"u"){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(e,t,n="square",s=.06,a=0,r){const o=this.ensureContext();if(!o)return;const c=o.currentTime+a,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(e,c),r!==void 0&&l.frequency.exponentialRampToValueAtTime(Math.max(40,r),c+t),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(s,c+.01),h.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h),h.connect(o.destination),l.start(c),l.stop(c+t+.02)}play(e){if(!this.muted)switch(e){case"click":this.tone(520,.05,"square",.04,0,680);break;case"buy":this.tone(587,.07,"square",.05,0),this.tone(880,.11,"square",.05,.06);break;case"sell":this.tone(660,.06,"triangle",.06,0),this.tone(440,.1,"triangle",.06,.05);break;case"reroll":this.tone(330,.05,"square",.04,0),this.tone(440,.05,"square",.04,.04),this.tone(554,.07,"square",.04,.08);break;case"pokeball":this.tone(420,.08,"triangle",.07,0,620),this.tone(620,.09,"triangle",.07,.12,840),this.tone(988,.16,"square",.05,.24);break;case"loot_pokeball":this.tone(523.25,.08,"triangle",.06,0),this.tone(783.99,.14,"triangle",.065,.08);break;case"loot_greatball":{[587.33,739.99,880,1174.66].forEach((n,s)=>{this.tone(n,s===3?.24:.08,"triangle",.065,s*.065)});break}case"loot_ultraball":{[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{this.tone(n,s===4?.34:.09,"square",.048,s*.07),this.tone(n*.5,s===4?.36:.09,"triangle",.055,s*.07)});break}case"loot_masterball":{this.tone(196,.55,"sawtooth",.045,0,261.63),this.tone(261.63,.65,"triangle",.07,.22);const t=[523.25,659.25,783.99,987.77,1046.5,1318.51,1567.98];t.forEach((n,s)=>{const a=s===t.length-1;this.tone(n,a?.55:.1,"square",a?.055:.048,s*.075),this.tone(n*1.5,a?.52:.08,"sine",.042,s*.075+.02)}),this.tone(2093,.22,"sine",.045,.52),this.tone(2637,.35,"sine",.04,.62);break}case"loot_shiny_charm":{const t=[880,1174.66,1396.91,1760,2093,2349.32,2793.83];t.forEach((n,s)=>{this.tone(n,s===t.length-1?.55:.14,"sine",.052,s*.065),this.tone(n*.5,s===t.length-1?.5:.12,"triangle",.042,s*.065+.015)});break}case"shiny_sparkle":{const t=[1046.5,1318.5,1567.98,2093,2637,3135.96];t.forEach((n,s)=>{this.tone(n,s===t.length-1?.36:.09,"sine",.05,s*.055)});break}case"level_up":{const t=[523.25,659.25,783.99,1046.5,1318.51];t.forEach((n,s)=>{const a=s===t.length-1;this.tone(n,a?.42:.085,"square",a?.062:.052,s*.07),this.tone(n*.5,a?.4:.085,"triangle",.055,s*.07)}),this.tone(1567.98,.32,"sine",.045,.34);break}case"evolve":{const t=[523,659,784,659,784,1046];t.forEach((n,s)=>{this.tone(n,s===t.length-1?.35:.09,"square",.06,s*.085)});break}case"hit":{const t=performance.now();if(t-this.lastHitAt<90)return;this.lastHitAt=t,this.tone(210,.055,"sawtooth",.03,0,95);break}case"skill":this.tone(480,.12,"sawtooth",.05,0,960),this.tone(720,.16,"square",.04,.08,360);break;case"victory":{[523,659,784,1046].forEach((n,s)=>{this.tone(n,s===3?.32:.1,"square",.055,s*.1)});break}case"defeat":this.tone(392,.14,"sawtooth",.05,0),this.tone(330,.14,"sawtooth",.05,.14),this.tone(262,.3,"sawtooth",.05,.28);break}}}const Ge=new Xd;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Po="187",Yd=0,dl=1,Kd=2,la=1,_c=2,hs=3,vi=0,rn=1,sn=2,Vi=0,fs=1,gt=2,hl=3,ul=4,Zd=5,Bi=100,Jd=101,Qd=102,jd=103,eh=104,th=200,nh=201,ih=202,sh=203,yc=204,Sc=205,ah=206,rh=207,oh=208,lh=209,ch=210,dh=211,hh=212,uh=213,fh=214,Dr=0,Ur=1,Nr=2,gs=3,kr=4,Fr=5,Or=6,Br=7,Mc=0,ph=1,mh=2,$n=0,bc=1,wc=2,Ec=3,Ro=4,Tc=5,Ac=6,Pc=7,Rc=300,qi=301,vs=302,Za=303,Ja=304,Hr=1e3,Vn=1001,Gr=1002,Ut=1003,gh=1004,Cs=1005,ln=1006,Qa=1007,ni=1008,fn=1009,Cc=1010,Lc=1011,xs=1012,Co=1013,Cn=1014,Pn=1015,Ln=1016,Lo=1017,Io=1018,Xi=1020,Ic=35902,Dc=35899,Uc=1021,Nc=1022,bn=1023,ai=1026,ii=1027,kc=1028,Do=1029,xi=1030,Uo=1031,No=1033,ca=33776,da=33777,ha=33778,ua=33779,zr=35840,Vr=35841,$r=35842,Wr=35843,qr=36196,Xr=37492,Yr=37496,Kr=37488,Zr=37489,Sa=37490,Jr=37491,Qr=37808,jr=37809,eo=37810,to=37811,no=37812,io=37813,so=37814,ao=37815,ro=37816,oo=37817,lo=37818,co=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,vo=36284,Ma=36285,xo=36286,vh=3200,ba=0,xh=1,ti="",Dt="srgb",wa="srgb-linear",Ea="linear",ot="srgb",ja=7680,_h=519,yh=512,Sh=513,Mh=514,Fc=515,bh=516,wh=517,Oc=518,Bc=519,Hc=35044,fl="300 es",wn=2e3,_s=2001;function Eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){const i=Ta("canvas");return i.style.display="block",i}const pl={};function Aa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Gc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fa(...i){const e=i.join(" ");e in pl||(pl[e]=!0,Fe(...i))}function Ah(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Ph={[Dr]:Dr,[Nr]:Or,[kr]:kr,[gs]:Fr,[Ur]:Ur,[Or]:Nr,[Br]:Br,[Fr]:gs};class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],er=Math.PI/180,_o=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function tr(i,e,t){return(1-t)*i+t*e}function Ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ka(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zc(i,e){if(e.constructor===Float32Array)return i;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vc(i,e){if(e.constructor===Float32Array)return i;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Vo=class Vo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vo.prototype.isVector2=!0;let we=Vo;class Zi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=a[r+0],f=a[r+1],x=a[r+2],_=a[r+3];if(d!==_||c!==p||l!==f||h!==x){let m=c*p+l*f+h*x+d*_;m<0&&(p=-p,f=-f,x=-x,_=-_,m=-m);let u=1-o;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);u=Math.sin(u*v)/M,o=Math.sin(o*v)/M,c=c*u+p*o,l=l*u+f*o,h=h*u+x*o,d=d*u+_*o}else{c=c*u+p*o,l=l*u+f*o,h=h*u+x*o,d=d*u+_*o;const v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=a[r],p=a[r+1],f=a[r+2],x=a[r+3];return e[t]=o*x+h*d+c*f-l*p,e[t+1]=c*x+h*p+l*d-o*f,e[t+2]=l*x+h*f+o*p-c*d,e[t+3]=h*x-o*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(a/2),p=c(n/2),f=c(s/2),x=c(a/2);switch(r){case"XYZ":this._x=p*h*d+l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d-p*f*x;break;case"YXZ":this._x=p*h*d+l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d+p*f*x;break;case"ZXY":this._x=p*h*d-l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d-p*f*x;break;case"ZYX":this._x=p*h*d-l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d+p*f*x;break;case"YZX":this._x=p*h*d+l*f*x,this._y=l*f*d+p*h*x,this._z=l*h*x-p*f*d,this._w=l*h*d-p*f*x;break;case"XZY":this._x=p*h*d-l*f*x,this._y=l*f*d-p*h*x,this._z=l*h*x+p*f*d,this._w=l*h*d+p*f*x;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $o=class $o{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),h=2*(o*t-a*s),d=2*(a*n-r*t);return this.x=t+c*l+r*d-o*h,this.y=n+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$o.prototype.isVector3=!0;let I=$o;const nr=new I,ml=new Zi,Wo=class Wo{constructor(e,t,n,s,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],x=n[8],_=s[0],m=s[3],u=s[6],v=s[1],M=s[4],y=s[7],E=s[2],T=s[5],g=s[8];return a[0]=r*_+o*v+c*E,a[3]=r*m+o*M+c*T,a[6]=r*u+o*y+c*g,a[1]=l*_+h*v+d*E,a[4]=l*m+h*M+d*T,a[7]=l*u+h*y+d*g,a[2]=p*_+f*v+x*E,a[5]=p*m+f*M+x*T,a[8]=p*u+f*y+x*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*r-o*l,p=o*c-h*a,f=l*a-r*c,x=t*d+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=d*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*r)*_,e[3]=p*_,e[4]=(h*t-s*c)*_,e[5]=(s*a-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(r*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ir.makeScale(e,t)),this}rotate(e){return fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wo.prototype.isMatrix3=!0;let ze=Wo;const ir=new ze,gl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){const i={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ot&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ot&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wa]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:gl,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const je=Lh();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class Ih{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=Ta("canvas")),bi.width=e.width,bi.height=e.height;const s=bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Wn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dh=0;class ko{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(sr(s[r].image)):a.push(sr(s[r]))}else a=sr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ih.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Uh=0;const ar=new I;class Zt extends yi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=Vn,s=Vn,a=ln,r=ni,o=bn,c=fn,l=Zt.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Si(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Rc;Zt.DEFAULT_ANISOTROPY=1;const qo=class qo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],x=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(f+1)/2,E=(u+1)/2,T=(h+p)/4,g=(d+_)/4,S=(x+m)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=T/n,a=g/n):y>E?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=T/s,a=S/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=S/a),this.set(n,s,a,t),this}let v=Math.sqrt((m-x)*(m-x)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(d-_)/v,this.z=(p-h)/v,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qo.prototype.isVector4=!0;let St=qo;class Nh extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Zt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ko(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $c extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kh extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ua=class Ua{constructor(e,t,n,s,a,r,o,c,l,h,d,p,f,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,h,d,p,f,x,_,m)}set(e,t,n,s,a,r,o,c,l,h,d,p,f,x,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=x,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ua().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),a=1/wi.setFromMatrixColumn(e,1).length(),r=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const p=r*h,f=r*d,x=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+x*l,t[5]=p-_*l,t[9]=-o*c,t[2]=_-p*l,t[6]=x+f*l,t[10]=r*c}else if(e.order==="YXZ"){const p=c*h,f=c*d,x=l*h,_=l*d;t[0]=p+_*o,t[4]=x*o-f,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=f*o-x,t[6]=_+p*o,t[10]=r*c}else if(e.order==="ZXY"){const p=c*h,f=c*d,x=l*h,_=l*d;t[0]=p-_*o,t[4]=-r*d,t[8]=x+f*o,t[1]=f+x*o,t[5]=r*h,t[9]=_-p*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const p=r*h,f=r*d,x=o*h,_=o*d;t[0]=c*h,t[4]=x*l-f,t[8]=p*l+_,t[1]=c*d,t[5]=_*l+p,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const p=r*c,f=r*l,x=o*c,_=o*l;t[0]=c*h,t[4]=_-p*d,t[8]=x*d+f,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+x,t[10]=p-_*d}else if(e.order==="XZY"){const p=r*c,f=r*l,x=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+_,t[5]=r*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=o*h,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fh,e,Oh)}lookAt(e,t,n){const s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Zn.crossVectors(n,cn),Zn.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Zn.crossVectors(n,cn)),Zn.normalize(),Ls.crossVectors(cn,Zn),s[0]=Zn.x,s[4]=Ls.x,s[8]=cn.x,s[1]=Zn.y,s[5]=Ls.y,s[9]=cn.y,s[2]=Zn.z,s[6]=Ls.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],x=n[2],_=n[6],m=n[10],u=n[14],v=n[3],M=n[7],y=n[11],E=n[15],T=s[0],g=s[4],S=s[8],L=s[12],R=s[1],A=s[5],C=s[9],O=s[13],D=s[2],G=s[6],W=s[10],B=s[14],J=s[3],$=s[7],X=s[11],ie=s[15];return a[0]=r*T+o*R+c*D+l*J,a[4]=r*g+o*A+c*G+l*$,a[8]=r*S+o*C+c*W+l*X,a[12]=r*L+o*O+c*B+l*ie,a[1]=h*T+d*R+p*D+f*J,a[5]=h*g+d*A+p*G+f*$,a[9]=h*S+d*C+p*W+f*X,a[13]=h*L+d*O+p*B+f*ie,a[2]=x*T+_*R+m*D+u*J,a[6]=x*g+_*A+m*G+u*$,a[10]=x*S+_*C+m*W+u*X,a[14]=x*L+_*O+m*B+u*ie,a[3]=v*T+M*R+y*D+E*J,a[7]=v*g+M*A+y*G+E*$,a[11]=v*S+M*C+y*W+E*X,a[15]=v*L+M*O+y*B+E*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],f=e[14],x=e[3],_=e[7],m=e[11],u=e[15],v=c*f-l*p,M=o*f-l*d,y=o*p-c*d,E=r*f-l*h,T=r*p-c*h,g=r*d-o*h;return t*(_*v-m*M+u*y)-n*(x*v-m*E+u*T)+s*(x*M-_*E+u*g)-a*(x*y-_*T+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-o*l)-n*(a*h-o*c)+s*(a*l-r*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],f=e[11],x=e[12],_=e[13],m=e[14],u=e[15],v=t*o-n*r,M=t*c-s*r,y=t*l-a*r,E=n*c-s*o,T=n*l-a*o,g=s*l-a*c,S=h*_-d*x,L=h*m-p*x,R=h*u-f*x,A=d*m-p*_,C=d*u-f*_,O=p*u-f*m,D=v*O-M*C+y*A+E*R-T*L+g*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return e[0]=(o*O-c*C+l*A)*G,e[1]=(s*C-n*O-a*A)*G,e[2]=(_*g-m*T+u*E)*G,e[3]=(p*T-d*g-f*E)*G,e[4]=(c*R-r*O-l*L)*G,e[5]=(t*O-s*R+a*L)*G,e[6]=(m*y-x*g-u*M)*G,e[7]=(h*g-p*y+f*M)*G,e[8]=(r*C-o*R+l*S)*G,e[9]=(n*R-t*C-a*S)*G,e[10]=(x*T-_*y+u*v)*G,e[11]=(d*y-h*T-f*v)*G,e[12]=(o*L-r*A-c*S)*G,e[13]=(t*A-n*L+s*S)*G,e[14]=(_*M-x*E-m*v)*G,e[15]=(h*E-d*M+p*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,h=r+r,d=o+o,p=a*l,f=a*h,x=a*d,_=r*h,m=r*d,u=o*d,v=c*l,M=c*h,y=c*d,E=n.x,T=n.y,g=n.z;return s[0]=(1-(_+u))*E,s[1]=(f+y)*E,s[2]=(x-M)*E,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(p+u))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(x+M)*g,s[9]=(m-v)*g,s[10]=(1-(p+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=wi.set(s[0],s[1],s[2]).length();const o=wi.set(s[4],s[5],s[6]).length(),c=wi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),_n.copy(this);const l=1/r,h=1/o,d=1/c;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=c,this}makePerspective(e,t,n,s,a,r,o=wn,c=!1){const l=this.elements,h=2*a/(t-e),d=2*a/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s);let x,_;if(c)x=a/(r-a),_=r*a/(r-a);else if(o===wn)x=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===_s)x=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=wn,c=!1){const l=this.elements,h=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s);let x,_;if(c)x=1/(r-a),_=r/(r-a);else if(o===wn)x=-2/(r-a),_=-(r+a)/(r-a);else if(o===_s)x=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ua.prototype.isMatrix4=!0;let ft=Ua;const wi=new I,_n=new ft,Fh=new I(0,0,0),Oh=new I(1,1,1),Zn=new I,Ls=new I,cn=new I,xl=new ft,_l=new Zi;class ri{constructor(e=0,t=0,n=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Fo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bh=0;const yl=new I,Ei=new Zi,Dn=new ft,Is=new I,es=new I,Hh=new I,Gh=new Zi,Sl=new I(1,0,0),Ml=new I(0,1,0),bl=new I(0,0,1),wl={type:"added"},zh={type:"removed"},Ti={type:"childadded",child:null},rr={type:"childremoved",child:null};class Lt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new I,t=new ri,n=new Zi,s=new I(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(es,Is,this.up):Dn.lookAt(Is,es,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh),rr.child=e,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,Hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),p=r(e.skeletons),f=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ke extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vh={type:"move"};class or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function lr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Rh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=lr(r,a,e+1/3),this.g=lr(r,a,e),this.b=lr(r,a,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(a){a!==void 0&&parseFloat(a)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=Wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return je.workingToColorSpace(Kt.copy(this),e),Math.round(Qe(Kt.r*255,0,255))*65536+Math.round(Qe(Kt.g*255,0,255))*256+Math.round(Qe(Kt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Kt.copy(this),t);const n=Kt.r,s=Kt.g,a=Kt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-n)/d+2;break;case a:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Dt){je.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,s=Kt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ds);const n=tr(Jn.h,Ds.h,t),s=tr(Jn.s,Ds.s,t),a=tr(Jn.l,Ds.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Oe;Oe.NAMES=Wc;class Pa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qc extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yn=new I,Un=new I,cr=new I,Nn=new I,Ai=new I,Pi=new I,El=new I,dr=new I,hr=new I,ur=new I,fr=new St,pr=new St,mr=new St;class gn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){yn.subVectors(s,t),Un.subVectors(n,t),cr.subVectors(e,t);const r=yn.dot(yn),o=yn.dot(Un),c=yn.dot(cr),l=Un.dot(Un),h=Un.dot(cr),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const p=1/d,f=(l*c-o*h)*p,x=(r*h-o*c)*p;return a.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Nn.x),c.addScaledVector(r,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(fr,a.x),r.addScaledVector(pr,a.y),r.addScaledVector(mr,a.z),r}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Un.subVectors(e,t),yn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),yn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Ai.subVectors(s,n),Pi.subVectors(a,n),dr.subVectors(e,n);const c=Ai.dot(dr),l=Pi.dot(dr);if(c<=0&&l<=0)return t.copy(n);hr.subVectors(e,s);const h=Ai.dot(hr),d=Pi.dot(hr);if(h>=0&&d<=h)return t.copy(s);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(Ai,r);ur.subVectors(e,a);const f=Ai.dot(ur),x=Pi.dot(ur);if(x>=0&&f<=x)return t.copy(a);const _=f*l-c*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Pi,o);const m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return El.subVectors(a,s),o=(d-h)/(d-h+(f-x)),t.copy(s).addScaledVector(El,o);const u=1/(m+_+p);return r=_*u,o=p*u,t.copy(n).addScaledVector(Ai,r).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class bs{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Sn):Sn.fromBufferAttribute(a,r),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Us.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(e.matrixWorld),this.union(Us)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),Ns.subVectors(this.max,ts),Ri.subVectors(e.a,ts),Ci.subVectors(e.b,ts),Li.subVectors(e.c,ts),Qn.subVectors(Ci,Ri),jn.subVectors(Li,Ci),di.subVectors(Ri,Li);let t=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-di.z,di.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,di.z,0,-di.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-di.y,di.x,0];return!gr(t,Ri,Ci,Li,Ns)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,Ri,Ci,Li,Ns))?!1:(ks.crossVectors(Qn,jn),t=[ks.x,ks.y,ks.z],gr(t,Ri,Ci,Li,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new I,new I,new I,new I,new I,new I,new I,new I],Sn=new I,Us=new bs,Ri=new I,Ci=new I,Li=new I,Qn=new I,jn=new I,di=new I,ts=new I,Ns=new I,ks=new I,hi=new I;function gr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){hi.fromArray(i,a);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),c=e.dot(hi),l=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Pt=new I,Fs=new we;let $h=0;class qn extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?ka(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vc(e,this.array)}}class Xc extends qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yc extends qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends qn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Wh=new bs,ns=new I,vr=new I;class ws{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wh.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);const t=ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(vr)),this.expandByPoint(ns.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let qh=0;const pn=new ft,xr=new Lt,Ii=new I,dn=new bs,is=new bs,Ht=new I;class Et extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?Yc:Xc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ze().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return xr.lookAt(e),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new et(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(dn.min,is.min),dn.expandByPoint(Ht),Ht.addVectors(dn.max,is.max),dn.expandByPoint(Ht)):(dn.expandByPoint(is.min),dn.expandByPoint(is.max))}dn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Ht.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(e,l),Ht.add(Ii)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new qn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,c[L]=new I;const h=new I,d=new I,p=new I,f=new we,x=new we,_=new we,m=new I,u=new I;function v(L,R,A){l[L]=l[R]=l[A]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),p.fromBufferAttribute(n,A),f.fromBufferAttribute(a,L),x.fromBufferAttribute(a,R),_.fromBufferAttribute(a,A),d.sub(h),p.sub(h),x.sub(f),_.sub(f);const C=1/(x.x*_.y-_.x*x.y);isFinite(C)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(p,-x.y).multiplyScalar(C),u.copy(p).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(C),o[L].add(m),o[R].add(m),o[A].add(m),c[L].add(u),c[R].add(u),c[A].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,R=M.length;L<R;++L){const A=M[L],C=A.start,O=A.count;for(let D=C,G=C+O;D<G;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new I,E=new I,T=new I,g=new I;function S(L){T.fromBufferAttribute(s,L),g.copy(T);const R=o[L];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(g,R);const C=E.dot(c[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,R=n.count;L<R;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const s=new I,a=new I,r=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let p=0,f=e.count;p<f;p+=3){const x=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h);let f=0,x=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let u=0;u<h;u++)p[x++]=l[f++]}return new qn(p,h,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const p=l[h],f=e(p,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const a=e.morphAttributes;for(const l in a){const h=[],d=a[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Tl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Qt=new I;class Ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ka(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vc(e,this.data.array)}}const _r=new I,Yh=new I,Kh=new ze;class Bn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=_r.subVectors(n,t).cross(Yh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(_r),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Kh.getNormalMatrix(e),s=this.coplanarPoint(_r).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zh=0;class Xn extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=fs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Sc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new we().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yo extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Di;const ss=new I,Ui=new I,Ni=new I,ki=new we,as=new we,Kc=new ft,Os=new I,rs=new I,Bs=new I,Al=new we,yr=new we,Pl=new we;class Rl extends Lt{constructor(e=new yo){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xh(t,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Ra(n,3,0,!1)),Di.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=Di,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),Kc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Ni.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const r=this.center;Hs(Os.set(-.5,-.5,0),Ni,r,Ui,s,a),Hs(rs.set(.5,-.5,0),Ni,r,Ui,s,a),Hs(Bs.set(.5,.5,0),Ni,r,Ui,s,a),Al.set(0,0),yr.set(1,0),Pl.set(1,1);let o=e.ray.intersectTriangle(Os,rs,Bs,!1,ss);if(o===null&&(Hs(rs.set(-.5,.5,0),Ni,r,Ui,s,a),yr.set(0,1),o=e.ray.intersectTriangle(Os,Bs,rs,!1,ss),o===null))return;const c=e.ray.origin.distanceTo(ss);c<e.near||c>e.far||t.push({distance:c,point:ss.clone(),uv:gn.getInterpolation(ss,Os,rs,Bs,Al,yr,Pl,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Hs(i,e,t,n,s,a){ki.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(as.x=a*ki.x-s*ki.y,as.y=s*ki.x+a*ki.y):as.copy(ki),i.copy(e),i.x+=as.x,i.y+=as.y,i.applyMatrix4(Kc)}const Fn=new I,Sr=new I,Gs=new I,zs=new I;class Fa{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sr.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),zs.copy(this.origin).sub(Sr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Gs),o=zs.dot(this.direction),c=-zs.dot(Gs),l=zs.lengthSq(),h=Math.abs(1-r*r);let d,p,f,x;if(h>0)if(d=r*c-o,p=r*o-c,x=a*h,d>=0)if(p>=-x)if(p<=x){const _=1/h;d*=_,p*=_,f=d*(d+r*p+2*o)+p*(r*d+p+2*c)+l}else p=a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*c)+l;else p=-a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-r*a+o)),p=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-a,-c),a),f=p*(p+2*c)+l):(d=Math.max(0,-(r*a+o)),p=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+p*(p+2*c)+l);else p=r>0?-a:a,d=Math.max(0,-(r*p+o)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sr).addScaledVector(Gs,p),f}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,r=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,r=(e.min.y-p.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-r.x,p=e.y-r.y,f=e.z-r.z,x=t.x-r.x,_=t.y-r.y,m=t.z-r.z,u=n.x-r.x,v=n.y-r.y,M=n.z-r.z,y=Math.abs(c),E=Math.abs(l),T=Math.abs(h);let g,S,L,R,A,C,O,D,G,W,B,J;if(y>=E&&y>=T?(L=c,C=d,G=x,J=u,c>=0?(g=l,S=h,R=p,A=f,O=_,D=m,W=v,B=M):(g=h,S=l,R=f,A=p,O=m,D=_,W=M,B=v)):E>=T?(L=l,C=p,G=_,J=v,l>=0?(g=h,S=c,R=f,A=d,O=m,D=x,W=M,B=u):(g=c,S=h,R=d,A=f,O=x,D=m,W=u,B=M)):(L=h,C=f,G=m,J=M,h>=0?(g=c,S=l,R=d,A=p,O=x,D=_,W=u,B=v):(g=l,S=c,R=p,A=d,O=_,D=x,W=v,B=u)),L===0)return null;const $=g/L,X=S/L,ie=1/L,be=R-$*C,De=A-X*C,K=O-$*G,de=D-X*G,j=W-$*J,le=B-X*J,se=j*de-le*K,he=be*le-De*j,$e=K*De-de*be;if(s){if(se<0||he<0||$e<0)return null}else if((se<0||he<0||$e<0)&&(se>0||he>0||$e>0))return null;const Pe=se+he+$e;if(Pe===0)return null;const Ke=ie*(se*C+he*G+$e*J);return(Pe>0?Ke<0:Ke>0)?null:this.at(Ke/Pe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cl=new ft,ui=new Fa,Vs=new ws,Ll=new I,$s=new I,Ws=new I,qs=new I,Mr=new I,Xs=new I,Il=new I,Ys=new I;class Z extends Lt{constructor(e=new Et,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Xs.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(Mr.fromBufferAttribute(d,e),r?Xs.addScaledVector(Mr,h):Xs.addScaledVector(Mr.sub(t),h))}t.add(Xs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(a),ui.copy(e.ray).recast(e.near),!(Vs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Vs,Ll)===null||ui.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Cl.copy(a).invert(),ui.copy(e.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,p=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=p.length;x<_;x++){const m=p[x],u=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){const T=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=Ks(this,u,e,n,l,h,d,T,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,u=_;m<u;m+=3){const v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Ks(this,r,e,n,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,_=p.length;x<_;x++){const m=p[x],u=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){const T=y,g=y+1,S=y+2;s=Ks(this,u,e,n,l,h,d,T,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=x,u=_;m<u;m+=3){const v=m,M=m+1,y=m+2;s=Ks(this,r,e,n,l,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jh(i,e,t,n,s,a,r,o){let c;if(e.side===rn?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===vi,o),c===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ys);return l<t.near||l>t.far?null:{distance:l,point:Ys.clone(),object:i}}function Ks(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,$s),i.getVertexPosition(c,Ws),i.getVertexPosition(l,qs);const h=Jh(i,e,t,n,$s,Ws,qs,Il);if(h){const d=new I;gn.getBarycoord(Il,$s,Ws,qs,d),s&&(h.uv=gn.getInterpolatedAttribute(s,o,c,l,d,new we)),a&&(h.uv1=gn.getInterpolatedAttribute(a,o,c,l,d,new we)),r&&(h.normal=gn.getInterpolatedAttribute(r,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new I,materialIndex:0};gn.getNormal($s,Ws,qs,p.normal),h.face=p,h.barycoord=d}return h}class Zc extends Zt{constructor(e=null,t=1,n=1,s,a,r,o,c,l=Ut,h=Ut,d,p){super(null,r,o,c,l,h,s,a,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fi=new ws,Qh=new we(.5,.5),Zs=new I;class ys{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,a=new Bn,r=new Bn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],p=a[6],f=a[7],x=a[8],_=a[9],m=a[10],u=a[11],v=a[12],M=a[13],y=a[14],E=a[15];if(s[0].setComponents(l-r,f-h,u-x,E-v).normalize(),s[1].setComponents(l+r,f+h,u+x,E+v).normalize(),s[2].setComponents(l+o,f+d,u+_,E+M).normalize(),s[3].setComponents(l-o,f-d,u-_,E-M).normalize(),n)s[4].setComponents(c,p,m,y).normalize(),s[5].setComponents(l-c,f-p,u-m,E-y).normalize();else if(s[4].setComponents(l-c,f-p,u-m,E-y).normalize(),t===wn)s[5].setComponents(l+c,f+p,u+m,E+y).normalize();else if(t===_s)s[5].setComponents(c,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=Qh.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Zs.x=s.normal.x>0?e.max.x:e.min.x,Zs.y=s.normal.y>0?e.max.y:e.min.y,Zs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dl=new ft;class Oo{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Dl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Dl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Oo().copy(this)}}class Bo extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new I,La=new I,Ul=new ft,os=new Fa,Js=new ws,br=new I,Nl=new I;class Jc extends Lt{constructor(e=new Et,t=new Bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Ca.fromBufferAttribute(t,s-1),La.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(La);e.setAttribute("lineDistance",new et(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=a,e.ray.intersectsSphere(Js)===!1)return;Ul.copy(s).invert(),os.copy(e.ray).applyMatrix4(Ul);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),x=Math.min(h.count,r.start+r.count);for(let _=f,m=x-1;_<m;_+=l){const u=h.getX(_),v=h.getX(_+1),M=Qs(this,e,os,c,u,v,_);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(x-1),m=h.getX(f),u=Qs(this,e,os,c,_,m,x-1);u&&t.push(u)}}else{const f=Math.max(0,r.start),x=Math.min(p.count,r.start+r.count);for(let _=f,m=x-1;_<m;_+=l){const u=Qs(this,e,os,c,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){const _=Qs(this,e,os,c,x-1,f,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Qs(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,s),La.fromBufferAttribute(o,a),t.distanceSqToSegment(Ca,La,br,Nl)>n)return;br.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(br);if(!(l<e.near||l>e.far))return{distance:l,point:Nl.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class jh extends Jc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qc extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kl=new ft,So=new Fa,js=new ws,ea=new I;class eu extends Lt{constructor(e=new Et,t=new Qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(s),js.radius+=a,e.ray.intersectsSphere(js)===!1)return;kl.copy(s).invert(),So.copy(e.ray).applyMatrix4(kl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let x=p,_=f;x<_;x++){const m=l.getX(x);ea.fromBufferAttribute(d,m),Fl(ea,m,c,s,e,t,this)}}else{const p=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let x=p,_=f;x<_;x++)ea.fromBufferAttribute(d,x),Fl(ea,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Fl(i,e,t,n,s,a,r){const o=So.distanceSqToPoint(i);if(o<t){const c=new I;So.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class jc extends Zt{constructor(e=[],t=qi,n,s,a,r,o,c,l,h){super(e,t,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ji extends Zt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yi extends Zt{constructor(e,t,n=Cn,s,a,r,o=Ut,c=Ut,l,h=ai,d=1){if(h!==ai&&h!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ed extends Yi{constructor(e,t=Cn,n=qi,s,a,r=Ut,o=Ut,c,l=ai){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class td extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Et{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let p=0,f=0;x("z","y","x",-1,-1,n,t,e,r,a,0),x("z","y","x",1,-1,n,t,-e,r,a,1),x("x","z","y",1,1,e,n,t,s,r,2),x("x","z","y",1,-1,e,n,-t,s,r,3),x("x","y","z",1,-1,e,t,n,s,a,4),x("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2));function x(_,m,u,v,M,y,E,T,g,S,L){const R=y/g,A=E/S,C=y/2,O=E/2,D=T/2,G=g+1,W=S+1;let B=0,J=0;const $=new I;for(let X=0;X<W;X++){const ie=X*A-O;for(let be=0;be<G;be++){const De=be*R-C;$[_]=De*v,$[m]=ie*M,$[u]=D,l.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[u]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(be/g),d.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let ie=0;ie<g;ie++){const be=p+ie+G*X,De=p+ie+G*(X+1),K=p+(ie+1)+G*(X+1),de=p+(ie+1)+G*X;c.push(be,De,de),c.push(De,K,de),J+=6}o.addGroup(f,J,L),f+=J,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ut extends Et{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const r=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,p=t,f=2*d+p,x=n*2+a,_=s+1,m=new I,u=new I;for(let v=0;v<=x;v++){let M=0,y=0,E=0,T=0;if(v<=n){const L=v/n,R=L*Math.PI/2;y=-h-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),M=L*d}else if(v<=n+a){const L=(v-n)/a;y=-h+L*t,E=e,T=0,M=d+L*p}else{const L=(v-n-a)/n,R=L*Math.PI/2;y=h+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),M=d+p+L*d}const g=Math.max(0,Math.min(1,M/f));let S=0;v===0?S=.5/s:v===x&&(S=-.5/s);for(let L=0;L<=s;L++){const R=L/s,A=R*Math.PI*2,C=Math.sin(A),O=Math.cos(A);u.x=-E*O,u.y=y,u.z=E*C,o.push(u.x,u.y,u.z),m.set(-E*O,T,E*C),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+S,g)}if(v>0){const L=(v-1)*_;for(let R=0;R<s;R++){const A=L+R,C=L+R+1,O=v*_+R,D=v*_+R+1;r.push(A,C,O),r.push(C,D,O)}}}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ut(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ia extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],c=[],l=new I,h=new we;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[p]/e+1)/2,h.y=(r[p+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class It extends Et{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],p=[],f=[];let x=0;const _=[],m=n/2;let u=0;v(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(p,3)),this.setAttribute("uv",new et(f,2));function v(){const y=new I,E=new I;let T=0;const g=(t-e)/n;for(let S=0;S<=a;S++){const L=[],R=S/a,A=R*(t-e)+e;for(let C=0;C<=s;C++){const O=C/s,D=O*c+o,G=Math.sin(D),W=Math.cos(D);E.x=A*G,E.y=-R*n+m,E.z=A*W,d.push(E.x,E.y,E.z),y.set(G,g,W).normalize(),p.push(y.x,y.y,y.z),f.push(O,1-R),L.push(x++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<a;L++){const R=_[L][S],A=_[L+1][S],C=_[L+1][S+1],O=_[L][S+1];(e>0||L!==0)&&(h.push(R,A,O),T+=3),(t>0||L!==a-1)&&(h.push(A,C,O),T+=3)}l.addGroup(u,T,0),u+=T}function M(y){const E=x,T=new we,g=new I;let S=0;const L=y===!0?e:t,R=y===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*R,0),p.push(0,R,0),f.push(.5,.5),x++;const A=x;for(let C=0;C<=s;C++){const D=C/s*c+o,G=Math.cos(D),W=Math.sin(D);g.x=L*W,g.y=m*R,g.z=L*G,d.push(g.x,g.y,g.z),p.push(0,R,0),T.x=G*.5+.5,T.y=W*.5*R+.5,f.push(T.x,T.y),x++}for(let C=0;C<s;C++){const O=E+C,D=A+C;y===!0?h.push(D,D+1,O):h.push(D+1,D,O),S+=3}l.addGroup(u,S,y===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vn extends It{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ho extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(a.slice(),3)),this.setAttribute("uv",new et(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new I,y=new I,E=new I;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],y),f(t[T+2],E),c(M,y,E,v)}function c(v,M,y,E){const T=E+1,g=[];for(let S=0;S<=T;S++){g[S]=[];const L=v.clone().lerp(y,S/T),R=M.clone().lerp(y,S/T),A=T-S;for(let C=0;C<=A;C++)C===0&&S===T?g[S][C]=L:g[S][C]=L.clone().lerp(R,C/A)}for(let S=0;S<T;S++)for(let L=0;L<2*(T-S)-1;L++){const R=Math.floor(L/2);L%2===0?(p(g[S][R+1]),p(g[S+1][R]),p(g[S][R])):(p(g[S][R+1]),p(g[S+1][R+1]),p(g[S+1][R]))}}function l(v){const M=new I;for(let y=0;y<a.length;y+=3)M.x=a[y+0],M.y=a[y+1],M.z=a[y+2],M.normalize().multiplyScalar(v),a[y+0]=M.x,a[y+1]=M.y,a[y+2]=M.z}function h(){const v=new I;for(let M=0;M<a.length;M+=3){v.x=a[M+0],v.y=a[M+1],v.z=a[M+2];const y=m(v)/2/Math.PI+.5,E=u(v)/Math.PI+.5;r.push(y,1-E)}x(),d()}function d(){for(let v=0;v<r.length;v+=6){const M=r[v+0],y=r[v+2],E=r[v+4],T=Math.max(M,y,E),g=Math.min(M,y,E);T>.9&&g<.1&&(M<.2&&(r[v+0]+=1),y<.2&&(r[v+2]+=1),E<.2&&(r[v+4]+=1))}}function p(v){a.push(v.x,v.y,v.z)}function f(v,M){const y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function x(){const v=new I,M=new I,y=new I,E=new I,T=new we,g=new we,S=new we;for(let L=0,R=0;L<a.length;L+=9,R+=6){v.set(a[L+0],a[L+1],a[L+2]),M.set(a[L+3],a[L+4],a[L+5]),y.set(a[L+6],a[L+7],a[L+8]),T.set(r[R+0],r[R+1]),g.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),E.copy(v).add(M).add(y).divideScalar(3);const A=m(E);_(T,R+0,v,A),_(g,R+2,M,A),_(S,R+4,y,A)}}function _(v,M,y,E){E<0&&v.x===1&&(r[M]=v.x-1),y.x===0&&y.z===0&&(r[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.vertices,e.indices,e.radius,e.detail)}}class Hi extends Et{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/t,d=new I,p=new we,f=new I,x=new I,_=new I;let m=0,u=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,f.x=u*1,f.y=-m,f.z=u*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,u=e[v+1].y-e[v].y,f.x=u*1,f.y=-m,f.z=u*0,x.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(x)}for(let v=0;v<=t;v++){const M=n+v*h*s,y=Math.sin(M),E=Math.cos(M);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*E,r.push(d.x,d.y,d.z),p.x=v/t,p.y=T/(e.length-1),o.push(p.x,p.y);const g=c[3*T+0]*y,S=c[3*T+1],L=c[3*T+0]*E;l.push(g,S,L)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){const y=M+v*e.length,E=y,T=y+e.length,g=y+e.length+1,S=y+1;a.push(E,T,S),a.push(g,S,T)}this.setIndex(a),this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.points,e.segments,e.phiStart,e.phiLength)}}class Ss extends Ho{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class si extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,p=t/c,f=[],x=[],_=[],m=[];for(let u=0;u<h;u++){const v=u*p-r;for(let M=0;M<l;M++){const y=M*d-a;x.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){const M=v+l*u,y=v+l*(u+1),E=v+1+l*(u+1),T=v+1+l*u;f.push(M,y,T),f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oa extends Et{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=e;const p=(t-e)/s,f=new I,x=new we;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const u=a+m/n*r;f.x=d*Math.cos(u),f.y=d*Math.sin(u),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}d+=p}for(let _=0;_<s;_++){const m=_*(n+1);for(let u=0;u<n;u++){const v=u+m,M=v,y=v+n+1,E=v+n+2,T=v+1;o.push(M,y,T),o.push(y,E,T)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $t extends Et{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new I,p=new I,f=[],x=[],_=[],m=[];for(let u=0;u<=n;u++){const v=[],M=u/n,y=r+M*o,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E);let g=0;u===0&&r===0?g=.5/t:u===n&&c===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){const L=S/t,R=s+L*a;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),x.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(L+g,1-M),v.push(l++)}h.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){const M=h[u][v+1],y=h[u][v],E=h[u+1][v],T=h[u+1][v+1];(u!==0||r>0)&&f.push(M,y,T),(u!==n-1||c<Math.PI)&&f.push(y,E,T)}this.setIndex(f),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class en extends Et{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],d=[],p=new I,f=new I,x=new I;for(let _=0;_<=n;_++){const m=r+_/n*o;for(let u=0;u<=s;u++){const v=u/s*a;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),x.subVectors(f,p).normalize(),h.push(x.x,x.y,x.z),d.push(u/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){const u=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;c.push(u,v,y),c.push(v,M,y)}this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ol(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ol(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const s in n)e[s]=n[s]}return e}function Ol(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const nu={clone:Ki,merge:jt};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new we().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class au extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mn extends Xn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ru extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ou extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ba extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class lu extends Ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wr=new ft,Bl=new I,Hl=new I;class id{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Bl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bl),Hl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wr,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,c=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(wr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ta=new I,na=new Zi,En=new I;class sd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ei=new I,Gl=new we,zl=new we;class un extends sd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,zl),t.subVectors(zl,Gl)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cu extends id{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class ps extends Ba{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ad extends sd{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class du extends id{constructor(){super(new ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mo extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class hu extends Ba{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Fi=-90,Oi=1;class bo extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Fi,Oi,e,t);s.layers=this.layers,this.add(s);const a=new un(Fi,Oi,e,t);a.layers=this.layers,this.add(a);const r=new un(Fi,Oi,e,t);r.layers=this.layers,this.add(r);const o=new un(Fi,Oi,e,t);o.layers=this.layers,this.add(o);const c=new un(Fi,Oi,e,t);c.layers=this.layers,this.add(c);const l=new un(Fi,Oi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(const l of t)this.remove(l);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class uu extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Vl=new ft;class fu{constructor(e,t,n=0,s=1/0){this.ray=new Fa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(e,t=!0,n=[]){return wo(e,this,n,t),n.sort($l),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)wo(e[s],this,n,t);return n.sort($l),n}}function $l(i,e){return i.distance-e.distance}function wo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)wo(a[r],e,t,!0)}}function Wl(i,e,t,n){const s=pu(n);switch(t){case Uc:return i*e;case kc:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case Uo:return i*e*2/s.components*s.byteLength;case Nc:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case No:return i*e*4/s.components*s.byteLength;case ca:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vr:case Wr:return Math.max(i,16)*Math.max(e,8)/4;case zr:case $r:return Math.max(i,8)*Math.max(e,8)/2;case qr:case Xr:case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Sa:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fo:case po:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case go:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pu(i){switch(i){case fn:case Cc:return{byteLength:1,components:1};case xs:case Lc:case Ln:return{byteLength:2,components:1};case Lo:case Io:return{byteLength:2,components:4};case Cn:case Co:case Pn:return{byteLength:4,components:1};case Ic:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function mu(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<d.length;f++){const x=d[p],_=d[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Tf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Np=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Op=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:gu,alphahash_pars_fragment:vu,alphamap_fragment:xu,alphamap_pars_fragment:_u,alphatest_fragment:yu,alphatest_pars_fragment:Su,aomap_fragment:Mu,aomap_pars_fragment:bu,batching_pars_vertex:wu,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Pu,iridescence_fragment:Ru,bumpmap_pars_fragment:Cu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:ku,color_pars_vertex:Fu,color_vertex:Ou,common:Bu,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Gu,displacementmap_vertex:zu,emissivemap_fragment:Vu,emissivemap_pars_fragment:$u,colorspace_fragment:Wu,colorspace_pars_fragment:qu,envmap_fragment:Xu,envmap_common_pars_fragment:Yu,envmap_pars_fragment:Ku,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:lf,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:ju,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:nf,lightmap_pars_fragment:sf,lights_lambert_fragment:af,lights_lambert_pars_fragment:rf,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:df,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:vf,lightprobes_pars_fragment:xf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:Mf,map_fragment:bf,map_pars_fragment:wf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Rf,morphcolor_vertex:Cf,morphnormal_vertex:Lf,morphtarget_pars_vertex:If,morphtarget_vertex:Df,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:kf,normal_pars_vertex:Ff,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Vf,opaque_fragment:$f,packing:Wf,premultiplied_alpha_fragment:qf,project_vertex:Xf,dithering_fragment:Yf,dithering_pars_fragment:Kf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:Jf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:jf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:ap,specularmap_fragment:rp,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:dp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:yp,cube_frag:Sp,depth_vert:Mp,depth_frag:bp,distance_vert:wp,distance_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Pp,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Lp,meshlambert_vert:Ip,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:kp,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:Hp,meshphysical_frag:Gp,meshtoon_vert:zp,meshtoon_frag:Vp,points_vert:$p,points_frag:Wp,shadow_vert:qp,shadow_frag:Xp,sprite_vert:Yp,sprite_frag:Kp},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},An={basic:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:jt([Se.points,Se.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:jt([Se.common,Se.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:jt([Se.sprite,Se.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:jt([Se.common,Se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:jt([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:jt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ia={r:0,b:0,g:0},Zp=new ft,od=new ze;od.set(-1,0,0,0,1,0,0,0,1);function Jp(i,e,t,n,s,a){const r=new Oe(0);let o=s===!0?0:1,c,l,h=null,d=0,p=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function x(v){let M=!1;const y=f(v);y===null?m(r,o):y&&y.isColor&&(m(y,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){const y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new Z(new hn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ki(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zp.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(od),l.material.toneMapped=je.getTransfer(y.colorSpace)!==ot,(h!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Z(new si(2,2),new _i({name:"BackgroundMaterial",uniforms:Ki(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=je.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,M){v.getRGB(ia,nd(i)),t.buffers.color.setClear(ia.r,ia.g,ia.b,M,a)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,M=1){r.set(v),o=M,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(r,o)},render:x,addToRenderList:_,dispose:u}}function Qp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let a=s,r=!1;function o(A,C,O,D,G){let W=!1;const B=d(A,D,O,C);a!==B&&(a=B,l(a.object)),W=f(A,D,O,G),W&&x(A,D,O,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(A,C,O,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,C,O,D){const G=D.wireframe===!0;let W=n[C.id];W===void 0&&(W={},n[C.id]=W);const B=A.isInstancedMesh===!0?A.id:0;let J=W[B];J===void 0&&(J={},W[B]=J);let $=J[O.id];$===void 0&&($={},J[O.id]=$);let X=$[G];return X===void 0&&(X=p(c()),$[G]=X),X}function p(A){const C=[],O=[],D=[];for(let G=0;G<t;G++)C[G]=0,O[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:D,object:A,attributes:{},index:null}}function f(A,C,O,D){const G=a.attributes,W=C.attributes;let B=0;const J=O.getAttributes();for(const $ in J)if(J[$].location>=0){const ie=G[$];let be=W[$];if(be===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(be=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(be=A.instanceColor)),ie===void 0||ie.attribute!==be||be&&ie.data!==be.data)return!0;B++}return a.attributesNum!==B||a.index!==D}function x(A,C,O,D){const G={},W=C.attributes;let B=0;const J=O.getAttributes();for(const $ in J)if(J[$].location>=0){let ie=W[$];ie===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor));const be={};be.attribute=ie,ie&&ie.data&&(be.data=ie.data),G[$]=be,B++}a.attributes=G,a.attributesNum=B,a.index=D}function _(){const A=a.newAttributes;for(let C=0,O=A.length;C<O;C++)A[C]=0}function m(A){u(A,0)}function u(A,C){const O=a.newAttributes,D=a.enabledAttributes,G=a.attributeDivisors;O[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),G[A]!==C&&(i.vertexAttribDivisor(A,C),G[A]=C)}function v(){const A=a.newAttributes,C=a.enabledAttributes;for(let O=0,D=C.length;O<D;O++)C[O]!==A[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function M(A,C,O,D,G,W,B){B===!0?i.vertexAttribIPointer(A,C,O,G,W):i.vertexAttribPointer(A,C,O,D,G,W)}function y(A,C,O,D){_();const G=D.attributes,W=O.getAttributes(),B=C.defaultAttributeValues;for(const J in W){const $=W[J];if($.location>=0){let X=G[J];if(X===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){const ie=X.normalized,be=X.itemSize,De=e.get(X);if(De===void 0)continue;const K=De.buffer,de=De.type,j=De.bytesPerElement,le=de===i.INT||de===i.UNSIGNED_INT||X.gpuType===Co;if(X.isInterleavedBufferAttribute){const se=X.data,he=se.isInterleavedBuffer===!0?se.stride:se.itemSize,$e=X.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Pe=0;Pe<$.locationSize;Pe++)u($.location+Pe,se.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)m($.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pe=0;Pe<$.locationSize;Pe++)M($.location+Pe,be/$.locationSize,de,ie,he*j,($e+be/$.locationSize*Pe)*j,le)}else{if(X.isInstancedBufferAttribute){for(let se=0;se<$.locationSize;se++)u($.location+se,X.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<$.locationSize;se++)m($.location+se);i.bindBuffer(i.ARRAY_BUFFER,K);for(let se=0;se<$.locationSize;se++)M($.location+se,be/$.locationSize,de,ie,be*j,be/$.locationSize*se*j,le)}}else if(B!==void 0){const ie=B[J];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv($.location,ie);break;case 3:i.vertexAttrib3fv($.location,ie);break;case 4:i.vertexAttrib4fv($.location,ie);break;default:i.vertexAttrib1fv($.location,ie)}}}}v()}function E(){L();for(const A in n){const C=n[A];for(const O in C){const D=C[O];for(const G in D){const W=D[G];for(const B in W)h(W[B].object),delete W[B];delete D[G]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;const C=n[A.id];for(const O in C){const D=C[O];for(const G in D){const W=D[G];for(const B in W)h(W[B].object),delete W[B];delete D[G]}}delete n[A.id]}function g(A){for(const C in n){const O=n[C];for(const D in O){const G=O[D];if(G[A.id]===void 0)continue;const W=G[A.id];for(const B in W)h(W[B].object),delete W[B];delete G[A.id]}}}function S(A){for(const C in n){const O=n[C],D=A.isInstancedMesh===!0?A.id:0,G=O[D];if(G!==void 0){for(const W in G){const B=G[W];for(const J in B)h(B[J].object),delete B[J];delete G[W]}delete O[D],Object.keys(O).length===0&&delete n[C]}}}function L(){R(),r=!0,a!==s&&(a=s,l(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function jp(i,e,t){let n;function s(c){n=c}function a(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let f=0;f<h;f++)p+=l[f];t.update(p,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function em(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==fn&&g!==Pn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:T}}function tm(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new Bn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,f){const x=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||a&&!m)a?h(null):l();else{const v=a?0:n,M=v*4;let y=u.clippingState||null;c.value=y,y=h(x,p,M,f);for(let E=0;E!==M;++E)y[E]=t[E];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,f,x){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,x!==!0||m===null){const u=f+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=f;M!==_;++M,y+=4)r.copy(d[M]).applyMatrix4(v,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Go extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new hn(5,5,5),a=new _i({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Vi});a.uniforms.tEquirect.value=t;const r=new Z(s,a),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=ln),new bo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}const ql=256,nm=3,im=20,ld=256,cd=16,sm=3,am=new I,rm=new Oe;class Da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bo(1,10,null),this._boxMesh=new Z(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=am}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,p=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(rm));const m=new bo(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=p,c.autoClearDepth=f,c.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ql,Ch(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===vs?this._setSize(e.image.length===0?ql:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-nm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qi||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=om(),this._integrationMaterial=lm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/cd);for(let r=0;r<=n;r++){const o=Da.lodToRoughness(r,n);if(r>n-sm)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}}function Xl(i,e,t){return new Go(i,{minFilter:ni,generateMipmaps:e,type:Ln,colorSpace:wa,depthBuffer:t})}function Es(i,e,t){return new _i({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:rn,blending:Vi,depthTest:!1,depthWrite:!1})}function om(){return Es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lm(){return Es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cm(){return Es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${im}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yl(){return Es("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kl(){return Es("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?r(p):a(p)}function a(p){if(p&&p.isTexture){const f=p.mapping;if(f===Za||f===Ja)if(e.has(p)){const x=e.get(p).texture;return o(x,p.mapping)}else{const x=p.image;if(x&&x.height>0){const _=new Go(x.height);return _.fromEquirectangularTexture(i,p),e.set(p,_),p.addEventListener("dispose",l),o(_.texture,p.mapping)}else return null}}return p}function r(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const f=p.mapping,x=f===Za||f===Ja,_=f===qi||f===vs;if(x||_){let m=t.get(p);const u=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new Da(i)),m=x?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{const v=p.image;return x&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new Da(i)),m=x?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,f){return f===Za?p.mapping=qi:f===Ja&&(p.mapping=vs),p}function c(p){let f=0;const x=6;for(let _=0;_<x;_++)p[_]!==void 0&&f++;return f===x}function l(p){const f=p.target;f.removeEventListener("dispose",l);const x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(p){const f=p.target;f.removeEventListener("dispose",h);const x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function hm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&fa("WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],r.unregister(x);const _=a.get(x);_&&(e.remove(_),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(x){const _=x.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(x){const _=x.index,m=x.attributes.position;let u=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Yc:Xc,y=new M(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){const g=_.array;u=_.version;for(let S=0,L=0;S<v;S+=3){const R=g[S+0],A=g[S+1],C=g[S+2];E[L++]=R,E[L++]=A,E[L++]=A,E[L++]=C,E[L++]=C,E[L++]=R}}else{u=m.version;for(let g=0,S=0;g<v;g+=3){const L=g+0,R=g+1,A=g+2;E[S++]=L,E[S++]=R,E[S++]=R,E[S++]=A,E[S++]=A,E[S++]=L}}y.version=u;const T=a.get(x);T&&e.remove(T),a.set(x,y)}function p(x){const _=a.get(x);if(_){const m=x.index;m!==null&&_.version<m.version&&d(x)}else d(x);return a.get(x)}function f(){for(const x in s){const _=s[x].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:p,dispose:f}}function fm(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,p){i.drawElements(n,p,a,d*r),t.update(p,n,1)}function l(d,p,f){f!==0&&(i.drawElementsInstanced(n,p,a,d*r,f),t.update(p,n,f))}function h(d,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,f);let _=0;for(let m=0;m<f;m++)_+=p[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function pm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:nt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,e,t){const n=new WeakMap,s=new St;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;p!==void 0&&p.texture.dispose();const x=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;x===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let E=o.attributes.position.count*y,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*T*4*d),S=new $c(g,E,T,d);S.type=Pn,S.needsUpdate=!0;const L=y*4;for(let A=0;A<d;A++){const C=u[A],O=v[A],D=M[A],G=E*T*4*A;for(let W=0;W<C.count;W++){const B=W*L;x===!0&&(s.fromBufferAttribute(C,W),g[G+B+0]=s.x,g[G+B+1]=s.y,g[G+B+2]=s.z,g[G+B+3]=0),_===!0&&(s.fromBufferAttribute(O,W),g[G+B+4]=s.x,g[G+B+5]=s.y,g[G+B+6]=s.z,g[G+B+7]=0),m===!0&&(s.fromBufferAttribute(D,W),g[G+B+8]=s.x,g[G+B+9]=s.y,g[G+B+10]=s.z,g[G+B+11]=D.itemSize===4?s.w:1)}}p={count:d,texture:S,size:new we(E,T)},n.set(o,p),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const _=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function gm(i,e,t,n,s){let a=new WeakMap;function r(l){const h=s.render.frame,d=l.geometry,p=e.get(l,d);if(a.get(p)!==h&&(e.update(p),a.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return p}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const vm={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function xm(i,e,t,n,s,a){const r=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new Et;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));const d=new au({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Z(h,d),f=new ad(-1,1,1,-1,0,1);let x=null,_=null,m=!1,u,v=null,M=[],y=!1;this.setSize=function(E,T){r.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let g=0;g<M.length;g++){const S=M[g];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const T=r.width,g=r.height;M.length>0&&o===null&&(o=new Rn(T,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(T,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&l===null&&(l=new Yi(T,g),a===!0&&(l.format=ii,l.type=Xi)),r.dispose(),r.depthTexture=S?l:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){const R=M[L];R.setSize&&R.setSize(T,g),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===$n&&M.length===0)return!1;if(v=T,T!==null){const g=T.width,S=T.height;(r.width!==g||r.height!==S)&&this.setSize(g,S)}return y===!1&&E.setRenderTarget(r),u=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=u,m=!0;let g=r,S=o;for(let L=0;L<M.length;L++){const R=M[L];R.enabled!==!1&&(R.render(E,S,g,T),R.needsSwap!==!1&&(g=S,S=S===o?c:o))}if(x!==E.outputColorSpace||_!==E.toneMapping){x=E.outputColorSpace,_=E.toneMapping,d.defines={},je.getTransfer(x)===ot&&(d.defines.SRGB_TRANSFER="");const L=vm[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(v),E.render(p,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const dd=new Zt,hd=new Yi(1,1),ud=new ed(1),fd=new $c,pd=new kh,md=new jc,Zl=[],Jl=[],Ql=new Float32Array(16),jl=new Float32Array(9),ec=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Zl[s];if(a===void 0&&(a=new Float32Array(s),Zl[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ha(i,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _m(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;ec.set(n),i.uniformMatrix2fv(this.addr,!1,ec),kt(t,n)}}function wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),kt(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;Ql.set(n),i.uniformMatrix4fv(this.addr,!1,Ql),kt(t,n)}}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Ga(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function Um(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ga(hd):a=dd,t.setTexture2D(e||a,s)}function Nm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function km(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ga(ud):a=md,t.setTextureCube(e||a,s)}function Fm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function Om(i){switch(i){case 5126:return _m;case 35664:return ym;case 35665:return Sm;case 35666:return Mm;case 35674:return bm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Pm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Lm;case 36295:return Im;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Fm}}function Bm(i,e){i.uniform1fv(this.addr,e)}function Hm(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function Gm(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function zm(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function Vm(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $m(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wm(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qm(i,e){i.uniform1iv(this.addr,e)}function Xm(i,e){i.uniform2iv(this.addr,e)}function Ym(i,e){i.uniform3iv(this.addr,e)}function Km(i,e){i.uniform4iv(this.addr,e)}function Zm(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function Qm(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function e0(i,e,t){const n=this.cache,s=e.length,a=Ha(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Ga(hd):r=dd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function t0(i,e,t){const n=this.cache,s=e.length,a=Ha(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||pd,a[r])}function n0(i,e,t){const n=this.cache,s=e.length,a=Ha(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ga(ud):r=md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function i0(i,e,t){const n=this.cache,s=e.length,a=Ha(t,s);Nt(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||fd,a[r])}function s0(i){switch(i){case 5126:return Bm;case 35664:return Hm;case 35665:return Gm;case 35666:return zm;case 35674:return Vm;case 35675:return $m;case 35676:return Wm;case 5124:case 35670:return qm;case 35667:case 35671:return Xm;case 35668:case 35672:return Ym;case 35669:case 35673:return Km;case 5125:return Zm;case 36294:return Jm;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class a0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class r0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s0(t.type)}}class o0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Er=/(\w+)(\])?(\[|\.)?/g;function tc(i,e){i.seq.push(e),i.map[e.id]=e}function l0(i,e,t){const n=i.name,s=n.length;for(Er.lastIndex=0;;){const a=Er.exec(n),r=Er.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){tc(t,l===void 0?new a0(o,i,e):new r0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new o0(o),tc(t,d)),t=d}}}class pa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),c=e.getUniformLocation(t,o.name);l0(o,c,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function nc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const c0=37297;let d0=0;function h0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const ic=new ze;function u0(i){je._getMatrix(ic,je.workingColorSpace,i);const e=`mat3( ${ic.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+h0(i.getShaderSource(e),o)}else return a}function f0(i,e){const t=u0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const p0={[bc]:"Linear",[wc]:"Reinhard",[Ec]:"Cineon",[Ro]:"ACESFilmic",[Ac]:"AgX",[Pc]:"Neutral",[Tc]:"Custom"};function m0(i,e){const t=p0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new I;function g0(){je.getLuminanceCoefficients(sa);const i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function x0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function us(i){return i!==""}function ac(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(y0,S0)}function S0(i,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eo(t)}const M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oc(i){return i.replace(M0,b0)}function b0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function lc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const w0={[la]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function E0(i){return w0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const T0={[vs]:"ENVMAP_MODE_REFRACTION"};function A0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const P0={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[ph]:"ENVMAP_BLENDING_MIX",[mh]:"ENVMAP_BLENDING_ADD"};function R0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P0[i.combine]||"ENVMAP_BLENDING_NONE"}function C0(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=E0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A0(t),d=R0(t),p=v0(t),f=x0(a),x=s.createProgram();let _,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(us).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(us).join(`
`),m.length>0&&(m+=`
`)):(_=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),m=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ye.tonemapping_pars_fragment:"",t.toneMapping!==$n?m0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,f0("linearToOutputTexel",t.outputColorSpace),g0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),r=Eo(r),r=ac(r,t),r=rc(r,t),o=Eo(o),o=ac(o,t),o=rc(o,t),r=oc(r),o=oc(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=u+_+r,M=u+m+o,y=nc(s,s.VERTEX_SHADER,v),E=nc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(i.debug.checkShaderErrors){const A=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",D=A.trim(),G=C.trim(),W=O.trim();let B=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,E);else{const $=sc(s,y,"vertex"),X=sc(s,E,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+X)}else D!==""?Fe("WebGLProgram: Program Info Log:",D):(G===""||W==="")&&(J=!1);J&&(R.diagnostics={runnable:B,programLog:D,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new pa(s,x),S=_0(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,c0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}let L0=0;class I0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D0(e),t.set(e,n)),n}}class D0{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}}function U0(i){return i===xi||i===Sa||i===Ma}function N0(i,e,t,n,s,a){const r=new Fo,o=new I0,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,S,L,R,A,C){const O=R.fog,D=A.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||G,W),J=p[g.type];let $=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&Fe("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));const X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=X!==void 0?X.length:0;let be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let De,K,de,j;if(J){const ye=An[J];De=ye.vertexShader,K=ye.fragmentShader}else{De=g.vertexShader,K=g.fragmentShader;const ye=o.getVertexShaderStage(g),rt=o.getFragmentShaderStage(g);o.update(g,ye,rt),de=ye.id,j=rt.id}const le=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),he=A.isInstancedMesh===!0,$e=A.isBatchedMesh===!0,Pe=!!g.map,Ke=!!g.matcap,We=!!B,Be=We&&B.isPMREMTexture===!0,_t=!!g.aoMap,vt=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,on=!!g.displacementMap,Mt=!!g.emissiveMap,Ft=!!g.metalnessMap,Wt=!!g.roughnessMap,zt=g.anisotropy>0,F=g.clearcoat>0,Ee=g.diffuseRoughness>0,_e=g.dispersion>0,Ne=g.retroreflectivity>0,ae=g.iridescence>0,dt=g.sheen>0,Te=g.transmission>0,He=zt&&!!g.anisotropyMap,P=F&&!!g.clearcoatMap,b=F&&!!g.clearcoatNormalMap,z=F&&!!g.clearcoatRoughnessMap,re=Ee&&!!g.diffuseRoughnessMap,ne=ae&&!!g.iridescenceMap,ue=ae&&!!g.iridescenceThicknessMap,ve=dt&&!!g.sheenColorMap,Q=dt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,pe=!!g.specularColorMap,U=!!g.specularIntensityMap,te=Te&&!!g.transmissionMap,Y=Te&&!!g.thicknessMap,me=!!g.gradientMap,ce=!!g.alphaMap,fe=g.alphaTest>0,Ie=!!g.alphaHash,Xe=!!g.extensions;let oe=$n;g.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Ue=Be?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,qe={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:K,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:j,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:$e,batchingColor:$e&&A._colorsTexture!==null,instancing:he,instancingColor:he&&A.instanceColor!==null,instancingMorph:he&&A.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:Ke,envMap:We,envMapMode:We&&B.mapping,envMapPMREM:Be,envMapMaxLod:Be?Ue.length-1:null,envMapSize:Be?Ue[0].width:null,aoMap:_t,lightMap:vt,bumpMap:Tt,normalMap:ct,displacementMap:on,emissiveMap:Mt,normalMapObjectSpace:ct&&g.normalMapType===xh,normalMapTangentSpace:ct&&g.normalMapType===ba,packedNormalMap:ct&&g.normalMapType===ba&&U0(g.normalMap.format),metalnessMap:Ft,roughnessMap:Wt,anisotropy:zt,anisotropyMap:He,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Ee,diffuseRoughnessMap:re,dispersion:_e,retroreflection:Ne,iridescence:ae,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:dt,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:pe,specularIntensityMap:U,transmission:Te,transmissionMap:te,thicknessMap:Y,gradientMap:me,opaque:g.transparent===!1&&g.blending===fs&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:Ie,combine:g.combine,mapUv:Pe&&f(g.map.channel),aoMapUv:_t&&f(g.aoMap.channel),lightMapUv:vt&&f(g.lightMap.channel),bumpMapUv:Tt&&f(g.bumpMap.channel),normalMapUv:ct&&f(g.normalMap.channel),displacementMapUv:on&&f(g.displacementMap.channel),emissiveMapUv:Mt&&f(g.emissiveMap.channel),metalnessMapUv:Ft&&f(g.metalnessMap.channel),roughnessMapUv:Wt&&f(g.roughnessMap.channel),anisotropyMapUv:He&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:ee&&f(g.specularMap.channel),specularColorMapUv:pe&&f(g.specularColorMap.channel),specularIntensityMapUv:U&&f(g.specularIntensityMap.channel),transmissionMapUv:te&&f(g.transmissionMap.channel),thicknessMapUv:Y&&f(g.thicknessMap.channel),alphaMapUv:ce&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ct||zt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Pe||ce),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&je.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&je.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===sn,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function _(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(S,g),u(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function u(g,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function v(g){const S=p[g.type];let L;if(S){const R=An[S];L=nu.clone(R.uniforms)}else L=g.uniforms;return L}function M(g,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new C0(i,S,g,s),l.push(L),h.set(S,L)),L}function y(g){if(--g.usedTimes===0){const S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:T}}function k0(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,x,_,m,u){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:f,material:x,materialVariant:r(p),groupOrder:_,renderOrder:p.renderOrder,z:m,group:u},i[e]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=x,v.materialVariant=r(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=m,v.group=u),e++,v}function c(p,f,x,_,m,u,v){v.reversedDepth===!0&&(m=-m);const M=o(p,f,x,_,m,u);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):t.push(M)}function l(p,f,x,_,m,u){const v=o(p,f,x,_,m,u);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,f){t.length>1&&t.sort(p||F0),n.length>1&&n.sort(f||cc),s.length>1&&s.sort(f||cc)}function d(){for(let p=e,f=i.length;p<f;p++){const x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:l,finish:d,sort:h}}function O0(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new dc,i.set(n,[r])):s>=a.length?(r=new dc,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function B0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Oe};break;case"SpotLight":t={position:new I,direction:new I,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function H0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let G0=0;function z0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V0(i){const e=new B0,t=H0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,a=new ft,r=new ft;function o(l){let h=0,d=0,p=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,x=0,_=0,m=0,u=0,v=0,M=0,y=0,E=0,T=0,g=0,S=0,L=0,R=0;l.sort(z0);for(let C=0,O=l.length;C<O;C++){const D=l[C],G=D.color,W=D.intensity,B=D.distance;let J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xi?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*W,d+=G.g*W,p+=G.b*W;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],W);R++}else if(D.isSunLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,ie=t.get(D);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=J;const be=X.getViewportCount();for(let De=0;De<be;De++)n.sunShadowMatrix[_+De]=X.getMatrix(De),n.sunShadowCascade[_+De]=X._cascadeData[De];_+=be,x++}n.sun[f]=$,f++}else if(D.isDirectionalLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,ie=t.get(D);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=D.shadow.matrix,E++}n.directional[m]=$,m++}else if(D.isSpotLight){const $=e.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(G).multiplyScalar(W),$.distance=B,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[v]=$;const X=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[v]=X.matrix,D.castShadow){const ie=t.get(D);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=J,g++}v++}else if(D.isRectAreaLight){const $=e.get(D);$.color.copy(G).multiplyScalar(W),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=$,M++}else if(D.isPointLight){const $=e.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const X=D.shadow,ie=t.get(D);ie.shadowIntensity=X.intensity,ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,ie.shadowCameraNear=X.camera.near,ie.shadowCameraFar=X.camera.far,n.pointShadow[u]=ie,n.pointShadowMap[u]=J,n.pointShadowMatrix[u]=D.shadow.matrix,T++}n.point[u]=$,u++}else if(D.isHemisphereLight){const $=e.get(D);$.skyColor.copy(D.color).multiplyScalar(W),$.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[y]=$,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==u||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==x||A.numDirectionalShadows!==E||A.numPointShadows!==T||A.numSpotShadows!==g||A.numSpotMaps!==S||A.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=u,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,A.sunLength=f,A.directionalLength=m,A.pointLength=u,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=x,A.numDirectionalShadows=E,A.numPointShadows=T,A.numSpotShadows=g,A.numSpotMaps=S,A.numLightProbes=R,n.version=G0++)}function c(l,h){let d=0,p=0,f=0,x=0,_=0,m=0;const u=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const y=l[v];if(y.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),d++}else if(y.isDirectionalLight){const E=n.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),p++}else if(y.isSpotLight){const E=n.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),x++}else if(y.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),r.identity(),a.copy(y.matrixWorld),a.premultiply(u),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),f++}else if(y.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),m++}}}return{setup:o,setupView:c,state:n}}function hc(i){const e=new V0(i),t=[],n=[],s=[];function a(d){h.camera=d,t.length=0,n.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function $0(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new hc(i),e.set(s,[o])):a>=r.length?(o=new hc(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Y0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],uc=new ft,ls=new I,Tr=new I;function K0(i,e,t){let n=new ys;const s=new we,a=new we,r=new St,o=new ru,c=new ou,l={},h=t.maxTextureSize,d={[vi]:rn,[rn]:vi,[sn]:sn},p=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:W0,fragmentShader:q0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const x=new Et;x.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Z(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let u=this.type;this.render=function(T,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===_c&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const O=u!==this.type;O&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=T.length;D<G;D++){const W=T[D],B=W.shadow;if(B===void 0){Fe("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();s.multiply(J),a.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/J.x),s.x=a.x*J.x,B.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/J.y),s.y=a.y*J.y,B.mapSize.y=a.y));const $=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hs){if(W.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Rn(s.x,s.y,{format:xi,type:Ln,minFilter:ln,magFilter:ln,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Yi(s.x,s.y,Pn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=ai,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut}else W.isPointLight?(B.map=new Go(s.x),B.map.depthTexture=new ed(s.x,Cn)):(B.map=new Rn(s.x,s.y),B.map.depthTexture=new Yi(s.x,s.y,Cn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=ai,this.type===la?(B.map.depthTexture.compareFunction=$?Oc:Fc,B.map.depthTexture.minFilter=ln,B.map.depthTexture.magFilter=ln):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ut,B.map.depthTexture.magFilter=Ut);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,S);const ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let be=0;be<X;be++){const De=B.getCamera(be);if(W.isPointLight){const K=B.camera,de=B.matrix,j=W.distance||K.far;j!==K.far&&(K.far=j,K.updateProjectionMatrix()),ls.setFromMatrixPosition(W.matrixWorld),K.position.copy(ls),Tr.copy(K.position),Tr.add(X0[be]),K.up.copy(Y0[be]),K.lookAt(Tr),K.updateMatrixWorld(),de.makeTranslation(-ls.x,-ls.y,-ls.z),uc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(uc,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,be),i.clear();else{be===0&&(i.setRenderTarget(B.map),i.clear());const K=B.getViewport(be);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),C.viewport(r)}n=B.getFrustum(be),y(g,S,De,W,ie,this.type)}B.isPointLightShadow!==!0&&this.type===hs&&v(B,S),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,A)};function v(T,g){const S=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Rn(s.x,s.y,{format:xi,type:Ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,S,p,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,S,f,_,null)}function M(T,g,S,L){let R=null;const A=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)R=A;else if(R=S.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const C=R.uuid,O=g.uuid;let D=l[C];D===void 0&&(D={},l[C]=D);let G=D[O];G===void 0&&(G=R.clone(),D[O]=G,g.addEventListener("dispose",E)),R=G}if(R.visible=g.visible,R.wireframe=g.wireframe,L===hs?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const C=i.properties.get(R);C.light=S}return R}function y(T,g,S,L,R,A){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===hs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const D=e.update(T),G=T.material;if(Array.isArray(G)){const W=D.groups;for(let B=0,J=W.length;B<J;B++){const $=W[B],X=G[$.materialIndex];if(X&&X.visible){const ie=M(T,X,L,A);T.onBeforeShadow(i,T,g,S,D,ie,$),i.renderBufferDirect(S,null,D,ie,T,$),T.onAfterShadow(i,T,g,S,D,ie,$)}}}else if(G.visible){const W=M(T,G,L,A);T.onBeforeShadow(i,T,g,S,D,W,null),i.renderBufferDirect(S,null,D,W,T,null),T.onAfterShadow(i,T,g,S,D,W,null)}}const O=T.children;for(let D=0,G=O.length;D<G;D++)y(O[D],g,S,L,R,A)}function E(T){T.target.removeEventListener("dispose",E);for(const S in l){const L=l[S],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Z0(i,e){function t(){let U=!1;const te=new St;let Y=null;const me=new St(0,0,0,0);return{setMask:function(ce){Y!==ce&&!U&&(i.colorMask(ce,ce,ce,ce),Y=ce)},setLocked:function(ce){U=ce},setClear:function(ce,fe,Ie,Xe,oe){oe===!0&&(ce*=Xe,fe*=Xe,Ie*=Xe),te.set(ce,fe,Ie,Xe),me.equals(te)===!1&&(i.clearColor(ce,fe,Ie,Xe),me.copy(te))},reset:function(){U=!1,Y=null,me.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,Y=null,me=null,ce=null;return{setReversed:function(fe){if(te!==fe){const Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),te=fe;const Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(fe){fe?se(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(fe){Y!==fe&&!U&&(i.depthMask(fe),Y=fe)},setFunc:function(fe){if(te&&(fe=Ph[fe]),me!==fe){switch(fe){case Dr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case Or:i.depthFunc(i.GREATER);break;case Br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=fe}},setLocked:function(fe){U=fe},setClear:function(fe){ce!==fe&&(ce=fe,te&&(fe=1-fe),i.clearDepth(fe))},reset:function(){U=!1,Y=null,me=null,ce=null,te=!1}}}function s(){let U=!1,te=null,Y=null,me=null,ce=null,fe=null,Ie=null,Xe=null,oe=null;return{setTest:function(Ue){U||(Ue?se(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!U&&(i.stencilMask(Ue),te=Ue)},setFunc:function(Ue,qe,ye){(Y!==Ue||me!==qe||ce!==ye)&&(i.stencilFunc(Ue,qe,ye),Y=Ue,me=qe,ce=ye)},setOp:function(Ue,qe,ye){(fe!==Ue||Ie!==qe||Xe!==ye)&&(i.stencilOp(Ue,qe,ye),fe=Ue,Ie=qe,Xe=ye)},setLocked:function(Ue){U=Ue},setClear:function(Ue){oe!==Ue&&(i.clearStencil(Ue),oe=Ue)},reset:function(){U=!1,te=null,Y=null,me=null,ce=null,fe=null,Ie=null,Xe=null,oe=null}}}const a=new t,r=new n,o=new s;let c={};const l=new WeakMap;let h={},d={},p={},f=new WeakMap,x=[],_=null,m=!1,u=null,v=null,M=null,y=null,E=null,T=null,g=null,S=new Oe(0,0,0),L=0,R=!1,A=null,C=null,O=null,D=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,J=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),B=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=J>=2);let X=null,ie={};const be=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),K=new St().fromArray(be),de=new St().fromArray(De);function j(U,te,Y,me){const ce=new Uint8Array(4),fe=i.createTexture();i.bindTexture(U,fe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Y;Ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(te+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return fe}const le={};le[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(i.DEPTH_TEST),r.setFunc(gs),Tt(!1),ct(dl),se(i.CULL_FACE),_t(Vi);function se(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function he(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function $e(U,te){return p[U]!==te?(i.bindFramebuffer(U,te),p[U]=te,U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Pe(U,te){let Y=x,me=!1;if(U){Y=f.get(te),Y===void 0&&(Y=[],f.set(te,Y));const ce=U.textures;if(Y.length!==ce.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ie=ce.length;fe<Ie;fe++)Y[fe]=i.COLOR_ATTACHMENT0+fe;Y.length=ce.length,me=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,me=!0);me&&i.drawBuffers(Y)}function Ke(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const We={[Bi]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};We[jd]=i.MIN,We[eh]=i.MAX;const Be={[th]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[oh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(U,te,Y,me,ce,fe,Ie,Xe,oe,Ue){if(U===Vi){m===!0&&(he(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),U!==Zd){if(U!==u||Ue!==R){if((v!==Bi||E!==Bi)&&(i.blendEquation(i.FUNC_ADD),v=Bi,E=Bi),Ue)switch(U){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gt:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",U);break}else switch(U){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",U);break}M=null,y=null,T=null,g=null,S.set(0,0,0),L=0,u=U,R=Ue}return}ce=ce||te,fe=fe||Y,Ie=Ie||me,(te!==v||ce!==E)&&(i.blendEquationSeparate(We[te],We[ce]),v=te,E=ce),(Y!==M||me!==y||fe!==T||Ie!==g)&&(i.blendFuncSeparate(Be[Y],Be[me],Be[fe],Be[Ie]),M=Y,y=me,T=fe,g=Ie),(Xe.equals(S)===!1||oe!==L)&&(i.blendColor(Xe.r,Xe.g,Xe.b,oe),S.copy(Xe),L=oe),u=U,R=!1}function vt(U,te){U.side===sn?he(i.CULL_FACE):se(i.CULL_FACE);let Y=U.side===rn;te&&(Y=!Y),Tt(Y),U.blending===fs&&U.transparent===!1?_t(Vi):_t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function ct(U){U!==Yd?(se(i.CULL_FACE),U!==C&&(U===dl?i.cullFace(i.BACK):U===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=U}function on(U){U!==O&&(B&&i.lineWidth(U),O=U)}function Mt(U,te,Y){U?(se(i.POLYGON_OFFSET_FILL),(D!==te||G!==Y)&&(D=te,G=Y,r.getReversed()&&(te=-te,Y=-Y),i.polygonOffset(te,Y))):he(i.POLYGON_OFFSET_FILL)}function Ft(U){U?se(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=i.TEXTURE0+W-1),X!==U&&(i.activeTexture(U),X=U)}function zt(U,te,Y){Y===void 0&&(X===null?Y=i.TEXTURE0+W-1:Y=X);let me=ie[Y];me===void 0&&(me={type:void 0,texture:void 0},ie[Y]=me),(me.type!==U||me.texture!==te)&&(X!==Y&&(i.activeTexture(Y),X=Y),i.bindTexture(U,te||le[U]),me.type=U,me.texture=te)}function F(){const U=ie[X];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(U){nt("WebGLState:",U)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(U){nt("WebGLState:",U)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(U){nt("WebGLState:",U)}}function ae(){try{i.texSubImage3D(...arguments)}catch(U){nt("WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){nt("WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){nt("WebGLState:",U)}}function He(){try{i.texStorage2D(...arguments)}catch(U){nt("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){nt("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){nt("WebGLState:",U)}}function z(){try{i.texImage3D(...arguments)}catch(U){nt("WebGLState:",U)}}function re(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function ne(U,te){d[U]!==te&&(i.pixelStorei(U,te),d[U]=te)}function ue(U){K.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ve(U){de.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function Q(U,te){let Y=l.get(te);Y===void 0&&(Y=new WeakMap,l.set(te,Y));let me=Y.get(U);me===void 0&&(me=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,me,me),Y.set(U,me))}function ee(U,te,Y){const ce=l.get(te).get(U);c[ce]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,Y),c[ce]=Y)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,ie={},p={},c={},f=new WeakMap,x=[],_=null,m=!1,u=null,v=null,M=null,y=null,E=null,T=null,g=null,S=new Oe(0,0,0),L=0,R=!1,A=null,C=null,O=null,D=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:se,disable:he,bindFramebuffer:$e,drawBuffers:Pe,useProgram:Ke,setBlending:_t,setMaterial:vt,setFlipSided:Tt,setCullFace:ct,setLineWidth:on,setPolygonOffset:Mt,setScissorTest:Ft,activeTexture:Wt,bindTexture:zt,unbindTexture:F,compressedTexImage2D:Ee,compressedTexImage3D:_e,texImage2D:b,texImage3D:z,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:He,texStorage3D:P,texSubImage2D:Ne,texSubImage3D:ae,compressedTexSubImage2D:dt,compressedTexSubImage3D:Te,scissor:ue,viewport:ve,reset:pe}}function J0(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,h=new WeakMap,d=new Set;let p;const f=new WeakMap,x=new Set,_=new FinalizationRegistry(P=>x.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(P,b){return m?new OffscreenCanvas(P,b):Ta("canvas")}function v(P,b,z){let re=1;const ne=He(P);if((ne.width>z||ne.height>z)&&(re=z/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ue=Math.floor(re*ne.width),ve=Math.floor(re*ne.height);p===void 0&&(p=u(ue,ve));const Q=b?u(ue,ve):p;return Q.width=ue,Q.height=ve,Q.getContext("2d").drawImage(P,0,0,ue,ve),Fe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+ve+")."),Q}else return"data"in P&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,b,z,re,ne,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8),z===i.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),z===i.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),b===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8),z===i.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),z===i.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),z===i.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){const ee=ue?Ea:je.getTransfer(ne);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=ee===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),z===i.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(P,b){let z;return P?b===null||b===Cn||b===Xi?z=i.DEPTH24_STENCIL8:b===Pn?z=i.DEPTH32F_STENCIL8:b===xs&&(z=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cn||b===Xi?z=i.DEPTH_COMPONENT24:b===Pn?z=i.DEPTH_COMPONENT32F:b===xs&&(z=i.DEPTH_COMPONENT16),z}function S(P,b){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){const b=new WeakRef(P);n.get(P).__ref=b,x.add(b),_.register(P,b,b)}function R(P){const b=n.get(P).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function A(P){O(P.target)}function C(P){D(P.target)}function O(P){P.removeEventListener("dispose",A),R(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",C),R(P),J(P)}function G(){for(const P of x){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):O(b))}x.clear(),d.clear()}function W(P){const b=n.get(P);if(b.__webglInit===void 0)return;const z=P.source,re=f.get(z);if(re){const ne=re[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(P),Object.keys(re).length===0&&f.delete(z)}n.remove(P)}function B(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const z=P.source,re=f.get(z);delete re[b.__cacheKey],r.memory.textures--}function J(P){const b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const z=P.depthTexture;if(z&&z.renderTarget===P&&O(z),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ue=0;ue<b.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[ne]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const re=P.textures;for(let ne=0,ue=re.length;ne<ue;ne++){const ve=n.get(re[ne]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(re[ne])}n.remove(P)}let $=0;function X(){$=0}function ie(){return $}function be(P){$=P}function De(){const P=$;return P>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function K(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function de(P,b){const z=n.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const re=P.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(z,P,b);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function j(P,b){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){vt(z,P,b);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function le(P,b){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){vt(z,P,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function se(P,b){const z=n.get(P);if(P.version>0&&z.__version!==P.version){Tt(z,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const he={[Hr]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},$e={[Ut]:i.NEAREST,[gh]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Pe={[yh]:i.NEVER,[Bc]:i.ALWAYS,[Sh]:i.LESS,[Fc]:i.LEQUAL,[Mh]:i.EQUAL,[Oc]:i.GEQUAL,[bh]:i.GREATER,[wh]:i.NOTEQUAL};function Ke(P,b){if(b.type===Pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Qa||b.magFilter===Cs||b.magFilter===ni||b.minFilter===ln||b.minFilter===Qa||b.minFilter===Cs||b.minFilter===ni)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,he[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,he[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,he[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$e[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$e[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ut||b.minFilter!==Cs&&b.minFilter!==ni||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function We(P,b){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A),L(b));const re=b.source;let ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));const ue=K(b);if(ue!==P.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ne[ue].usedTimes++;const ve=ne[P.__cacheKey];ve!==void 0&&(ne[P.__cacheKey].usedTimes--,ve.usedTimes===0&&B(b)),P.__cacheKey=ue,P.__webglTexture=ne[ue].texture}return z}function Be(P,b,z){return Math.floor(Math.floor(P/z)/b)}function _t(P,b,z,re){const ue=P.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,re,b.data);else{ue.sort((U,te)=>U.start-te.start);let ve=0;for(let U=1;U<ue.length;U++){const te=ue[ve],Y=ue[U],me=te.start+te.count,ce=Be(Y.start,b.width,4),fe=Be(te.start,b.width,4);Y.start<=me+1&&ce===fe&&Be(Y.start+Y.count-1,b.width,4)===ce?te.count=Math.max(te.count,Y.start+Y.count-te.start):(++ve,ue[ve]=Y)}ue.length=ve+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,te=ue.length;U<te;U++){const Y=ue[U],me=Math.floor(Y.start/4),ce=Math.ceil(Y.count/4),fe=me%b.width,Ie=Math.floor(me/b.width),Xe=ce,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ie,Xe,oe,z,re,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function vt(P,b,z){let re=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=i.TEXTURE_3D);const ne=We(P,b),ue=b.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+z);const ve=n.get(ue);if(ue.version!==ve.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const oe=je.getPrimaries(je.workingColorSpace),Ue=b.colorSpace===ti?null:je.getPrimaries(b.colorSpace),qe=b.colorSpace===ti||oe===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=v(b.image,!1,s.maxTextureSize);ee=Te(b,ee);const pe=a.convert(b.format,b.colorSpace),U=a.convert(b.type);let te=T(b.internalFormat,pe,U,b.normalized,b.colorSpace,b.isVideoTexture);Ke(re,b);let Y;const me=b.mipmaps,ce=b.isVideoTexture!==!0,fe=ve.__version===void 0||ne===!0,Ie=ue.dataReady,Xe=S(b,ee);if(b.isDepthTexture)te=g(b.format===ii,b.type),fe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,U,null));else if(b.isDataTexture)if(me.length>0){ce&&fe&&t.texStorage2D(i.TEXTURE_2D,Xe,te,me[0].width,me[0].height);for(let oe=0,Ue=me.length;oe<Ue;oe++)Y=me[oe],ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,U,Y.data):t.texImage2D(i.TEXTURE_2D,oe,te,Y.width,Y.height,0,pe,U,Y.data);b.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(i.TEXTURE_2D,Xe,te,ee.width,ee.height),Ie&&_t(b,ee,pe,U)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,pe,U,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,te,me[0].width,me[0].height,ee.depth);for(let oe=0,Ue=me.length;oe<Ue;oe++)if(Y=me[oe],b.format!==bn)if(pe!==null)if(ce){if(Ie)if(b.layerUpdates.size>0){const qe=Wl(Y.width,Y.height,b.format,b.type);for(const ye of b.layerUpdates){const rt=Y.data.subarray(ye*qe/Y.data.BYTES_PER_ELEMENT,(ye+1)*qe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,Y.width,Y.height,1,pe,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,ee.depth,pe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,te,Y.width,Y.height,ee.depth,0,Y.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,ee.depth,pe,U,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,te,Y.width,Y.height,ee.depth,0,pe,U,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(i.TEXTURE_2D,Xe,te,me[0].width,me[0].height);for(let oe=0,Ue=me.length;oe<Ue;oe++)Y=me[oe],b.format!==bn?pe!==null?ce?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,te,Y.width,Y.height,0,Y.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,U,Y.data):t.texImage2D(i.TEXTURE_2D,oe,te,Y.width,Y.height,0,pe,U,Y.data)}else if(b.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,te,ee.width,ee.height,ee.depth),Ie)if(b.layerUpdates.size>0){const oe=Wl(ee.width,ee.height,b.format,b.type);for(const Ue of b.layerUpdates){const qe=ee.data.subarray(Ue*oe/ee.data.BYTES_PER_ELEMENT,(Ue+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,ee.width,ee.height,1,pe,U,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,U,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,pe,U,ee.data);else if(b.isData3DTexture)ce?(fe&&t.texStorage3D(i.TEXTURE_3D,Xe,te,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,U,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,pe,U,ee.data);else if(b.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(i.TEXTURE_2D,Xe,te,ee.width,ee.height);else{let oe=ee.width,Ue=ee.height;for(let qe=0;qe<Xe;qe++)t.texImage2D(i.TEXTURE_2D,qe,te,oe,Ue,0,pe,U,null),oe>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),d.add(b),oe.onpaint=Ue=>{const qe=Ue.changedElements;for(const ye of d)qe.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const qe=i.RGBA,ye=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,ye,rt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ce&&fe){const oe=He(me[0]);t.texStorage2D(i.TEXTURE_2D,Xe,te,oe.width,oe.height)}for(let oe=0,Ue=me.length;oe<Ue;oe++)Y=me[oe],ce?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,U,Y):t.texImage2D(i.TEXTURE_2D,oe,te,pe,U,Y);b.generateMipmaps=!1}else if(ce){if(fe){const oe=He(ee);t.texStorage2D(i.TEXTURE_2D,Xe,te,oe.width,oe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,U,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,pe,U,ee);M(b)&&b.mipmapsAutoUpdate===!0&&y(re),ve.__version=ue.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Tt(P,b,z){if(b.image.length!==6)return;const re=We(P,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);const ue=n.get(ne);if(ne.version!==ue.__version||re===!0){t.activeTexture(i.TEXTURE0+z);const ve=je.getPrimaries(je.workingColorSpace),Q=b.colorSpace===ti?null:je.getPrimaries(b.colorSpace),ee=b.colorSpace===ti||ve===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)!pe&&!U?te[ye]=v(b.image[ye],!0,s.maxCubemapSize):te[ye]=U?b.image[ye].image:b.image[ye],te[ye]=Te(b,te[ye]);const Y=te[0],me=a.convert(b.format,b.colorSpace),ce=a.convert(b.type);let fe=T(b.internalFormat,me,ce,b.normalized,b.colorSpace);const Ie=b.isVideoTexture!==!0,Xe=ue.__version===void 0||re===!0,oe=ne.dataReady;let Ue=S(b,Y);Ke(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(fe=g(b.format===ii,b.type),Xe)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,Y.width,Y.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,Y.width,Y.height,0,me,ce,null)}else if(pe){Ie&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,Y.width,Y.height);for(let ye=0;ye<6;ye++){qe=te[ye].mipmaps;for(let rt=0;rt<qe.length;rt++){const Ot=qe[rt];b.format!==bn?me!==null?Ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Ot.width,Ot.height,me,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,fe,Ot.width,Ot.height,0,Ot.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,0,0,Ot.width,Ot.height,me,ce,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt,fe,Ot.width,Ot.height,0,me,ce,Ot.data)}}}else{if(qe=b.mipmaps,Ie&&Xe){qe.length>0&&Ue++;const ye=He(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(U){Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,me,ce,te[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,te[ye].width,te[ye].height,0,me,ce,te[ye].data);for(let rt=0;rt<qe.length;rt++){const Yn=qe[rt].image[ye].image;Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,Yn.width,Yn.height,me,ce,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,fe,Yn.width,Yn.height,0,me,ce,Yn.data)}}else{Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,me,ce,te[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,me,ce,te[ye]);for(let rt=0;rt<qe.length;rt++){const Ot=qe[rt];Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,0,0,me,ce,Ot.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,rt+1,fe,me,ce,Ot.image[ye])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=ne.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ct(P,b,z,re,ne,ue){const ve=a.convert(z.format,z.colorSpace),Q=a.convert(z.type),ee=T(z.internalFormat,ve,Q,z.normalized,z.colorSpace),pe=n.get(b),U=n.get(z);if(U.__renderTarget=b,!pe.__hasExternalTextures){const te=Math.max(1,b.width>>ue),Y=Math.max(1,b.height>>ue);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,ee,te,Y,b.depth,0,ve,Q,null):t.texImage2D(ne,ue,ee,te,Y,0,ve,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ne,U.__webglTexture,0,Ne(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ne,U.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(P,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const re=b.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ue=g(b.stencilBuffer,ne),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(b),ue,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(b),ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ue,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,P)}else{const re=b.textures;for(let ne=0;ne<re.length;ne++){const ue=re[ne],ve=a.convert(ue.format,ue.colorSpace),Q=a.convert(ue.type),ee=T(ue.internalFormat,ve,Q,ue.normalized,ue.colorSpace);ae(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(b),ee,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(b),ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ee,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(P,b,z){const re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(b.depthTexture);ne.__renderTarget=b;const ue=re?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ue.width!==b.width||ue.height!==b.height)&&(ue.width=b.width,ue.height=b.height,b.depthTexture.needsUpdate=!0),re?se(b.depthTexture,0):de(b.depthTexture,0);const ve=ne.__webglTexture,Q=Ne(b),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pe=b.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ai)ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ve,0);else if(b.depthTexture.format===ii)ae(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ve,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(P){const b=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const re=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=re}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)Mt(b.__webglFramebuffer[re],P,re);else P.texture.mipmaps.length>0?Mt(b.__webglFramebuffer[0],P,0):Mt(b.__webglFramebuffer,P,0);else if(z){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=i.createRenderbuffer(),on(b.__webglDepthbuffer[re],P,!1);else{const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),on(b.__webglDepthbuffer,P,!1);else{const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,b,z){const re=n.get(P);b!==void 0&&ct(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ft(P)}function zt(P){const b=P.texture,z=n.get(P),re=n.get(b);P.addEventListener("dispose",C),L(P);const ne=P.textures,ue=P.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=b.version,r.memory.textures++),ue){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let ee=0;ee<b.mipmaps.length;ee++)z.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else z.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)z.__webglFramebuffer[Q]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ve)for(let Q=0,ee=ne.length;Q<ee;Q++){const pe=n.get(ne[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&ae(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];z.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const pe=a.convert(ee.format,ee.colorSpace),U=a.convert(ee.type),te=T(ee.internalFormat,pe,U,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),Y=Ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),on(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)ct(z.__webglFramebuffer[Q][ee],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else ct(z.__webglFramebuffer[Q],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,ee=ne.length;Q<ee;Q++){const pe=ne[Q],U=n.get(pe);let te=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),Ke(te,pe),ct(z.__webglFramebuffer,P,pe,i.COLOR_ATTACHMENT0+Q,te,0),M(pe)&&y(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Ke(Q,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)ct(z.__webglFramebuffer[ee],P,b,i.COLOR_ATTACHMENT0,Q,ee);else ct(z.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,Q,0);M(b)?y(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ft(P)}function F(P){const b=P.textures;for(let z=0,re=b.length;z<re;z++){const ne=b[z];if(M(ne)&&ne.mipmapsAutoUpdate===!0){const ue=E(P),ve=n.get(ne).__webglTexture;t.bindTexture(ue,ve),y(ue),t.unbindTexture()}}}const Ee=[];function _e(P){if(P.samples>0){if(ae(P)===!1){const b=P.textures,z=P.width,re=P.height;let ne=i.COLOR_BUFFER_BIT;const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(P),Q=b.length>1;if(Q)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const U=n.get(b[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,z,re,0,0,z,re,ne,i.NEAREST),c===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ee.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[pe]);const U=n.get(b[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ne(P){return Math.min(s.maxSamples,P.samples)}function ae(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(P){const b=r.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Te(P,b){const z=P.colorSpace,re=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==wa&&z!==ti&&(je.getTransfer(z)===ot?(re!==bn||ne!==fn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",z)),b}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=X,this.getTextureUnits=ie,this.setTextureUnits=be,this.setTexture2D=de,this.setTexture2DArray=j,this.setTexture3D=le,this.setTextureCube=se,this.rebindTextures=Wt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ae,this.dispose=G}function Q0(i,e){function t(n,s=ti){let a;const r=je.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Lc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===bn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===ca||n===da||n===ha||n===ua)if(r===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ca)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ca)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===Vr||n===$r||n===Wr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===zr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qr||n===Xr||n===Yr||n===Kr||n===Zr||n===Sa||n===Jr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===qr||n===Xr)return r===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Yr)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kr)return a.COMPRESSED_R11_EAC;if(n===Zr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return a.COMPRESSED_RG11_EAC;if(n===Jr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qr||n===jr||n===eo||n===to||n===no||n===io||n===so||n===ao||n===ro||n===oo||n===lo||n===co||n===ho||n===uo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Qr)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jr)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===eo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===no)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===io)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uo)return r===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===po||n===mo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===fo)return r===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===po)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===go||n===vo||n===Ma||n===xo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===go)return a.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _i({vertexShader:j0,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ng extends yi{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,x=null;const _=typeof XRWebGLBinding<"u",m=new tg,u={},v=t.getContextAttributes();let M=null,y=null;const E=[],T=[],g=new we;let S=null,L=null;const R=new un;R.viewport=new St;const A=new un;A.viewport=new St;const C=[R,A],O=new uu;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=E[K];return de===void 0&&(de=new or,E[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=E[K];return de===void 0&&(de=new or,E[K]=de),de.getGripSpace()},this.getHand=function(K){let de=E[K];return de===void 0&&(de=new or,E[K]=de),de.getHandSpace()};function W(K){const de=T.indexOf(K.inputSource);if(de===-1)return;const j=E[de];j!==void 0&&(j.update(K.inputSource,K.frame,l||r),j.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let K=0;K<E.length;K++){const de=T[K];de!==null&&(T[K]=null,E[K].disconnect(de))}D=null,G=null,m.reset();for(const K in u)delete u[K];if(e.setRenderTarget(M),f=null,p=null,d=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),L!==null){const K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,le=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?ii:ai,le=v.stencil?Xi:Cn);const he={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(he),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Rn(p.textureWidth,p.textureHeight,{format:bn,type:fn,depthTexture:new Yi(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Rn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(K){for(let de=0;de<K.removed.length;de++){const j=K.removed[de],le=T.indexOf(j);le>=0&&(T[le]=null,E[le].disconnect(j))}for(let de=0;de<K.added.length;de++){const j=K.added[de];let le=T.indexOf(j);if(le===-1){for(let he=0;he<E.length;he++)if(he>=T.length){T.push(j),le=he;break}else if(T[he]===null){T[he]=j,le=he;break}if(le===-1)break}const se=E[le];se&&se.connect(j)}}function $(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let de=K.near,j=K.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(j=m.depthFar)),O.near=A.near=R.near=de,O.far=A.far=R.far=j,(D!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,G=O.far),O.layers.mask=K.layers.mask|6,R.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;const le=K.parent,se=O.cameras;$(O,le);for(let he=0;he<se.length;he++)$(se[he],le);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),X(K,O,le)};function X(K,de,j){j===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(j.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_o*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(K){return u[K]};let ie=null;function be(K,de){if(h=de.getViewerPose(l||r),x=de,h!==null){const j=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let le=!1;j.length!==O.cameras.length&&(O.cameras.length=0,le=!0);for(let Pe=0;Pe<j.length;Pe++){const Ke=j[Pe];let We=null;if(f!==null)We=f.getViewport(Ke);else{const _t=d.getViewSubImage(p,Ke);We=_t.viewport,Pe===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let Be=C[Pe];Be===void 0&&(Be=new un,Be.layers.enable(Pe),Be.viewport=new St,C[Pe]=Be),Be.matrix.fromArray(Ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(We.x,We.y,We.width,We.height),Pe===0&&(O.matrix.copy(Be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),le===!0&&O.cameras.push(Be)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Pe=d.getDepthInformation(j[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<j.length;Pe++){const Ke=j[Pe].camera;if(Ke){let We=u[Ke];We||(We=new td,u[Ke]=We);const Be=d.getCameraImage(Ke);We.sourceTexture=Be}}}}for(let j=0;j<E.length;j++){const le=T[j],se=E[j];le!==null&&se!==void 0&&se.update(le,de,l||r)}ie&&ie(K,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),x=null}const De=new rd;De.setAnimationLoop(be),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}}const ig=new ft,gd=new ze;gd.set(-1,0,0,0,1,0,0,0,1);function sg(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,nd(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,M,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(m,u):u.isMeshLambertMaterial?(a(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,y)):u.isMeshMatcapMaterial?(a(m,u),x(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),_(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,v,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===rn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===rn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=M*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,v){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===rn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,e,t,n){let s={},a={};function r(v,M){const y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(x(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(v,E);const T=e.render.frame;a[v.id]!==T&&(l(v),a[v.id]=T)}function c(v){const M=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){const M=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,g=y.length;T<g;T++){const S=y[T];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],T,L,E);else h(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,E){if(p(v,M,y,E)===!0){const T=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){const R=g[L],A=_(R,!0);d(R,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function p(v,M,y,E){const T=v.value,g=M+"_"+y;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);const S=E[g];let L=!1;for(let R=0;R<T.length;R++)f(T[R],S,R)===!0&&(L=!0);return L}return f(T,E,g)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const E=M[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function x(v){const M=v.uniforms;let y=0;const E=16;for(let g=0,S=M.length;g<S;g++){const L=Array.isArray(M[g])?M[g]:[M[g]];for(let R=0,A=L.length;R<A;R++){const C=L[R],O=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(M[g])||Array.isArray(C.value);let G=y;for(let B=0,J=O.length;B<J;B++){const $=O[B],X=_($,D),ie=y%E,be=ie%X.boundary,De=ie+be;y+=be,De!==0&&E-De<X.storage&&(y+=E-De),B===0&&(G=y),y+=X.storage}const W=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new W((y-G)/Float32Array.BYTES_PER_ELEMENT),C.__offset=G}}const T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function _(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:u}}const rg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Tn=null;function og(){return Tn===null&&(Tn=new Zc(rg,16,16,xi,Ln),Tn.name="DFG_LUT",Tn.minFilter=ln,Tn.magFilter=ln,Tn.wrapS=Vn,Tn.wrapT=Vn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}class vd{constructor(e={}){const{canvas:t=Th(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=r;const _=f,m=new Set([No,Uo,Do]),u=new Set([fn,Cn,xs,Xi,Lo,Io]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const g=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let A=!1,C=null,O=null,D=null,G=null;this._outputColorSpace=Dt;let W=0,B=0,J=null,$=-1,X=null;const ie=new St,be=new St;let De=null;const K=new Oe(0);let de=0,j=t.width,le=t.height,se=1,he=null,$e=null;const Pe=new St(0,0,j,le),Ke=new St(0,0,j,le);let We=!1;const Be=new ys,_t=new Oo;let vt=!1,Tt=!1;const ct=new ft,on=new I,Mt=new St,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function zt(){return J===null?se:1}let F=n;function Ee(w,N){return t.getContext(w,N)}let _e,Ne,ae,dt,Te,He,P,b,z,re,ne,ue,ve,Q,ee,pe,U,te,Y,me,ce,fe,Ie;try{const w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Po}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){const N="webgl2";if(F=Ee(N,w),F===null)throw Ee(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(w){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),nt("WebGLRenderer: "+w.message),w}function Xe(){_e=new hm(F),_e.init(),ce=new Q0(F,_e),Ne=new em(F,_e,e,ce),ae=new Z0(F,_e),Ne.reversedDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),O=F.createFramebuffer(),D=F.createFramebuffer(),G=F.createFramebuffer(),dt=new pm(F),Te=new k0,He=new J0(F,_e,ae,Te,Ne,ce,dt),P=new dm(R),b=new mu(F),fe=new Qp(F,b),z=new um(F,b,dt,fe),re=new gm(F,z,b,fe,dt),te=new mm(F,Ne,He),ee=new tm(Te),ne=new N0(R,P,_e,Ne,fe,ee),ue=new sg(R,Te),ve=new O0,Q=new $0(_e),U=new Jp(R,P,ae,re,x,c),pe=new K0(R,re,Ne),Ie=new ag(F,dt,Ne,ae),Y=new jp(F,_e,dt),me=new fm(F,_e,dt),dt.programs=ne.programs,R.capabilities=Ne,R.extensions=_e,R.properties=Te,R.renderLists=ve,R.shadowMap=pe,R.state=ae,R.info=dt}_!==fn&&(L=new xm(_,t.width,t.height,o,s,a));const oe=new ng(R,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=_e.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=_e.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(w){w!==void 0&&(se=w,this.setSize(j,le,!1))},this.getSize=function(w){return w.set(j,le)},this.setSize=function(w,N,q=!0){if(oe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,le=N,t.width=Math.floor(w*se),t.height=Math.floor(N*se),q===!0&&(t.style.width=w+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(j*se,le*se).floor()},this.setDrawingBufferSize=function(w,N,q){j=w,le=N,se=q,t.width=Math.floor(w*q),t.height=Math.floor(N*q),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===fn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Pe)},this.setViewport=function(w,N,q,H){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,N,q,H),ae.viewport(ie.copy(Pe).multiplyScalar(zt()).round())},this.getScissor=function(w){return w.copy(Ke)},this.setScissor=function(w,N,q,H){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,N,q,H),ae.scissor(be.copy(Ke).multiplyScalar(zt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(w){ae.setScissorTest(We=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let H=0;if(w){let V=!1;if(J!==null){const xe=J.texture.format;V=m.has(xe)}if(V){const xe=J.texture.type,Ae=u.has(xe),ge=U.getClearColor(),Me=U.getClearAlpha(),Le=ge.r,Ve=ge.g,Ze=ge.b;Ae?(v[0]=Le,v[1]=Ve,v[2]=Ze,v[3]=Me,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Le,M[1]=Ve,M[2]=Ze,M[3]=Me,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U.dispose(),ve.dispose(),Q.dispose(),He.dispose(),Te.dispose(),P.dispose(),re.dispose(),z.dispose(),fe.dispose(),Ie.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Yo),oe.removeEventListener("sessionend",Ko),oi.stop()};function Ue(w){w.preventDefault(),Aa("WebGLRenderer: Context Lost."),A=!0}function qe(){Aa("WebGLRenderer: Context Restored."),A=!1;const w=dt.autoReset,N=pe.enabled,q=pe.autoUpdate,H=pe.needsUpdate,V=pe.type;Xe(),dt.autoReset=w,pe.enabled=N,pe.autoUpdate=q,pe.needsUpdate=H,pe.type=V}function ye(w){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){const N=w.target;N.removeEventListener("dispose",rt),Ot(N)}function Ot(w){Yn(w),Te.remove(w)}function Yn(w){const N=Te.get(w).programs;N!==void 0&&(N.forEach(function(q){ne.releaseProgram(q)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,H,V,xe){N===null&&(N=Ft);const Ae=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=Md(w,N,q,H,V);ae.setMaterial(H,Ae);let Me=q.index,Le=1;if(H.wireframe===!0){if(Me=z.getWireframeAttribute(q),Me===void 0)return;Le=2}const Ve=q.drawRange,Ze=q.attributes.position;let Re=Ve.start*Le,Je=(Ve.start+Ve.count)*Le;xe!==null&&(Re=Math.max(Re,xe.start*Le),Je=Math.min(Je,(xe.start+xe.count)*Le)),Me!==null?(Re=Math.max(Re,0),Je=Math.min(Je,Me.count)):Ze!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,Ze.count));const At=Je-Re;if(At<0||At===1/0)return;fe.setup(V,H,ge,q,Me);let pt,ht=Y;if(Me!==null&&(pt=b.get(Me),ht=me,ht.setIndex(pt)),V.isMesh)H.wireframe===!0?(ae.setLineWidth(H.wireframeLinewidth*zt()),ht.setMode(F.LINES)):ht.setMode(F.TRIANGLES);else if(V.isLine){let qt=H.linewidth;qt===void 0&&(qt=1),ae.setLineWidth(qt*zt()),V.isLineSegments?ht.setMode(F.LINES):V.isLineLoop?ht.setMode(F.LINE_LOOP):ht.setMode(F.LINE_STRIP)}else V.isPoints?ht.setMode(F.POINTS):V.isSprite&&ht.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ht.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,Ce=V._multiDrawCounts,Jt=V._multiDrawCount,it=Me?b.get(Me).bytesPerElement:1,li=Te.get(H).currentProgram.getUniforms();for(let Xt=0;Xt<Jt;Xt++)li.setValue(F,"_gl_DrawID",Xt),ht.render(qt[Xt]/it,Ce[Xt])}else if(V.isInstancedMesh)ht.renderInstances(Re,At,V.count);else if(q.isInstancedBufferGeometry){const qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ce=Math.min(q.instanceCount,qt);ht.renderInstances(Re,At,Ce)}else ht.render(Re,At)};function Xo(w,N,q,H){C!==null&&w.isNodeMaterial&&C.setObject(H,w),vt===!0&&ee.setState(w,q,!1),w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,ji(w,N,H),w.side=vi,w.needsUpdate=!0,ji(w,N,H),w.side=sn):ji(w,N,H)}this.compile=function(w,N,q=null){q===null&&(q=w),C!==null&&C.renderStart(w,N,q),T=Q.get(q),T.init(N),S.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==q&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Tt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,Tt),vt===!0&&ee.setGlobalState(this.clippingPlanes,N),C!==null&&pe.render(T.state.shadowsArray,q,N);const H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xe=V.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const ge=xe[Ae];Xo(ge,q,N,V),H.add(ge)}else Xo(xe,q,N,V),H.add(xe)}),T=S.pop(),C!==null&&C.renderEnd(),H},this.compileAsync=function(w,N,q=null){const H=this.compile(w,N,q);return new Promise(V=>{function xe(){if(H.forEach(function(Ae){const Me=Te.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Ae)}),H.size===0){V(w);return}setTimeout(xe,10)}_e.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let za=null;function yd(w){za&&za(w)}function Yo(){oi.stop()}function Ko(){oi.start()}const oi=new rd;oi.setAnimationLoop(yd),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){za=w,oe.setAnimationLoop(w),w===null?oi.stop():oi.start()},oe.addEventListener("sessionstart",Yo),oe.addEventListener("sessionend",Ko),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(w,N);const q=oe.enabled===!0&&oe.isPresenting===!0,H=L!==null&&(J===null||q)&&L.begin(R,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,J),T=Q.get(w,S.length),T.init(N),T.state.textureUnits=He.getTextureUnits(),S.push(T),ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?_t.setFromArrayCamera(N):Be.setFromProjectionMatrix(ct,wn,N.reversedDepth),Tt=this.localClippingEnabled,vt=ee.init(this.clippingPlanes,Tt),E=ve.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ae=R.xr.getDepthSensingMesh();Ae!==null&&Va(Ae,N,-1/0,R.sortObjects)}Va(w,N,0,R.sortObjects),E.finish(),C!==null&&C.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(he,$e),Wt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Wt&&U.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ee.beginShadows();const V=T.state.shadowsArray;if(pe.render(V,w,N),vt===!0&&ee.endShadows(),(H&&L.hasRenderPass())===!1){const Ae=E.opaque,ge=E.transmissive;if(T.setupLights(),N.isArrayCamera){const Me=N.cameras;if(ge.length>0)for(let Le=0,Ve=Me.length;Le<Ve;Le++){const Ze=Me[Le];Jo(Ae,ge,w,Ze)}Wt&&U.render(w);for(let Le=0,Ve=Me.length;Le<Ve;Le++){const Ze=Me[Le];Zo(E,w,Ze,Ze.viewport)}}else ge.length>0&&Jo(Ae,ge,w,N),Wt&&U.render(w),Zo(E,w,N)}J!==null&&B===0&&(He.updateMultisampleRenderTarget(J),He.updateRenderTargetMipmap(J)),H&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),fe.resetDefaultState(),$=-1,X=null,S.pop(),S.length>0?(T=S[S.length-1],He.setTextureUnits(T.state.textureUnits),vt===!0&&ee.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,C!==null&&C.renderEnd()};function Va(w,N,q,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Ae=N.isArrayCamera?_t:Be;if(!w.frustumCulled||w.intersectsFrustum(Ae)){H&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const ge=re.update(w),Me=w.material;Me.visible&&E.push(w,ge,Me,q,Mt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){const Ae=N.isArrayCamera?_t:Be;if(!w.frustumCulled||w.intersectsFrustum(Ae)){const ge=re.update(w),Me=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Mt.copy(ge.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(Me)){const Le=ge.groups;for(let Ve=0,Ze=Le.length;Ve<Ze;Ve++){const Re=Le[Ve],Je=Me[Re.materialIndex];Je&&Je.visible&&E.push(w,ge,Je,q,Mt.z,Re,N)}}else Me.visible&&E.push(w,ge,Me,q,Mt.z,null,N)}}}const xe=w.children;for(let Ae=0,ge=xe.length;Ae<ge;Ae++)Va(xe[Ae],N,q,H)}function Zo(w,N,q,H){const{opaque:V,transmissive:xe,transparent:Ae}=w;T.setupLightsView(q),vt===!0&&ee.setGlobalState(R.clippingPlanes,q),H&&ae.viewport(ie.copy(H)),V.length>0&&Ts(V,N,q),xe.length>0&&Ts(xe,N,q),Ae.length>0&&Ts(Ae,N,q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Jo(w,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Re=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Rn(1,1,{generateMipmaps:!0,type:Re?Ln:fn,minFilter:ni,samples:Math.max(4,Ne.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const xe=T.state.transmissionRenderTarget[H.id],Ae=H.viewport||ie;xe.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);const ge=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(K),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Wt&&U.render(q);const Ve=R.toneMapping;R.toneMapping=$n;const Ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),vt===!0&&ee.setGlobalState(R.clippingPlanes,H),Ts(w,q,H),He.updateMultisampleRenderTarget(xe),He.updateRenderTargetMipmap(xe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,At=N.length;Je<At;Je++){const pt=N[Je],{object:ht,geometry:qt,material:Ce,group:Jt}=pt;if(Ce.side===sn&&ht.layers.test(H.layers)){const it=Ce.side;Ce.side=rn,Ce.needsUpdate=!0,Qo(ht,q,H,qt,Ce,Jt),Ce.side=it,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(xe),He.updateRenderTargetMipmap(xe))}R.setRenderTarget(ge,Me,Le),R.setClearColor(K,de),Ze!==void 0&&(H.viewport=Ze),R.toneMapping=Ve}function Ts(w,N,q){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,xe=w.length;V<xe;V++){const Ae=w[V],{object:ge,geometry:Me,group:Le}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),ge.layers.test(q.layers)&&Qo(ge,N,q,Me,Ve,Le)}}function Qo(w,N,q,H,V,xe){C!==null&&V.isNodeMaterial&&C.setObject(w,V),w.onBeforeRender(R,N,q,H,V,xe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,N,q,H,w,xe),V.transparent===!0&&V.side===sn&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,R.renderBufferDirect(q,N,H,V,w,xe),V.side=vi,V.needsUpdate=!0,R.renderBufferDirect(q,N,H,V,w,xe),V.side=sn):R.renderBufferDirect(q,N,H,V,w,xe),w.onAfterRender(R,N,q,H,V,xe)}function jo(w){let N=0;for(const q of w)q.texture!==null&&N++;return N}function ji(w,N,q){N.isScene!==!0&&(N=Ft);const H=Te.get(w),V=T.state.lights,xe=T.state.shadowsArray,Ae=V.state.version,ge=ne.getParameters(w,V.state,xe,N,q,T.state.lightProbeGridArray),Me=ne.getProgramCacheKey(ge);let Le=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ve=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=P.get(w.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",rt),Le=new Map,H.programs=Le,H.programVariants=new Map);let Ze=Le.get(Me);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===Ae)return tl(w,ge),Ze}else ge.uniforms=ne.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,q,ge),w.onBeforeCompile(ge,R),Ze=ne.acquireProgram(ge,Me),Le.set(Me,Ze),H.uniforms=ge.uniforms;const Re=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=ee.uniform),tl(w,ge),H.needsLights=wd(w),H.lightsStateVersion=Ae,H.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=jo(T.state.lightProbeGridArray),H.currentProgram=Ze,H.uniformsList=null,Ze}function Sd(w,N,q,H,V){const xe=Te.get(w),Ae=xe.currentProgram.id+","+H+","+V;let ge=xe.programVariants.get(Ae);return ge===void 0?(ge=ji(w,N,q),xe.programVariants.set(Ae,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=H,xe.toneMapping=V),ge}function el(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=pa.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function tl(w,N){const q=Te.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Md(w,N,q,H,V){N.isScene!==!0&&(N=Ft),He.resetTextureUnits();const xe=N.fog,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ge=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:je.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=P.get(H.envMap||Ae,Me),Ve=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,At=!!q.morphAttributes.color;let pt=$n;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pt=R.toneMapping);const ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qt=ht!==void 0?ht.length:0,Ce=Te.get(H),Jt=T.state.lights;if(vt===!0&&(Tt===!0||w!==X)){const yt=w===X&&H.id===$;ee.setState(H,w,yt)}let it=!1,li=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Jt.state.version||V.isBatchedMesh&&Ce.batching===!1||!V.isBatchedMesh&&Ce.batching===!0||V.isBatchedMesh&&Ce.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ce.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ce.instancing===!1||!V.isInstancedMesh&&Ce.instancing===!0||V.isSkinnedMesh&&Ce.skinning===!1||!V.isSkinnedMesh&&Ce.skinning===!0||V.isInstancedMesh&&Ce.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ce.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ce.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ce.instancingMorph===!1&&V.morphTexture!==null||Ce.envMap!==Le||H.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==Ze||Ce.morphTargets!==Re||Ce.morphNormals!==Je||Ce.morphColors!==At||Ce.morphTargetsCount!==qt||Ce.numLightProbeGrids!==jo(T.state.lightProbeGridArray)?it=!0:(Ce.outputColorSpace!==ge||Ce.toneMapping!==pt)&&(li=!0):(it=!0,Ce.__version=H.version);let Xt=Ce.currentProgram;(it===!0||li===!0)&&(Xt=li===!0?Sd(H,N,V,ge,pt):ji(H,N,V),C&&H.isNodeMaterial&&C.onUpdateProgram(H,Xt,Ce));let As=!1,Kn=!1,ci=!1;const tt=Xt.getUniforms(),Vt=Ce.uniforms;if(ae.useProgram(Xt.program)&&(As=!0,Kn=!0,ci=!0),H.id!==$&&($=H.id,Kn=!0),As||X!==w){ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),tt.setValue(F,"projectionMatrix",w.projectionMatrix),tt.setValue(F,"viewMatrix",w.matrixWorldInverse);const Bt=tt.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,on.setFromMatrixPosition(w.matrixWorld)),Ne.logarithmicDepthBuffer&&tt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,Kn=!0,ci=!0)}if(Ce.needsLights&&(Jt.state.sunShadowMap.length>0&&tt.setValue(F,"sunShadowMap",Jt.state.sunShadowMap,He),Jt.state.directionalShadowMap.length>0&&tt.setValue(F,"directionalShadowMap",Jt.state.directionalShadowMap,He),Jt.state.spotShadowMap.length>0&&tt.setValue(F,"spotShadowMap",Jt.state.spotShadowMap,He),Jt.state.pointShadowMap.length>0&&tt.setValue(F,"pointShadowMap",Jt.state.pointShadowMap,He)),V.isSkinnedMesh){tt.setOptional(F,V,"bindMatrix"),tt.setOptional(F,V,"bindMatrixInverse");const yt=V.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),tt.setValue(F,"boneTexture",yt.boneTexture,He))}V.isBatchedMesh&&(tt.setOptional(F,V,"batchingTexture"),tt.setValue(F,"batchingTexture",V._matricesTexture,He),tt.setOptional(F,V,"batchingIdTexture"),tt.setValue(F,"batchingIdTexture",V._indirectTexture,He),tt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&tt.setValue(F,"batchingColorTexture",V._colorsTexture,He));const xn=q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&te.update(V,q,Xt),(Kn||Ce.receiveShadow!==V.receiveShadow)&&(Ce.receiveShadow=V.receiveShadow,tt.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Vt.envMapIntensity.value=N.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=og()),Kn){if(tt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&bd(Vt,ci),xe&&H.fog===!0&&ue.refreshFogUniforms(Vt,xe),ue.refreshMaterialUniforms(Vt,H,se,le,T.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const yt=y;let Bt=0;for(const In of T.state.lightProbeGridArray)In.texture!==null&&(yt.textures[Bt]=In.texture,yt.min[Bt]=In.boundingBox.min,yt.max[Bt]=In.boundingBox.max,yt.resolution[Bt]=In.resolution,Bt++);for(const In in yt)yt[In].length=Bt;Vt.probesSH.value=yt.textures,Vt.probesMin.value=yt.min,Vt.probesMax.value=yt.max,Vt.probesResolution.value=yt.resolution}pa.upload(F,el(Ce),Vt,He)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pa.upload(F,el(Ce),Vt,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(F,"center",V.center),tt.setValue(F,"modelViewMatrix",V.modelViewMatrix),tt.setValue(F,"normalMatrix",V.normalMatrix),tt.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const yt=H.uniformsGroups;for(let Bt=0,In=yt.length;Bt<In;Bt++){const il=yt[Bt];Ie.update(il,Xt),Ie.bind(il,Xt)}}return Xt}function bd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function wd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,N,q){const H=Te.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Te.get(w.texture).__webglTexture=N,Te.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const q=Te.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){J=w,W=N,B=q;let H=null,V=!1,xe=!1;if(w){const ge=Te.get(w);if(ge.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),ie.copy(w.viewport),be.copy(w.scissor),De=w.scissorTest,ae.viewport(ie),ae.scissor(be),ae.setScissorTest(De),$=-1;return}else if(ge.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(ge.__hasExternalTextures)He.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ve=w.depthTexture;if(ge.__boundDepthTexture!==Ve){if(Ve!==null&&Te.has(Ve)&&(w.width!==Ve.image.width||w.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}const Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);const Le=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?H=Le[N][q]:H=Le[N],V=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?H=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[q]:H=Le,ie.copy(w.viewport),be.copy(w.scissor),De=w.scissorTest}else ie.copy(Pe).multiplyScalar(se).floor(),be.copy(Ke).multiplyScalar(se).floor(),De=We;if(q!==0&&(H=O),ae.bindFramebuffer(F.FRAMEBUFFER,H)&&ae.drawBuffers(w,H),ae.viewport(ie),ae.scissor(be),ae.setScissorTest(De),V){const ge=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,q)}else if(xe){const ge=N;for(let Me=0;Me<w.textures.length;Me++){const Le=Te.get(w.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Le.__webglTexture,q,ge)}}else if(w!==null&&q!==0){const ge=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,q)}$=-1};function nl(w){const N=Te.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Ne.textureFormatReadable(w.format),N.__typeReadable=Ne.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,H,V,xe,Ae,ge=0){if(!(w&&w.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me){ae.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Le=w.textures[ge],Ve=Le.format,Ze=Le.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);const Re=nl(Le);if(Re.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&q>=0&&q<=w.height-V&&F.readPixels(N,q,H,V,ce.convert(Ve),ce.convert(Ze),xe)}finally{const Le=J!==null?Te.get(J).__webglFramebuffer:null;ae.bindFramebuffer(F.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,H,V,xe,Ae,ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me)if(N>=0&&N<=w.width-H&&q>=0&&q<=w.height-V){ae.bindFramebuffer(F.FRAMEBUFFER,Me);const Le=w.textures[ge],Ve=Le.format,Ze=Le.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ge);const Re=nl(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,xe.byteLength,F.STREAM_READ),F.readPixels(N,q,H,V,ce.convert(Ve),ce.convert(Ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const At=J!==null?Te.get(J).__webglFramebuffer:null;ae.bindFramebuffer(F.FRAMEBUFFER,At);const pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ah(F,pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){const H=Math.pow(2,-q),V=Math.floor(w.image.width*H),xe=Math.floor(w.image.height*H),Ae=N!==null?N.x:0,ge=N!==null?N.y:0;He.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ae,ge,V,xe),ae.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,H=null,V=0,xe=0){let Ae,ge,Me,Le,Ve,Ze,Re,Je,At;const pt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(q!==null)Ae=q.max.x-q.min.x,ge=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Le=q.min.x,Ve=q.min.y,Ze=q.isBox3?q.min.z:0;else{const tt=Math.pow(2,-V);Ae=Math.floor(pt.width*tt),ge=Math.floor(pt.height*tt),w.isDataArrayTexture?Me=pt.depth:w.isData3DTexture?Me=Math.floor(pt.depth*tt):Me=1,Le=0,Ve=0,Ze=0}H!==null?(Re=H.x,Je=H.y,At=H.z):(Re=0,Je=0,At=0);const ht=ce.convert(N.format),qt=ce.convert(N.type);let Ce;N.isData3DTexture?(He.setTexture3D(N,0),Ce=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),Ce=F.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),Ce=F.TEXTURE_2D),ae.activeTexture(F.TEXTURE0),ae.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ae.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ae.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const Jt=ae.getParameter(F.UNPACK_ROW_LENGTH),it=ae.getParameter(F.UNPACK_IMAGE_HEIGHT),li=ae.getParameter(F.UNPACK_SKIP_PIXELS),Xt=ae.getParameter(F.UNPACK_SKIP_ROWS),As=ae.getParameter(F.UNPACK_SKIP_IMAGES);ae.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),ae.pixelStorei(F.UNPACK_SKIP_PIXELS,Le),ae.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),ae.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);const Kn=w.isDataArrayTexture||w.isData3DTexture,ci=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const tt=Te.get(w),Vt=Te.get(N),xn=Te.get(tt.__renderTarget),yt=Te.get(Vt.__renderTarget);ae.bindFramebuffer(F.READ_FRAMEBUFFER,xn.__webglFramebuffer),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Bt=0;Bt<Me;Bt++)Kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,V,Ze+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,xe,At+Bt)),F.blitFramebuffer(Le,Ve,Le+Ae,Ve+ge,Re,Je,Re+Ae,Je+ge,F.DEPTH_BUFFER_BIT,F.NEAREST);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Te.has(w)){const tt=Te.get(w),Vt=Te.get(N);ae.bindFramebuffer(F.READ_FRAMEBUFFER,D),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let xn=0;xn<Me;xn++)Kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.__webglTexture,V,Ze+xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tt.__webglTexture,V),ci?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vt.__webglTexture,xe,At+xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Vt.__webglTexture,xe),V!==0?F.blitFramebuffer(Le,Ve,Le+Ae,Ve+ge,Re,Je,Re+Ae,Je+ge,F.COLOR_BUFFER_BIT,F.NEAREST):ci?F.copyTexSubImage3D(Ce,xe,Re,Je,At+xn,Le,Ve,Ae,ge):F.copyTexSubImage2D(Ce,xe,Re,Je,Le,Ve,Ae,ge);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ci?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ce,xe,Re,Je,At,Ae,ge,Me,ht,qt,pt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,xe,Re,Je,At,Ae,ge,Me,ht,pt.data):F.texSubImage3D(Ce,xe,Re,Je,At,Ae,ge,Me,ht,qt,pt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xe,Re,Je,Ae,ge,ht,qt,pt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xe,Re,Je,pt.width,pt.height,ht,pt.data):F.texSubImage2D(F.TEXTURE_2D,xe,Re,Je,Ae,ge,ht,qt,pt);ae.pixelStorei(F.UNPACK_ROW_LENGTH,Jt),ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it),ae.pixelStorei(F.UNPACK_SKIP_PIXELS,li),ae.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),ae.pixelStorei(F.UNPACK_SKIP_IMAGES,As),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ce),ae.unbindTexture()},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){W=0,B=0,J=null,ae.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}let Ms="3d";const To=new Set;function ma(){return Ms}function lg(i){if(Ms!==i){Ms=i;for(const e of To)e()}}function cg(i){return To.add(i),()=>To.delete(i)}const dg={1:"bulbasaur",2:"ivysaur",3:"venusaur",4:"charmander",5:"charmeleon",6:"charizard",7:"squirtle",8:"wartortle",9:"blastoise",10:"caterpie",11:"metapod",12:"butterfree",16:"pidgey",17:"pidgeotto",18:"pidgeot",19:"rattata",20:"raticate",23:"ekans",24:"arbok",25:"pikachu",26:"raichu",32:"nidoranm",33:"nidorino",34:"nidoking",37:"vulpix",38:"ninetales",41:"zubat",42:"golbat",46:"paras",47:"parasect",48:"venonat",49:"venomoth",56:"mankey",57:"primeape",58:"growlithe",59:"arcanine",60:"poliwag",61:"poliwhirl",62:"poliwrath",63:"abra",64:"kadabra",65:"alakazam",66:"machop",67:"machoke",68:"machamp",72:"tentacool",73:"tentacruel",74:"geodude",75:"graveler",76:"golem",79:"slowpoke",80:"slowbro",81:"magnemite",82:"magneton",90:"shellder",91:"cloyster",92:"gastly",93:"haunter",94:"gengar",100:"voltorb",101:"electrode",102:"exeggcute",103:"exeggutor",109:"koffing",110:"weezing",111:"rhyhorn",112:"rhydon",123:"scyther",124:"jynx",125:"electabuzz",130:"gyarados",131:"lapras",138:"omanyte",139:"omastar",142:"aerodactyl",143:"snorlax",144:"articuno",145:"zapdos",146:"moltres",147:"dratini",148:"dragonair",149:"dragonite",150:"mewtwo",151:"mew"},hg={130:1.72,146:1.62,144:1.58,145:1.58,149:1.44,142:1.44,143:1.42,150:1.4,6:1.38,103:1.38,131:1.36,3:1.3,9:1.28,112:1.28,59:1.26,24:1.24,73:1.22,18:1.22,148:1.2,68:1.2,34:1.18,65:1.16,123:1.16,76:1.16,80:1.16,94:1.14,91:1.14,124:1.14,62:1.12,38:1.12,125:1.1,110:1.08,93:1.08,67:1.08,64:1.06,42:1.04,49:1.04,57:1.02,5:1,101:.98,75:.98,17:.98,139:.96,8:.96,2:.96,33:.96,61:.96,82:.96,12:.96,26:.94,47:.94,147:.92,20:.88,151:.86,92:.84,63:.84,66:.84,58:.8,1:.78,4:.78,72:.78,111:.78,7:.76,41:.76,109:.76,23:.74,25:.74,60:.72,32:.72,48:.72,56:.7,81:.68,11:.68,16:.68,37:.66,79:.66,74:.64,100:.64,19:.62,138:.6,90:.56,46:.56,10:.52,102:.4};function ug(i){return hg[i]??.92}function fg(i,e=!1){const t=dg[i];return t?`https://play.pokemonshowdown.com/sprites/${e?"ani-shiny":"ani"}/${t}.gif`:xd(i,e)}function pg(i,e=!1){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e?"versions/generation-v/black-white/animated/shiny":"versions/generation-v/black-white/animated"}/${i}.gif`}function xd(i,e=!1){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e?"other/home/shiny":"other/home"}/${i}.png`}function mg(i,e=!1){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e?"versions/generation-iii/firered-leafgreen/shiny":"versions/generation-iii/firered-leafgreen"}/${i}.png`}function _d(i,e=!1){return Ms==="3d"?fg(i,e):pg(i,e)}function lt(i,e=!1){return Ms==="3d"?xd(i,e):mg(i,e)}function gg(i,e=!1){return`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${e?"shiny/":""}${i}.png`}class vg{constructor(e){k(this,"group",new ke);k(this,"items",[]);k(this,"lights",[]);k(this,"shakeIntensity",0);k(this,"shakeOffset",new I);k(this,"sphereGeo",new $t(1,10,10));k(this,"octaGeo",new Ss(1,0));k(this,"coneGeo",new vn(.45,1.4,5));k(this,"torusGeo",new en(1,.08,8,28));k(this,"ringGeo",new Oa(.68,1,28));k(this,"cylGeo",new It(1,1,1,10,1,!0));k(this,"domeGeo",new $t(1,16,12,0,Math.PI*2,0,Math.PI*.65));e.add(this.group)}triggerShake(e){this.shakeIntensity=Math.min(.42,Math.max(this.shakeIntensity,e))}spawnLightFlash(e,t,n=5,s=.35){if(this.lights.length>=4){const r=this.lights.shift();this.group.remove(r.light)}const a=new ps(t,n,9);a.position.set(e.x,Math.max(1.2,e.y+1),e.z),this.group.add(a),this.lights.push({light:a,age:0,duration:s,peakIntensity:n})}addItem(e){this.group.add(e.obj),this.items.push(e)}spawnParticles(e,t,n,s={}){const a=s.speed??3.5,r=s.upBias??2.4,o=s.gravity??7.5,c=s.size??.14,l=s.duration??.55,h=new ke,d=new st({color:n,transparent:!0,opacity:1,blending:gt,depthWrite:!1}),p=[];for(let f=0;f<t;f++){const x=new Z(s.octa?this.octaGeo:this.sphereGeo,d),_=c*(.65+Math.random()*.75);x.scale.setScalar(_),x.position.copy(e),h.add(x);const m=Math.random()*Math.PI*2,u=a*(.4+Math.random()*.85);p.push({mesh:x,vel:new I(Math.cos(m)*u,r*(.5+Math.random()*.9),Math.sin(m)*u),spin:new I(Math.random()*6,Math.random()*6,Math.random()*6)})}this.addItem({obj:h,age:0,duration:l,update:(f,x)=>{d.opacity=Math.max(0,1-f*f);for(const _ of p){_.vel.y-=o*x,_.mesh.position.addScaledVector(_.vel,x),_.mesh.position.y<.25&&(_.mesh.position.y=.25,_.vel.y*=-.35),_.mesh.rotation.x+=_.spin.x*x,_.mesh.rotation.y+=_.spin.y*x;const m=Math.max(.1,1-f*.75);_.mesh.scale.setScalar(c*m)}},dispose:()=>{d.dispose()}})}spawnShockwave(e,t,n,s=.48,a=.34){const r=new st({color:t,transparent:!0,opacity:.9,side:sn,blending:gt,depthWrite:!1}),o=new Z(this.ringGeo,r);o.rotation.x=-Math.PI/2,o.position.set(e.x,a,e.z),o.scale.setScalar(.2),this.addItem({obj:o,age:0,duration:s,update:c=>{const h=.25+(1-Math.pow(1-c,3))*n;o.scale.set(h,h,1),r.opacity=Math.max(0,(1-c)*.92)},dispose:()=>{r.dispose()}})}spawnLightningBolt(e,t,n,s=.36){const a=new ke,r=[],o=(f,x,_,m,u)=>{const v=[];for(let E=0;E<=_;E++){const T=E/_,g=new I().lerpVectors(f,x,T);E>0&&E<_&&(g.x+=(Math.random()-.5)*m,g.y+=(Math.random()-.5)*m*.7,g.z+=(Math.random()-.5)*m),v.push(g)}const M=new Et().setFromPoints(v),y=new Bo({color:u,transparent:!0,opacity:1,blending:gt});return r.push(M,y),{line:new Jc(M,y),mat:y}},c=o(e,t,9,.55,n),l=o(e,t,9,.32,16777215);a.add(c.line,l.line);const h=new I().lerpVectors(e,t,.5),d=h.clone().add(new I((Math.random()-.5)*1.4,-.5,(Math.random()-.5)*1.4)),p=o(h,d,4,.3,n);a.add(p.line),this.addItem({obj:a,age:0,duration:s,update:f=>{const x=Math.random()>.25?1:.4,_=Math.max(0,(1-f)*x);c.mat.opacity=_,l.mat.opacity=_,p.mat.opacity=_*.8},dispose:()=>{for(const f of r)f.dispose()}})}spawnBeam(e,t,n,s=.22,a=.5){const r=new I().subVectors(t,e),o=Math.max(.2,r.length()),c=new I().addVectors(e,t).multiplyScalar(.5),l=new ke;l.position.copy(c),l.quaternion.setFromUnitVectors(new I(0,1,0),r.clone().normalize());const h=new st({color:n,transparent:!0,opacity:.78,blending:gt,side:sn,depthWrite:!1}),d=new st({color:16777215,transparent:!0,opacity:.95,blending:gt,depthWrite:!1}),p=new Z(this.cylGeo,h);p.scale.set(s,o,s);const f=new Z(this.cylGeo,d);f.scale.set(s*.45,o,s*.45),l.add(p,f),this.addItem({obj:l,age:0,duration:a,update:x=>{const _=Math.sin(x*Math.PI),m=s*(.5+_*.9);p.scale.set(m,o,m),f.scale.set(m*.45,o,m*.45),h.opacity=Math.max(0,(1-x)*.85),d.opacity=Math.max(0,1-x)},dispose:()=>{h.dispose(),d.dispose()}})}spawnSlashX(e,t,n,s=.34){const a=new ke;a.position.set(e.x,1.05,e.z);const r=new st({color:t,transparent:!0,opacity:1,blending:gt,side:sn,depthWrite:!1}),o=new si(1.75,.22),c=new Z(o,r);c.rotation.z=Math.PI/4,c.rotation.x=-.3,a.add(c);let l=null;n&&(l=new Z(o,r),l.rotation.z=-Math.PI/4,l.rotation.x=-.3,a.add(l)),this.addItem({obj:a,age:0,duration:s,update:h=>{const d=.45+Math.sin(Math.min(1,h*1.4)*(Math.PI/2))*.95;c.scale.set(d,1.15-h*.7,1),l&&l.scale.set(d,1.15-h*.7,1),r.opacity=Math.max(0,1-h*h)},dispose:()=>{o.dispose(),r.dispose()}})}spawnOrbProjectile(e,t,n,s=.16,a=.24){const r=new ke,o=new st({color:16777215}),c=new st({color:n,transparent:!0,opacity:.72,blending:gt,depthWrite:!1}),l=new Z(this.sphereGeo,o);l.scale.setScalar(s*.65);const h=new Z(this.sphereGeo,c);h.scale.setScalar(s*1.45),r.add(l,h);let d=!1;this.addItem({obj:r,age:0,duration:a,update:p=>{const f=new I().lerpVectors(e,t,p);f.y=.95+Math.sin(p*Math.PI)*.45,r.position.copy(f),p>.92&&!d&&(d=!0,this.spawnParticles(new I(t.x,.9,t.z),6,n,{speed:2.2,upBias:1.5,size:.09,duration:.28}))},dispose:()=>{o.dispose(),c.dispose()}})}consumeEvents(e,t){for(;e.length>0;){const n=e.shift(),s=t(n.fromY,n.fromX),a=t(n.toY,n.toX),r=new I(s.x,1,s.z),o=new I(a.x,1,a.z),c=(n.radius??1.2)*1.15,l=n.intensity??1;switch(n.style){case"melee_slash":this.spawnSlashX(a,n.color,!1,.24),this.spawnParticles(o,6,n.color,{speed:2.6,upBias:1.8,size:.09,duration:.28});break;case"impact_punch":this.spawnShockwave(a,"#fef08a",.82,.26,.85),this.spawnParticles(o,8,n.color,{speed:3.4,upBias:2,size:.1,duration:.26,octa:!0});break;case"ranged_orb":this.spawnOrbProjectile(s,a,n.color,.16,.22);break;case"poison_dart":this.spawnPoisonDart(r,o,n.color,l>=1.2?.24:.18);break;case"electric_orb":this.spawnElectricOrb(r,o,"#facc15",.23);break;case"electric_laser":{const h=l>=1.2?.26:.13;this.spawnBeam(r,o,"#fde047",h,l>=1.2?.44:.24),this.spawnLightningBolt(r,o,"#67e8f9",.28),this.spawnParticles(o,l>=1.2?12:6,"#fef08a",{speed:4,upBias:2.4,size:.1,duration:.32,octa:!0}),l>=1.2&&(this.spawnShockwave(a,"#facc15",c*.95,.4),this.spawnLightFlash(a,"#fde047",6.5,.36),this.triggerShake(.14));break}case"sky_thunder":{const h=new I(a.x,9.2,a.z);this.spawnBeam(h,a,"#fde047",.42,.56),this.spawnLightningBolt(h,o,"#ffffff",.46),this.spawnLightningBolt(new I(a.x+.6,8.8,a.z-.5),o,"#facc15",.42),this.spawnShockwave(a,"#facc15",c*1.35,.55),this.spawnShockwave(a,"#67e8f9",c*.85,.42,.45),this.spawnParticles(o,18,"#fef08a",{speed:5.2,upBias:4,size:.13,duration:.5,octa:!0}),this.spawnLightFlash(a,"#facc15",9,.48),this.triggerShake(.24);break}case"static_pulse":{this.spawnStaticPulse(s,"#facc15",l>=1.2?c*1.1:.85),this.spawnParticles(o,l>=1.2?12:6,"#fde047",{speed:3.4,upBias:2.4,size:.1,duration:.36,octa:!0}),l>=1.2&&this.spawnLightFlash(s,"#facc15",5.5,.34);break}case"fire_orb":this.spawnOrbProjectile(s,a,"#f97316",.19,.22),this.spawnParticles(r,4,"#fde047",{speed:1.4,upBias:2.2,gravity:1.5,size:.08,duration:.25});break;case"flamethrower":{this.spawnFlamethrower(r,o,c),this.spawnShockwave(a,"#f97316",c*1.15,.52),this.spawnParticles(o,18,"#fb923c",{speed:3.6,upBias:4,gravity:3,size:.16,duration:.6}),this.spawnLightFlash(a,"#f97316",7,.48),this.triggerShake(.12);break}case"bubble_stream":{const h=l>=1.2;this.spawnBubbleStream(r,o,h?12:6,h?.42:.28),h&&(this.spawnShockwave(a,"#38bdf8",c*1,.46),this.spawnLightFlash(a,"#38bdf8",5,.36));break}case"leaf_blade":this.spawnLeafBlade(r,o,"#4ade80",.24);break;case"pollen_bloom":this.spawnParticles(new I(s.x,.6,s.z),16,"#bef264",{speed:2.8,upBias:3.8,gravity:-.6,size:.13,duration:.72,octa:!0}),this.spawnShockwave(s,"#4ade80",c*1.1,.56),this.spawnOrbProjectile(s,a,"#a3e635",.18,.24),this.spawnLightFlash(s,"#4ade80",5,.42);break;case"psychic_orb":this.spawnPsychicOrb(r,o,n.color,.25);break;case"shadow_orb":this.spawnShadowOrb(r,o,.26);break;case"lightning":{if(this.spawnLightningBolt(r,o,n.color,.36),l>=1.3){const h=new I(a.x,7.2,a.z);this.spawnLightningBolt(h,o,"#fef08a",.42),this.triggerShake(.14*l)}this.spawnShockwave(a,n.color,c*.9,.38),this.spawnParticles(o,12,"#fef08a",{speed:4.5,upBias:3,size:.1,duration:.4,octa:!0}),this.spawnLightFlash(a,"#facc15",6*l,.32);break}case"fire_burst":{this.spawnOrbProjectile(s,a,"#f97316",.26,.2),this.spawnShockwave(a,"#f97316",c*1.2,.52),this.spawnShockwave(a,"#fde047",c*.75,.4,.42),this.spawnParticles(o,18,"#fb923c",{speed:3.8,upBias:4.2,gravity:3.5,size:.16,duration:.6}),this.spawnLightFlash(a,"#f97316",7*l,.45),this.triggerShake(.12*l);break}case"water_splash":{this.spawnBeam(r,o,"#38bdf8",.22,.42),this.spawnShockwave(a,"#38bdf8",c*1.15,.5),this.spawnShockwave(a,"#bae6fd",c*.7,.38,.4),this.spawnParticles(o,16,"#7dd3fc",{speed:3.8,upBias:4,gravity:9.5,size:.14,duration:.55}),this.spawnLightFlash(a,"#38bdf8",5.5,.38);break}case"ice_shard":{this.spawnIceShard(r,o,.22);break}case"icicle_barrage":{for(let h=0;h<4;h++){const d=new I((h-1.5)*.36,h%2*.24,(h%2-.5)*.28);this.spawnIceShard(r.clone().add(d.clone().multiplyScalar(.45)),o.clone().add(d),.24+h*.045)}this.spawnShockwave(a,"#06b6d4",c*1.15,.52),this.spawnParticles(o,14,"#bae6fd",{speed:4,upBias:2.8,gravity:6.5,size:.14,duration:.55,octa:!0}),this.spawnLightFlash(a,"#67e8f9",5.5,.38),this.triggerShake(.11);break}case"frost_barrier":{this.spawnShieldDome(s,"#67e8f9"),this.spawnShockwave(s,"#a5f3fc",1.15,.62),this.spawnParticles(new I(s.x,.9,s.z),10,"#e0f2fe",{speed:2.2,upBias:2.4,gravity:1.5,size:.12,duration:.65,octa:!0});break}case"bug_swarm":{s.distanceTo(a)<.25?(this.spawnShockwave(s,"#84cc16",1.1,.58),this.spawnParticles(new I(s.x,.75,s.z),12,"#bef264",{speed:2.6,upBias:3.1,gravity:-.4,size:.1,duration:.62,octa:!0})):(this.spawnBugSwarmVolley(r,o,n.color||"#84cc16",l>=1.2?5:3),l>=1.2&&(this.spawnShockwave(a,"#a3e635",c*1.1,.48),this.spawnLightFlash(a,"#84cc16",5,.35)));break}case"earth_spike":{const h=s.distanceTo(a)<.25;this.spawnRockSpikes(a,h?.75:c*1.05),this.spawnShockwave(a,"#ca8a04",h?1.1:c*1.25,.54),this.spawnParticles(o,h?10:16,"#fde047",{speed:3.5,upBias:4.4,gravity:10.5,size:.15,duration:.55,octa:!0}),h||(this.spawnLightFlash(a,"#f59e0b",5.5,.36),this.triggerShake(.18*l));break}case"phoenix_blessing":{this.spawnShockwave(s,"#fb7185",c*1.35,.68),this.spawnShockwave(s,"#fde047",c*.95,.56,.55),this.spawnParticles(new I(s.x,.6,s.z),22,"#fda4af",{speed:3.4,upBias:5.2,gravity:-1.4,size:.15,duration:.82,octa:!0}),this.spawnParticles(new I(s.x,.8,s.z),14,"#fef08a",{speed:2.6,upBias:4.6,gravity:-1,size:.12,duration:.76,octa:!0}),this.spawnOrbProjectile(s,a,"#fb7185",.25,.24),this.spawnLightFlash(s,"#fb7185",7.5,.55),this.triggerShake(.14);break}case"ice_storm":{this.spawnShockwave(a,"#67e8f9",c*1.35,.65),this.spawnParticles(new I(a.x,2.4,a.z),20,"#a5f3fc",{speed:4.4,upBias:1.5,gravity:5.5,size:.18,duration:.75,octa:!0}),this.spawnLightFlash(a,"#67e8f9",6.5,.5),this.triggerShake(.15);break}case"solar_beam":{this.spawnBeam(r,o,"#4ade80",.3,.55),this.spawnShockwave(a,"#86efac",c*1.1,.52),this.spawnParticles(o,14,"#bbf7d0",{speed:3.2,upBias:3.4,gravity:3,size:.14,duration:.55}),this.spawnLightFlash(a,"#4ade80",6.5,.45),this.triggerShake(.1);break}case"vine_snare":{this.spawnVineSnare(a,c,l),this.spawnShockwave(a,"#22c55e",c*1.25,.62),this.spawnShockwave(a,"#86efac",c*.85,.48,.42),this.spawnParticles(o,18,"#4ade80",{speed:3.4,upBias:4.2,gravity:4.5,size:.15,duration:.7,octa:!0}),this.spawnLightFlash(a,"#22c55e",6.5*Math.min(1.5,l),.55),this.triggerShake(.13);break}case"psychic_wave":{this.spawnBeam(r,o,"#ec4899",.2,.38),this.spawnShockwave(a,"#ec4899",c*1.2,.52),this.spawnShockwave(a,"#c084fc",c*.85,.44,.65),this.spawnParticles(o,14,"#f472b6",{speed:2.8,upBias:3.6,gravity:1.5,size:.15,duration:.6,octa:!0}),this.spawnLightFlash(a,"#ec4899",6*l,.45),l>=1.5&&this.triggerShake(.16);break}case"shadow_blast":{this.spawnOrbProjectile(s,a,"#7e22ce",.3,.22),this.spawnShockwave(a,"#a855f7",c*1.2,.55),this.spawnParticles(o,16,"#c084fc",{speed:3.4,upBias:3.2,gravity:2,size:.16,duration:.58}),this.spawnLightFlash(a,"#9333ea",6,.45),this.triggerShake(.11);break}case"rock_quake":{this.spawnRockSpikes(a,c),this.spawnShockwave(a,"#d97706",c*1.25,.55),this.spawnParticles(o,14,"#fbbf24",{speed:3.8,upBias:4.5,gravity:11,size:.16,duration:.55,octa:!0}),this.spawnLightFlash(a,"#f59e0b",5.5,.38),this.triggerShake(.22*l);break}case"cross_slash":{this.spawnSlashX(a,n.color,!0,.38),this.spawnParticles(o,12,n.color,{speed:4.2,upBias:2.4,size:.12,duration:.38,octa:!0}),this.spawnLightFlash(a,n.color,5,.28),this.triggerShake(.12);break}case"meteor":{this.spawnMeteor(a,n.color,c);break}case"poison_burst":{this.spawnOrbProjectile(s,a,"#a855f7",.22,.22),this.spawnShockwave(a,"#9333ea",c*.95,.48),this.spawnParticles(o,12,"#c084fc",{speed:2.5,upBias:3.6,gravity:2.5,size:.15,duration:.55}),this.spawnLightFlash(a,"#a855f7",4.5,.35);break}case"poison_tick":{this.spawnParticles(new I(a.x,.72,a.z),6,"#c084fc",{speed:1.25,upBias:2.8,gravity:-.9,size:.11,duration:.5}),this.spawnShockwave(a,"#a855f7",.52,.34,.36);break}case"walk_dust":{this.spawnParticles(new I(s.x,.32,s.z),3,"#cbd5e1",{speed:1.1,upBias:.95,gravity:2.4,size:.065,duration:.26});break}case"heal_sparkle":{this.spawnParticles(new I(a.x,.45,a.z),9,"#4ade80",{speed:1.4,upBias:3.4,gravity:-.8,size:.11,duration:.65,octa:!0}),this.spawnShockwave(a,"#4ade80",.95,.42);break}case"shield_dome":{this.spawnShieldDome(a,n.color);break}case"crit_spark":{this.spawnSlashX(a,"#fde047",!0,.25),this.spawnParticles(o,10,"#facc15",{speed:4.8,upBias:3,size:.12,duration:.32,octa:!0}),this.triggerShake(.09);break}}}}spawnBubbleStream(e,t,n,s){const a=new ke,r=new mt({color:8246268,emissive:165063,emissiveIntensity:.65,roughness:.15,metalness:.1,transparent:!0,opacity:.78}),o=[];for(let l=0;l<n;l++){const h=new Z(this.sphereGeo,r),d=.1+Math.random()*.12;h.scale.setScalar(d),a.add(h),o.push({mesh:h,delay:l/n*.38,wobble:Math.random()*Math.PI*2,sideOffset:(Math.random()-.5)*.55,baseScale:d})}let c=!1;this.addItem({obj:a,age:0,duration:s,update:l=>{for(const h of o){const d=Math.max(0,Math.min(1,(l-h.delay)/(1-h.delay))),p=new I().lerpVectors(e,t,d);p.y+=Math.sin(d*Math.PI)*.55+Math.sin(d*10+h.wobble)*.12,p.x+=Math.cos(d*7+h.wobble)*h.sideOffset*(1-d*.5),h.mesh.position.copy(p);const f=d>.88?h.baseScale*(1.45-(d-.88)*6):h.baseScale;h.mesh.scale.setScalar(Math.max(.01,f))}r.opacity=Math.max(0,.82*(1-Math.max(0,(l-.75)*4))),l>.85&&!c&&(c=!0,this.spawnParticles(t,8,"#bae6fd",{speed:2.6,upBias:2.2,gravity:7.5,size:.08,duration:.28}))},dispose:()=>{r.dispose()}})}spawnElectricOrb(e,t,n,s){const a=new ke,r=new st({color:16777215}),o=new st({color:n,transparent:!0,opacity:.9,blending:gt,depthWrite:!1}),c=new Z(this.sphereGeo,r);c.scale.setScalar(.14);const l=new Z(this.torusGeo,o);l.scale.setScalar(.24);const h=new Z(this.torusGeo,o);h.scale.setScalar(.24),h.rotation.x=Math.PI/2,a.add(c,l,h);let d=!1;this.addItem({obj:a,age:0,duration:s,update:(p,f)=>{a.position.lerpVectors(e,t,p),a.position.y+=Math.sin(p*Math.PI)*.22,l.rotation.x+=f*16,l.rotation.y+=f*12,h.rotation.z+=f*18,p>.9&&!d&&(d=!0,this.spawnParticles(t,7,"#fde047",{speed:3.4,upBias:2.2,size:.09,duration:.26,octa:!0}))},dispose:()=>{r.dispose(),o.dispose()}})}spawnStaticPulse(e,t,n){const s=new ke;s.position.set(e.x,.72,e.z);const a=new st({color:t,transparent:!0,opacity:.55,blending:gt,depthWrite:!1}),r=new st({color:16777215,transparent:!0,opacity:.9,blending:gt,depthWrite:!1}),o=new Z(this.sphereGeo,a),c=new Z(this.torusGeo,r);c.rotation.x=Math.PI/2,s.add(o,c),this.addItem({obj:s,age:0,duration:.36,update:l=>{const d=.25+(1-Math.pow(1-l,3))*n;o.scale.setScalar(d*.85),c.scale.setScalar(d*1.1),a.opacity=Math.max(0,(1-l)*.55),r.opacity=Math.max(0,1-l)},dispose:()=>{a.dispose(),r.dispose()}})}spawnFlamethrower(e,t,n){const s=new ke,a=[],r=13;for(let o=0;o<r;o++){const c=o%3===0,l=new st({color:c?16707722:o%2===0?16347926:15680580,transparent:!0,opacity:.9,blending:gt,depthWrite:!1}),h=new Z(this.sphereGeo,l);h.scale.setScalar(.12),s.add(h),a.push({mesh:h,mat:l,delay:o/r*.45,spread:new I((Math.random()-.5)*n*.65,(Math.random()-.2)*.45,(Math.random()-.5)*n*.65)})}this.addItem({obj:s,age:0,duration:.56,update:o=>{for(const c of a){const l=Math.max(0,Math.min(1,(o-c.delay)/(1-c.delay))),h=new I().lerpVectors(e,t,l);h.addScaledVector(c.spread,l),c.mesh.position.copy(h);const d=.14+l*.42;c.mesh.scale.setScalar(d),c.mat.opacity=Math.max(0,Math.sin(l*Math.PI)*.92)}},dispose:()=>{for(const o of a)o.mat.dispose()}})}spawnLeafBlade(e,t,n,s){const a=new Ss(.24,0),r=new st({color:n,transparent:!0,opacity:.96,blending:gt,depthWrite:!1}),o=new Z(a,r);o.scale.set(1.3,.22,.65);let c=!1;this.addItem({obj:o,age:0,duration:s,update:(l,h)=>{o.position.lerpVectors(e,t,l),o.position.y+=Math.sin(l*Math.PI)*.28,o.rotation.y+=h*22,l>.9&&!c&&(c=!0,this.spawnParticles(t,6,"#86efac",{speed:2.4,upBias:2,size:.09,duration:.25,octa:!0}))},dispose:()=>{a.dispose(),r.dispose()}})}spawnPsychicOrb(e,t,n,s){const a=new ke,r=new st({color:16574451}),o=new st({color:n,transparent:!0,opacity:.85,blending:gt,depthWrite:!1}),c=new Z(this.sphereGeo,r);c.scale.setScalar(.15);const l=new Z(this.torusGeo,o);l.scale.setScalar(.28),l.rotation.x=Math.PI/3,a.add(c,l),this.addItem({obj:a,age:0,duration:s,update:(h,d)=>{a.position.lerpVectors(e,t,h),a.position.y+=Math.sin(h*Math.PI)*.3,l.rotation.z+=d*14},dispose:()=>{r.dispose(),o.dispose()}})}spawnShadowOrb(e,t,n){const s=new ke,a=new st({color:1973067}),r=new st({color:11032055,transparent:!0,opacity:.72,blending:gt,depthWrite:!1}),o=new Z(this.sphereGeo,a);o.scale.setScalar(.16);const c=new Z(this.sphereGeo,r);c.scale.setScalar(.28),s.add(o,c),this.addItem({obj:s,age:0,duration:n,update:l=>{s.position.lerpVectors(e,t,l),s.position.y+=Math.sin(l*Math.PI)*.35;const h=.25+Math.sin(l*24)*.05;c.scale.setScalar(h)},dispose:()=>{a.dispose(),r.dispose()}})}spawnPoisonDart(e,t,n,s=.2){const a=new ke,r=new I().subVectors(t,e).normalize(),o=new vn(.11,.72,6),c=new st({color:n,transparent:!0,opacity:.96,blending:gt,depthWrite:!1}),l=new vn(.055,.55,6),h=new st({color:16109822}),d=new Z(o,c),p=new Z(l,h);a.add(d,p),a.quaternion.setFromUnitVectors(new I(0,1,0),r);let f=!1;this.addItem({obj:a,age:0,duration:s,update:x=>{a.position.lerpVectors(e,t,x),x>=.9&&!f&&(f=!0,this.spawnParticles(t,7,"#c084fc",{speed:2.8,upBias:1.8,size:.08,duration:.26,octa:!0}))},dispose:()=>{o.dispose(),c.dispose(),l.dispose(),h.dispose()}})}spawnVineSnare(e,t,n=1){const s=new ke,a=new mt({color:1409085,emissive:2278750,emissiveIntensity:.55,roughness:.6,transparent:!0,opacity:1}),r=new st({color:8843180,transparent:!0,opacity:.95}),o=n>=1.8?14:9,c=new It(.05,.13,1.55,6),l=new vn(.09,.34,4),h=[];for(let d=0;d<o;d++){const p=new ke,f=d/o*Math.PI*2+(Math.random()-.5)*.3,x=t*(.28+d%3*.28),_=new Z(c,a);_.position.y=.72,p.add(_);for(let u=0;u<3;u++){const v=new Z(l,r);v.position.set(.09*(u%2===0?1:-1),.35+u*.38,0),v.rotation.z=u%2===0?-.9:.9,p.add(v)}p.position.set(e.x+Math.cos(f)*x,-1.2,e.z+Math.sin(f)*x),p.rotation.y=-f;const m=.25+Math.random()*.22;p.rotation.z=m,s.add(p),h.push({holder:p,baseAngle:f,dist:x,tilt:m})}this.addItem({obj:s,age:0,duration:1.35,update:d=>{let p=1;d<.2?p=1-Math.pow(1-d/.2,3):d>.72&&(p=Math.max(0,1-(d-.72)/.28));for(let x=0;x<h.length;x++){const _=h[x];_.holder.position.y=-1.15+p*1.32,_.holder.rotation.z=_.tilt+Math.sin(d*14+x)*.08}const f=d>.72?p:1;a.opacity=f,r.opacity=f},dispose:()=>{c.dispose(),l.dispose(),a.dispose(),r.dispose()}})}spawnRockSpikes(e,t){const n=new ke,s=new mt({color:11817737,emissive:7877903,emissiveIntensity:.4,roughness:.85,transparent:!0,opacity:1}),a=[];for(let r=0;r<6;r++){const o=r/6*Math.PI*2,c=t*.55,l=new Z(this.coneGeo,s);l.position.set(e.x+Math.cos(o)*c,-.3,e.z+Math.sin(o)*c),l.rotation.z=(Math.random()-.5)*.35,l.rotation.x=(Math.random()-.5)*.35,n.add(l),a.push(l)}this.addItem({obj:n,age:0,duration:.58,update:r=>{const o=r<.25?r/.25:1-(r-.25)/.75;for(const c of a)c.position.y=-.3+o*.95;s.opacity=Math.max(0,1-Math.max(0,(r-.5)*2))},dispose:()=>{s.dispose()}})}spawnMeteor(e,t,n){const s=new I(e.x-2.8,7.8,e.z-2.2),a=new mt({color:16707722,emissive:t,emissiveIntensity:2,roughness:.3}),r=new Z(this.octaGeo,a);r.scale.setScalar(.62),r.position.copy(s);let o=!1;this.addItem({obj:r,age:0,duration:.42,update:(c,l)=>{const h=c*c;r.position.lerpVectors(s,new I(e.x,.4,e.z),h),r.rotation.x+=l*9,r.rotation.y+=l*7,c>=.92&&!o&&(o=!0,this.spawnShockwave(e,t,n*1.45,.6),this.spawnShockwave(e,"#fde047",n*.9,.45,.45),this.spawnParticles(new I(e.x,.8,e.z),22,t,{speed:5.2,upBias:4.8,gravity:7.5,size:.18,duration:.65,octa:!0}),this.spawnLightFlash(e,t,9,.5),this.triggerShake(.32))},dispose:()=>{a.dispose()}})}spawnIceShard(e,t,n=.22){const s=new I().subVectors(t,e).normalize(),a=new st({color:10875900,transparent:!0,opacity:.95,blending:gt,depthWrite:!1}),r=new st({color:16777215,transparent:!0,opacity:.95,blending:gt,depthWrite:!1}),o=new ke,c=new Z(this.coneGeo,a);c.scale.set(.28,.65,.28);const l=new Z(this.octaGeo,r);l.scale.set(.14,.38,.14),o.add(c,l),o.position.copy(e),o.quaternion.setFromUnitVectors(new I(0,1,0),s);let h=!1;this.addItem({obj:o,age:0,duration:n,update:(d,p)=>{o.position.lerpVectors(e,t,d),o.rotateY(p*12),d>=.9&&!h&&(h=!0,this.spawnParticles(t,6,"#bae6fd",{speed:3.1,upBias:2,gravity:6.5,size:.09,duration:.28,octa:!0}))},dispose:()=>{a.dispose(),r.dispose()}})}spawnBugSwarmVolley(e,t,n,s=4){const a=new ke,r=new st({color:n,transparent:!0,opacity:.95,blending:gt,depthWrite:!1}),o=[];for(let l=0;l<s;l++){const h=new Z(this.octaGeo,r);h.scale.set(.1,.14,.1),h.position.copy(e),a.add(h),o.push({mesh:h,phase:l/s*Math.PI*2,spread:.28+l%2*.18})}let c=!1;this.addItem({obj:a,age:0,duration:.28,update:l=>{const h=Math.sin(l*Math.PI);for(const d of o)d.mesh.position.lerpVectors(e,t,l),d.mesh.position.x+=Math.cos(l*14+d.phase)*d.spread*h,d.mesh.position.y+=Math.sin(l*14+d.phase)*d.spread*.65*h+.18*h,d.mesh.position.z+=Math.sin(l*11+d.phase)*d.spread*.5*h,d.mesh.rotation.y+=.35;l>=.88&&!c&&(c=!0,this.spawnParticles(t,8,"#bef264",{speed:3,upBias:2.2,gravity:3,size:.09,duration:.32,octa:!0}))},dispose:()=>{r.dispose()}})}spawnShieldDome(e,t){const n=new st({color:t,transparent:!0,opacity:.55,wireframe:!1,blending:gt,side:sn,depthWrite:!1}),s=new Z(this.domeGeo,n);s.position.set(e.x,.25,e.z),s.scale.setScalar(.3),this.addItem({obj:s,age:0,duration:.62,update:a=>{const r=.4+Math.sin(Math.min(1,a*1.4)*(Math.PI/2))*.68;s.scale.setScalar(r),s.rotation.y+=.08,n.opacity=Math.max(0,(1-a)*.58)},dispose:()=>{n.dispose()}})}update(e){for(let t=this.items.length-1;t>=0;t--){const n=this.items[t];n.age+=e;const s=Math.min(1,n.age/n.duration);n.update(s,e),n.age>=n.duration&&(this.group.remove(n.obj),n.dispose(),this.items.splice(t,1))}for(let t=this.lights.length-1;t>=0;t--){const n=this.lights[t];n.age+=e;const s=Math.min(1,n.age/n.duration);n.light.intensity=n.peakIntensity*Math.max(0,1-s*s),n.age>=n.duration&&(this.group.remove(n.light),this.lights.splice(t,1))}this.shakeIntensity>.002?(this.shakeOffset.set((Math.random()-.5)*this.shakeIntensity,(Math.random()-.5)*this.shakeIntensity*.7,(Math.random()-.5)*this.shakeIntensity*.5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.35)):(this.shakeIntensity=0,this.shakeOffset.set(0,0,0))}clear(){for(const e of this.items)this.group.remove(e.obj),e.dispose();this.items=[];for(const e of this.lights)this.group.remove(e.light);this.lights=[],this.shakeIntensity=0,this.shakeOffset.set(0,0,0)}}const Gi=.84,Ar=Math.sqrt(3)*Gi,fc=1.5*Gi;function xg(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,8,64,64,60);t.addColorStop(0,"rgba(0, 0, 0, 0.72)"),t.addColorStop(.55,"rgba(0, 0, 0, 0.34)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Ji(i);return n.colorSpace=Dt,n}function Pr(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"#ffffff"),n.addColorStop(.28,i),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const s=new Ji(e);return s.colorSpace=Dt,s}function _g(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,10,64,64,64);t.addColorStop(0,"#ffffff"),t.addColorStop(.75,"#d8e6df"),t.addColorStop(1,"#9ab5a9"),e.fillStyle=t,e.fillRect(0,0,128,128);for(let s=0;s<180;s++){const a=Math.random()*128,r=Math.random()*128;e.fillStyle=s%2===0?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.07)",e.fillRect(a,r,3,2)}e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=3,e.beginPath();for(let s=0;s<6;s++){const a=Math.PI/180*(60*s),r=64+Math.cos(a)*52,o=64+Math.sin(a)*52;s===0?e.moveTo(r,o):e.lineTo(r,o)}e.closePath(),e.stroke();const n=new Ji(i);return n.colorSpace=Dt,n}function yg(){const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");e.clearRect(0,0,512,512),e.strokeStyle="rgba(254, 240, 138, 0.22)",e.lineWidth=7,e.beginPath(),e.arc(256,256,170,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(24,256),e.lineTo(208,256),e.moveTo(304,256),e.lineTo(488,256),e.stroke(),e.beginPath(),e.arc(256,256,48,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(254, 240, 138, 0.1)",e.fill();const t=new Ji(i);return t.colorSpace=Dt,t}class Sg{constructor(e,t,n){k(this,"container");k(this,"renderer");k(this,"animUnitsLayer");k(this,"overlayCanvas");k(this,"overlayCtx");k(this,"scene");k(this,"camera");k(this,"raycaster",new fu);k(this,"dragPlane",new Bn(new I(0,1,0),-.35));k(this,"engine");k(this,"callbacks");k(this,"hexTiles",[]);k(this,"hexMeshes",[]);k(this,"pillarOrbs",[]);k(this,"waterMesh");k(this,"sunLight");k(this,"dustPoints");k(this,"activeWeatherId",null);k(this,"unitRigs",new Map);k(this,"barVisuals",new Map);k(this,"softShadowTex");k(this,"unsubStyle");k(this,"vfx");k(this,"baseCamPos",new I(0,12.1,14.3));k(this,"baseCamTarget",new I(0,-.35,1.25));k(this,"hoverHex",null);k(this,"draggingUid",null);k(this,"dragWorldPos",new I);k(this,"dragStartScreen",null);k(this,"didDrag",!1);k(this,"animTime",0);this.container=e,this.engine=t,this.callbacks=n,this.softShadowTex=xg(),this.renderer=new vd({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_c,this.renderer.toneMapping=Ro,this.renderer.toneMappingExposure=1.2,this.renderer.domElement.className="arena-webgl-canvas",this.container.appendChild(this.renderer.domElement),this.animUnitsLayer=document.createElement("div"),this.animUnitsLayer.className="arena-animated-units",this.container.appendChild(this.animUnitsLayer),this.overlayCanvas=document.createElement("canvas"),this.overlayCanvas.className="arena-overlay-canvas",this.container.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.scene=new qc,this.scene.background=new Oe(595485),this.scene.fog=new Pa(595485,.019),this.camera=new un(36,16/9,.1,160),this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamTarget),this.setupLighting(),this.buildStadiumEnvironment(),this.buildHexBoard(),this.vfx=new vg(this.scene),this.unsubStyle=cg(()=>{for(const[,s]of this.unitRigs)s.textureKey=""}),this.bindEvents(),this.resize()}gridToWorld(e,t){const n=(ms-.5)*Ar,s=(zn-1)*fc,a=t*Ar+(e&1?Ar/2:0)-n/2,r=e*fc-s/2;return new I(a,0,r)}gridFloatToWorld(e,t){const n=Math.max(0,Math.min(zn-1,Math.floor(e))),s=Math.max(0,Math.min(zn-1,Math.ceil(e))),a=e-n,r=this.gridToWorld(n,t),o=this.gridToWorld(s,t);return r.lerp(o,a)}setupLighting(){const e=new lu(13105637,1710380,.95);this.scene.add(e),this.sunLight=new Mo(16775149,1.55),this.sunLight.position.set(10,19,11),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=52,this.sunLight.shadow.camera.left=-15,this.sunLight.shadow.camera.right=15,this.sunLight.shadow.camera.top=15,this.sunLight.shadow.camera.bottom=-15,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight);const t=new ps(3462041,2.8,25);t.position.set(-8.2,5.2,6.2),this.scene.add(t);const n=new ps(16478597,2.6,25);n.position.set(8.2,5.2,-6.2),this.scene.add(n);const s=new ps(16707722,1.4,24);s.position.set(0,8.5,0),this.scene.add(s)}buildStadiumEnvironment(){this.waterMesh=new Z(new si(110,110),new mt({color:799816,emissive:468536,emissiveIntensity:.45,roughness:.18,metalness:.55})),this.waterMesh.rotation.x=-Math.PI/2,this.waterMesh.position.y=-1.15,this.waterMesh.receiveShadow=!0,this.scene.add(this.waterMesh);const e=new Z(new It(11.6,13.4,1.2,8),new mt({color:1976635,roughness:.88,metalness:.12}));e.rotation.y=Math.PI/8,e.position.set(0,-1.05,0),e.receiveShadow=!0,this.scene.add(e);const t=new Z(new hn(14.2,.58,12.8),new mt({color:1977142,roughness:.62,metalness:.3}));t.position.set(0,-.44,0),t.receiveShadow=!0,t.castShadow=!0,this.scene.add(t);const n=new Z(new hn(12.8,.26,11.4),new mt({color:1454632,roughness:.72,metalness:.15}));n.position.set(0,-.09,0),n.receiveShadow=!0,this.scene.add(n);const s=new mt({color:16436245,emissive:8736014,emissiveIntensity:.35,roughness:.3,metalness:.75}),a=new hn(.16,.14,12.6),r=new Z(a,s);r.position.set(-7.05,-.1,0);const o=new Z(a,s);o.position.set(7.05,-.1,0),this.scene.add(r,o);const c=new Z(new hn(13.8,.12,.18),new mt({color:4906624,emissive:2278750,emissiveIntensity:.9}));c.position.set(0,-.1,6.36),this.scene.add(c);const l=new Z(new hn(13.8,.12,.18),new mt({color:16281969,emissive:15680580,emissiveIntensity:.9}));l.position.set(0,-.1,-6.36),this.scene.add(l);const h=new Z(new si(11.6,10.4),new st({map:yg(),transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,.055,0),this.scene.add(h);const d=new mt({color:2504005,roughness:.75,metalness:.2}),p=new mt({color:10033947,emissive:4524554,emissiveIntensity:.3,roughness:.55});for(let j=0;j<3;j++){const le=new Z(new hn(14.8+j*1.4,.52,.9),j===1?p:d);le.position.set(0,-.2+j*.5,-7.8-j*.95),le.castShadow=!0,le.receiveShadow=!0,this.scene.add(le)}const f=new ke,x=new Z(new en(1.15,.14,12,32),s),_=new Z(new Ia(1.05,24,0,Math.PI),new mt({color:15680580,emissive:10033947,emissiveIntensity:.5})),m=new Z(new Ia(1.05,24,Math.PI,Math.PI),new mt({color:15857145,emissive:4674921,emissiveIntensity:.2})),u=new Z(new It(.28,.28,.22,20),new mt({color:16777215,emissive:16707722,emissiveIntensity:.75}));u.rotation.x=Math.PI/2,f.add(x,_,m,u),f.position.set(0,2.35,-9.2),this.scene.add(f);const v=[[-7.4,-6.5],[7.4,-6.5],[-7.4,6.5],[7.4,6.5]],M=new It(.32,.48,2.4,6),y=new It(.5,.4,.25,6),E=new mt({color:3359061,roughness:.55,metalness:.35}),T=new Ss(.34,1),g=Pr("#4ade80"),S=Pr("#f87171"),L=Pr("#fef08a");v.forEach(([j,le],se)=>{const he=new Z(M,E);he.position.set(j,.65,le),he.castShadow=!0,he.receiveShadow=!0,this.scene.add(he);const $e=new Z(y,s);$e.position.set(j,1.9,le),this.scene.add($e);const Pe=le>0,Ke=Pe?4906624:16281969,We=new Z(T,new mt({color:Ke,emissive:Ke,emissiveIntensity:1.4,roughness:.15}));We.position.set(j,2.55+se%2*.14,le),this.scene.add(We),this.pillarOrbs.push(We);const Be=new Rl(new yo({map:Pe?g:S,transparent:!0,opacity:.72,blending:gt,depthWrite:!1}));Be.scale.set(2.2,2.2,1),We.add(Be)});const R=[-9.4,9.4];for(const j of R){const le=new ke,se=new Z(new It(.16,.26,6.2,8),E);se.position.y=2.6,se.castShadow=!0;const he=new Z(new hn(1.5,.55,.45),new mt({color:1976635,roughness:.5,metalness:.5}));he.position.set(0,5.75,0),he.rotation.y=j<0?.55:-.55,he.rotation.x=.35;const $e=new Rl(new yo({map:L,transparent:!0,opacity:.85,blending:gt,depthWrite:!1}));$e.scale.set(3.4,3.4,1),$e.position.set(0,5.65,.25),le.add(se,he,$e),le.position.set(j,-.5,-7.2),this.scene.add(le)}const A=[[-10.4,-.75,-3.4],[-11,-.75,1.4],[-9.8,-.75,5.3],[10.4,-.75,-3.4],[11,-.75,1.4],[9.8,-.75,5.3],[-5.6,-.55,-10.5],[5.6,-.55,-10.5]],C=new It(.18,.28,1.1,6),O=new mt({color:6044193,roughness:.9}),D=new vn(1.15,1.85,7),G=new vn(.85,1.5,7),W=new vn(.55,1.1,7),B=new mt({color:1332013,roughness:.82}),J=new mt({color:1467700,roughness:.8});for(const[j,le,se]of A){const he=new ke,$e=new Z(C,O);$e.position.y=.55,$e.castShadow=!0;const Pe=new Z(D,B);Pe.position.y=1.65,Pe.castShadow=!0;const Ke=new Z(G,J);Ke.position.y=2.55,Ke.castShadow=!0;const We=new Z(W,J);We.position.y=3.3,We.castShadow=!0,he.add($e,Pe,Ke,We);const Be=.82+Math.abs(Math.sin(j*1.7+se))*.42;he.scale.setScalar(Be),he.position.set(j,le,se),this.scene.add(he)}const $=[[-8.8,-.55,-.8],[8.8,-.55,-.8],[-8.6,-.55,3.6],[8.6,-.55,3.6]],X=new vn(.28,1.15,5),ie=new mt({color:3718648,emissive:165063,emissiveIntensity:.75,roughness:.2,metalness:.3});for(const[j,le,se]of $){const he=new ke;for(let $e=0;$e<3;$e++){const Pe=new Z(X,ie);Pe.scale.setScalar(.65+$e*.22),Pe.position.set(($e-1)*.28,.45,$e%2*.2),Pe.rotation.z=($e-1)*.32,he.add(Pe)}he.position.set(j,le,se),this.scene.add(he)}const be=180,De=new Float32Array(be*3);for(let j=0;j<be;j++)De[j*3]=(Math.random()-.5)*26,De[j*3+1]=.5+Math.random()*8.5,De[j*3+2]=(Math.random()-.5)*22;const K=new Et;K.setAttribute("position",new qn(De,3));const de=new Qc({color:16707722,size:.14,transparent:!0,opacity:.65,blending:gt,depthWrite:!1});this.dustPoints=new eu(K,de),this.scene.add(this.dustPoints)}buildHexBoard(){const e=_g(),t=new It(Gi*.93,Gi*.99,.26,6),n=[];for(let a=0;a<6;a++){const r=Math.PI/180*(60*a-30);n.push(new I(Math.cos(r)*Gi*.92,.14,Math.sin(r)*Gi*.92))}const s=new Et().setFromPoints(n);for(let a=0;a<zn;a++)for(let r=0;r<ms;r++){const o=a>=nn,c=o?(a+r)%2===0?2911824:2383172:(a+r)%2===0?3878994:3221318,l=new mt({color:c,map:e,roughness:.56,metalness:.16}),h=new Z(t,l);h.rotation.y=Math.PI/6;const d=this.gridToWorld(a,r);h.position.set(d.x,.13,d.z),h.receiveShadow=!0,h.castShadow=!0,h.userData={row:a,col:r};const p=new Bo({color:o?4906624:10980346,transparent:!0,opacity:.36}),f=new jh(s,p);f.position.set(d.x,.13,d.z),this.scene.add(h),this.scene.add(f),this.hexTiles.push({row:a,col:r,mesh:h,rim:f,baseY:.13,baseColor:c}),this.hexMeshes.push(h)}}getHoveredBoardUnitUid(){var t,n;if(!this.hoverHex||(n=(t=this.callbacks).getScoutedView)!=null&&n.call(t))return null;const e=this.engine.boardUnits.find(s=>s.row===this.hoverHex.row&&s.col===this.hoverHex.col);return e?e.uid:null}resize(){const e=this.container.getBoundingClientRect(),t=Math.max(640,Math.floor(e.width)),n=Math.max(480,Math.floor(e.height));this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1);const s=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=t*s,this.overlayCanvas.height=n*s,this.overlayCanvas.style.width=`${t}px`,this.overlayCanvas.style.height=`${n}px`,this.overlayCtx.setTransform(s,0,0,s,0,0)}getNDC(e,t){const n=this.renderer.domElement.getBoundingClientRect();return new we((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1)}raycastHex(e,t){const n=this.getNDC(e,t);this.raycaster.setFromCamera(n,this.camera);const s=this.raycaster.intersectObjects(this.hexMeshes,!1);if(s.length===0)return null;const{row:a,col:r}=s[0].object.userData;return{row:a,col:r}}raycastDragPoint(e,t){const n=this.getNDC(e,t);this.raycaster.setFromCamera(n,this.camera);const s=new I;return this.raycaster.ray.intersectPlane(this.dragPlane,s),s}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointermove",t=>{var n,s;this.hoverHex=this.raycastHex(t.clientX,t.clientY),this.draggingUid&&this.dragStartScreen&&(this.dragWorldPos.copy(this.raycastDragPoint(t.clientX,t.clientY)),!this.didDrag&&Math.hypot(t.clientX-this.dragStartScreen.x,t.clientY-this.dragStartScreen.y)>8&&(this.didDrag=!0,(s=(n=this.callbacks).onBoardDragStateChange)==null||s.call(n,this.draggingUid)))}),e.addEventListener("pointerleave",()=>{this.hoverHex=null}),e.addEventListener("pointerdown",t=>{var a,r;if(t.button!==0)return;const n=this.raycastHex(t.clientX,t.clientY);if(!n){this.callbacks.onSelectUnit(null);return}const s=(r=(a=this.callbacks).getScoutedView)==null?void 0:r.call(a);if(s){const o=s.units.find(c=>c.row===n.row&&c.col===n.col);this.callbacks.onSelectUnit(o?o.uid:null);return}if(this.engine.phase==="prep"&&!this.callbacks.getTargetingLabel()&&!this.callbacks.getHeldUid()){const o=this.engine.boardUnits.find(c=>c.row===n.row&&c.col===n.col);if(o){this.draggingUid=o.uid,this.dragStartScreen={x:t.clientX,y:t.clientY},this.dragWorldPos.copy(this.raycastDragPoint(t.clientX,t.clientY)),this.didDrag=!1,e.setPointerCapture(t.pointerId);return}}this.callbacks.onHexClicked(n)}),e.addEventListener("pointerup",t=>{var r,o,c,l;if(!this.draggingUid)return;const n=this.draggingUid,s=this.didDrag;this.draggingUid=null,this.dragStartScreen=null,this.didDrag=!1,s&&((o=(r=this.callbacks).onBoardDragStateChange)==null||o.call(r,null)),e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId);const a=this.raycastHex(t.clientX,t.clientY);if(!s){this.callbacks.onSelectUnit(n);return}a&&a.row>=nn?this.callbacks.onBoardDropUnit(n,a):(l=(c=this.callbacks).onUnitDraggedOffBoard)==null||l.call(c,n,t.clientX,t.clientY)}),e.addEventListener("dragover",t=>{t.preventDefault(),this.hoverHex=this.raycastHex(t.clientX,t.clientY)}),e.addEventListener("drop",t=>{var r,o;t.preventDefault();const n=this.raycastHex(t.clientX,t.clientY);if(!n)return;const s=(r=t.dataTransfer)==null?void 0:r.getData("text/unit-uid");if(s&&n.row>=nn){this.callbacks.onBoardDropUnit(s,n);return}const a=(o=t.dataTransfer)==null?void 0:o.getData("text/cloner-ball-id");if(a){const c=this.engine.boardUnits.find(l=>l.row===n.row&&l.col===n.col);c&&this.engine.useClonerBallOnUnit(a,c.uid)}})}setAnimatedImgSource(e,t,n){let s=0;e.onerror=()=>{s+=1,s===1?e.src=lt(t,n):s===2&&(e.src=gg(t,n))},e.src=_d(t,n)}getOrCreateUnitRig(e,t,n){const s=ma(),a=`${s}_${t}_${n?"s":"n"}`,r=this.unitRigs.get(e);if(r)return r.textureKey!==a&&(this.setAnimatedImgSource(r.imgEl,t,n),r.imgEl.classList.toggle("pixel-mode",s==="gba"),r.textureKey=a),r;const o=new ke,c=new Z(new si(1.18,1.18),new st({map:this.softShadowTex,transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.27,o.add(c);const l=new Z(new Oa(.45,.56,28),new st({color:4906624,transparent:!0,opacity:.82,side:sn,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.28,o.add(l);const h=new Z(new It(.5,.56,1.25,18,1,!0),new st({color:16436245,transparent:!0,opacity:0,side:sn,blending:gt,depthWrite:!1}));h.position.y=.88,o.add(h);const d=new Z(new en(.54,.075,6,18),new mt({color:1483594,emissive:4906624,emissiveIntensity:.8,transparent:!0,opacity:0}));d.rotation.x=Math.PI/2,d.position.y=.42,o.add(d);const p=document.createElement("img");p.className=`arena-unit-img ${s==="gba"?"pixel-mode":""}`,p.alt="",p.draggable=!1,this.setAnimatedImgSource(p,t,n),this.animUnitsLayer.appendChild(p),this.scene.add(o);const f={group:o,shadow:c,ring:l,aura:h,rootSnare:d,imgEl:p,textureKey:a};return this.unitRigs.set(e,f),f}positionAnimatedUnit(e,t,n,s){const a=new I(t.x,t.y+n,t.z),r=this.worldToScreen(t),o=this.worldToScreen(a),c=Math.max(20,Math.min(188,r.y-o.y)),l=(s.facing>0?-1:1)*(s.scaleX??1),h=s.scaleY??1,d=s.tiltDeg??0;return e.imgEl.style.height=`${Math.round(c)}px`,e.imgEl.style.maxWidth="none",e.imgEl.style.transform=`translate3d(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px, 0) translate(-50%, -92%) scale(${l.toFixed(3)}, ${h.toFixed(3)}) rotate(${d.toFixed(1)}deg)`,e.imgEl.style.zIndex=`${Math.round((t.z+20)*100)}`,e.imgEl.style.opacity=`${s.opacity??1}`,e.imgEl.style.filter=s.filter??"drop-shadow(0 4px 6px rgba(0,0,0,0.55))",a}worldToScreen(e){const t=e.clone().project(this.camera),n=this.overlayCanvas.clientWidth,s=this.overlayCanvas.clientHeight;return{x:(t.x*.5+.5)*n,y:(-t.y*.5+.5)*s}}updateWeather3D(e){const t=this.engine.weather;if(!t||!this.dustPoints)return;if(this.activeWeatherId!==t.id){this.activeWeatherId=t.id,this.scene.background=new Oe(t.skyHex),this.scene.fog instanceof Pa&&this.scene.fog.color.setHex(t.fogHex),this.sunLight.color.setHex(t.sunHex);const r=this.dustPoints.material;r.color.setHex(t.particleHex),r.size=t.particleMode==="rain"?.13:t.particleMode==="mist"?.24:.16}const n=this.dustPoints.geometry.getAttribute("position"),s=n.array,a=t.particleMode;for(let r=0;r<s.length;r+=3){let o=s[r],c=s[r+1],l=s[r+2];a==="rain"?(c-=e*11.5,o+=e*1.6,c<.2&&(c=9,o=(Math.random()-.5)*26)):a==="wind"?(o+=e*8.5,c+=Math.sin(this.animTime*3+r)*e*.8,o>13&&(o=-13)):a==="sand"?(o+=e*6.5,l+=e*2.2,c-=e*.9,(o>13||c<.3)&&(o=-13,c=1+Math.random()*6.5)):a==="sun"?(c+=e*.95,o+=Math.sin(this.animTime+r)*e*.35,c>8.5&&(c=.5)):a==="snow"?(c-=e*1.9,o+=Math.sin(this.animTime*1.5+r)*e*.8,c<.3&&(c=9)):(o+=Math.cos(this.animTime*.8+r)*e*.55,l+=Math.sin(this.animTime*.8+r)*e*.55),s[r]=o,s[r+1]=c,s[r+2]=l}n.needsUpdate=!0}updateTilesVisuals(){var p,f,x,_,m;const e=((f=(p=this.callbacks).getScoutedView)==null?void 0:f.call(p))??null,t=e?e.synergies:this.engine.activeSynergies,n=t.some(u=>u.activeTierIndex>=0&&(u.type==="Lutador"||u.type==="Pedra")),s=t.some(u=>u.activeTierIndex>=0&&u.type==="Psíquico"),a=!e&&!!this.callbacks.getTargetingLabel(),r=e?null:this.callbacks.getHeldUid(),o=!!r,c=this.callbacks.getSelectedUid();let l=null,h=0;if(e&&c){const u=e.units.find(v=>v.uid===c);u&&(l={row:u.row,col:u.col},h=((x=at[u.speciesId])==null?void 0:x.baseStats.range)??1)}else if(!e&&this.engine.phase==="prep"){if(r&&this.hoverHex&&this.hoverHex.row>=nn){const u=this.engine.units.find(v=>v.uid===r);u&&(l=this.hoverHex,h=((_=at[u.speciesId])==null?void 0:_.baseStats.range)??1)}else if(c){const u=this.engine.boardUnits.find(v=>v.uid===c);u&&(l={row:u.row,col:u.col},h=((m=at[u.speciesId])==null?void 0:m.baseStats.range)??1)}}const d=new Map;if(e)for(const u of e.units)u.stars>=2&&d.set(`${u.row},${u.col}`,u.stars);else if((this.engine.phase==="combat"||this.engine.phase==="round_end")&&this.engine.combat)for(const u of this.engine.combat.units){if(!u.alive||u.stars<2)continue;const v=`${u.row},${u.col}`,M=d.get(v)??0;u.stars>M&&d.set(v,u.stars)}else{for(const u of this.engine.boardUnits)u.stars<2||this.draggingUid===u.uid&&this.didDrag||d.set(`${u.row},${u.col}`,u.stars);if(this.engine.nextRoundIsPve){const u=va(this.engine.stage,this.engine.subRound);for(const v of u.units)v.stars>=2&&d.set(`${v.row},${v.col}`,v.stars)}}for(const u of this.hexTiles){const v=u.row>=nn,M=this.hoverHex!==null&&this.hoverHex.row===u.row&&this.hoverHex.col===u.col,y=u.row===4||u.row===5,E=u.row===6||u.row===7,T=l!==null&&an(l,{row:u.row,col:u.col})<=h&&!(l.row===u.row&&l.col===u.col),g=d.get(`${u.row},${u.col}`),S=u.mesh.material,L=u.rim.material;let R=u.baseY,A=u.baseColor,C=v?4906624:10980346,O=v?o&&this.engine.phase==="prep"?.56:.36:.26,D=0,G=0,W=.16,B=.56;v&&n&&y?(C=16096779,O=.78,A=3502675):v&&s&&E&&(C=15485081,O=.78,A=3103328),T&&(C=3718648,O=Math.max(O,.82),A=v?2779500:3031910),g===3?(A=15381256,D=9584654,G=.44,W=.52,B=.28,C=16707722,O=.98):g===2&&(A=12109785,D=4674921,G=.36,W=.48,B=.3,C=15857145,O=.95),M&&v&&this.engine.phase==="prep"&&(R=u.baseY+(o?.14:.1),g||(A=o?4170608:3772773),C=a||o?16436245:8843180,O=.98),u.mesh.position.y+=(R-u.mesh.position.y)*.25,u.rim.position.y=u.mesh.position.y,S.color.setHex(A),S.emissive.setHex(D),S.emissiveIntensity=G,S.metalness=W,S.roughness=B,L.color.setHex(C),L.opacity=O}}render(e){var o,c;if(this.animTime+=e,this.updateWeather3D(e),this.waterMesh){const l=this.waterMesh.material;l.emissiveIntensity=.42+Math.sin(this.animTime*1.4)*.12}this.pillarOrbs.forEach((l,h)=>{l.rotation.y+=e*1.05,l.position.y=2.55+Math.sin(this.animTime*2.2+h*1.4)*.18}),this.updateTilesVisuals();const t=this.overlayCtx;t.clearRect(0,0,this.overlayCanvas.clientWidth,this.overlayCanvas.clientHeight);const n=new Set,s=this.callbacks.getSelectedUid(),a=((c=(o=this.callbacks).getScoutedView)==null?void 0:c.call(o))??null;a?(this.barVisuals.clear(),this.syncScoutedScene(a,s,n),this.vfx.clear()):(this.engine.phase==="combat"||this.engine.phase==="round_end")&&this.engine.combat?(this.vfx.consumeEvents(this.engine.combat.vfxQueue,(l,h)=>this.gridFloatToWorld(l,h)),this.vfx.update(e),this.syncCombatScene(this.engine.combat,n,e)):(this.barVisuals.clear(),this.syncPrepScene(s,n),this.vfx.clear()),this.camera.position.copy(this.baseCamPos).add(this.vfx.shakeOffset),this.camera.lookAt(this.baseCamTarget);for(const[l,h]of this.unitRigs)n.has(l)||(this.scene.remove(h.group),h.imgEl.remove(),this.unitRigs.delete(l));const r=this.callbacks.getTargetingLabel();if(r){const l=this.overlayCanvas.clientWidth;t.save(),t.fillStyle="rgba(15, 23, 42, 0.92)",t.strokeStyle="#facc15",t.lineWidth=2;const h=440,d=30,p=(l-h)/2,f=64;t.beginPath(),t.roundRect(p,f,h,d,8),t.fill(),t.stroke(),t.fillStyle="#fde047",t.font='bold 12px "Chakra Petch", sans-serif',t.textAlign="center",t.fillText(r,l/2,f+19),t.restore()}this.renderer.render(this.scene,this.camera)}getUnitWorldHeight(e,t){return(t===3?1.14:t===2?1.07:1)*ug(e)}syncPrepScene(e,t){if(this.engine.nextRoundIsPve){const s=va(this.engine.stage,this.engine.subRound);for(const a of s.units){const r=`ghost_${a.uid}`;t.add(r);const o=Ct(a.speciesId,a.stars),c=this.getOrCreateUnitRig(r,o.dexId,!!o.shiny),l=this.gridToWorld(a.row,a.col),h=this.getUnitWorldHeight(o.dexId,a.stars);c.group.position.set(l.x,0,l.z),c.ring.material.color.setHex(16281969),c.ring.material.opacity=.45,c.aura.material.opacity=0,c.rootSnare.material.opacity=0;const d=this.positionAnimatedUnit(c,new I(l.x,.28,l.z),h,{facing:-1,scaleX:1-Math.sin(this.animTime*2+l.x)*.015,scaleY:1+Math.sin(this.animTime*2+l.x)*.025,opacity:.7,filter:"drop-shadow(0 3px 5px rgba(0,0,0,0.5))"});c.shadow.scale.setScalar(1),this.drawPrepUnitOverlay(a,d.clone().add(new I(0,.22,0)),!0)}}const n=this.callbacks.getHeldUid();for(const s of this.engine.boardUnits){t.add(s.uid);const a=Ct(s.speciesId,s.stars),r=!!(s.isShiny||a.shiny),o=this.getOrCreateUnitRig(s.uid,a.dexId,r),c=this.draggingUid===s.uid&&this.didDrag,l=n===s.uid,h=!!n&&n!==s.uid&&this.hoverHex!==null&&this.hoverHex.row===s.row&&this.hoverHex.col===s.col,d=c?this.dragWorldPos.clone():this.gridToWorld(s.row,s.col),p=this.getUnitWorldHeight(a.dexId,s.stars),f=c?.36:h?.16:0;o.group.position.set(d.x,0,d.z),o.shadow.scale.setScalar(Math.max(.55,1-f*.55));const x=s.uid===e,_=o.ring.material;_.color.setHex(h?16436245:x?16638023:s.stars===3?16436245:4906624),_.opacity=h||x?.96:l?.35:.76;const m=o.aura.material;r?(m.opacity=.28+Math.sin(this.animTime*5.2)*.1,m.color.setHex(6809849)):(m.opacity=s.stars===3?.24+Math.sin(this.animTime*4)*.08:0,m.color.setHex(16436245)),o.rootSnare.material.opacity=0;const u=s.row*1.7+s.col*2.3,v=Math.sin(this.animTime*2.1+u),M=c?1.04:1+v*.026,y=c?.96:1-v*.016,E=this.positionAnimatedUnit(o,new I(d.x,.28+f,d.z),p,{facing:s.col<3?1:-1,tiltDeg:c?Math.sin(this.animTime*9)*5:0,scaleX:y,scaleY:M,opacity:l?.32:1,filter:h?"brightness(1.25) drop-shadow(0 0 10px #facc15)":r?"drop-shadow(0 0 9px rgba(103, 232, 249, 0.85)) drop-shadow(0 0 5px rgba(250, 204, 21, 0.8))":s.stars===3?"drop-shadow(0 0 8px rgba(250, 204, 21, 0.75))":"drop-shadow(0 4px 6px rgba(0,0,0,0.58))"});this.drawPrepUnitOverlay(s,E.clone().add(new I(0,.24,0)),!1,h)}}syncScoutedScene(e,t,n){for(const s of e.units){const a=`scout_${e.trainerId}_${s.uid}`;n.add(a);const r=Ct(s.speciesId,s.stars),o=this.getOrCreateUnitRig(a,r.dexId,!!r.shiny),c=this.gridToWorld(s.row,s.col),l=this.getUnitWorldHeight(r.dexId,s.stars);o.group.position.set(c.x,0,c.z),o.shadow.scale.setScalar(1);const h=s.uid===t,d=o.ring.material;d.color.setHex(h?3718648:s.stars===3?16436245:16281969),d.opacity=h?.98:.85;const p=o.aura.material;p.opacity=s.stars===3?.24+Math.sin(this.animTime*4)*.08:0,p.color.setHex(16436245),o.rootSnare.material.opacity=0;const f=s.row*1.7+s.col*2.3,x=Math.sin(this.animTime*2.1+f),_=this.positionAnimatedUnit(o,new I(c.x,.28,c.z),l,{facing:s.col<3?1:-1,scaleX:1-x*.016,scaleY:1+x*.026,opacity:1,filter:h?"brightness(1.2) drop-shadow(0 0 10px #38bdf8)":s.stars===3?"drop-shadow(0 0 8px rgba(250, 204, 21, 0.75))":"drop-shadow(0 4px 6px rgba(0,0,0,0.58))"});this.drawPrepUnitOverlay(s,_.clone().add(new I(0,.24,0)),!1,!1,e.synergies,!0)}}drawPrepUnitOverlay(e,t,n,s=!1,a,r=!1){var d,p;const o=this.overlayCtx,c=this.worldToScreen(t),l=Ct(e.speciesId,e.stars);if(o.save(),o.textAlign="center",n){o.font='bold 11px "Chakra Petch", sans-serif',o.fillStyle="#fb923c",o.strokeStyle="rgba(10, 18, 16, 0.95)",o.lineWidth=3,o.strokeText("★".repeat(e.stars),c.x,c.y),o.fillText("★".repeat(e.stars),c.x,c.y),o.font='bold 10.5px "Chakra Petch", sans-serif',o.fillStyle="#fca5a5",o.strokeText(l.name,c.x,c.y+13),o.fillText(l.name,c.x,c.y+13),o.restore();return}const h=Lr(e,r?"enemy":"player",a??this.engine.activeSynergies);if(Cr(h,this.engine.weather),!r)for(const f of this.engine.ownedBadges)(p=(d=Na[f])==null?void 0:d.applyToPlayerUnit)==null||p.call(d,h);if(this.drawUnitStatusBars({screenX:c.x,barY:c.y-8,isAlly:!r,hp:h.maxHp,trailHp:h.maxHp,maxHp:h.maxHp,shield:h.shield,mana:h.mana,maxMana:h.maxMana,stars:e.stars,shiny:!!(e.isShiny||l.shiny),alpha:1}),s){const f=c.y-8;o.fillStyle="rgba(15, 23, 42, 0.92)",o.strokeStyle="#facc15",o.lineWidth=1.8,o.beginPath(),o.roundRect(c.x-38,f-34,76,18,9),o.fill(),o.stroke(),o.fillStyle="#fde047",o.font='bold 10px "Chakra Petch", sans-serif',o.fillText("⇄ TROCAR",c.x,f-21.5)}o.restore()}drawUnitStatusBars(e){const t=this.overlayCtx,n=68,s=10,a=5,r=2,o=s+r+a,c=Math.round(e.screenX-n/2),l=Math.round(e.barY);t.save(),t.globalAlpha=Math.max(0,Math.min(1,e.alpha)),t.fillStyle="rgba(8, 15, 20, 0.94)",t.strokeStyle=e.shield>=5?"rgba(186, 230, 253, 0.92)":e.stars===3?"rgba(250, 204, 21, 0.85)":"rgba(148, 163, 184, 0.45)",t.lineWidth=1.4,t.beginPath(),t.roundRect(c-2,l-2,n+4,o+4,4),t.fill(),t.stroke(),t.fillStyle="rgba(20, 30, 36, 0.95)",t.fillRect(c,l,n,s);const h=Math.max(1,e.maxHp),d=Math.max(0,e.hp),p=Math.max(d,e.trailHp),f=Math.max(0,e.shield),x=Math.max(h,p+f),_=Math.min(n,d/x*n),m=Math.min(n,p/x*n),u=Math.min(n-_,f/x*n);if(m>_+.5){const g=t.createLinearGradient(c,l,c,l+s);g.addColorStop(0,"#fef9c3"),g.addColorStop(.55,"#facc15"),g.addColorStop(1,"#f97316"),t.fillStyle=g,t.fillRect(c+_,l,m-_,s)}if(_>.5){const g=t.createLinearGradient(c,l,c,l+s);e.isAlly?(g.addColorStop(0,"#86efac"),g.addColorStop(.32,"#22c55e"),g.addColorStop(1,"#15803d")):(g.addColorStop(0,"#fca5a5"),g.addColorStop(.32,"#ef4444"),g.addColorStop(1,"#991b1b")),t.fillStyle=g,t.fillRect(c,l,_,s)}if(u>.5){const g=c+_,S=t.createLinearGradient(g,l,g,l+s);S.addColorStop(0,"#ffffff"),S.addColorStop(.45,"#e0f2fe"),S.addColorStop(1,"#38bdf8"),t.fillStyle=S,t.fillRect(g,l,u,s),t.fillStyle="rgba(255, 255, 255, 0.55)",t.fillRect(g,l,u,2),_>1&&(t.fillStyle="rgba(15, 23, 42, 0.9)",t.fillRect(g-.8,l,1.6,s))}const v=x>1400?250:x>750?200:100;for(let g=v;g<x;g+=v){const S=c+g/x*n,L=g%500===0;t.fillStyle=L?"rgba(15, 23, 42, 0.82)":"rgba(15, 23, 42, 0.48)",t.fillRect(S,l,L?1.5:1,L?s:s*.65)}const M=l+s+r;t.fillStyle="rgba(12, 24, 38, 0.95)",t.fillRect(c,M,n,a);const y=Math.max(0,Math.min(1,e.mana/Math.max(1,e.maxMana))),E=n*y;if(E>.5){const g=t.createLinearGradient(c,M,c+n,M);y>=.85?(g.addColorStop(0,"#38bdf8"),g.addColorStop(.7,"#67e8f9"),g.addColorStop(1,"#fef08a")):(g.addColorStop(0,"#0284c7"),g.addColorStop(1,"#38bdf8")),t.fillStyle=g,t.fillRect(c,M,E,a)}if(f>=5){const g=`${Math.round(f)}`,S=Math.max(24,14+g.length*5),L=c-S-4,R=l-1;t.fillStyle="rgba(14, 34, 48, 0.94)",t.strokeStyle="#7dd3fc",t.lineWidth=1.2,t.beginPath(),t.roundRect(L,R,S,13,6),t.fill(),t.stroke(),t.fillStyle="#e0f2fe",t.font='bold 8.5px "Chakra Petch", sans-serif',t.textAlign="center",t.fillText(`🛡${g}`,L+S/2,R+9.5)}const T=`${"★".repeat(e.stars)}${e.shiny?" ✨":""}`;if(t.font='bold 10.5px "Chakra Petch", sans-serif',t.textAlign="center",t.fillStyle=e.stars===3?"#facc15":e.stars===2?"#e2e8f0":"#fb923c",t.strokeStyle="rgba(10, 18, 16, 0.95)",t.lineWidth=3,t.strokeText(T,e.screenX,l-5),t.fillText(T,e.screenX,l-5),(e.stunTimer??0)>0?(t.font="13px sans-serif",t.fillText("💫",e.screenX,l-17)):(e.rootTimer??0)>0&&(t.font="12px sans-serif",t.fillText("🌿",e.screenX,l-17)),(e.poisonStacks??0)>0&&(t.fillStyle="rgba(28, 12, 48, 0.94)",t.strokeStyle="#c084fc",t.lineWidth=1.2,t.beginPath(),t.roundRect(c+n+4,l-1,24,13,6),t.fill(),t.stroke(),t.fillStyle="#e9d5ff",t.font='bold 9px "Chakra Petch", sans-serif',t.textAlign="center",t.fillText(`☠${e.poisonStacks}`,c+n+16,l+8.5)),(e.burnTimer??0)>0){const g=f>=5?c+n+((e.poisonStacks??0)>0?33:9):c-7;t.fillStyle="#f97316",t.beginPath(),t.arc(g,l+5,4,0,Math.PI*2),t.fill()}t.restore()}syncCombatScene(e,t,n){var a;const s=this.overlayCtx;for(const r of e.units){let o=this.barVisuals.get(r.uid);if(o||(o={displayHp:r.hp,trailHp:r.hp,trailHold:0,displayShield:r.shield,displayMana:r.mana,faintTimer:.58},this.barVisuals.set(r.uid,o)),!r.alive){if(o.faintTimer<=0)continue;o.faintTimer=Math.max(0,o.faintTimer-n);const A=Math.max(r.maxHp*2.1,o.displayHp*6.5);o.displayHp=Math.max(0,o.displayHp-A*n);const C=Math.max(r.maxHp*1.35,o.trailHp*3.8);o.trailHp=Math.max(o.displayHp,o.trailHp-C*n),o.displayShield=Math.max(0,o.displayShield-Math.max(200,o.displayShield*8)*n),t.add(r.uid);const O=this.getOrCreateUnitRig(r.uid,r.dexId,r.shiny),D=this.gridFloatToWorld(r.y,r.x),G=this.getUnitWorldHeight(r.dexId,r.stars),W=o.faintTimer/.58;O.group.position.set(D.x,0,D.z),O.shadow.scale.setScalar(Math.max(.25,W)),O.ring.material.opacity=W*.55,O.aura.material.opacity=0,O.rootSnare.material.opacity=0;const B=(1-W)*-.26,J=this.positionAnimatedUnit(O,new I(D.x,.28+B,D.z),G,{facing:r.facing,tiltDeg:(1-W)*-22,scaleX:1+(1-W)*.08,scaleY:Math.max(.35,.35+W*.65),opacity:Math.max(0,W),filter:W>.68?"brightness(1.85) saturate(1.4) drop-shadow(0 0 10px #f87171)":"brightness(0.85) grayscale(0.45) drop-shadow(0 2px 4px rgba(0,0,0,0.4))"});this.drawUnitStatusBars({screenX:this.worldToScreen(J.clone().add(new I(0,.26,0))).x,barY:this.worldToScreen(J.clone().add(new I(0,.26,0))).y-12,isAlly:r.team==="player",hp:o.displayHp,trailHp:o.trailHp,maxHp:r.maxHp,shield:o.displayShield,mana:o.displayMana,maxMana:r.maxMana,stars:r.stars,shiny:r.shiny,alpha:Math.min(1,W*1.45)});continue}if(o.faintTimer=.58,r.hp<o.displayHp){const A=o.displayHp-r.hp;A>r.maxHp*.04&&(o.trailHold=Math.max(o.trailHold,.14));const C=Math.max(r.maxHp*1.9,A*7.5)*n;o.displayHp=Math.max(r.hp,o.displayHp-C)}else r.hp>o.displayHp&&(o.displayHp=Math.min(r.hp,o.displayHp+Math.max(r.maxHp*1.8,(r.hp-o.displayHp)*9)*n),o.trailHp=Math.max(o.trailHp,o.displayHp));if(o.trailHold>0)o.trailHold=Math.max(0,o.trailHold-n);else if(o.trailHp>o.displayHp){const A=o.trailHp-o.displayHp,C=Math.max(r.maxHp*1.05,A*4.5)*n;o.trailHp=Math.max(o.displayHp,o.trailHp-C)}else o.trailHp=o.displayHp;o.displayShield+=(r.shield-o.displayShield)*Math.min(1,n*11),Math.abs(r.shield-o.displayShield)<.8&&(o.displayShield=r.shield),o.displayMana+=(r.mana-o.displayMana)*Math.min(1,n*12),t.add(r.uid);const c=this.getOrCreateUnitRig(r.uid,r.dexId,r.shiny),l=this.gridFloatToWorld(r.y,r.x),h=l.clone(),d=this.getUnitWorldHeight(r.dexId,r.stars),p=((a=at[r.speciesId])==null?void 0:a.skill.color)??"#facc15";let f=0,x=1,_=1,m=0,u=!1;const M=this.gridFloatToWorld(r.lungeTargetY,r.lungeTargetX).sub(l),y=M.length()>.05;y&&M.normalize();const E=r.animDuration>0?Math.max(0,Math.min(1,1-r.animTimer/r.animDuration)):1;if(r.animState==="cast"&&r.animTimer>0)if(u=!0,E<.42){const A=E/.42,C=Math.sin(A*(Math.PI/2));m=C*.56,x=1+C*.2,_=1+C*.22,f=-8*C}else if(E<.74){const A=(E-.42)/.32,C=Math.sin(A*Math.PI);if(m=.56*(1-A*.35),y){const O=r.attackKind==="melee"?.36*C:-.22*C;h.addScaledVector(M,O)}f=(r.attackKind==="melee"?20:-16)*C,x=1.16+C*.08,_=1.14-C*.08}else{const A=(E-.74)/.26;m=.36*(1-A);const C=Math.sin(A*Math.PI);x=1+C*.12,_=1-C*.1}else if(r.animState==="attack"&&r.animTimer>0)if(r.attackKind==="melee")if(E<.24){const A=E/.24;y&&h.addScaledVector(M,-.24*A),f=-16*A,x=1+.13*A,_=1-.13*A}else if(E<.6){const A=(E-.24)/.36,C=Math.sin(A*Math.PI);y&&h.addScaledVector(M,-.24*(1-A)+.72*C),m=C*.2,f=24*C,x=1+.18*C,_=1-.09*C,u=C>.35}else{const A=(E-.6)/.4,C=1-A;y&&h.addScaledVector(M,.18*C),f=6*C,x=1+.05*Math.sin(A*Math.PI),_=1-.05*Math.sin(A*Math.PI)}else if(E<.28){const A=E/.28;y&&h.addScaledVector(M,.12*A),f=12*A,x=1+.08*A,_=1+.08*A,u=!0}else if(E<.66){const A=(E-.28)/.38,C=Math.sin(A*Math.PI);y&&h.addScaledVector(M,-.28*C),m=C*.11,f=-15*C,x=1-.1*C,_=1+.14*C,u=A<.45}else f=-4*(1-(E-.66)/.34);else if(r.animState==="walk"){const A=Math.sin(r.walkCycle*11.5),C=Math.abs(A);m=C*.27,f=A*13,_=.91+C*.16,x=1.07-C*.1}else{const A=Math.sin(this.animTime*5.2+l.x*1.9+l.z);m=Math.max(0,A)*.035,_=1+A*.035,x=1-A*.024}r.hitFlash>0&&(h.x+=(Math.random()-.5)*.14,x=1.18,_=.84,f=-11),c.group.position.set(h.x,0,h.z),c.shadow.scale.setScalar(Math.max(.42,1-m*.65));const T=c.ring.material;T.color.setHex(r.animState==="cast"&&r.animTimer>0?new Oe(p).getHex():r.frontlineGuardTimer>0?16096779:r.team==="player"?4906624:16281969),T.opacity=r.animState==="cast"&&r.animTimer>0?1:.88;const g=c.aura.material;r.castFlash>0?(g.color.set(p),g.opacity=Math.min(.95,r.castFlash*1.35)):r.stars===3?(g.color.setHex(16436245),g.opacity=.22):g.opacity=0;const S=c.rootSnare.material;if(r.rootTimer>0){S.opacity=.92,c.rootSnare.rotation.z=this.animTime*1.4;const A=1+Math.sin(this.animTime*7)*.08;c.rootSnare.scale.set(A,A,1)}else S.opacity=0;let L="drop-shadow(0 4px 6px rgba(0,0,0,0.58))";r.hitFlash>0?L="brightness(2.0) saturate(1.4) drop-shadow(0 0 8px #f87171)":r.castFlash>0?L=`brightness(1.42) drop-shadow(0 0 14px ${p})`:u?L=`brightness(1.22) drop-shadow(0 0 9px ${p})`:r.poisonStacks>0?L="drop-shadow(0 0 6px rgba(192, 132, 252, 0.72)) drop-shadow(0 4px 6px rgba(0,0,0,0.55))":r.stars===3&&(L="drop-shadow(0 0 8px rgba(250, 204, 21, 0.72))");const R=this.positionAnimatedUnit(c,new I(h.x,.28+m,h.z),d,{facing:r.facing,tiltDeg:f,scaleX:x,scaleY:_,opacity:1,filter:L});this.drawCombatUnitOverlay(r,R.clone().add(new I(0,.26,0)),o)}for(const r of e.floatingTexts){const o=this.gridFloatToWorld(r.y,r.x);o.y=1.9+(1-r.life)*.9;const c=this.worldToScreen(o);s.save(),s.globalAlpha=Math.min(1,r.life*1.4),s.font=r.big?'bold 14px "Chakra Petch", sans-serif':'bold 12px "Chakra Petch", sans-serif',s.textAlign="center",s.lineWidth=3,s.strokeStyle="rgba(15, 23, 42, 0.92)",s.strokeText(r.text,c.x,c.y),s.fillStyle=r.color,s.fillText(r.text,c.x,c.y),s.restore()}}drawCombatUnitOverlay(e,t,n){const s=this.worldToScreen(t);this.drawUnitStatusBars({screenX:s.x,barY:s.y-12,isAlly:e.team==="player",hp:n.displayHp,trailHp:n.trailHp,maxHp:e.maxHp,shield:n.displayShield,mana:n.displayMana,maxMana:e.maxMana,stars:e.stars,shiny:e.shiny,alpha:1,stunTimer:e.stunTimer,rootTimer:e.rootTimer,poisonStacks:e.poisonStacks,burnTimer:e.burnTimer})}dispose(){var e;(e=this.unsubStyle)==null||e.call(this);for(const[,t]of this.unitRigs)t.imgEl.remove();this.unitRigs.clear(),this.animUnitsLayer.remove(),this.vfx.clear(),this.softShadowTex.dispose(),this.renderer.dispose()}}class Mg{constructor(e){k(this,"mode","all");k(this,"seenKeys",new Set);k(this,"evoRoot");k(this,"ultRoot");k(this,"evoTimer",null);k(this,"ultTimer",null);k(this,"evoQueue",[]);k(this,"evoPlaying",!1);k(this,"lastUltAt",0);this.evoRoot=document.createElement("div"),this.evoRoot.className="cutin-evo-layer",this.ultRoot=document.createElement("div"),this.ultRoot.className="cutin-ult-layer",e.appendChild(this.evoRoot),e.appendChild(this.ultRoot)}resetMatchSeen(){this.seenKeys.clear()}shouldPlay(e){return this.mode==="off"?!1:this.mode==="highlights"?e.kind==="evolution"?!0:e.stars>=3||e.subtitle.includes("Lendário")||e.subtitle.includes("Mítico"):this.mode==="first_only"?this.seenKeys.has(e.videoKey)?!1:(this.seenKeys.add(e.videoKey),!0):!0}trigger(e){if(!this.shouldPlay(e))return;if(e.kind==="evolution"){this.evoQueue.push(e),this.evoPlaying||this.playNextEvolution();return}const t=performance.now();t-this.lastUltAt<1850||(this.lastUltAt=t,this.playUltimateBanner(e))}async playNextEvolution(){const e=this.evoQueue.shift();if(!e){this.evoPlaying=!1;return}this.evoPlaying=!0;const t=await rl(e.videoKey);this.evoRoot.innerHTML="";const n=document.createElement("div");n.className="evo-cutscene-card",n.style.setProperty("--accent",e.accentColor);const s=()=>{this.evoTimer&&(window.clearTimeout(this.evoTimer),this.evoTimer=null),this.evoRoot.innerHTML="",this.evoRoot.classList.remove("active"),this.playNextEvolution()};if(n.addEventListener("click",s),t){n.innerHTML=`
        <div class="evo-badge">${e.title}</div>
        <div class="evo-video-frame">
          <video class="evo-video" src="${t}" autoplay playsinline muted></video>
        </div>
        <div class="evo-caption">
          <span class="evo-sub">${e.subtitle}</span>
          <span class="evo-skip">Clique para pular</span>
        </div>
      `;const a=n.querySelector("video");a&&(a.onended=()=>s()),this.evoTimer=window.setTimeout(s,4500)}else{const a=lt(e.fromDexId??e.dexId,!1),r=lt(e.dexId,!!e.shiny);n.innerHTML=`
        <div class="evo-speedlines"></div>
        <div class="evo-badge">${e.title}</div>
        <div class="evo-stage-box">
          <img class="evo-sprite evo-sprite-old" src="${a}" alt="${e.fromName??""}" />
          <div class="evo-flash-ring"></div>
          <img class="evo-sprite evo-sprite-new" src="${r}" alt="${e.pokemonName}" />
        </div>
        <div class="evo-caption">
          <span class="evo-sub">${e.subtitle}</span>
          <span class="evo-hint">Dica: adicione <code>${e.videoKey}.mp4</code> em Clipes para ver a cena do anime!</span>
        </div>
      `,this.evoTimer=window.setTimeout(s,2700)}this.evoRoot.appendChild(n),this.evoRoot.classList.add("active")}async playUltimateBanner(e){const t=await rl(e.videoKey);this.ultTimer&&(window.clearTimeout(this.ultTimer),this.ultTimer=null),this.ultRoot.innerHTML="";const n=document.createElement("div");if(n.className="ult-cutin-banner",n.style.setProperty("--accent",e.accentColor),t)n.innerHTML=`
        <div class="ult-video-wrap">
          <video class="ult-video" src="${t}" autoplay playsinline muted></video>
        </div>
        <div class="ult-text-block">
          <div class="ult-move-name">${e.title}!</div>
          <div class="ult-poke-sub">${e.subtitle}</div>
        </div>
      `;else{const s=lt(e.dexId,!!e.shiny);n.innerHTML=`
        <div class="ult-speedlines"></div>
        <div class="ult-portrait-wrap">
          <img class="ult-portrait" src="${s}" alt="${e.pokemonName}" />
        </div>
        <div class="ult-text-block">
          <div class="ult-move-name">${e.title}!</div>
          <div class="ult-poke-sub">${e.subtitle}</div>
        </div>
      `}this.ultRoot.appendChild(n),this.ultTimer=window.setTimeout(()=>{this.ultRoot.innerHTML=""},2e3)}}function bg(){const i=new Uint8Array([158,158,174,255,226,226,232,255,255,255,255,255]),e=new Zc(i,3,1,bn);return e.minFilter=Ut,e.magFilter=Ut,e.generateMipmaps=!1,e.needsUpdate=!0,e}function aa(i,e,t,n,s){const a=document.createElement("canvas");a.width=512,a.height=256;const r=a.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,256);const o=r.createLinearGradient(0,178,0,256);o.addColorStop(0,"rgba(130, 58, 40, 0)"),o.addColorStop(1,"rgba(130, 58, 40, 0.14)"),r.fillStyle=o,r.fillRect(0,178,512,78);const c=256,l=134,h=31,d=n==="female",p=(m,u,v)=>{const M=r.createRadialGradient(m,u,1,m,u,16);M.addColorStop(0,`rgba(244, 114, 182, ${v})`),M.addColorStop(1,"rgba(244, 114, 182, 0)"),r.fillStyle=M,r.beginPath(),r.ellipse(m,u,16,9,0,0,Math.PI*2),r.fill()},f=s==="happy"?d?.38:.24:d?.22:.11;p(c-46,l+21,f),p(c+46,l+21,f);const x=(m,u,v)=>{const M=d?12.6:12.2,y=d?19.2:16.4;r.fillStyle="#ffffff",r.beginPath(),r.ellipse(m,u,M,y,0,0,Math.PI*2),r.fill();const E=r.createLinearGradient(m,u-15,m,u+15);E.addColorStop(0,"#0b1120"),E.addColorStop(.52,"#1e293b"),E.addColorStop(.86,t),E.addColorStop(1,"#93c5fd"),r.fillStyle=E,r.beginPath(),r.ellipse(m,u+1,d?8.6:8.2,d?14.8:12.8,0,0,Math.PI*2),r.fill(),r.fillStyle="#070b14",r.beginPath(),r.ellipse(m,u+.8,4.1,d?7.2:6.4,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.ellipse(m-3.2,u-5.6,3.4,4.4,-.15,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(m+3.2,u+5.8,1.8,0,Math.PI*2),r.fill(),r.strokeStyle="#0f172a",r.lineWidth=d?4.2:3.8,r.lineCap="round",r.beginPath(),r.arc(m,u+(d?4:3),d?14.6:13.8,Math.PI*1.13,Math.PI*1.87),r.stroke(),d&&(r.lineWidth=2.3,r.beginPath(),v?(r.moveTo(m-12.5,u-5),r.lineTo(m-16.8,u-9.5),r.moveTo(m-10,u-9.5),r.lineTo(m-13.2,u-13.5)):(r.moveTo(m+12.5,u-5),r.lineTo(m+16.8,u-9.5),r.moveTo(m+10,u-9.5),r.lineTo(m+13.2,u-13.5)),r.stroke())};if(s==="normal")x(c-h,l,!0),x(c+h,l,!1);else if(s==="blink"){r.strokeStyle="#0f172a",r.lineWidth=3.8,r.lineCap="round";for(const m of[-1,1])r.beginPath(),r.arc(c+m*h,l+3,11.5,Math.PI*.14,Math.PI*.86),r.stroke()}else if(s==="happy"){r.strokeStyle="#0f172a",r.lineWidth=4.4,r.lineCap="round";for(const m of[-1,1])r.beginPath(),r.arc(c+m*h,l+8,12.5,Math.PI*1.15,Math.PI*1.85),r.stroke()}else s==="hurt"&&(r.strokeStyle="#0f172a",r.lineWidth=4.2,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(c-h-10,l-8),r.lineTo(c-h+6,l),r.lineTo(c-h-10,l+8),r.moveTo(c+h+10,l-8),r.lineTo(c+h-6,l),r.lineTo(c+h+10,l+8),r.stroke());r.strokeStyle=e,r.lineWidth=d?3:4.2,r.lineCap="round",s==="hurt"?(r.beginPath(),r.moveTo(c-h-12,l-21),r.lineTo(c-h+10,l-26),r.moveTo(c+h+12,l-21),r.lineTo(c+h-10,l-26),r.stroke()):s==="happy"?(r.beginPath(),r.moveTo(c-h-12,l-25),r.quadraticCurveTo(c-h,l-31,c-h+11,l-24),r.moveTo(c+h-11,l-24),r.quadraticCurveTo(c+h,l-31,c+h+12,l-25),r.stroke()):(r.beginPath(),r.moveTo(c-h-13,l-25),r.lineTo(c-h+11,l-21),r.moveTo(c+h+13,l-25),r.lineTo(c+h-11,l-21),r.stroke()),r.strokeStyle="rgba(128, 60, 40, 0.42)",r.lineWidth=2,r.lineCap="round",r.beginPath(),r.moveTo(c-1,l+14),r.lineTo(c+1.5,l+19),r.stroke(),s==="happy"?(r.fillStyle="#fb7185",r.strokeStyle="#7c2d12",r.lineWidth=2.4,r.beginPath(),r.arc(c,l+29,10.5,.04*Math.PI,.96*Math.PI),r.closePath(),r.fill(),r.stroke(),r.fillStyle="#ffffff",r.fillRect(c-7.5,l+30,15,2.8)):s==="hurt"?(r.strokeStyle="#7c2d12",r.lineWidth=2.8,r.lineCap="round",r.beginPath(),r.moveTo(c-9,l+35),r.quadraticCurveTo(c-3,l+29,c,l+34),r.quadraticCurveTo(c+3,l+38,c+9,l+32),r.stroke()):(r.strokeStyle="#883a24",r.lineWidth=2.6,r.lineCap="round",r.beginPath(),r.moveTo(c-8,l+32),r.quadraticCurveTo(c+1,l+35,c+9,l+30.5),r.stroke());const _=new Ji(a);return _.colorSpace=Dt,_}function wg(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");e.fillStyle="#f8fafc",e.fillRect(0,0,256,256),e.strokeStyle="rgba(148, 163, 184, 0.55)",e.lineWidth=7,e.beginPath(),e.arc(128,118,34,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(74,118),e.lineTo(182,118),e.stroke(),e.beginPath(),e.arc(128,118,12,0,Math.PI*2),e.fillStyle="#f8fafc",e.fill(),e.stroke();const t=new Ji(i);return t.colorSpace=Dt,t}function xt(i,e=1.032,t=1448746){const n=new st({color:t,side:rn}),s=new Z(i.geometry,n);return s.scale.setScalar(e),i.add(s),s}class zo{constructor(e,t){k(this,"container");k(this,"renderer");k(this,"scene");k(this,"camera");k(this,"rootGroup",new ke);k(this,"bodyGroup",new ke);k(this,"headGroup",new ke);k(this,"rightArmGroup",new ke);k(this,"leftArmGroup",new ke);k(this,"scarfTailGroup",new ke);k(this,"ponytailSwayGroup",new ke);k(this,"maleTorsoGroup",new ke);k(this,"femaleTorsoGroup",new ke);k(this,"capGroup",new ke);k(this,"bandanaGroup",new ke);k(this,"visorGroup",new ke);k(this,"hairUpperCrownGroup",new ke);k(this,"spikyCrownTufts",new ke);k(this,"sweptCrownTufts",new ke);k(this,"spikyLowerGroup",new ke);k(this,"sweptLowerGroup",new ke);k(this,"longLowerGroup",new ke);k(this,"ponytailLowerGroup",new ke);k(this,"toonGradient");k(this,"bandanaTex");k(this,"skinMat");k(this,"hairMat");k(this,"outfitMat");k(this,"outfitAccentMat");k(this,"headMat");k(this,"hurtFlashLight");k(this,"headTextures");k(this,"activeExpr","normal");k(this,"blinkCooldown",2.8);k(this,"blinkRemaining",0);k(this,"appearance");k(this,"rafId",0);k(this,"lastTime",0);k(this,"animTime",0);k(this,"userYaw",-.18);k(this,"dragging",!1);k(this,"dragLastX",0);k(this,"reaction",null);k(this,"disposed",!1);k(this,"loop",e=>{if(this.disposed)return;const t=Math.min(.05,(e-this.lastTime)/1e3);this.lastTime=e,this.animTime+=t,this.blinkCooldown-=t,this.blinkCooldown<=0&&(this.blinkRemaining=.13,this.blinkCooldown=2.6+Math.random()*2.4),this.blinkRemaining>0&&(this.blinkRemaining-=t);const n=Math.sin(this.animTime*2.4);let s=0,a=0,r=0,o=0,c=0,l=0;if(this.hurtFlashLight.intensity=0,this.reaction)if(this.reaction.timer-=t,this.reaction.timer<=0)this.reaction=null,this.setExpression("normal");else{const h=1-this.reaction.timer/this.reaction.duration;if(this.reaction.kind==="victory")this.setExpression("happy"),s=Math.abs(Math.sin(h*Math.PI*2.5))*.26,c=.55*Math.sin(h*Math.PI*2),l=.35*Math.sin(h*Math.PI*3),o=Math.sin(h*Math.PI)*.4,r=Math.sin(h*Math.PI*4)*.06;else{this.setExpression("hurt");const d=Math.sin(Math.min(1,h*1.35)*Math.PI);a=-.32*d,r=Math.sin(h*Math.PI*7)*.15*(1-h),c=-.45*d,this.hurtFlashLight.intensity=6*(1-h)}}else this.setExpression(this.blinkRemaining>0?"blink":"normal");this.rootGroup.position.y=s+n*.012,this.rootGroup.rotation.y=this.userYaw+o+Math.sin(this.animTime*.75)*.1,this.bodyGroup.rotation.x=a,this.bodyGroup.rotation.z=r,this.headGroup.rotation.y=Math.sin(this.animTime*1)*.06+.12,this.headGroup.rotation.x=Math.sin(this.animTime*1.8)*.025,this.rightArmGroup.rotation.z=c+Math.sin(this.animTime*2.4)*.05,this.leftArmGroup.rotation.x=l+Math.sin(this.animTime*2.2)*.04,this.scarfTailGroup.rotation.x=Math.sin(this.animTime*4.2)*.12,this.ponytailSwayGroup.rotation.z=Math.sin(this.animTime*2.8)*.08,this.ponytailSwayGroup.rotation.x=Math.sin(this.animTime*2.4)*.06,this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(this.loop)});this.container=e,this.appearance={...t.appearance},this.scene=new qc,this.camera=new un(t.portraitFocus?28:32,t.width/t.height,.1,50),t.portraitFocus?(this.camera.position.set(.05,1.54,2.75),this.camera.lookAt(0,1.44,0)):(this.camera.position.set(.1,1.38,4.45),this.camera.lookAt(0,1.12,0)),this.renderer=new vd({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.width,t.height,!1),this.renderer.outputColorSpace=Dt,this.renderer.domElement.className="trainer-3d-canvas",this.container.appendChild(this.renderer.domElement);const n=new hu(14412542,.62);this.scene.add(n);const s=new Mo(16776693,1.45);s.position.set(3.2,5,3.6),this.scene.add(s);const a=new Mo(9684477,.42);a.position.set(-3,2.6,-2.8),this.scene.add(a),this.hurtFlashLight=new ps(15680580,0,5),this.hurtFlashLight.position.set(0,1.5,2),this.scene.add(this.hurtFlashLight),this.toonGradient=bg(),this.bandanaTex=wg(),this.skinMat=new mn({color:this.appearance.skinColor,gradientMap:this.toonGradient}),this.hairMat=new mn({color:this.appearance.hairColor,gradientMap:this.toonGradient}),this.outfitMat=new mn({color:this.appearance.outfitColor,gradientMap:this.toonGradient}),this.outfitAccentMat=new mn({color:new Oe(this.appearance.outfitColor).lerp(new Oe("#dbeafe"),.45),gradientMap:this.toonGradient}),this.headTextures=this.buildHeadTextures(),this.headMat=new mn({map:this.headTextures.normal,gradientMap:this.toonGradient}),this.buildTrainerModel(),t.showPedestal&&this.buildPedestal(),this.scene.add(this.rootGroup),this.applyVariantVisibility(),t.interactive&&this.bindDragRotate(),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}buildHeadTextures(){const e=this.appearance.gender??"male";return{normal:aa(this.appearance.skinColor,this.appearance.hairColor,this.appearance.outfitColor,e,"normal"),blink:aa(this.appearance.skinColor,this.appearance.hairColor,this.appearance.outfitColor,e,"blink"),happy:aa(this.appearance.skinColor,this.appearance.hairColor,this.appearance.outfitColor,e,"happy"),hurt:aa(this.appearance.skinColor,this.appearance.hairColor,this.appearance.outfitColor,e,"hurt")}}setExpression(e){this.activeExpr!==e&&(this.activeExpr=e,this.headMat.map=this.headTextures[e],this.headMat.needsUpdate=!0)}buildPedestal(){const e=new Z(new It(.88,1.05,.12,36),new mt({color:1450806,metalness:.5,roughness:.3}));e.position.y=-.06;const t=new Z(new en(.9,.026,10,40),new st({color:4906624}));t.rotation.x=Math.PI/2,t.position.y=.01,this.scene.add(e,t)}buildTrainerModel(){const e=new mn({color:16317180,gradientMap:this.toonGradient}),t=new mn({map:this.bandanaTex,gradientMap:this.toonGradient}),n=new mn({color:1975606,gradientMap:this.toonGradient}),s=new mn({color:12131356,gradientMap:this.toonGradient}),a=new mn({color:15381256,gradientMap:this.toonGradient}),r=new mn({color:15680580,gradientMap:this.toonGradient}),o=new mn({color:16777215,gradientMap:this.toonGradient});this.rootGroup.add(this.bodyGroup);for(const Ee of[-1,1]){const _e=new Z(new ut(.088,.44,8,16),n);_e.position.set(Ee*.12,.36,Ee>0?-.03:.03),xt(_e,1.045);const Ne=new Z(new ut(.095,.15,8,14),this.outfitMat);Ne.rotation.x=Math.PI/2,Ne.scale.set(1,1,.78),Ne.position.set(Ee*.12,.085,.05+(Ee>0?-.03:.03));const ae=new Z(new ut(.098,.16,8,14),e);ae.rotation.x=Math.PI/2,ae.scale.set(1.02,1,.28),ae.position.set(Ee*.12,.03,.05+(Ee>0?-.03:.03)),xt(Ne,1.04),this.bodyGroup.add(_e,Ne,ae)}const c=[new we(.245,.54),new we(.235,.72),new we(.228,.86),new we(.265,1.08),new we(.275,1.18),new we(.15,1.24)],l=new Z(new Hi(c,24),this.outfitMat);l.scale.set(1.08,1,.82),xt(l,1.032);const h=new Z(new It(.22,.23,.18,20),n);h.scale.set(1.05,1,.84),h.position.y=.54,this.maleTorsoGroup.add(l,h);const d=[new we(.32,.44),new we(.28,.62),new we(.2,.76),new we(.195,.86),new we(.235,1.06),new we(.245,1.18),new we(.14,1.24)],p=new Z(new Hi(d,24),this.outfitMat);p.scale.set(1.05,1,.82),xt(p,1.032);const f=[new we(.295,.56),new we(.242,.72),new we(.21,.78)],x=new Z(new Hi(f,24),this.outfitMat);x.scale.set(1.06,1,.84),xt(x,1.025),this.femaleTorsoGroup.add(p,x),this.bodyGroup.add(this.maleTorsoGroup,this.femaleTorsoGroup);const _=new Z(new It(.225,.235,.16,24),n);_.scale.set(1.08,1,.85),_.position.y=.82,xt(_,1.03);const m=new Z(new en(.232,.023,10,26),a);m.rotation.x=Math.PI/2,m.scale.set(1.08,.86,1),m.position.y=.815;const u=new Z(new It(.052,.052,.03,12),a);u.rotation.x=Math.PI/2,u.position.set(0,.815,.212);const v=new Z(new ut(.032,.22,6,10),this.outfitAccentMat);v.position.set(-.075,1.15,.185),v.rotation.z=.55,v.rotation.x=-.22;const M=new Z(new ut(.032,.22,6,10),this.outfitAccentMat);M.position.set(.075,1.15,.185),M.rotation.z=-.55,M.rotation.x=-.22;const y=new Z(new hn(.09,.09,.02),e);y.position.set(.115,1.06,.205),y.rotation.z=Math.PI/4,y.rotation.y=.25,this.bodyGroup.add(_,m,u,v,M,y);const E=new Z(new en(.155,.066,12,24),s);E.rotation.x=Math.PI/2+.1,E.position.set(0,1.24,.02),xt(E,1.045),this.scarfTailGroup.position.set(0,1.2,-.14);const T=new Z(new ut(.052,.25,8,12),s);T.scale.set(1.15,1,.45),T.position.set(-.08,-.12,-.07),T.rotation.set(.42,0,-.22);const g=new Z(new ut(.046,.21,8,12),s);g.scale.set(1.1,1,.45),g.position.set(.09,-.1,-.05),g.rotation.set(.36,0,.28),this.scarfTailGroup.add(T,g);const S=new Z(new It(.078,.092,.16,16),this.skinMat);S.position.y=1.32,this.bodyGroup.add(E,this.scarfTailGroup,S),this.leftArmGroup.position.set(-.28,1.16,.02);const L=new Z(new ut(.08,.2,8,14),this.outfitMat);L.position.set(-.07,-.07,.11),L.rotation.set(-.72,0,-.45),xt(L,1.045);const R=new Z(new en(.09,.035,10,18),this.outfitAccentMat);R.position.set(-.14,-.13,.23),R.rotation.set(.55,-.45,0),xt(R,1.04);const A=new Z(new ut(.05,.1,8,12),n);A.position.set(-.16,-.14,.3),A.rotation.x=Math.PI/2;const C=new Z(new $t(.066,14,12),this.skinMat);C.scale.set(1,.85,1.15),C.position.set(-.17,-.14,.38),this.leftArmGroup.add(L,R,A,C),this.rightArmGroup.position.set(.28,1.16,.01);const O=new Z(new ut(.08,.2,8,14),this.outfitMat);O.position.set(.11,.06,-.02),O.rotation.z=-1.15,xt(O,1.045);const D=new Z(new en(.09,.035,10,18),this.outfitAccentMat);D.position.set(.23,.13,-.01),D.rotation.set(.2,.3,-1.15),xt(D,1.04);const G=new Z(new ut(.048,.16,8,12),n);G.position.set(.28,.24,.03),G.rotation.z=-.35,G.rotation.x=.25;const W=new Z(new $t(.065,14,12),this.skinMat);W.position.set(.32,.36,.07);const B=new ke,J=new Z(new $t(.125,22,16,0,Math.PI*2,0,Math.PI/2),r),$=new Z(new $t(.125,22,16,0,Math.PI*2,Math.PI/2,Math.PI/2),o),X=new Z(new en(.124,.015,8,24),n);X.rotation.x=Math.PI/2;const ie=new Z(new It(.032,.032,.028,14),o);ie.rotation.x=Math.PI/2,ie.position.z=.12,B.add(J,$,X,ie),B.position.set(.35,.44,.11),this.rightArmGroup.add(O,D,G,W,B),this.bodyGroup.add(this.leftArmGroup,this.rightArmGroup),this.headGroup.position.set(0,1.66,.01);const be=[],De=22;for(let Ee=0;Ee<=De;Ee++){const _e=Ee/De,Ne=(_e-.5)*Math.PI;let ae=Math.cos(Ne)*.335;const dt=Math.sin(Ne)*.345;_e<.42&&(ae*=.74+.26*(_e/.42)),be.push(new we(Math.max(.002,ae),dt))}const K=new Hi(be,32),de=new Z(K,this.headMat);de.rotation.y=Math.PI,de.scale.set(.98,1,.94),xt(de,1.03),this.headGroup.add(de);for(const Ee of[-1,1]){const _e=new Z(new $t(.052,10,8),this.skinMat);_e.scale.set(.65,1.1,.8),_e.position.set(Ee*.315,-.04,-.02),this.headGroup.add(_e)}const j=new Z(new $t(.356,24,18,0,Math.PI*2,0,Math.PI*.56),this.hairMat);j.position.set(0,.035,-.015),j.scale.set(1,1,.97),xt(j,1.03),this.hairUpperCrownGroup.add(j);const le=[[-.1,.385,.02,-.15,.48],[.02,.405,-.02,-.25,-.12],[.12,.375,.02,-.1,-.52]];for(const[Ee,_e,Ne,ae,dt]of le){const Te=new Z(new ut(.046,.13,8,10),this.hairMat);Te.position.set(Ee,_e,Ne),Te.rotation.set(ae,0,dt),this.spikyCrownTufts.add(Te)}const se=new Z(new ut(.058,.21,8,12),this.hairMat);se.position.set(-.04,.355,.05),se.rotation.set(.15,0,1.2),this.sweptCrownTufts.add(se),this.hairUpperCrownGroup.add(this.spikyCrownTufts,this.sweptCrownTufts);const he=(Ee=0)=>{const _e=new Z(new $t(.354,22,14,Math.PI*.86,Math.PI*1.28,Math.PI*.48,Math.PI*.36),this.hairMat);return _e.position.set(0,.04-Ee*.08,-.015),_e.scale.set(1,1+Ee,.97),xt(_e,1.028),_e};this.spikyLowerGroup.add(he(0));const $e=[[-.2,.06,.24,.28,.42],[-.075,.068,.285,.32,.16],[.075,.068,.285,.32,-.16],[.2,.06,.24,.28,-.42]];for(const[Ee,_e,Ne,ae,dt]of $e){const Te=new Z(new ut(.04,.08,8,12),this.hairMat);Te.scale.set(.95,1,.42),Te.position.set(Ee,_e,Ne),Te.rotation.set(ae,0,dt),this.spikyLowerGroup.add(Te)}for(const Ee of[-1,1]){const _e=new Z(new ut(.042,.13,8,12),this.hairMat);_e.scale.set(.75,1,.48),_e.position.set(Ee*.295,-.05,.1),_e.rotation.z=Ee*-.14,this.spikyLowerGroup.add(_e)}for(let Ee=-2;Ee<=2;Ee++){const _e=new Z(new ut(.046,.12,8,10),this.hairMat);_e.position.set(Ee*.1,-.17,-.27+Math.abs(Ee)*.03),_e.rotation.x=.42,_e.rotation.z=-Ee*.14,this.spikyLowerGroup.add(_e)}this.sweptLowerGroup.add(he(.06));const Pe=[[-.18,.06,.25,.26,.62],[-.035,.068,.285,.3,.48],[.115,.06,.265,.28,.34]];for(const[Ee,_e,Ne,ae,dt]of Pe){const Te=new Z(new ut(.044,.1,8,12),this.hairMat);Te.scale.set(1,1,.4),Te.position.set(Ee,_e,Ne),Te.rotation.set(ae,0,dt),this.sweptLowerGroup.add(Te)}for(const Ee of[-1,1]){const _e=new Z(new ut(.048,.18,8,12),this.hairMat);_e.scale.set(.72,1,.46),_e.position.set(Ee*.285,-.09,.075),_e.rotation.z=Ee*-.1,this.sweptLowerGroup.add(_e)}this.longLowerGroup.add(he(.08));for(const Ee of[-1,1]){const _e=new Z(new ut(.056,.32,8,14),this.hairMat);_e.scale.set(.72,1,.42),_e.position.set(Ee*.265,-.145,.135),_e.rotation.z=Ee*-.1,_e.rotation.y=Ee*.25,xt(_e,1.04);const Ne=new Z(new ut(.068,.38,8,14),this.hairMat);Ne.scale.set(.82,1,.48),Ne.position.set(Ee*.27,-.195,-.04),xt(Ne,1.04);const ae=new Z(new ut(.04,.095,8,12),this.hairMat);ae.scale.set(.95,1,.38),ae.position.set(Ee*.145,.062,.258),ae.rotation.set(.24,Ee*.32,Ee*-.44),this.longLowerGroup.add(_e,Ne,ae)}for(let Ee=-2;Ee<=2;Ee++){const _e=new Z(new ut(.072,.38,8,12),this.hairMat);_e.scale.set(1.04,1,.5),_e.position.set(Ee*.095,-.25,-.25+Math.abs(Ee)*.03),_e.rotation.x=.16,this.longLowerGroup.add(_e)}this.ponytailLowerGroup.add(he(.02));for(const Ee of[-1,1]){const _e=new Z(new ut(.046,.18,8,12),this.hairMat);_e.scale.set(.72,1,.42),_e.position.set(Ee*.27,-.085,.135),_e.rotation.z=Ee*-.12;const Ne=new Z(new ut(.038,.09,8,12),this.hairMat);Ne.scale.set(.95,1,.38),Ne.position.set(Ee*.115,.064,.27),Ne.rotation.set(.26,Ee*.25,Ee*-.32),this.ponytailLowerGroup.add(_e,Ne)}this.ponytailSwayGroup.position.set(0,-.04,-.35);const Ke=new Z(new en(.065,.022,8,16),a);Ke.rotation.x=.2;const We=new Z(new ut(.092,.34,10,14),this.hairMat);We.scale.set(.95,1,.8),We.position.set(0,-.21,-.12),We.rotation.x=.48,xt(We,1.04);const Be=new Z(new vn(.08,.2,10),this.hairMat);Be.position.set(0,-.43,-.22),Be.rotation.x=Math.PI+.48,this.ponytailSwayGroup.add(Ke,We,Be),this.ponytailLowerGroup.add(this.ponytailSwayGroup),this.headGroup.add(this.hairUpperCrownGroup,this.spikyLowerGroup,this.sweptLowerGroup,this.longLowerGroup,this.ponytailLowerGroup);const _t=new Z(new $t(.398,28,18,0,Math.PI*2,0,Math.PI*.5),t);_t.position.set(0,.1,-.015),_t.rotation.x=-.08,_t.scale.set(1.01,.88,1.01),xt(_t,1.032);const vt=new Z(new en(.376,.036,10,28),e);vt.rotation.x=Math.PI/2-.08,vt.position.set(0,.135,-.005),xt(vt,1.038);const Tt=new Z(new vn(.22,.32,8),e);Tt.scale.set(1.06,1,.42),Tt.position.set(0,.155,-.37),Tt.rotation.x=-1.12,xt(Tt,1.038),this.bandanaGroup.add(_t,vt,Tt);const ct=new Z(new $t(.394,28,18,0,Math.PI*2,0,Math.PI*.5),this.outfitMat);ct.position.set(0,.105,-.015),ct.scale.set(1.01,.88,1.01),xt(ct,1.032);const on=new Z(new $t(.4,20,14,Math.PI*.32,Math.PI*.36,Math.PI*.14,Math.PI*.36),e);on.position.set(0,.105,-.015),on.scale.set(1.01,.88,1.01);const Mt=new Z(new en(.384,.022,10,28),this.outfitMat);Mt.rotation.x=Math.PI/2,Mt.position.set(0,.118,-.015);const Ft=new Z(new $t(.315,22,12),this.outfitMat);Ft.scale.set(1.15,.1,.86),Ft.position.set(0,.142,.295),Ft.rotation.x=.1,xt(Ft,1.038);const Wt=new Z(new $t(.032,10,8),e);Wt.scale.set(1,.55,1),Wt.position.set(0,.455,-.015),this.capGroup.add(ct,on,Mt,Ft,Wt);const zt=new Z(new en(.398,.036,10,28),this.outfitMat);zt.rotation.x=Math.PI/2,zt.position.set(0,.155,-.015),xt(zt,1.038);const F=new Z(new $t(.305,20,12),e);F.scale.set(1.14,.095,.85),F.position.set(0,.148,.292),F.rotation.x=.1,xt(F,1.038),this.visorGroup.add(zt,F),this.headGroup.add(this.bandanaGroup,this.capGroup,this.visorGroup),this.bodyGroup.add(this.headGroup)}applyVariantVisibility(){const e=this.appearance.gender??"male";this.maleTorsoGroup.visible=e==="male",this.femaleTorsoGroup.visible=e==="female";const t=this.appearance.hatStyle;this.bandanaGroup.visible=t==="bandana",this.capGroup.visible=t==="cap",this.visorGroup.visible=t==="visor";const n=t==="none"||t==="visor";this.hairUpperCrownGroup.visible=n;const s=this.appearance.hairStyle??"spiky";this.spikyCrownTufts.visible=n&&s==="spiky",this.sweptCrownTufts.visible=n&&s==="swept",this.spikyLowerGroup.visible=s==="spiky",this.sweptLowerGroup.visible=s==="swept",this.longLowerGroup.visible=s==="long",this.ponytailLowerGroup.visible=s==="ponytail"}setAppearance(e){const t=e.skinColor!==this.appearance.skinColor||e.hairColor!==this.appearance.hairColor||e.outfitColor!==this.appearance.outfitColor||e.gender!==this.appearance.gender;this.appearance={...e},this.skinMat.color.set(this.appearance.skinColor),this.hairMat.color.set(this.appearance.hairColor),this.outfitMat.color.set(this.appearance.outfitColor),this.outfitAccentMat.color.set(this.appearance.outfitColor).lerp(new Oe("#dbeafe"),.45),this.applyVariantVisibility(),t&&(Object.values(this.headTextures).forEach(n=>n.dispose()),this.headTextures=this.buildHeadTextures(),this.headMat.map=this.headTextures[this.activeExpr],this.headMat.needsUpdate=!0)}rotateBy(e){this.userYaw+=e}triggerReaction(e){const t=e==="victory"?1.55:.85;this.reaction={kind:e,timer:t,duration:t}}bindDragRotate(){const e=this.renderer.domElement;e.style.cursor="grab",e.addEventListener("pointerdown",n=>{this.dragging=!0,this.dragLastX=n.clientX,e.style.cursor="grabbing",e.setPointerCapture(n.pointerId)}),e.addEventListener("pointermove",n=>{if(!this.dragging)return;const s=n.clientX-this.dragLastX;this.dragLastX=n.clientX,this.userYaw+=s*.012});const t=n=>{this.dragging&&(this.dragging=!1,e.style.cursor="grab",e.hasPointerCapture(n.pointerId)&&e.releasePointerCapture(n.pointerId))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),Object.values(this.headTextures).forEach(e=>e.dispose()),this.toonGradient.dispose(),this.bandanaTex.dispose(),this.skinMat.dispose(),this.hairMat.dispose(),this.outfitMat.dispose(),this.outfitAccentMat.dispose(),this.headMat.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const cs={Tanque:"🛡️",Lutador:"⚔️",Atirador:"🎯",Mago:"✨"};class Eg{constructor(e,t){k(this,"root");k(this,"onExitToMenu");k(this,"engine");k(this,"boardCanvas");k(this,"cutInPlayer");k(this,"resizeHandler");k(this,"keydownHandler");k(this,"pointerMoveHandler");k(this,"contextMenuHandler");k(this,"selectedUid",null);k(this,"heldUid",null);k(this,"draggingUid",null);k(this,"hoveredBenchUnitUid",null);k(this,"scoutingTrainerId",null);k(this,"hoveredSynergy",null);k(this,"pinnedSynergy",null);k(this,"lastKnownPlayerHp",100);k(this,"lastKnownPlayerLevel",2);k(this,"lastKnownPhase","prep");k(this,"lastHandledRoundSummary",null);k(this,"trainerCard3d",null);k(this,"lastPointerPos",{x:window.innerWidth/2,y:window.innerHeight/2});k(this,"pendingTarget",null);k(this,"clipModalOpen",!1);k(this,"rafId",0);k(this,"lastFrameTime",0);k(this,"hudDirty",!0);k(this,"topLeftEl");k(this,"stagePillEl");k(this,"topRightEl");k(this,"leftSynergiesEl");k(this,"synergyPopoverEl");k(this,"leftBagEl");k(this,"trainerCardEl");k(this,"trainerCardInfoEl");k(this,"scoutBannerEl");k(this,"rightLeaderboardEl");k(this,"inspectorPopoverEl");k(this,"benchEl");k(this,"shopDockEl");k(this,"roundBannerEl");k(this,"modalLayerEl");k(this,"toastLayerEl");k(this,"lootPopupLayerEl");k(this,"levelUpLayerEl");k(this,"levelUpTimeoutId",null);k(this,"starterDraftLayerEl");k(this,"shopHoverCardEl");k(this,"damageVignetteEl");k(this,"heldCursorEl");k(this,"timerSpanEl",null);k(this,"timerBarFillEl",null);k(this,"starterDraftTimerEl",null);k(this,"starterReveal",null);k(this,"starterDraftRenderedKey",null);k(this,"starterRevealTimeouts",[]);k(this,"lootPopupQueue",[]);k(this,"lootPopupDrainTimer",null);k(this,"loop",e=>{var o;const t=Math.min(.05,(e-this.lastFrameTime)/1e3);this.lastFrameTime=e;const n=Math.ceil(this.engine.starterPickTimer),s=Math.ceil(this.engine.prepTimer);this.engine.tick(t);const a=Math.ceil(this.engine.starterPickTimer),r=Math.ceil(this.engine.prepTimer);if(this.engine.pendingStarterChoices&&!this.starterReveal){if(n!==a&&this.starterDraftTimerEl){const c=Math.max(0,a);this.starterDraftTimerEl.textContent=`${c}s`,(o=this.starterDraftTimerEl.closest(".starter-timer-pill"))==null||o.classList.toggle("urgent",c<=3)}if(this.engine.starterPickTimer<=0&&this.engine.pendingStarterChoices.length>0){const c=this.engine.pendingStarterChoices[Math.floor(Math.random()*this.engine.pendingStarterChoices.length)];this.triggerStarterPickAnimation(c)}}if(this.engine.phase==="prep"&&!this.engine.pendingStarterChoices){if(s!==r&&this.timerSpanEl){const c=Math.max(0,r);this.timerSpanEl.textContent=`${c}s`;const l=this.timerSpanEl.closest(".stage-timer");l&&(l.classList.toggle("warning",c<=8&&c>4),l.classList.toggle("urgent",c<=4))}if(this.timerBarFillEl){const c=Math.max(0,Math.min(100,this.engine.prepTimer/Math.max(1,this.engine.prepMaxDuration)*100));this.timerBarFillEl.style.width=`${c.toFixed(1)}%`}}this.hudDirty&&(this.hudDirty=!1,this.renderHud()),this.boardCanvas.render(t),this.rafId=requestAnimationFrame(this.loop)});var a;this.root=e,this.onExitToMenu=t;const n=((a=Gt.currentAccount)==null?void 0:a.username)??"Red";this.engine=new qd(n),this.lastKnownPlayerLevel=this.engine.player.level,this.mountSkeleton(),this.cutInPlayer=new Mg(this.root),this.engine.setCallbacks({onCutIn:r=>this.cutInPlayer.trigger(r),onSfx:r=>Ge.play(r),onToast:r=>this.showToast(r),onPokeballGained:r=>this.enqueuePokeballPopup(r),onPokemonSeen:(r,o)=>{const c=Gt.registerSighting(r,o),l=at[r];l&&(c.isNewShiny?(Ge.play("evolve"),this.showToast({text:`✨ SHINY REGISTRADO NA POKÉDEX: ${l.stages[0].name} ★!`,tone:"legendary"})):c.isNewNormal&&this.showToast({text:`📖 Novo registro na Pokédex: ${l.stages[0].name}!`,tone:"info"}))},onMatchEnd:(r,o)=>{Gt.recordMatchEnd(r,o)}}),this.engine.subscribe(()=>{var c,l,h;if(this.engine.phase==="combat"&&this.lastKnownPhase!=="combat"&&(this.scoutingTrainerId=null),this.engine.phase==="round_end"&&this.engine.lastRoundSummary&&this.engine.lastRoundSummary!==this.lastHandledRoundSummary){this.lastHandledRoundSummary=this.engine.lastRoundSummary;const d=this.engine.lastRoundSummary;d.won?((c=this.trainerCard3d)==null||c.triggerReaction("victory"),this.triggerTrainerCardEffect("victory")):d.damageTaken>0&&((l=this.trainerCard3d)==null||l.triggerReaction("hurt"),this.triggerTrainerCardEffect("damage",d.damageTaken))}this.lastKnownPhase=this.engine.phase;const r=this.engine.player.level;if(r>this.lastKnownPlayerLevel){const d=this.lastKnownPlayerLevel;this.lastKnownPlayerLevel=r,this.triggerLevelUpPopup(d,r)}else r<this.lastKnownPlayerLevel&&(this.lastKnownPlayerLevel=r);const o=this.engine.player.hp;if(o<this.lastKnownPlayerHp&&this.engine.phase==="defeat"){const d=this.lastKnownPlayerHp-o;(h=this.trainerCard3d)==null||h.triggerReaction("hurt"),this.triggerTrainerCardEffect("damage",d)}if(this.lastKnownPlayerHp=o,this.scoutingTrainerId){const d=this.engine.trainers.find(p=>p.id===this.scoutingTrainerId);(!d||d.eliminated)&&(this.scoutingTrainerId=null)}if(this.heldUid){const d=this.engine.units.find(p=>p.uid===this.heldUid);(!d||this.engine.phase==="combat"&&d.location==="board")&&(this.heldUid=null)}this.hudDirty=!0});const s=this.root.querySelector("#arena-3d-host");this.boardCanvas=new Sg(s,this.engine,{onSelectUnit:r=>{if(this.scoutingTrainerId){this.selectedUid=r,this.hudDirty=!0;return}this.handleSelectUnit(r)},onHexClicked:r=>this.handleHexClicked(r),onBoardDropUnit:(r,o)=>{this.engine.moveUnitToBoard(r,o.row,o.col),this.selectedUid=r,this.heldUid=null,this.hudDirty=!0},onUnitDraggedOffBoard:(r,o,c)=>{const l=document.elementFromPoint(o,c);if(l==null?void 0:l.closest("#shop-dock")){this.engine.sellUnit(r)&&(this.selectedUid===r&&(this.selectedUid=null),this.heldUid===r&&(this.heldUid=null));return}const d=l==null?void 0:l.closest("[data-bench-index]");if(d){const p=Number(d.dataset.benchIndex);this.engine.moveUnitToBench(r,p)}},onBoardDragStateChange:r=>{this.draggingUid=r,this.hudDirty=!0},getSelectedUid:()=>this.selectedUid,getHeldUid:()=>this.heldUid,getTargetingLabel:()=>{var r;return((r=this.pendingTarget)==null?void 0:r.label)??null},getScoutedView:()=>this.getActiveScoutedView()}),this.resizeHandler=()=>this.boardCanvas.resize(),this.pointerMoveHandler=r=>{var o;this.lastPointerPos.x=r.clientX,this.lastPointerPos.y=r.clientY,(this.heldUid||((o=this.pendingTarget)==null?void 0:o.kind)==="cloner")&&this.heldCursorEl&&(this.heldCursorEl.style.transform=`translate3d(${r.clientX}px, ${r.clientY}px, 0)`)},this.contextMenuHandler=r=>{(this.heldUid||this.pendingTarget)&&(r.preventDefault(),this.heldUid=null,this.pendingTarget=null,Ge.play("click"),this.hudDirty=!0)},window.addEventListener("resize",this.resizeHandler),window.addEventListener("pointermove",this.pointerMoveHandler),window.addEventListener("contextmenu",this.contextMenuHandler),this.bindHotkeys(),this.renderHud(),this.lastFrameTime=performance.now(),this.loop(this.lastFrameTime)}mountSkeleton(){this.root.innerHTML=`
      <div class="game-viewport">
        <!-- Full-Screen Integrated 3D WebGL Pokémon Stadium Arena -->
        <div class="arena-3d-host" id="arena-3d-host"></div>

        <!-- Floating Top HUD (TFT Style) -->
        <div class="hud-top-left" id="hud-top-left"></div>
        <div class="hud-stage-pill" id="hud-stage-pill"></div>
        <div class="hud-scout-banner" id="hud-scout-banner"></div>
        <div class="hud-top-right" id="hud-top-right"></div>

        <!-- Floating Left Edge: Synergies + Pokébolas & Item Bench -->
        <div class="hud-left-stack">
          <div class="hud-synergies" id="hud-synergies"></div>
          <div class="hud-item-rack" id="hud-bag"></div>
        </div>

        <!-- Bottom-Left Live 3D Player Trainer Avatar Card (Name + HP!) -->
        <div class="hud-trainer-card" id="hud-trainer-card" title="Seu Treinador 3D — Clique para voltar ao seu tabuleiro">
          <div class="trainer-card-3d-host" id="trainer-card-3d-host"></div>
          <div class="trainer-card-info" id="trainer-card-info"></div>
        </div>

        <!-- Floating Synergy Detail Card (Hover + Click to Pin!) -->
        <div class="hud-synergy-popover" id="hud-synergy-popover"></div>

        <!-- Floating Right Edge: 8-Trainer Standings -->
        <div class="hud-right-stack" id="hud-leaderboard"></div>

        <!-- Floating Inspector Popover (only visible when a unit is clicked) -->
        <div class="hud-inspector-popover" id="hud-inspector"></div>

        <!-- Floating Center Round Result Banner -->
        <div class="round-banner-slot" id="round-banner"></div>

        <!-- Bottom Integrated Bench + TFT Shop Dock -->
        <div class="hud-bottom-dock">
          <div class="bench-strip" id="bench-slots"></div>
          <div class="tft-shop-dock" id="shop-dock"></div>
        </div>

        <div class="modal-layer" id="modal-layer"></div>
        <div class="toast-layer" id="toast-layer"></div>
        <div class="loot-popup-layer" id="loot-popup-layer"></div>
        <div class="level-up-layer" id="level-up-layer"></div>
        <div class="shop-hover-card" id="shop-hover-card"></div>
        <div class="damage-vignette" id="damage-vignette"></div>
        <div class="starter-draft-layer" id="starter-draft-layer"></div>
        <div class="held-cursor-ghost" id="held-cursor-ghost"></div>
      </div>
    `,this.topLeftEl=this.root.querySelector("#hud-top-left"),this.stagePillEl=this.root.querySelector("#hud-stage-pill"),this.topRightEl=this.root.querySelector("#hud-top-right"),this.leftSynergiesEl=this.root.querySelector("#hud-synergies"),this.synergyPopoverEl=this.root.querySelector("#hud-synergy-popover"),this.leftBagEl=this.root.querySelector("#hud-bag"),this.trainerCardEl=this.root.querySelector("#hud-trainer-card"),this.trainerCardInfoEl=this.root.querySelector("#trainer-card-info"),this.scoutBannerEl=this.root.querySelector("#hud-scout-banner"),this.rightLeaderboardEl=this.root.querySelector("#hud-leaderboard");const e=this.root.querySelector("#trainer-card-3d-host");this.trainerCard3d=new zo(e,{width:66,height:76,appearance:Gt.getTrainerAppearance(),portraitFocus:!0}),this.trainerCardEl.addEventListener("click",()=>{var t;this.scoutingTrainerId?(this.scoutingTrainerId=null,this.selectedUid=null,this.pinnedSynergy=null,Ge.play("click"),this.hudDirty=!0):(t=this.trainerCard3d)==null||t.triggerReaction("victory")}),this.inspectorPopoverEl=this.root.querySelector("#hud-inspector"),this.benchEl=this.root.querySelector("#bench-slots"),this.shopDockEl=this.root.querySelector("#shop-dock"),this.roundBannerEl=this.root.querySelector("#round-banner"),this.modalLayerEl=this.root.querySelector("#modal-layer"),this.toastLayerEl=this.root.querySelector("#toast-layer"),this.lootPopupLayerEl=this.root.querySelector("#loot-popup-layer"),this.levelUpLayerEl=this.root.querySelector("#level-up-layer"),this.shopHoverCardEl=this.root.querySelector("#shop-hover-card"),this.damageVignetteEl=this.root.querySelector("#damage-vignette"),this.starterDraftLayerEl=this.root.querySelector("#starter-draft-layer"),this.heldCursorEl=this.root.querySelector("#held-cursor-ghost")}bindHotkeys(){this.keydownHandler=e=>{if(this.clipModalOpen||this.engine.pendingGreatBall){e.key==="Escape"&&(this.clipModalOpen=!1,this.pendingTarget=null,this.hudDirty=!0);return}if(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;const t=e.key.toLowerCase();if(t==="d")this.hideShopHoverCard(),this.engine.rollShop();else if(t==="f")this.engine.buyXp();else if(t==="e"){if(this.scoutingTrainerId)return;const n=this.hoveredBenchUnitUid??this.boardCanvas.getHoveredBoardUnitUid()??this.selectedUid;n&&this.engine.sellUnit(n)&&(this.selectedUid===n&&(this.selectedUid=null),this.heldUid===n&&(this.heldUid=null),this.hoveredBenchUnitUid===n&&(this.hoveredBenchUnitUid=null),this.hudDirty=!0)}else t==="1"||t==="home"?this.scoutingTrainerId&&(this.scoutingTrainerId=null,this.selectedUid=null,this.pinnedSynergy=null,Ge.play("click"),this.hudDirty=!0):t===" "?(e.preventDefault(),this.scoutingTrainerId?(this.scoutingTrainerId=null,this.selectedUid=null,this.pinnedSynergy=null,Ge.play("click"),this.hudDirty=!0):this.engine.phase==="prep"&&!this.engine.isMultiplayer&&(this.heldUid=null,this.engine.startCombatNow())):t==="escape"&&(this.pendingTarget=null,this.heldUid=null,this.selectedUid=null,this.pinnedSynergy=null,this.scoutingTrainerId=null,this.hideShopHoverCard(),this.hudDirty=!0)},window.addEventListener("keydown",this.keydownHandler)}handleSelectUnit(e){if(!e){this.heldUid=null,this.selectedUid=null,this.hudDirty=!0;return}if(this.pendingTarget){this.applyPendingTarget(e);return}const t=this.engine.units.find(n=>n.uid===e);if(t){if(this.heldUid){if(this.heldUid===e){this.heldUid=null,Ge.play("click"),this.hudDirty=!0;return}t.location==="board"?this.engine.moveUnitToBoard(this.heldUid,t.row,t.col)&&(this.selectedUid=this.heldUid,this.heldUid=null):this.engine.moveUnitToBench(this.heldUid,t.benchIndex)&&(this.selectedUid=this.heldUid,this.heldUid=null),this.hudDirty=!0;return}this.engine.phase==="prep"||t.location==="bench"?(this.heldUid=e,this.selectedUid=e,Ge.play("click"),this.hudDirty=!0):(this.selectedUid=e,this.hudDirty=!0)}}handleHexClicked(e){const t=this.engine.boardUnits.find(n=>n.row===e.row&&n.col===e.col);if(this.pendingTarget){t?this.applyPendingTarget(t.uid):(this.pendingTarget=null,this.hudDirty=!0);return}if(this.heldUid){e.row>=nn&&this.engine.phase==="prep"?(this.engine.moveUnitToBoard(this.heldUid,e.row,e.col)&&(this.selectedUid=this.heldUid,this.heldUid=null),this.hudDirty=!0):(this.heldUid=null,Ge.play("click"),this.hudDirty=!0);return}if(t){this.handleSelectUnit(t.uid);return}this.selectedUid=null,this.hudDirty=!0}applyPendingTarget(e){this.pendingTarget&&(this.pendingTarget.kind==="item"?this.engine.equipItemToUnit(this.pendingTarget.entryId,e):this.pendingTarget.kind==="cloner"&&this.engine.useClonerBallOnUnit(this.pendingTarget.ballId,e),this.pendingTarget=null,this.selectedUid=e,this.hudDirty=!0)}showToast(e){const t=document.createElement("div");t.className=`toast-item toast-${e.tone}`,t.textContent=e.text,this.toastLayerEl.appendChild(t),window.setTimeout(()=>{t.classList.add("fade-out"),window.setTimeout(()=>t.remove(),300)},3200)}getActiveScoutedView(){if(!this.scoutingTrainerId)return null;const e=this.engine.trainers.find(t=>t.id===this.scoutingTrainerId&&!t.isPlayer&&!t.eliminated);return e?{trainerId:e.id,trainerName:e.name,units:this.engine.getBotBoardForScouting(e.id),synergies:this.engine.getBotSynergies(e.id)}:null}renderHud(){this.renderTopHud(),this.renderScoutBanner(),this.renderSynergies(),this.renderSynergyPopover(),this.renderBag(),this.renderTrainerCard(),this.renderBench(),this.renderLeaderboard(),this.renderInspector(),this.renderShopDock(),this.renderRoundBanner(),this.renderHeldCursor(),this.renderModals(),this.renderStarterDraft()}renderTrainerCard(){const e=this.engine.player,t=Math.max(0,Math.min(100,e.hp/e.maxHp*100)),n=e.hp<=25?"hp-crit":e.hp<=50?"hp-mid":"hp-high";this.trainerCardEl.classList.toggle("is-scouting-away",!!this.scoutingTrainerId),this.trainerCardInfoEl.innerHTML=`
      <div class="tc-top-row">
        <span class="tc-you-badge">VOCÊ</span>
        <span class="tc-lvl">Nv.${e.level}</span>
      </div>
      <div class="tc-name" title="${e.name}">${e.name}</div>
      <div class="tc-hp-row ${n}">
        <span>❤️</span>
        <b>${e.hp}</b><span class="tc-hp-max">/${e.maxHp}</span>
      </div>
      <div class="tc-hp-track">
        <div class="tc-hp-fill ${n}" style="width:${t}%"></div>
      </div>
      ${this.scoutingTrainerId?'<div class="tc-return-hint">↩ Meu Campo</div>':""}
    `}renderScoutBanner(){var n;const e=this.getActiveScoutedView();if(!e){this.scoutBannerEl.innerHTML="",this.scoutBannerEl.classList.remove("active");return}const t=this.engine.trainers.find(s=>s.id===e.trainerId);this.scoutBannerEl.classList.add("active"),this.scoutBannerEl.innerHTML=`
      <div class="scout-banner-pill">
        <span class="scout-eye">👁️</span>
        <span class="scout-text">
          VISITANDO <b>${t.name.toUpperCase()}</b>
          <small>Nv.${t.level} • ❤️ ${t.hp} HP • ${e.units.length} Pokémon</small>
        </span>
        <button class="btn btn-scout-return btn-sm" id="btn-return-board">
          ↩ Voltar ao Meu Tabuleiro <small>(Espaço / 1)</small>
        </button>
      </div>
    `,(n=this.scoutBannerEl.querySelector("#btn-return-board"))==null||n.addEventListener("click",()=>{this.scoutingTrainerId=null,this.selectedUid=null,this.pinnedSynergy=null,Ge.play("click"),this.hudDirty=!0})}renderHeldCursor(){var s;if(((s=this.pendingTarget)==null?void 0:s.kind)==="cloner"){const a=ra[this.pendingTarget.ballKind],r=this.pendingTarget.ballKind==="shiny_charm",o=this.pendingTarget.ballKind==="masterball";this.heldCursorEl.innerHTML=r?`
          <div class="held-pill held-ball-pill held-shiny-pill">
            <div class="held-shiny-orb">✨</div>
            <div class="held-caption">Amuleto Shiny • Clique no Pokémon p/ torná-lo SHINY!</div>
          </div>
        `:`
          <div class="held-pill held-ball-pill">
            <div class="held-pokeball-orb ${o?"orb-master":"orb-ultra"}" style="--ball-top:${a.color}; --ball-accent:${a.accent}">
              <span class="orb-belt"></span>
              <span class="orb-btn">${o?"M":""}</span>
            </div>
            <div class="held-caption">${a.name} • ${o?"Clique no Pokémon p/ clonar com as estrelas!":"Clique no Pokémon p/ clonar (1★)"}</div>
          </div>
        `,this.heldCursorEl.style.transform=`translate3d(${this.lastPointerPos.x}px, ${this.lastPointerPos.y}px, 0)`,this.heldCursorEl.classList.add("active"),document.body.classList.add("holding-unit");return}if(!this.heldUid){this.heldCursorEl.classList.remove("active"),this.heldCursorEl.innerHTML="",document.body.classList.remove("holding-unit");return}const e=this.engine.units.find(a=>a.uid===this.heldUid);if(!e){this.heldUid=null,this.heldCursorEl.classList.remove("active"),this.heldCursorEl.innerHTML="",document.body.classList.remove("holding-unit");return}const t=Ct(e.speciesId,e.stars),n=lt(t.dexId,!!(e.isShiny||t.shiny));this.heldCursorEl.innerHTML=`
      <div class="held-pill">
        <div class="held-stars star-${e.stars}">${"★".repeat(e.stars)}</div>
        <img class="pixel-sprite held-sprite" src="${n}" alt="${t.name}" />
        <div class="held-caption">${t.name} • Clique p/ soltar ou trocar</div>
      </div>
    `,this.heldCursorEl.style.transform=`translate3d(${this.lastPointerPos.x}px, ${this.lastPointerPos.y}px, 0)`,this.heldCursorEl.classList.add("active"),document.body.classList.add("holding-unit")}renderTopHud(){var _,m,u,v,M,y,E;const e=this.engine.weather,t=this.engine.ownedBadges.map(T=>{const g=Na[T];return g?`<span class="badge-mini-chip" style="border-color:${g.color}" title="${g.name}: ${g.description}">${g.icon}</span>`:""}).join(""),n=this.engine.boardUnits.length,s=this.engine.player.level,a=Math.max(0,s-n),r=a>0&&this.engine.phase==="prep"&&!this.engine.pendingStarterChoices;this.topLeftEl.innerHTML=`
      <div class="hud-top-left-col">
        <div class="hud-brand-pill">
          <span class="brand-title">POKÉTACTICS <b>KANTO</b></span>
          <span class="hud-sep">•</span>
          <span class="deploy-pill ${r?"has-open-slot":""}" title="${r?`Você tem +${a} espaço(s) livre(s) no tabuleiro! Coloque mais Pokémon em campo.`:"Pokémon no tabuleiro / Nível atual"}">
            ⚔️ ${n}/${s}${r?` <span class="open-slot-tag">+${a} VAGA${a>1?"S":""}!</span>`:""}
          </span>
        </div>
        <div class="weather-badge-row">
          <div class="weather-pill" style="border-color:${e.accentColor}" title="${e.description} (${e.favoredTypes.join(" / ")}: ${e.bonusSummary})">
            <span class="w-icon">${e.icon}</span>
            <span class="w-name">${e.name}</span>
            <span class="w-bonus">${e.favoredTypes.join("/")} · ${e.bonusSummary}</span>
          </div>
          ${t}
        </div>
      </div>
    `;const o=this.engine.nextOpponentPreview,c=this.engine.phase==="combat"&&this.engine.combat?this.engine.combat.isPve:o.isPve,l=this.engine.phase==="combat"&&this.engine.combat?this.engine.combat.opponentName:o.title,h=[];if(this.engine.stage===1){const T=["Caterpies Selvagens","Emboscada de Rattata","Bando de Pidgey"];for(let g=1;g<=3;g++)h.push({label:`1-${g}`,icon:"🌿",done:g<this.engine.subRound,current:g===this.engine.subRound,tip:`Rodada 1-${g}: ${T[g-1]} (PvE)`});h.push({label:"2-1",icon:"🏅",done:!1,current:!1,tip:"Próximo Marco (2-1): Escolha de Insígnia de Ginásio!"})}else for(let T=1;T<=5;T++){const g=T===5,S=T===1&&this.engine.stage<=4;h.push({label:`${this.engine.stage}-${T}`,icon:g?"👑":S?"🏅":"⚔️",done:T<this.engine.subRound,current:T===this.engine.subRound,tip:g?`Rodada ${this.engine.stage}-5: Chefe PvE (Loot Raro!)`:S?`Rodada ${this.engine.stage}-1: Marco de Insígnia + Duelo PvP`:`Rodada ${this.engine.stage}-${T}: Duelo da Liga de Kanto`})}const d=h.map(T=>`<span class="stage-pip ${T.done?"done":""} ${T.current?"current":""}" title="${T.tip}">${T.icon}</span>`).join('<span class="pip-line"></span>'),p=Math.max(0,Math.ceil(this.engine.prepTimer)),f=Math.max(0,Math.min(100,this.engine.prepTimer/Math.max(1,this.engine.prepMaxDuration)*100)),x=p<=4?"urgent":p<=8?"warning":"";this.stagePillEl.innerHTML=`
      <div class="stage-pill-inner ${c?"mode-pve":"mode-pvp"}">
        <div class="stage-code">${this.engine.roundLabel}</div>
        <div class="stage-pips">${d}</div>
        <div class="stage-opp" title="${l}">${l}</div>
        ${this.engine.phase==="prep"?`
            <div class="stage-timer ${x}" title="Tempo de preparação (${c?"30s PvE":"15s PvP"})">
              <div class="stage-timer-row">
                <span class="stage-timer-icon">⏱️</span>
                <b id="prep-timer-val">${p}s</b>
              </div>
              <div class="stage-timer-track">
                <div class="stage-timer-fill" id="prep-timer-bar" style="width:${f.toFixed(1)}%"></div>
              </div>
            </div>
            ${this.engine.isMultiplayer?"":'<button class="btn btn-fight btn-sm" id="btn-fight-now" title="Iniciar batalha agora (recurso exclusivo do Singleplayer • Espaço)">⚔️ Lutar</button>'}
          `:`
            <span class="combat-live-pill">⚔️ EM COMBATE</span>
          `}
      </div>
    `,this.timerSpanEl=this.stagePillEl.querySelector("#prep-timer-val"),this.timerBarFillEl=this.stagePillEl.querySelector("#prep-timer-bar"),(_=this.stagePillEl.querySelector("#btn-fight-now"))==null||_.addEventListener("click",()=>{this.engine.startCombatNow()}),this.topRightEl.innerHTML=`
      <div class="hud-util-pill">
        <button class="btn btn-glass btn-xs" id="btn-visual-style" title="Alternar entre visual 3D (Pokémon HOME) e Retrô GBA">
          ${ma()==="3d"?"🎨 3D":"👾 GBA"}
        </button>
        <label class="cutin-mini" title="Cortes de Anime">
          🎬
          <select id="cutin-mode-select">
            <option value="all" ${this.cutInPlayer.mode==="all"?"selected":""}>Todos</option>
            <option value="highlights" ${this.cutInPlayer.mode==="highlights"?"selected":""}>Destaques</option>
            <option value="first_only" ${this.cutInPlayer.mode==="first_only"?"selected":""}>1ª Vez</option>
            <option value="off" ${this.cutInPlayer.mode==="off"?"selected":""}>Off</option>
          </select>
        </label>
        <button class="btn btn-accent btn-xs" id="btn-open-clips">🎞️ Clipes</button>
        <button class="btn btn-glass btn-xs" id="btn-toggle-sfx" title="Som">${Ge.muted?"🔇":"🔊"}</button>
        <button class="btn btn-glass btn-xs" id="btn-restart" title="Nova Partida">↻</button>
        <button class="btn btn-glass btn-xs" id="btn-exit-menu" title="Voltar ao Menu Principal">🏠 Menu</button>
      </div>
    `,(m=this.topRightEl.querySelector("#btn-visual-style"))==null||m.addEventListener("click",()=>{const T=ma()==="3d"?"gba":"3d";lg(T),document.body.classList.toggle("style-gba",T==="gba"),Ge.play("click"),this.hudDirty=!0}),(u=this.topRightEl.querySelector("#cutin-mode-select"))==null||u.addEventListener("change",T=>{this.cutInPlayer.mode=T.target.value}),(v=this.topRightEl.querySelector("#btn-open-clips"))==null||v.addEventListener("click",()=>{this.clipModalOpen=!0,this.hudDirty=!0}),(M=this.topRightEl.querySelector("#btn-toggle-sfx"))==null||M.addEventListener("click",()=>{Ge.muted=!Ge.muted,this.hudDirty=!0}),(y=this.topRightEl.querySelector("#btn-restart"))==null||y.addEventListener("click",()=>{this.selectedUid=null,this.pendingTarget=null,this.cutInPlayer.resetMatchSeen(),this.engine.startNewMatch()}),(E=this.topRightEl.querySelector("#btn-exit-menu"))==null||E.addEventListener("click",()=>{Ge.play("click"),this.onExitToMenu()})}renderSynergies(){const e=this.getActiveScoutedView(),t=e?e.synergies:this.engine.activeSynergies,n=e?`<div class="syn-scout-header">👁️ SINERGIAS: <b>${e.trainerName}</b></div>`:"";if(t.length===0){this.leftSynergiesEl.innerHTML=`
        ${n}
        <div class="floating-hint">${e?`${e.trainerName} ainda sem sinergias em campo`:"Posicione Pokémon para ativar Sinergias"}</div>
      `;return}this.leftSynergiesEl.innerHTML=n+t.slice(0,7).map(s=>{const a=s.activeTierIndex>=0,r=this.pinnedSynergy===s.type,o=s.def.tiers.map((c,l)=>l===s.activeTierIndex?`<b class="tier-on">${c.count}</b>`:`${c.count}`).join("/");return`
            <button
              type="button"
              class="trait-pill ${a?"trait-active":""} ${r?"trait-pinned":""} ${e?"trait-scouted":""}"
              data-synergy-type="${s.type}"
            >
              <div class="trait-hex" style="border-color: ${s.def.color}">${s.def.icon}</div>
              <div class="trait-count">${s.count}</div>
              <div class="trait-text">
                <span class="trait-name">${s.type}</span>
                <span class="trait-tiers">${o}</span>
              </div>
              <span class="trait-chevron">${r?"📌":"›"}</span>
            </button>
          `}).join(""),this.leftSynergiesEl.querySelectorAll("[data-synergy-type]").forEach(s=>{const a=s.dataset.synergyType;s.addEventListener("pointerenter",()=>{this.hoveredSynergy!==a&&(this.hoveredSynergy=a,this.renderSynergyPopover())}),s.addEventListener("pointerleave",()=>{this.hoveredSynergy===a&&(this.hoveredSynergy=null,this.renderSynergyPopover())}),s.addEventListener("click",r=>{r.stopPropagation(),this.pinnedSynergy=this.pinnedSynergy===a?null:a,Ge.play("click"),this.hudDirty=!0})})}renderSynergyPopover(){var f;const e=this.pinnedSynergy??this.hoveredSynergy;if(!e){this.synergyPopoverEl.innerHTML="",this.synergyPopoverEl.classList.remove("open");return}const t=mi[e];if(!t){this.synergyPopoverEl.innerHTML="",this.synergyPopoverEl.classList.remove("open");return}const n=this.getActiveScoutedView(),a=(n?n.synergies:this.engine.activeSynergies).find(x=>x.type===e),r=(a==null?void 0:a.count)??0,o=(a==null?void 0:a.activeTierIndex)??-1,c=this.pinnedSynergy===e,l=new Set((n?n.units:this.engine.boardUnits).map(x=>x.speciesId)),h=bt.filter(x=>{const _=tn(x.id,1),m=tn(x.id,3);return _.includes(e)||m.includes(e)}),d=t.tiers.map((x,_)=>`
          <div class="syn-card-tier ${_===o?"tier-current":""}">
            <span class="tier-num">(${x.count})</span>
            <span class="tier-text">${x.summary}</span>
          </div>
        `).join(""),p=h.map(x=>{const _=l.has(x.id),m=!tn(x.id,1).includes(e),u=m?x.stages[2]:x.stages[0];return`
          <div class="syn-mon-chip cost-${x.cost} ${_?"on-board":""}" title="${u.name} (${x.cost}g${m?" • Desbloqueia no 3★":""})">
            <img class="pixel-sprite syn-mon-sprite" src="${lt(u.dexId)}" alt="${u.name}" />
            <span class="syn-mon-name">${u.name}</span>
            ${m?'<span class="syn-mon-3s">3★</span>':""}
            ${_?'<span class="syn-mon-check">✔</span>':""}
          </div>
        `}).join("");this.synergyPopoverEl.innerHTML=`
      <div class="synergy-detail-card ${c?"is-pinned":""}" style="border-color: ${t.color}">
        <div class="syn-card-head">
          <div class="syn-card-title-row">
            <span class="syn-card-icon" style="border-color:${t.color}">${t.icon}</span>
            <div>
              <div class="syn-card-name">${t.type.toUpperCase()}</div>
              <div class="syn-card-count ${o>=0?"active":""}">
                ${r} em campo ${o>=0?"• ATIVA!":`• falta ${Math.max(0,t.tiers[0].count-r)}`}
              </div>
            </div>
          </div>
          ${c?'<button class="insp-close syn-card-close" id="btn-close-syn" title="Fechar">✕</button>':'<span class="syn-pin-hint">Clique p/ fixar</span>'}
        </div>

        <p class="syn-card-desc">${t.description}</p>

        <div class="syn-card-tiers">${d}</div>

        <div class="syn-card-mons-title">POKÉMON DESTA SINERGIA (${h.length})</div>
        <div class="syn-card-mons">${p}</div>
      </div>
    `,this.synergyPopoverEl.classList.add("open"),(f=this.synergyPopoverEl.querySelector("#btn-close-syn"))==null||f.addEventListener("click",()=>{this.pinnedSynergy=null,this.hoveredSynergy=null,this.hudDirty=!0})}renderBag(){const e=this.engine.pokeballs;if(e.length===0){this.leftBagEl.innerHTML="";return}const t=e.map(s=>{var l;const a=ra[s.kind],r=((l=this.pendingTarget)==null?void 0:l.kind)==="cloner"&&this.pendingTarget.ballId===s.id,o=s.kind==="ultraball"||s.kind==="masterball"||s.kind==="shiny_charm",c=s.kind==="shiny_charm";return`
          <button
            class="orb-chip ball-${s.kind} ${c?"chip-shiny":""} ${r?"chip-selected":""}"
            data-ball-id="${s.id}"
            data-ball-kind="${s.kind}"
            draggable="${o}"
            title="${a.name} — ${a.description}"
            style="border-color: ${a.color}"
          >
            ${c?'<span class="shiny-chip-icon">✨</span>':`<span class="ball-dot" style="background: linear-gradient(180deg, ${a.color} 50%, ${a.accent} 50%)"></span>`}
            <span>${a.name}</span>
          </button>
        `}).join(""),n=e.some(s=>s.kind==="masterball"||s.kind==="shiny_charm");this.leftBagEl.classList.toggle("has-loot",e.length>0),this.leftBagEl.classList.toggle("has-master",n),this.leftBagEl.innerHTML=`
      <div class="rack-title">
        <span>POKÉBOLAS</span>
        <span class="rack-count ${n?"master":e.length>0?"active":""}">${e.length}</span>
      </div>
      <div class="rack-chips">${t}</div>
    `,this.leftBagEl.querySelectorAll("[data-ball-id]").forEach(s=>{const a=s.dataset.ballId,r=s.dataset.ballKind;s.addEventListener("click",()=>{var o;r==="pokeball"||r==="greatball"?(this.pendingTarget=null,this.engine.openPokeball(a)):(this.heldUid=null,((o=this.pendingTarget)==null?void 0:o.kind)==="cloner"&&this.pendingTarget.ballId===a?this.pendingTarget=null:this.pendingTarget={kind:"cloner",ballId:a,ballKind:r,label:r==="shiny_charm"?"Clique em qualquer Pokémon aliado para torná-lo SHINY ✨! (Botão direito ou Esc cancela)":r==="masterball"?"Clique em um Pokémon aliado para clonar EXATAMENTE como está (mantendo 1★/2★/3★)! (Botão direito ou Esc cancela)":`Clique em um Pokémon aliado para clonar (1★) com ${ra[r].name}! (Botão direito ou Esc cancela)`},Ge.play("click"),this.hudDirty=!0)}),s.addEventListener("dragstart",o=>{var c;(r==="ultraball"||r==="masterball"||r==="shiny_charm")&&((c=o.dataTransfer)==null||c.setData("text/cloner-ball-id",a))})})}renderBench(){const e=[];for(let t=0;t<Ir;t++){const n=this.engine.benchUnits.find(s=>s.benchIndex===t);if(!n)e.push(`<div class="bench-slot empty" data-bench-index="${t}"></div>`);else{const s=at[n.speciesId],a=Ct(n.speciesId,n.stars),r=!!(n.isShiny||a.shiny),o=lt(a.dexId,r),c=n.uid===this.selectedUid,l=n.uid===this.heldUid,h=!!this.heldUid&&this.heldUid!==n.uid,d=n.items.map(p=>{var f;return((f=Rr[p])==null?void 0:f.icon)??""}).join("");e.push(`
          <div
            class="bench-slot filled cost-${s.cost} ${r?"is-shiny-unit":""} ${c?"selected":""} ${l?"is-held":""} ${h?"swap-target":""}"
            data-bench-index="${t}"
            data-unit-uid="${n.uid}"
            draggable="true"
            title="${a.name}${r?" ✨ SHINY":""} (${n.stars}★ • ${Mn(s.id)}) — Clique para pegar ou [E] para vender"
          >
            <div class="bench-stars star-${n.stars}">${"★".repeat(n.stars)}${r?" ✨":""}</div>
            ${h?'<div class="bench-swap-tag">⇄</div>':""}
            <img class="pixel-sprite bench-sprite" src="${o}" alt="${a.name}" />
            <div class="bench-name">${a.name}</div>
            ${d?`<div class="bench-items">${d}</div>`:""}
          </div>
        `)}}this.benchEl.innerHTML=e.join(""),this.benchEl.querySelectorAll(".bench-slot").forEach(t=>{const n=Number(t.dataset.benchIndex),s=t.dataset.unitUid;t.addEventListener("pointerenter",()=>{this.hoveredBenchUnitUid=s??null}),t.addEventListener("pointerleave",()=>{this.hoveredBenchUnitUid===(s??null)&&(this.hoveredBenchUnitUid=null)}),t.addEventListener("click",()=>{s?this.handleSelectUnit(s):this.heldUid&&(this.engine.moveUnitToBench(this.heldUid,n)&&(this.selectedUid=this.heldUid,this.heldUid=null),this.hudDirty=!0)}),t.addEventListener("dragstart",a=>{var r;s&&((r=a.dataTransfer)==null||r.setData("text/unit-uid",s),this.draggingUid=s,this.renderShopDock())}),t.addEventListener("dragend",()=>{this.draggingUid&&(this.draggingUid=null,this.renderShopDock())}),t.addEventListener("dragover",a=>a.preventDefault()),t.addEventListener("drop",a=>{var l,h,d;a.preventDefault();const r=(l=a.dataTransfer)==null?void 0:l.getData("text/unit-uid");if(r){this.engine.moveUnitToBench(r,n);return}const o=(h=a.dataTransfer)==null?void 0:h.getData("text/item-entry-id");if(o&&s){this.engine.equipItemToUnit(o,s);return}const c=(d=a.dataTransfer)==null?void 0:d.getData("text/cloner-ball-id");c&&s&&this.engine.useClonerBallOnUnit(c,s)})})}renderLeaderboard(){const e=[...this.engine.trainers].sort((n,s)=>n.eliminated!==s.eliminated?n.eliminated?1:-1:s.hp-n.hp),t=`
      <div class="lb-header">
        <span>🏆 LIGA DE KANTO</span>
        <span class="lb-hint">Clique p/ espiar</span>
      </div>
    `;this.rightLeaderboardEl.innerHTML=t+e.map((n,s)=>{const a=this.engine.phase==="combat"&&n.id===this.engine.currentOpponentBotId,r=!n.isPlayer&&this.scoutingTrainerId===n.id||n.isPlayer&&this.scoutingTrainerId===null,o=lt(n.avatarDexId),c=Math.max(0,Math.min(100,n.hp/n.maxHp*100)),l=n.hp<=25?"#ef4444":n.hp<=50?"#f59e0b":n.isPlayer?"#4ade80":"#38bdf8";return`
            <button
              type="button"
              class="standing-pill ${n.isPlayer?"is-player":"is-rival"} ${n.eliminated?"is-out":""} ${a?"is-fighting":""} ${!n.isPlayer&&this.scoutingTrainerId===n.id?"is-scouting":""}"
              data-trainer-id="${n.id}"
              ${n.eliminated?"disabled":""}
              title="${n.isPlayer?`${n.name} (VOCÊ) • Clique para voltar ao seu tabuleiro`:n.eliminated?`${n.name} foi eliminado`:`Clique para espiar o tabuleiro e sinergias de ${n.name} (Nível ${n.level})`}"
            >
              <span class="st-rank">#${s+1}</span>
              <div class="st-info">
                <div class="st-name-row">
                  <span class="st-name">${n.name}</span>
                  ${n.isPlayer?'<span class="st-you-pill">VOCÊ</span>':""}
                  ${!n.isPlayer&&r?'<span class="st-eye-pill">👁️</span>':""}
                </div>
                <div class="st-bar"><div class="st-fill" style="width:${c}%; background:${l}"></div></div>
              </div>
              <div class="st-hp">${n.eliminated?"KO":n.hp}</div>
              <div class="st-avatar-ring">
                <img class="pixel-sprite st-avatar" src="${o}" alt="${n.name}" />
                <span class="st-lvl">${n.level}</span>
              </div>
            </button>
          `}).join(""),this.rightLeaderboardEl.querySelectorAll("[data-trainer-id]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.trainerId,a=this.engine.trainers.find(r=>r.id===s);!a||a.eliminated||(a.isPlayer?this.scoutingTrainerId=null:(this.scoutingTrainerId=this.scoutingTrainerId===s?null:s,this.heldUid=null,this.pendingTarget=null),this.selectedUid=null,this.pinnedSynergy=null,Ge.play("click"),this.hudDirty=!0)})})}renderInspector(){var E,T,g;const e=this.getActiveScoutedView(),t=e?e.units.find(S=>S.uid===this.selectedUid):this.engine.units.find(S=>S.uid===this.selectedUid);if(!t){this.inspectorPopoverEl.innerHTML="",this.inspectorPopoverEl.classList.remove("open");return}const n=at[t.speciesId],s=Ct(t.speciesId,t.stars),a=!!(t.isShiny||s.shiny),r=Mn(t.speciesId),o=lt(s.dexId,a),c=t.stars===1?1:t.stars===2?1.7:2.65,l=t.stars===1?1:t.stars===2?1.5:2.2,h=Math.round(n.baseStats.hp*c),d=Math.round(n.baseStats.atk*l),p=e?0:this.engine.getSellValue(t),f=t.location==="board"&&(t.row===4||t.row===5),x=t.location==="board"&&(t.row===6||t.row===7),_=(e?e.synergies:this.engine.activeSynergies).filter(S=>S.activeTierIndex>=0),m=f&&_.some(S=>S.type==="Lutador"||S.type==="Pedra"),u=x&&_.some(S=>S.type==="Psíquico"),v=tn(t.speciesId,t.stars),M=t.stars<3?ds(t.speciesId):[],y=[...v.map(S=>`<span class="type-badge" style="background:${Hn[S]}">${S}</span>`),...M.map(S=>`<span class="type-badge type-unlock-hint" title="Desbloqueado ao evoluir para 3★ (${n.stages[2].name})">+${S} 3★</span>`)].join("");t.items.length>0&&t.items.map(S=>{const L=Rr[S];return`<span class="insp-item" title="${L.description}">${L.icon} ${L.name}</span>`}).join(""),this.inspectorPopoverEl.innerHTML=`
      <div class="inspector-floating-card">
        <button class="insp-close" id="btn-close-insp" title="Fechar">✕</button>
        <div class="insp-head">
          <img class="pixel-sprite insp-sprite" src="${o}" alt="${s.name}" />
          <div>
            <div class="insp-name">${s.name} <span class="star-${t.stars}">${"★".repeat(t.stars)}</span>${a?' <span class="insp-shiny-pill">✨ SHINY</span>':""}</div>
            <div class="insp-rarity cost-text-${n.cost}">${cs[r]} ${r} • ${n.rarityLabel} (${n.cost}g)</div>
            <div class="insp-types">${y}</div>
          </div>
        </div>
        ${m?'<div class="frontline-badge">🥊⛰️ Sinergia de Linha de Frente ativa!</div>':""}
        ${u?'<div class="frontline-badge">🔮 Sinergia Psíquica (Linha de Trás) ativa!</div>':""}
        <div class="insp-stats">
          <div>❤️ HP: <b>${h}</b></div>
          <div>⚔️ ATK: <b>${d}</b></div>
          <div>🛡️ ARM: <b>${n.baseStats.armor}</b></div>
          <div>📏 Alcance: <b>${n.baseStats.range}</b></div>
        </div>
        <div class="insp-skill">
          <div class="skill-title" style="color:${n.skill.color}">✨ ${n.skill.name} (${n.baseStats.maxMana} PP)</div>
          <div class="skill-desc">${n.skill.description}</div>
        </div>
        <div class="insp-actions">
          ${e?`<span class="insp-scout-owner">👁️ Equipe de ${e.trainerName}</span>`:`
                ${t.location==="board"&&this.engine.phase==="prep"?'<button class="btn btn-glass btn-sm" id="btn-to-bench">⬇ Banco</button>':""}
                <button class="btn btn-danger btn-sm" id="btn-sell-unit">💰 Vender (+${p}g)</button>
              `}
        </div>
      </div>
    `,this.inspectorPopoverEl.classList.add("open"),(E=this.inspectorPopoverEl.querySelector("#btn-close-insp"))==null||E.addEventListener("click",()=>{this.selectedUid=null,this.hudDirty=!0}),(T=this.inspectorPopoverEl.querySelector("#btn-to-bench"))==null||T.addEventListener("click",()=>{this.engine.moveUnitToBench(t.uid)}),(g=this.inspectorPopoverEl.querySelector("#btn-sell-unit"))==null||g.addEventListener("click",()=>{this.engine.sellUnit(t.uid)&&(this.selectedUid=null)})}renderShopDock(){var G,W,B;const e=this.engine.player,t=_a[e.level]??0,n=t>0?Math.min(100,Math.round(this.engine.xp/t*100)):100,s=ya[e.level]??ya[On],a=Math.min(5,Math.floor(e.gold/10)),r=this.engine.stage===1?4:5,o=Math.abs(e.streak),c=o>=5?3:o>=4?2:o>=2?1:0,l=r+a+c,h=e.level>=On,d=h?0:Math.max(0,t-this.engine.xp),p=h?0:Math.ceil(d/4),f=p*4,x=Math.floor(e.gold/4)*4,_=!h&&t>0?Math.min(100,Math.round((this.engine.xp+x)/t*100)):100;let m=e.gold,u=e.level,v=this.engine.xp;for(;u<On&&m>=4;){const J=_a[u]??999;m-=4,v+=4,v>=J&&(v-=J,u+=1)}const M=u,y=!h&&M>e.level,E=Math.max(0,f-e.gold),T=h?"👑 Nível Máximo":y?M>e.level+1?`✅ ${f}g p/ Nv.${e.level+1} · Dá até Nv.${M}!`:`✅ Upar Nv.${e.level+1}: ${f}g (${p}×)`:`💰 Nv.${e.level+1}: ${f}g (falta ${E}g)`,g=h?"Você já está no nível máximo!":`Faltam ${d} XP (${p} clique${p>1?"s":""} = ${f}g) para o Nível ${e.level+1}. Com seus ${e.gold}g atuais você pode chegar ao Nível ${M}.`,S=this.engine.weather,L=this.engine.shop.map((J,$)=>{if(J.purchased)return'<div class="shop-card purchased"><span>CAPTURADO</span></div>';const X=at[J.speciesId],ie=X.stages[0],be=Mn(X.id),De=lt(ie.dexId),K=this.engine.units.filter(he=>he.speciesId===X.id&&he.stars===1).length,de=e.gold>=X.cost,j=K>=2,se=[...tn(X.id,1),...ds(X.id)].some(he=>S.favoredTypes.includes(he));return`
          <button
            class="shop-card cost-${X.cost} ${de?"":"unaffordable"} ${j?"evo-ready":""} ${se?"weather-favored":""}"
            ${se?`style="--weather-color:${S.accentColor}"`:""}
            data-shop-idx="${$}"
          >
            ${j?'<div class="evo-tag">✨ EVOLUÇÃO!</div>':K===1?'<div class="pair-tag">PAR (1/3)</div>':""}
            <div class="shop-card-top">
              <span class="shop-rarity">${cs[be]} ${X.rarityLabel}${se?` <span class="shop-weather-pip" title="${S.icon} Favorecido por ${S.name} (${S.bonusSummary})">${S.icon}</span>`:""}</span>
              <span class="shop-cost">💰 ${X.cost}</span>
            </div>
            <div class="shop-sprite-wrap">
              <img class="pixel-sprite shop-sprite" src="${De}" alt="${ie.name}" />
            </div>
            <div class="shop-name">${ie.name}</div>
            <div class="shop-types">
              ${tn(X.id,1).map(he=>`<span class="mini-type" style="background:${Hn[he]}">${he}</span>`).join("")}
              ${ds(X.id).map(he=>`<span class="mini-type mini-unlock" title="Ganha ${he} no 3★">+${he} 3★</span>`).join("")}
            </div>
          </button>
        `}).join(""),R=this.heldUid??this.draggingUid,A=R?this.engine.units.find(J=>J.uid===R)??null:null,O=A!==null&&!(this.engine.phase==="combat"&&A.location==="board")&&A?(()=>{const J=this.engine.getSellValue(A);return`
              <div class="shop-sell-zone" id="shop-sell-zone">
                <div class="sell-zone-icon">💰</div>
                <div class="sell-zone-title">SOLTE AQUI PARA VENDER ${Ct(A.speciesId,A.stars).name.toUpperCase()} (${"★".repeat(A.stars)})</div>
                <div class="sell-zone-value">+${J} OURO</div>
              </div>
            `})():"";this.shopDockEl.innerHTML=`
      <!-- Floating Gold / Streak / Odds Ridge perched atop Shop like TFT -->
      <div class="shop-ridge">
        <div class="ridge-odds">
          <span class="cost-text-1">● ${s[0]}%</span>
          <span class="cost-text-2">● ${s[1]}%</span>
          <span class="cost-text-3">● ${s[2]}%</span>
          <span class="cost-text-4">● ${s[3]}%</span>
          <span class="cost-text-5">● ${s[4]}%</span>
        </div>
        <div
          class="ridge-gold-pill"
          title="Próxima renda: +${l}g (Base +${r}g • Juros +${a}g • Sequência +${c}g). Mantenha 50g para juros máximos (+5g) e Slow Roll!"
        >
          <span class="gold-val">💰 <b>${e.gold}</b></span>
          <span class="gold-meta">Juros +${a}</span>
          <span class="gold-meta">${e.streak>0?`🔥+${e.streak}`:e.streak<0?`❄️${e.streak}`:"—"}</span>
          <span class="gold-income-chip">+${l}g/rd</span>
        </div>
        <button class="btn btn-lock ${this.engine.shopLocked?"locked":""}" id="btn-lock-shop">
          ${this.engine.shopLocked?"🔒 Trancada":"🔓 Trancar"}
        </button>
      </div>

      <div class="shop-dock-body">
        <div class="shop-controls">
          <div class="level-compact ${y?"can-level-up":""}" title="${g}">
            <div class="level-top">
              <span class="lvl-badge">NV. ${e.level}</span>
              <span class="xp-text">${h?"MAX":`${this.engine.xp}/${t} XP`}</span>
            </div>
            <div class="xp-bar">
              ${!h&&_>n?`<div class="xp-afford-fill ${y?"full":""}" style="width:${_}%"></div>`:""}
              <div class="xp-fill" style="width:${n}%"></div>
            </div>
            <div class="xp-gold-helper ${y?"ready":h?"maxed":""}">${T}</div>
          </div>
          <button class="btn btn-xp ${y?"xp-ready-glow":""}" id="btn-buy-xp" title="${g}" ${h||e.gold<4?"disabled":""}>
            ⬆ Comprar XP <small>(4g · F)</small>
          </button>
          <button class="btn btn-reroll" id="btn-reroll" ${e.gold<2?"disabled":""}>
            🔄 Roleta <small>(2g · D)</small>
          </button>
        </div>

        <div class="shop-cards-wrap">
          <div class="shop-cards">${L}</div>
          ${O}
        </div>
      </div>
    `;const D=this.shopDockEl.querySelector("#shop-sell-zone");D&&A&&(D.addEventListener("click",()=>{const J=A.uid;this.engine.sellUnit(J)&&(this.selectedUid===J&&(this.selectedUid=null),this.heldUid=null,this.draggingUid=null,this.hudDirty=!0)}),D.addEventListener("dragover",J=>{J.preventDefault(),D.classList.add("drag-over")}),D.addEventListener("dragleave",()=>{D.classList.remove("drag-over")}),D.addEventListener("drop",J=>{var X;J.preventDefault();const $=((X=J.dataTransfer)==null?void 0:X.getData("text/unit-uid"))||A.uid;$&&this.engine.sellUnit($)&&(this.selectedUid===$&&(this.selectedUid=null),this.heldUid=null,this.draggingUid=null,this.hudDirty=!0)})),(G=this.shopDockEl.querySelector("#btn-buy-xp"))==null||G.addEventListener("click",()=>{this.engine.buyXp()}),(W=this.shopDockEl.querySelector("#btn-reroll"))==null||W.addEventListener("click",()=>{this.engine.rollShop()}),(B=this.shopDockEl.querySelector("#btn-lock-shop"))==null||B.addEventListener("click",()=>{this.engine.toggleShopLock()}),this.shopDockEl.querySelectorAll("[data-shop-idx]").forEach(J=>{const $=Number(J.dataset.shopIdx);J.addEventListener("pointerenter",()=>{const X=this.engine.shop[$];!X||X.purchased||this.showShopHoverCard(X.speciesId,J.getBoundingClientRect())}),J.addEventListener("pointerleave",()=>{this.hideShopHoverCard()}),J.addEventListener("click",()=>{this.hideShopHoverCard(),this.engine.buyShopSlot($)})})}hideShopHoverCard(){this.shopHoverCardEl&&(this.shopHoverCardEl.classList.remove("open"),this.shopHoverCardEl.innerHTML="")}showShopHoverCard(e,t){const n=at[e];if(!n)return;const s=n.stages[0],a=Mn(n.id),r=tn(n.id,1),o=ds(n.id),c=lt(s.dexId),l=this.engine.weather,h=[...r,...o].some(v=>l.favoredTypes.includes(v)),d=this.engine.getRemainingPoolCount(n.id),p=this.engine.getMaxPoolCount(n.id),f=d<=2?"low":d<=Math.ceil(p*.45)?"mid":"high",x={Tanque:"Linha de frente resistente",Lutador:"Combate corpo a corpo",Atirador:"Dano físico à distância",Mago:"Alto dano de habilidade"};this.shopHoverCardEl.innerHTML=`
      <div class="shc-inner cost-${n.cost}">
        <div class="shc-head">
          <img class="pixel-sprite shc-sprite" src="${c}" alt="${s.name}" />
          <div class="shc-title-col">
            <div class="shc-name-row">
              <span class="shc-name">${s.name}</span>
              <span class="shc-cost cost-text-${n.cost}">💰 ${n.cost}g • ${n.rarityLabel}</span>
            </div>
            <div class="shc-role-row">
              <span class="shc-role-pill">${cs[a]} ${a}</span>
              <span class="shc-role-hint">${x[a]}</span>
            </div>
            <div class="shc-types-row">
              ${r.map(v=>{var M;return`<span class="shc-type-badge" style="background:${Hn[v]}">${((M=mi[v])==null?void 0:M.icon)??"✦"} ${v}</span>`}).join("")}
              ${o.map(v=>{var M;return`<span class="shc-type-unlock">+${((M=mi[v])==null?void 0:M.icon)??"✦"} ${v} (3★)</span>`}).join("")}
            </div>
          </div>
        </div>

        ${h?`<div class="shc-weather-row" style="border-color:${l.accentColor}; color:${l.accentColor}">${l.icon} <b>${l.name}:</b> ${l.bonusSummary}</div>`:""}

        <div class="shc-stats">
          <span>❤️ <b>${n.baseStats.hp}</b></span>
          <span>⚔️ <b>${n.baseStats.atk}</b></span>
          <span>🛡️ <b>${n.baseStats.armor}</b></span>
          <span>📏 <b>${n.baseStats.range} ${n.baseStats.range===1?"casa":"casas"}</b></span>
        </div>

        <div class="shc-skill" style="border-color:${n.skill.color}">
          <div class="shc-skill-head">
            <span style="color:${n.skill.color}">✨ ${n.skill.name}</span>
            <span class="shc-pp">${n.baseStats.startMana}/${n.baseStats.maxMana} PP</span>
          </div>
          <div class="shc-skill-desc">${n.skill.description}</div>
        </div>

        <div class="shc-evo">
          <span>★ ${n.stages[0].name}</span>
          <span class="shc-evo-arr">➔</span>
          <span>★★ ${n.stages[1].name}</span>
          <span class="shc-evo-arr">➔</span>
          <span class="shc-evo-gold">★★★ ${n.stages[2].name}</span>
        </div>

        <div class="shc-pool-row tone-${f}">
          <span>📦 Pool compartilhado da partida:</span>
          <b>${d} / ${p} cópias restantes</b>
        </div>
      </div>
    `;const _=312,m=t.left+t.width/2,u=Math.max(14,Math.min(window.innerWidth-_-14,m-_/2));this.shopHoverCardEl.style.left=`${Math.round(u)}px`,this.shopHoverCardEl.classList.add("open")}triggerTrainerCardEffect(e,t=0){this.trainerCardEl.classList.remove("fx-victory","fx-damage"),this.trainerCardEl.offsetWidth,this.trainerCardEl.classList.add(e==="victory"?"fx-victory":"fx-damage");const n=document.createElement("div");n.className=`trainer-fx-pop ${e==="victory"?"pop-victory":"pop-damage"}`,n.innerHTML=e==="victory"?"<span>✨ 🏆 VITÓRIA! ✨</span>":`<span>💥 -${t} HP</span>`,this.trainerCardEl.appendChild(n),e==="damage"&&(this.damageVignetteEl.classList.remove("active"),this.damageVignetteEl.offsetWidth,this.damageVignetteEl.classList.add("active"),window.setTimeout(()=>this.damageVignetteEl.classList.remove("active"),650)),window.setTimeout(()=>{n.remove(),this.trainerCardEl.classList.remove("fx-victory","fx-damage")},e==="victory"?1600:1150)}renderRoundBanner(){if(this.engine.phase!=="round_end"||!this.engine.lastRoundSummary){this.roundBannerEl.innerHTML="";return}const e=this.engine.lastRoundSummary;this.roundBannerEl.innerHTML=`
      <div class="round-summary-banner ${e.won?"win":"lose"}">
        <div class="rs-title">${e.won?"🏆 VITÓRIA!":"💥 DERROTA!"}</div>
        <div class="rs-sub">${e.opponentName}</div>
        <div class="rs-loot">
          +${e.goldEarned}g Renda ${e.damageTaken>0?`• -${e.damageTaken} HP`:""}
          ${e.lootText.length>0?`• ${e.lootText.join(" · ")}`:""}
        </div>
      </div>
    `}renderModals(){var e,t,n;if(this.engine.phase==="victory"||this.engine.phase==="defeat"){const s=this.engine.phase==="victory";this.modalLayerEl.innerHTML=`
        <div class="modal-backdrop">
          <div class="gba-modal end-modal">
            <div class="modal-title">${s?"🏆 CAMPEÃO DA LIGA DE KANTO!":"💀 FIM DE JOGO"}</div>
            <p class="modal-desc">
              ${s?`Parabéns! Você derrotou todos os 7 líderes e rivais de Kanto na rodada ${this.engine.roundLabel}!`:`Sua equipe foi derrotada na rodada ${this.engine.roundLabel}. Ajuste sua linha de frente e tente novamente!`}
            </p>
            <div style="display:flex;gap:8px;justify-content:center">
              <button class="btn btn-fight" id="btn-play-again">🎮 Jogar Novamente</button>
              <button class="btn btn-glass" id="btn-end-menu">🏠 Voltar ao Menu</button>
            </div>
          </div>
        </div>
      `,(e=this.modalLayerEl.querySelector("#btn-play-again"))==null||e.addEventListener("click",()=>{this.selectedUid=null,this.pendingTarget=null,this.cutInPlayer.resetMatchSeen(),this.engine.startNewMatch()}),(t=this.modalLayerEl.querySelector("#btn-end-menu"))==null||t.addEventListener("click",()=>{this.onExitToMenu()});return}if(this.engine.pendingBadgeChoices){const s=this.engine.pendingBadgeChoices;this.modalLayerEl.innerHTML=`
        <div class="modal-backdrop">
          <div class="gba-modal greatball-modal">
            <div class="modal-title">🏅 MARCO DO ESTÁGIO ${this.engine.stage} — ESCOLHA UMA INSÍGNIA DE KANTO</div>
            <p class="modal-desc">Um novo estágio da Liga começou! Escolha 1 benefício tático permanente ou recurso para moldar sua estratégia:</p>
            <div class="greatball-choices">
              ${s.map(a=>`
                  <button class="gb-choice-card badge-choice-card" style="border-color:${a.color}" data-badge-pick="${a.id}">
                    <div class="badge-choice-icon" style="border-color:${a.color}">${a.icon}</div>
                    <div class="gb-name">${a.name}</div>
                    <p class="badge-choice-desc">${a.description}</p>
                  </button>
                `).join("")}
            </div>
          </div>
        </div>
      `,this.modalLayerEl.querySelectorAll("[data-badge-pick]").forEach(a=>{a.addEventListener("click",()=>{this.engine.confirmStageBadgePick(a.dataset.badgePick)})});return}if(this.engine.pendingGreatBall){const s=this.engine.pendingGreatBall.options;this.modalLayerEl.innerHTML=`
        <div class="modal-backdrop">
          <div class="gba-modal greatball-modal">
            <div class="modal-title">🔵 GREAT BALL — ENCONTRO NA GRAMA ALTA!</div>
            <p class="modal-desc">Escolha 1 Pokémon para capturar e adicionar ao seu banco:</p>
            <div class="greatball-choices">
              ${s.map(a=>{const r=at[a],o=r.stages[0],c=lt(o.dexId);return`
                    <button class="gb-choice-card cost-${r.cost}" data-gb-pick="${a}">
                      <div class="gb-cost">${cs[Mn(r.id)]} ${r.rarityLabel} • ${r.cost}g</div>
                      <img class="pixel-sprite gb-sprite" src="${c}" alt="${o.name}" />
                      <div class="gb-name">${o.name}</div>
                      <div class="shop-types">
                        ${r.types.map(l=>`<span class="mini-type" style="background:${Hn[l]}">${l}</span>`).join("")}
                      </div>
                      <div class="gb-skill">✨ ${r.skill.name}</div>
                    </button>
                  `}).join("")}
            </div>
          </div>
        </div>
      `,this.modalLayerEl.querySelectorAll("[data-gb-pick]").forEach(a=>{a.addEventListener("click",()=>{this.engine.confirmGreatBallPick(a.dataset.gbPick)})});return}if(this.clipModalOpen){const s=new Set(Rd()),a=bt.map(r=>{const o=`evo-${r.id}-2`,c=`evo-${r.id}-3`,l=`ult-${r.id}`;return`
          <div class="clip-row">
            <div class="clip-poke">
              <img class="pixel-sprite clip-thumb" src="${lt(r.stages[0].dexId)}" alt="${r.stages[0].name}" />
              <div>
                <strong>${r.stages[0].name}</strong> ➔ ${r.stages[1].name} ➔ ${r.stages[2].name}
                <div class="clip-skill-name">Ultimate: ${r.skill.name}</div>
              </div>
            </div>
            <div class="clip-actions">
              <label class="clip-upload-btn ${s.has(o)?"has-clip":""}">
                ${s.has(o)?"✅":"📁"} Evo 2★
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${o}" hidden />
              </label>
              <label class="clip-upload-btn ${s.has(c)?"has-clip":""}">
                ${s.has(c)?"✅":"📁"} Evo 3★
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${c}" hidden />
              </label>
              <label class="clip-upload-btn ${s.has(l)?"has-clip":""}">
                ${s.has(l)?"✅":"📁"} Ult
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${l}" hidden />
              </label>
              <button class="btn btn-glass btn-xs" data-test-evo="${r.id}">▶ Evo</button>
              <button class="btn btn-glass btn-xs" data-test-ult="${r.id}">▶ Ult</button>
            </div>
          </div>
        `}).join("");this.modalLayerEl.innerHTML=`
        <div class="modal-backdrop">
          <div class="gba-modal clips-modal">
            <div class="modal-header-row">
              <div class="modal-title">🎞️ CORTES DE ANIME — EVOLUÇÕES & ULTIMATES</div>
              <button class="btn btn-glass btn-sm" id="btn-close-clips">✕ Fechar</button>
            </div>
            <p class="modal-desc">
              Carregue clipes curtos do anime (<code>.mp4</code> / <code>.webm</code>) direto aqui para testar na hora,
              ou salve na pasta <code>public/cutins/</code>. Clique em <strong>▶ Evo</strong> ou <strong>▶ Ult</strong> para pré-visualizar!
            </p>
            <div class="clips-scroll">${a}</div>
          </div>
        </div>
      `,(n=this.modalLayerEl.querySelector("#btn-close-clips"))==null||n.addEventListener("click",()=>{this.clipModalOpen=!1,this.hudDirty=!0}),this.modalLayerEl.querySelectorAll("[data-clip-key]").forEach(r=>{r.addEventListener("change",()=>{var l;const o=(l=r.files)==null?void 0:l[0],c=r.dataset.clipKey;o?(Pd(c,o),this.showToast({text:`🎬 Clipe "${c}" carregado! Pronto para tocar na partida.`,tone:"success"}),this.hudDirty=!0):Cd(c)})}),this.modalLayerEl.querySelectorAll("[data-test-evo]").forEach(r=>{r.addEventListener("click",()=>{const o=at[r.dataset.testEvo];Ge.play("evolve"),this.cutInPlayer.trigger({id:`test_evo_${Date.now()}`,kind:"evolution",speciesId:o.id,pokemonName:o.stages[1].name,fromName:o.stages[0].name,dexId:o.stages[1].dexId,fromDexId:o.stages[0].dexId,shiny:o.stages[1].shiny,stars:2,title:"EVOLUÇÃO 2★!",subtitle:`${o.stages[0].name} ➔ ${o.stages[1].name}`,accentColor:o.skill.color,videoKey:`evo-${o.id}-2`})})}),this.modalLayerEl.querySelectorAll("[data-test-ult]").forEach(r=>{r.addEventListener("click",()=>{const o=at[r.dataset.testUlt];Ge.play("skill"),this.cutInPlayer.trigger({id:`test_ult_${Date.now()}`,kind:"ultimate",speciesId:o.id,pokemonName:o.stages[2].name,dexId:o.stages[2].dexId,shiny:o.stages[2].shiny,stars:3,title:o.skill.name.toUpperCase(),subtitle:`${o.stages[2].name} (3★) • ${o.types.join(" / ")}`,accentColor:o.skill.color,videoKey:`ult-${o.id}`})})});return}this.modalLayerEl.innerHTML=""}triggerLevelUpPopup(e,t){var r;Ge.play("level_up"),(r=this.trainerCard3d)==null||r.triggerReaction("victory"),this.trainerCardEl.classList.remove("level-up-flash"),this.trainerCardEl.offsetWidth,this.trainerCardEl.classList.add("level-up-flash"),window.setTimeout(()=>this.trainerCardEl.classList.remove("level-up-flash"),1200),this.levelUpTimeoutId!==null&&(window.clearTimeout(this.levelUpTimeoutId),this.levelUpTimeoutId=null);const n=this.engine.boardUnits.length,s=Math.max(0,t-n),a=s>0?`⚔️ ${n}/${t} em campo — coloque +${s} Pokémon no tabuleiro!`:`⚔️ Limite aumentado para ${t} Pokémon em campo!`;this.levelUpLayerEl.innerHTML=`
      <div class="level-up-card">
        <div class="level-up-rays"></div>
        <span class="lu-spark ls-1">✦</span>
        <span class="lu-spark ls-2">★</span>
        <span class="lu-spark ls-3">✦</span>
        <div class="level-up-badge-col">
          <div class="level-up-arrow">⬆️</div>
          <div class="level-up-num">${t}</div>
        </div>
        <div class="level-up-body">
          <div class="level-up-kicker">LEVEL UP! • NV. ${e} ➔ NV. ${t}</div>
          <div class="level-up-title">VOCÊ ALCANÇOU O NÍVEL ${t}!</div>
          <div class="level-up-sub">${a}</div>
        </div>
      </div>
    `,this.levelUpTimeoutId=window.setTimeout(()=>{const o=this.levelUpLayerEl.querySelector(".level-up-card");o==null||o.classList.add("leaving"),this.levelUpTimeoutId=window.setTimeout(()=>{this.levelUpLayerEl.innerHTML="",this.levelUpTimeoutId=null},360)},3400)}enqueuePokeballPopup(e){this.lootPopupQueue.push(e),this.lootPopupDrainTimer===null&&this.drainPokeballPopupQueue()}drainPokeballPopupQueue(){const e=this.lootPopupQueue.shift();if(!e){this.lootPopupDrainTimer=null;return}this.spawnPokeballPopup(e);const t=e.kind==="masterball"?950:460;this.lootPopupDrainTimer=window.setTimeout(()=>{this.drainPokeballPopupQueue()},t)}spawnPokeballPopup(e){var r;const t={pokeball:"loot_pokeball",greatball:"loot_greatball",ultraball:"loot_ultraball",masterball:"loot_masterball",shiny_charm:"loot_shiny_charm"};Ge.play(t[e.kind]);const n=e.kind==="shiny_charm"?"✦ ULTRARRARO • SHINY ✦":e.kind==="masterball"?"★ ITEM LENDÁRIO ★":e.kind==="ultraball"?"ÉPICO • DUPLICADOR":e.kind==="greatball"?"INCOMUM • ESCOLHA":"COMUM • CAPTURA",s=document.createElement("div");for(s.className=`loot-banner kind-${e.kind} rarity-${e.rarity}`,s.style.setProperty("--ball-color",e.color),s.style.setProperty("--ball-accent",e.accent),s.innerHTML=`
      ${e.kind==="masterball"||e.kind==="shiny_charm"?`
            <div class="loot-master-rays"></div>
            <span class="loot-spark s1">✦</span>
            <span class="loot-spark s2">★</span>
            <span class="loot-spark s3">✦</span>
          `:""}
      ${e.kind==="shiny_charm"?'<div class="loot-shiny-emblem">✨</div>':`
            <div class="loot-ball-emblem ball-${e.kind}">
              <div class="loot-ball-top">${e.kind==="masterball"?'<span class="master-m">M</span>':""}</div>
              <div class="loot-ball-band"><span class="loot-ball-btn"></span></div>
              <div class="loot-ball-bottom"></div>
            </div>
          `}
      <div class="loot-banner-body">
        <div class="loot-rarity-row">
          <span class="loot-rarity-tag">${n}</span>
          ${e.source?`<span class="loot-source">${e.source}</span>`:""}
        </div>
        <div class="loot-title">+1 ${e.name.toUpperCase()}</div>
        <div class="loot-sub">${e.subtitle}</div>
      </div>
    `,this.lootPopupLayerEl.appendChild(s);this.lootPopupLayerEl.children.length>4;)(r=this.lootPopupLayerEl.firstElementChild)==null||r.remove();const a=e.kind==="shiny_charm"||e.kind==="masterball"?4500:e.kind==="ultraball"?3200:2600;window.setTimeout(()=>{s.classList.add("leaving"),window.setTimeout(()=>s.remove(),340)},a)}clearStarterRevealTimeouts(){for(const e of this.starterRevealTimeouts)window.clearTimeout(e);this.starterRevealTimeouts=[]}triggerStarterPickAnimation(e){if(this.starterReveal)return;this.clearStarterRevealTimeouts(),this.starterReveal={option:e,phase:"shaking"},Ge.play("pokeball"),this.renderStarterDraft();const t=()=>{this.clearStarterRevealTimeouts();const s=e.speciesId;this.starterDraftLayerEl.classList.add("fading-out");const a=window.setTimeout(()=>{this.starterReveal=null,this.starterDraftRenderedKey=null,this.starterDraftLayerEl.classList.remove("active","fading-out"),this.starterDraftLayerEl.innerHTML="",this.engine.confirmStarterChoice(s)},240);this.starterRevealTimeouts.push(a)},n=window.setTimeout(()=>{if(!this.starterReveal)return;this.starterReveal={option:e,phase:"opened"},Ge.play("evolve"),this.renderStarterDraft(t);const s=window.setTimeout(()=>{t()},1350);this.starterRevealTimeouts.push(s)},520);this.starterRevealTimeouts.push(n)}renderStarterDraft(e){var r;const t=this.engine.pendingStarterChoices;if(!t&&!this.starterReveal){this.starterDraftRenderedKey!==null&&(this.starterDraftRenderedKey=null,this.starterDraftTimerEl=null,this.starterDraftLayerEl.classList.remove("active","fading-out"),this.starterDraftLayerEl.innerHTML="");return}if(this.starterReveal){const{option:o,phase:c}=this.starterReveal,l=`reveal_${o.id}_${c}`;if(this.starterDraftRenderedKey===l)return;this.starterDraftRenderedKey=l,this.starterDraftTimerEl=null,this.starterDraftLayerEl.classList.add("active");const h=Ct(o.speciesId,1),d=Mn(o.speciesId),p=_d(h.dexId,!1),f=lt(h.dexId,!1);c==="shaking"?this.starterDraftLayerEl.innerHTML=`
          <div class="starter-stage reveal-shaking" style="--ball-accent:#facc15">
            <div class="starter-kicker">ABRINDO POKÉBOLA...</div>
            <div class="starter-reveal-arena">
              <div class="starter-charge-ring"></div>
              <div class="starter-ball-3d large shaking">
                <div class="sb-top"></div>
                <div class="sb-band"><span class="sb-btn"></span></div>
                <div class="sb-bottom"></div>
              </div>
            </div>
            <div class="starter-card-mystery">QUEM SERÁ O SEU INICIAL?</div>
          </div>
        `:(this.starterDraftLayerEl.innerHTML=`
          <div class="starter-stage reveal-opened" style="--ball-accent:${o.color}" id="starter-reveal-skip">
            <div class="starter-burst-flash"></div>
            <div class="starter-kicker">★ SEU PRIMEIRO POKÉMON ★</div>
            <div class="starter-reveal-arena">
              <div class="starter-mon-halo"></div>
              <img
                class="starter-reveal-mon ${ma()==="gba"?"pixel-sprite":""}"
                src="${p}"
                onerror="this.onerror=null;this.src='${f}';"
                alt="${h.name}"
              />
            </div>
            <div class="starter-reveal-name">${h.name.toUpperCase()}!</div>
            <div class="starter-type-row">
              <span class="starter-role-chip">${cs[d]} ${d}</span>
              ${o.types.map(x=>{var _;return`<span class="starter-type-chip" style="background:${Hn[x]}">${((_=mi[x])==null?void 0:_.icon)??"✦"} ${x}</span>`}).join("")}
            </div>
            <div class="starter-reveal-hint">Entrando na Arena de Kanto... (clique para ir agora)</div>
          </div>
        `,e&&((r=this.starterDraftLayerEl.querySelector("#starter-reveal-skip"))==null||r.addEventListener("click",()=>e(),{once:!0})));return}const n=`pick_${t.map(o=>o.id).join("_")}`;if(this.starterDraftRenderedKey===n)return;this.starterDraftRenderedKey=n,this.starterDraftLayerEl.classList.add("active");const s=Math.max(0,Math.ceil(this.engine.starterPickTimer)),a=["POKÉBOLA I","POKÉBOLA II","POKÉBOLA III"];this.starterDraftLayerEl.innerHTML=`
      <div class="starter-stage">
        <div class="starter-header">
          <div class="starter-kicker">INÍCIO DA PARTIDA • LIGA DE KANTO</div>
          <h2 class="starter-heading">ESCOLHA SUA POKÉBOLA INICIAL</h2>
          <p class="starter-desc">
            Três Pokébolas misteriosas aguardam você. Escolha uma e descubra qual será o seu primeiro Pokémon da partida!
          </p>
          <div class="starter-timer-pill ${s<=3?"urgent":""}">
            ⏱️ <b id="starter-timer-val">${s}s</b>
          </div>
        </div>

        <div class="starter-balls-row">
          ${t.map((o,c)=>`
              <button
                class="starter-ball-card"
                data-starter-id="${o.speciesId}"
                style="--ball-accent:#facc15; --enter-delay:${c*90}ms"
              >
                <div class="starter-pedestal-glow"></div>
                <div class="starter-ball-wrap">
                  <div class="starter-ball-3d">
                    <div class="sb-top"></div>
                    <div class="sb-band"><span class="sb-btn"></span></div>
                    <div class="sb-bottom"></div>
                  </div>
                </div>
                <div class="starter-card-mystery">${a[c]??`POKÉBOLA ${c+1}`}</div>
                <div class="starter-mystery-sub">??? • MISTÉRIO</div>
                <div class="starter-pick-cta">ESCOLHER</div>
              </button>
            `).join("")}
        </div>
      </div>
    `,this.starterDraftTimerEl=this.starterDraftLayerEl.querySelector("#starter-timer-val"),this.starterDraftLayerEl.querySelectorAll("[data-starter-id]").forEach(o=>{o.addEventListener("click",()=>{const c=t.find(l=>l.speciesId===o.dataset.starterId);c&&this.triggerStarterPickAnimation(c)})})}destroy(){var e;cancelAnimationFrame(this.rafId),this.clearStarterRevealTimeouts(),this.lootPopupDrainTimer!==null&&(window.clearTimeout(this.lootPopupDrainTimer),this.lootPopupDrainTimer=null),this.levelUpTimeoutId!==null&&(window.clearTimeout(this.levelUpTimeoutId),this.levelUpTimeoutId=null),window.removeEventListener("resize",this.resizeHandler),window.removeEventListener("keydown",this.keydownHandler),window.removeEventListener("pointermove",this.pointerMoveHandler),window.removeEventListener("contextmenu",this.contextMenuHandler),document.body.classList.remove("holding-unit"),(e=this.trainerCard3d)==null||e.dispose(),this.trainerCard3d=null,this.boardCanvas.dispose()}}const pc={Tanque:"🛡️",Lutador:"⚔️",Atirador:"🎯",Mago:"✨"};function Tg(i,e){let t="login",n="";const s=()=>{var r,o,c,l;const a=Gt.getSavedUsernames();i.innerHTML=`
      <div class="screen-shell login-screen">
        <div class="screen-bg-decor">
          <div class="bg-pokeball-ring"></div>
          <img class="pixel-sprite float-mon fm-1" src="${lt(6)}" alt="Charizard" />
          <img class="pixel-sprite float-mon fm-2" src="${lt(9)}" alt="Blastoise" />
          <img class="pixel-sprite float-mon fm-3" src="${lt(25)}" alt="Pikachu" />
          <img class="pixel-sprite float-mon fm-4" src="${lt(150)}" alt="Mewtwo" />
        </div>

        <div class="login-card">
          <div class="hero-logo">
            <div class="hero-kicker">AUTO-BATTLER 3D • ERA GBA</div>
            <h1 class="hero-title">POKÉ<span>TACTICS</span></h1>
            <div class="hero-region">LIGA DE KANTO</div>
          </div>

          <div class="auth-tabs">
            <button class="auth-tab ${t==="login"?"active":""}" id="tab-login">🔑 Entrar</button>
            <button class="auth-tab ${t==="register"?"active":""}" id="tab-register">✨ Criar Conta</button>
          </div>

          <form class="auth-form" id="auth-form">
            <label class="field-group">
              <span>Nome do Treinador</span>
              <input
                type="text"
                id="input-username"
                placeholder="Ex.: Red, Ash, Misty..."
                maxlength="20"
                autocomplete="username"
                required
              />
            </label>
            <label class="field-group">
              <span>Senha <small>(para salvar sua Pokédex e histórico)</small></span>
              <input
                type="password"
                id="input-password"
                placeholder="Digite sua senha"
                maxlength="32"
                autocomplete="${t==="login"?"current-password":"new-password"}"
              />
            </label>

            ${n?`<div class="auth-error">⚠️ ${n}</div>`:""}

            <button type="submit" class="btn-hero btn-hero-primary">
              ${t==="login"?"⚡ Entrar na Liga":"🌟 Registrar Treinador"}
            </button>
          </form>

          ${a.length>0&&t==="login"?`
              <div class="saved-accounts">
                <span>Contas salvas neste navegador:</span>
                <div class="saved-chips">
                  ${a.map(h=>`<button type="button" class="saved-chip" data-fill-user="${h}">🧢 ${h}</button>`).join("")}
                </div>
              </div>
            `:""}

          <div class="auth-divider"><span>OU</span></div>

          <button type="button" class="btn-hero btn-hero-guest" id="btn-guest">
            🎮 Jogar sem Login (Modo Convidado)
          </button>
          <p class="guest-note">
            Com login, sua <strong>Pokédex</strong>, <strong>Shinies</strong> e estatísticas ficam salvos automaticamente no seu perfil.
          </p>
        </div>
      </div>
    `,(r=i.querySelector("#tab-login"))==null||r.addEventListener("click",()=>{t="login",n="",Ge.play("click"),s()}),(o=i.querySelector("#tab-register"))==null||o.addEventListener("click",()=>{t="register",n="",Ge.play("click"),s()}),i.querySelectorAll("[data-fill-user]").forEach(h=>{h.addEventListener("click",()=>{var p;const d=i.querySelector("#input-username");d&&(d.value=h.dataset.fillUser,(p=i.querySelector("#input-password"))==null||p.focus())})}),(c=i.querySelector("#auth-form"))==null||c.addEventListener("submit",h=>{h.preventDefault();const d=i.querySelector("#input-username").value,p=i.querySelector("#input-password").value,f=t==="login"?Gt.login(d,p):Gt.register(d,p);if(!f.ok){n=f.error??"Erro ao autenticar.",s();return}Ge.play("victory"),e.goTo("hub")}),(l=i.querySelector("#btn-guest"))==null||l.addEventListener("click",()=>{Gt.loginAsGuest(),Ge.play("click"),e.goTo("hub")})};s()}function Ag(i,e){var o,c,l,h;const t=Gt.currentAccount;if(!t)return e.goTo("login"),()=>{};const n=Gt.getPokedexCounts(),s=Math.round(n.seenNormal/n.total*100);i.innerHTML=`
    <div class="screen-shell hub-screen">
      <header class="hub-topbar">
        <div class="hub-brand">
          <span class="hub-logo">POKÉ<b>TACTICS</b> KANTO</span>
          <span class="hub-ver">MVP v0.5 • 3D ARENA</span>
        </div>

        <div class="hub-trainer-bar">
          <div class="trainer-pill-box">
            <div class="hub-avatar-3d" id="hub-trainer-3d"></div>
            <div>
              <div class="hub-user-name">${t.username}</div>
              <div class="hub-user-sub">
                ${t.isGuest?"Modo Convidado (não salvo)":`Conta Salva • ${t.stats.wins}V / ${t.stats.matchesPlayed}J`}
              </div>
            </div>
          </div>
          <button class="btn btn-customize btn-sm" id="btn-edit-trainer">
            🎨 Personalizar Treinador
          </button>
          <button class="btn btn-glass btn-sm" id="btn-logout">
            ${t.isGuest?"🔑 Fazer Login":"🚪 Sair"}
          </button>
        </div>
      </header>

      <main class="hub-main">
        <div class="hub-welcome">
          <h2>SELECIONE O MODO DE JOGO</h2>
          <p>Monte sua equipe de Kanto, ative sinergias posicionais e descubra novos Pokémon e versões Shiny em batalha!</p>
        </div>

        <div class="mode-cards-grid">
          <!-- SINGLEPLAYER (DISPONÍVEL) -->
          <div class="mode-card mode-single">
            <div class="mode-badge badge-live">● DISPONÍVEL</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite" src="${lt(6)}" alt="Charizard" />
              <img class="pixel-sprite mode-sprite-sm" src="${lt(25)}" alt="Pikachu" />
            </div>
            <h3>SINGLEPLAYER</h3>
            <p class="mode-sub">Liga de Kanto vs 7 Treinadores IA</p>
            <ul class="mode-perks">
              <li>🌿 Rodadas iniciais contra Caterpie, Rattata e Pidgey</li>
              <li>⚔️ 7 Líderes & Rivais de Kanto em arena 3D</li>
              <li>📖 Cadastra Pokémon & Shinies na Pokédex ao vê-los</li>
            </ul>
            <button class="btn-hero btn-hero-primary" id="btn-play-single">
              ⚔️ JOGAR SINGLEPLAYER
            </button>
          </div>

          <!-- MULTIPLAYER (EM BREVE) -->
          <div class="mode-card mode-multi locked">
            <div class="mode-badge badge-soon">🔒 EM BREVE</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite locked-art" src="${lt(150)}" alt="Mewtwo" />
              <img class="pixel-sprite mode-sprite-sm locked-art" src="${lt(149)}" alt="Dragonite" />
            </div>
            <h3>MULTIPLAYER</h3>
            <p class="mode-sub">Arena Online • 8 Jogadores</p>
            <ul class="mode-perks">
              <li>🌐 Salas privadas com código para jogar com amigos</li>
              <li>🏆 Fila ranqueada da Liga Índigo em tempo real</li>
              <li>🔄 Motor de combate já preparado para servidor</li>
            </ul>
            <button class="btn-hero btn-hero-locked" disabled>
              🔒 MULTIPLAYER EM BREVE
            </button>
          </div>

          <!-- POKÉDEX DO JOGO -->
          <div class="mode-card mode-dex">
            <div class="mode-badge badge-dex">📖 COLEÇÃO DO JOGO</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite" src="${lt(151)}" alt="Mew" />
              <img class="pixel-sprite mode-sprite-sm" src="${lt(26,!0)}" alt="Raichu Shiny" />
            </div>
            <h3>POKÉDEX KANTO</h3>
            <p class="mode-sub">Tipagens, Ataques & Silhuetas Shiny</p>
            <div class="dex-progress-box">
              <div class="dex-prog-row">
                <span>Descobertos</span>
                <strong>${n.seenNormal} / ${n.total} (${s}%)</strong>
              </div>
              <div class="dex-prog-bar"><div class="dex-prog-fill" style="width:${s}%"></div></div>
              <div class="dex-prog-row shiny-row">
                <span>✨ Versões Shiny</span>
                <strong>${n.seenShiny} / ${n.total}</strong>
              </div>
            </div>
            <button class="btn-hero btn-hero-dex" id="btn-open-dex">
              📖 ABRIR POKÉDEX
            </button>
          </div>
        </div>
      </main>
    </div>
  `;const a=i.querySelector("#hub-trainer-3d");let r=null;return a&&(r=new zo(a,{width:50,height:50,appearance:Gt.getTrainerAppearance(),portraitFocus:!0})),(o=i.querySelector("#btn-edit-trainer"))==null||o.addEventListener("click",()=>{Ge.play("click"),e.goTo("trainer")}),(c=i.querySelector("#btn-play-single"))==null||c.addEventListener("click",()=>{Ge.play("victory"),e.goTo("game")}),(l=i.querySelector("#btn-open-dex"))==null||l.addEventListener("click",()=>{Ge.play("click"),e.goTo("pokedex")}),(h=i.querySelector("#btn-logout"))==null||h.addEventListener("click",()=>{Gt.logout(),Ge.play("click"),e.goTo("login")}),()=>{r==null||r.dispose(),r=null}}function Pg(i,e){var c,l,h,d,p,f,x,_,m;const t=Gt.currentAccount;if(!t)return e.goTo("login"),()=>{};let n=Gt.getTrainerAppearance();i.innerHTML=`
    <div class="screen-shell trainer-studio-screen">
      <header class="dex-header trainer-studio-header">
        <div class="dex-header-left">
          <button class="btn btn-glass btn-sm" id="btn-studio-back">← Voltar ao Hub</button>
          <div class="dex-title-wrap">
            <span class="dex-led studio-led"></span>
            <h1>PERSONALIZAR TREINADOR 3D</h1>
          </div>
        </div>
        <div class="dex-header-stats">
          <span class="dex-stat-chip">🧢 <strong>${t.username}</strong></span>
        </div>
      </header>

      <main class="studio-main">
        <section class="studio-stage-panel">
          <div class="studio-stage-kicker">ARRASTE PARA GIRAR 360° • MODELO 3D KANTO</div>
          <div class="studio-3d-host" id="studio-3d-host"></div>
          <div class="studio-stage-actions">
            <button class="btn btn-glass btn-sm" id="btn-rot-left">⟲ Girar</button>
            <button class="btn btn-glass btn-sm" id="btn-emote">🎉 Comemorar</button>
            <button class="btn btn-glass btn-sm" id="btn-rot-right">Girar ⟳</button>
          </div>
        </section>

        <section class="studio-controls-panel">
          <div class="studio-group">
            <div class="studio-group-head">
              <h3>👤 PERSONAGEM</h3>
            </div>
            <div class="hat-options hat-options-2" id="gender-options">
              ${[{id:"male",label:"👦 Masculino"},{id:"female",label:"👧 Feminino"}].map(u=>`
                  <button class="hat-btn ${(n.gender??"male")===u.id?"active":""}" data-gender="${u.id}">
                    ${u.label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🎨 COR DA PELE</h3>
              <input type="color" id="picker-skin" class="studio-color-input" value="${n.skinColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-skin">
              ${Wa.map(u=>`
                  <button
                    class="color-swatch ${n.skinColor.toLowerCase()===u.hex.toLowerCase()?"active":""}"
                    data-skin="${u.hex}"
                    style="background:${u.hex}"
                    title="${u.name}"
                  ></button>
                `).join("")}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>💇 COR DO CABELO</h3>
              <input type="color" id="picker-hair" class="studio-color-input" value="${n.hairColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-hair">
              ${qa.map(u=>`
                  <button
                    class="color-swatch ${n.hairColor.toLowerCase()===u.hex.toLowerCase()?"active":""}"
                    data-hair="${u.hex}"
                    style="background:${u.hex}"
                    title="${u.name}"
                  ></button>
                `).join("")}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🧥 COR DA ROUPA & BONÉ</h3>
              <input type="color" id="picker-outfit" class="studio-color-input" value="${n.outfitColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-outfit">
              ${Xa.map(u=>`
                  <button
                    class="color-swatch ${n.outfitColor.toLowerCase()===u.hex.toLowerCase()?"active":""}"
                    data-outfit="${u.hex}"
                    style="background:${u.hex}"
                    title="${u.name}"
                  ></button>
                `).join("")}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>✂️ CORTE DE CABELO</h3>
            </div>
            <div class="hat-options hat-options-4" id="hairstyle-options">
              ${[{id:"spiky",label:"⚡ Repicado"},{id:"swept",label:"🌊 Franja"},{id:"long",label:"✨ Longo"},{id:"ponytail",label:"🎀 Rabo"}].map(u=>`
                  <button class="hat-btn ${(n.hairStyle??"spiky")===u.id?"active":""}" data-hairstyle="${u.id}">
                    ${u.label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🧢 ACESSÓRIO DE CABEÇA</h3>
            </div>
            <div class="hat-options hat-options-4" id="hat-options">
              ${[{id:"bandana",label:"🧣 Bandana"},{id:"cap",label:"🧢 Boné"},{id:"visor",label:"🕶️ Viseira"},{id:"none",label:"✨ Nenhum"}].map(u=>`
                  <button class="hat-btn ${n.hatStyle===u.id?"active":""}" data-hat="${u.id}">
                    ${u.label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="studio-footer-btns">
            <button class="btn btn-glass" id="btn-random-style">🎲 Estilo Aleatório</button>
            <button class="btn-hero btn-hero-primary" id="btn-save-trainer">💾 SALVAR E VOLTAR</button>
          </div>
        </section>
      </main>
    </div>
  `;const s=i.querySelector("#studio-3d-host"),a=new zo(s,{width:340,height:360,appearance:n,interactive:!0,showPedestal:!0}),r=()=>{a.setAppearance(n);const u=i.querySelector("#picker-skin"),v=i.querySelector("#picker-hair"),M=i.querySelector("#picker-outfit");u&&(u.value=n.skinColor),v&&(v.value=n.hairColor),M&&(M.value=n.outfitColor),i.querySelectorAll("[data-skin]").forEach(y=>y.classList.toggle("active",y.dataset.skin.toLowerCase()===n.skinColor.toLowerCase())),i.querySelectorAll("[data-hair]").forEach(y=>y.classList.toggle("active",y.dataset.hair.toLowerCase()===n.hairColor.toLowerCase())),i.querySelectorAll("[data-outfit]").forEach(y=>y.classList.toggle("active",y.dataset.outfit.toLowerCase()===n.outfitColor.toLowerCase())),i.querySelectorAll("[data-gender]").forEach(y=>y.classList.toggle("active",y.dataset.gender===(n.gender??"male"))),i.querySelectorAll("[data-hat]").forEach(y=>y.classList.toggle("active",y.dataset.hat===n.hatStyle)),i.querySelectorAll("[data-hairstyle]").forEach(y=>y.classList.toggle("active",y.dataset.hairstyle===(n.hairStyle??"spiky")))},o=u=>{n=Gt.updateTrainerAppearance(u),r()};return i.querySelectorAll("[data-gender]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click");const v=u.dataset.gender,M=n.hairStyle??"spiky";let y=M;v==="male"&&(M==="long"||M==="ponytail")?y="spiky":v==="female"&&(M==="spiky"||M==="swept")&&(y="long"),o({gender:v,hairStyle:y})})),i.querySelectorAll("[data-skin]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click"),o({skinColor:u.dataset.skin})})),i.querySelectorAll("[data-hair]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click"),o({hairColor:u.dataset.hair})})),i.querySelectorAll("[data-outfit]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click"),o({outfitColor:u.dataset.outfit})})),i.querySelectorAll("[data-hat]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click"),o({hatStyle:u.dataset.hat})})),i.querySelectorAll("[data-hairstyle]").forEach(u=>u.addEventListener("click",()=>{Ge.play("click"),o({hairStyle:u.dataset.hairstyle})})),(c=i.querySelector("#picker-skin"))==null||c.addEventListener("input",u=>{o({skinColor:u.target.value})}),(l=i.querySelector("#picker-hair"))==null||l.addEventListener("input",u=>{o({hairColor:u.target.value})}),(h=i.querySelector("#picker-outfit"))==null||h.addEventListener("input",u=>{o({outfitColor:u.target.value})}),(d=i.querySelector("#btn-rot-left"))==null||d.addEventListener("click",()=>a.rotateBy(-.75)),(p=i.querySelector("#btn-rot-right"))==null||p.addEventListener("click",()=>a.rotateBy(.75)),(f=i.querySelector("#btn-emote"))==null||f.addEventListener("click",()=>{Ge.play("loot_pokeball"),a.triggerReaction("victory")}),(x=i.querySelector("#btn-random-style"))==null||x.addEventListener("click",()=>{Ge.play("reroll");const u=["male","female"],v=["bandana","cap","visor","none"],M=u[Math.floor(Math.random()*u.length)],y=M==="male"?["spiky","swept"]:["long","ponytail"];o({gender:M,skinColor:Wa[Math.floor(Math.random()*Wa.length)].hex,hairColor:qa[Math.floor(Math.random()*qa.length)].hex,outfitColor:Xa[Math.floor(Math.random()*Xa.length)].hex,hatStyle:v[Math.floor(Math.random()*v.length)],hairStyle:y[Math.floor(Math.random()*y.length)]}),a.triggerReaction("victory")}),(_=i.querySelector("#btn-studio-back"))==null||_.addEventListener("click",()=>{Ge.play("click"),e.goTo("hub")}),(m=i.querySelector("#btn-save-trainer"))==null||m.addEventListener("click",()=>{Ge.play("victory"),e.goTo("hub")}),()=>{a.dispose()}}const Rg={Tanque:{badgeClass:"role-tank",summary:"Segura o dano inimigo e protege a equipe (baixo dano)",idealPos:"Linha de Frente (Fileiras 1–2)"},Lutador:{badgeClass:"role-fighter",summary:"Combate direto com pressão física e resistência média",idealPos:"Linha de Frente / Flanco (Fileiras 1–2)"},Atirador:{badgeClass:"role-marksman",summary:"Alto dano contínuo à distância; frágil se focado",idealPos:"Linha de Trás (Fileiras 3–4)"},Mago:{badgeClass:"role-mage",summary:"Alto impacto em habilidades mágicas e controle",idealPos:"Linha de Trás (Fileiras 3–4)"}};function Cg(i){return i<=1?{label:"Ataque de Perto (Corpo a Corpo • 1 casa)",shortTag:"🗡️ De Perto",isMelee:!0}:i===2?{label:"Curta / Média Distância (2 casas)",shortTag:"⚡ Curta Dist.",isMelee:!1}:i===3?{label:"Média Distância (3 casas)",shortTag:"🏹 Média Dist.",isMelee:!1}:{label:`Ataque de Longe (${i} casas)`,shortTag:`🎯 De Longe (${i})`,isMelee:!1}}function Lg(i,e,t){switch(i){case"single":return"Alvo Único";case"aoe":return`Área (raio ${e??1})`;case"chain":return`Cadeia (${t??2} alvos)`;case"shield_aoe":return`Escudo + Área (raio ${e??1})`;case"self_heal_aoe":return`Autocura + Área (raio ${e??1})`;case"ally_heal_aoe":return`Cura Aliados (raio ${e??2}) + Dano`;case"global":return"Global (todo o campo)"}}function Ig(i,e){const t=Gt.currentAccount;if(!t){e.goTo("login");return}let n="all",s=bt[0].id;const a=()=>{var u;const r=Gt.getPokedexCounts(),o=t.pokedex,c=bt.filter(v=>{const M=o[v.id];return n==="all"?!0:n==="seen"?!!(M!=null&&M.seenNormal):n==="shiny"?!!(M!=null&&M.seenShiny):n==="Tanque"||n==="Lutador"||n==="Atirador"||n==="Mago"?!!(M!=null&&M.seenNormal)&&Mn(v.id)===n:v.cost===n});c.length>0&&!c.some(v=>v.id===s)&&(s=c[0].id);const l=at[s]??bt[0],h=o[l.id],d=!!(h!=null&&h.seenNormal),p=!!(h!=null&&h.seenShiny),f=Mn(l.id),x=c.length===0?'<div class="dex-empty">Nenhum Pokémon registrado neste filtro ainda. Jogue partidas para descobrir novos Pokémon!</div>':c.map(v=>{const M=o[v.id],y=!!(M!=null&&M.seenNormal),E=!!(M!=null&&M.seenShiny),T=v.stages[0],g=lt(T.dexId,!1),S=v.id===l.id,L=Mn(v.id);return`
                <button
                  class="dex-tile cost-${v.cost} ${S?"selected":""} ${y?"discovered":"undiscovered"}"
                  data-dex-id="${v.id}"
                >
                  <div class="dex-tile-top">
                    <span class="dex-cost-pill cost-text-${v.cost}">${v.cost}g${y?` · ${pc[L]}`:""}</span>
                    <span class="dex-shiny-flag ${E?"unlocked":""}" title="${E?"Shiny Registrado!":"Shiny não registrado"}">✨</span>
                  </div>
                  <div class="dex-tile-sprite-wrap">
                    <img
                      class="pixel-sprite dex-tile-sprite ${y?"":"silhouette-black"}"
                      src="${g}"
                      alt="${y?T.name:"???"}"
                    />
                  </div>
                  <div class="dex-tile-name">${y?T.name:"???"}</div>
                  <div class="dex-tile-sub">
                    ${y?v.types.map(R=>`<span class="mini-type" style="background:${Hn[R]}">${R}</span>`).join(""):`<span class="dex-locked-tag">${v.rarityLabel}</span>`}
                  </div>
                </button>
              `}).join("");let _="";if(d){const v=l.stages[0],M=lt(v.dexId,!1),y=lt(v.dexId,!0),E=Rg[f],T=Cg(l.baseStats.range),g=tn(l.id,1),S=ds(l.id),L=[...g,...S],R=ga.filter(j=>L.some(le=>j.favoredTypes.includes(le))),A=l.skill,C=[];A.shieldAmount&&C.push(`🛡️ Escudo ${A.shieldAmount}`),A.healAmount&&C.push(`💚 Cura ${A.healAmount}`),A.stunSeconds&&C.push(`💫 Atordoa ${A.stunSeconds}s`),A.rootSeconds&&C.push(`🌿 Prende ${A.rootSeconds}s`),A.applyBurn&&C.push(`🔥 Queima ${A.applyBurn}/s`),A.attackSpeedBuff&&C.push(`⚡ +${Math.round(A.attackSpeedBuff*100)}% Vel. Atq`);const O=l.baseStats.hp,D=Math.round(O*1.7),G=Math.round(O*2.65),W=l.baseStats.atk,B=Math.round(W*1.5),J=Math.round(W*2.2),$=l.baseStats.armor,X=$+4,ie=$+8,be=A.basePower,De=Math.round(be*1.45),K=Math.round(be*2.15),de=L.map(j=>{const le=mi[j];if(!le)return"";const se=le.tiers.map($e=>$e.count).join("/"),he=S.includes(j);return`
            <div class="dex-syn-row">
              <span class="dex-syn-pill" style="background:${Hn[j]}">${le.icon} ${j} (${se})${he?" · 3★":""}</span>
              <span class="dex-syn-desc">${le.tiers[0].summary}</span>
            </div>
          `}).filter(Boolean).join("");_=`
        <div class="dex-detail-card">
          <div class="dex-detail-header">
            <div>
              <div class="dex-detail-rarity cost-text-${l.cost}">
                ${l.rarityLabel.toUpperCase()} • CUSTO ${l.cost} OURO
              </div>
              <h2 class="dex-detail-name">${v.name}</h2>
              <div class="dex-detail-types">
                ${g.map(j=>{var le;return`<span class="type-badge" style="background:${Hn[j]}">${((le=mi[j])==null?void 0:le.icon)??"✦"} ${j}</span>`}).join("")}
                ${S.map(j=>{var le;return`<span class="type-badge type-unlock-hint" title="Desbloqueado na última evolução (3★)">+${((le=mi[j])==null?void 0:le.icon)??"✦"} ${j} (3★)</span>`}).join("")}
              </div>
            </div>
            <div class="dex-seen-count">Avistado ${(h==null?void 0:h.timesSeen)??1}×</div>
          </div>

          <!-- Tactical Match Role, Distance & Ideal Board Position -->
          <div class="dex-tactical-box">
            <div class="dex-tactical-badges">
              <span class="dex-role-pill ${E.badgeClass}">${pc[f]} ${f.toUpperCase()}</span>
              <span class="dex-dist-pill ${T.isMelee?"dist-melee":"dist-ranged"}">${T.shortTag}</span>
            </div>
            <div class="dex-tactical-lines">
              <div><b>Função na Partida:</b> ${E.summary}</div>
              <div><b>Tipo de Ataque:</b> ${T.label}</div>
              <div><b>Posição Ideal:</b> ${E.idealPos}</div>
            </div>
          </div>

          <!-- Normal vs Shiny Showcase (Shiny = Black Silhouette until registered in match!) -->
          <div class="dex-forms-compare">
            <div class="dex-form-box form-normal">
              <div class="form-label">FORMA NORMAL</div>
              <img class="pixel-sprite dex-form-sprite" src="${M}" alt="${v.name}" />
              <div class="form-status ok">✔ Registrado</div>
            </div>

            <div class="dex-form-box form-shiny ${p?"shiny-unlocked":"shiny-locked"}">
              <div class="form-label">✨ FORMA SHINY</div>
              <img
                class="pixel-sprite dex-form-sprite ${p?"shiny-glow":"silhouette-black"}"
                src="${y}"
                alt="${p?`${v.name} Shiny`:"Shiny ???"}"
              />
              <div class="form-status ${p?"gold":"locked"}">
                ${p?"✨ SHINY REGISTRADO!":"??? — Aviste Shiny em partida"}
              </div>
            </div>
          </div>

          <!-- Basic Attack + Special Move -->
          <div class="dex-section dex-basic-box">
            <div class="dex-sec-title">⚔️ ATAQUE BÁSICO: ${(l.basicAttackName??"Ataque Básico").toUpperCase()}</div>
            <div class="dex-basic-meta">
              <span>Estilo: <b>${T.isMelee?"Corpo a Corpo":"À Distância"}</b></span>
              <span>Vel. Ataque: <b>${l.baseStats.attackSpeed.toFixed(2)}/s</b></span>
              <span>Alcance: <b>${l.baseStats.range} ${l.baseStats.range===1?"casa":"casas"}</b></span>
            </div>
          </div>

          <div class="dex-section dex-attack-box" style="border-color: ${A.color}">
            <div class="dex-sec-title" style="color: ${A.color}">
              ✨ ATAQUE ESPECIAL: ${A.name.toUpperCase()} (${l.baseStats.startMana}/${l.baseStats.maxMana} PP)
            </div>
            <p class="dex-attack-desc">${A.description}</p>
            <div class="dex-attack-meta">
              <span>Alvo: <b>${Lg(A.targetMode,A.radius,A.chainCount)}</b></span>
              <span>Poder: <b>${be} / ${De} / ${K}</b></span>
            </div>
            ${C.length>0?`<div class="dex-skill-extras">${C.map(j=>`<span class="dex-extra-chip">${j}</span>`).join("")}</div>`:""}
          </div>

          <!-- Evolution Chain -->
          <div class="dex-section">
            <div class="dex-sec-title">CADEIA EVOLUTIVA (1★ ➔ 2★ ➔ 3★)</div>
            <div class="dex-evo-chain">
              ${l.stages.map((j,le)=>{const se=!!j.shiny,he=se&&!p;return`
                    <div class="evo-node">
                      <span class="evo-stars star-${le+1}">${"★".repeat(le+1)}</span>
                      <img
                        class="pixel-sprite evo-node-sprite ${he?"silhouette-black":""}"
                        src="${lt(j.dexId,se)}"
                        alt="${he?"Shiny ???":j.name}"
                      />
                      <span class="evo-node-name">${he?"??? ★":j.name}</span>
                    </div>
                  `}).join('<span class="evo-arrow">➔</span>')}
            </div>
          </div>

          <!-- Star Progression Table -->
          <div class="dex-section">
            <div class="dex-sec-title">ESCALA DE ATRIBUTOS NA PARTIDA (1★ / 2★ / 3★)</div>
            <div class="dex-scale-grid">
              <div>❤️ HP: <b>${O}</b> / <b>${D}</b> / <b class="star-3">${G}</b></div>
              <div>⚔️ ATK: <b>${W}</b> / <b>${B}</b> / <b class="star-3">${J}</b></div>
              <div>🛡️ ARM: <b>${$}</b> / <b>${X}</b> / <b class="star-3">${ie}</b></div>
              <div>✨ AP Base: <b>${l.baseStats.ap}</b> · PP: <b>${l.baseStats.startMana}/${l.baseStats.maxMana}</b></div>
            </div>
          </div>

          <!-- Synergies & Weather Connections -->
          <div class="dex-section">
            <div class="dex-sec-title">🔗 SINERGIAS & CLIMAS QUE FAVORECEM</div>
            ${de?`<div class="dex-syn-list">${de}</div>`:""}
            ${R.length>0?`<div class="dex-weather-chips">${R.map(j=>`<span class="dex-weather-chip" style="border-color:${j.accentColor}; color:${j.accentColor}" title="${j.description}">${j.icon} ${j.name} (${j.bonusSummary})</span>`).join("")}</div>`:'<div class="dex-weather-none">Sem bônus específico de clima da arena.</div>'}
          </div>
        </div>
      `}else{const v=l.stages[0];_=`
        <div class="dex-detail-locked">
          <div class="dex-detail-rarity cost-text-${l.cost}">
            ${l.rarityLabel.toUpperCase()} • CUSTO ${l.cost} OURO
          </div>
          <div class="dex-silhouette-stage">
            <img
              class="pixel-sprite dex-big-sprite silhouette-black"
              src="${lt(v.dexId)}"
              alt="Desconhecido"
            />
          </div>
          <h2 class="dex-detail-name">??? (NÃO DESCOBERTO)</h2>
          <p class="dex-locked-desc">
            Este Pokémon ainda não foi avistado em batalha.<br /><br />
            Jogue no modo <strong>Singleplayer</strong> — assim que ele aparecer em campo (no seu time ou no do adversário),
            sua função tática, alcance, sinergias e ataques serão <strong>registrados automaticamente</strong> na Pokédex!
          </p>
        </div>
      `}const m=[{id:"all",label:`Todos (${r.total})`},{id:"seen",label:`Descobertos (${r.seenNormal})`},{id:"shiny",label:`✨ Shinies (${r.seenShiny})`},{id:"Tanque",label:"🛡️ Tanques"},{id:"Lutador",label:"⚔️ Lutadores"},{id:"Atirador",label:"🎯 Atiradores"},{id:"Mago",label:"✨ Magos"},{id:1,label:"1g"},{id:2,label:"2g"},{id:3,label:"3g"},{id:4,label:"4g"},{id:5,label:"5g"}];i.innerHTML=`
      <div class="screen-shell dex-screen">
        <header class="dex-header">
          <div class="dex-header-left">
            <button class="btn btn-glass btn-sm" id="btn-dex-back">← Voltar ao Menu</button>
            <div class="dex-title-wrap">
              <span class="dex-led"></span>
              <h1>POKÉDEX — POKÉTACTICS KANTO</h1>
            </div>
          </div>
          <div class="dex-header-stats">
            <span class="dex-stat-chip">📖 Descobertos: <b>${r.seenNormal}/${r.total}</b></span>
            <span class="dex-stat-chip chip-shiny">✨ Shinies: <b>${r.seenShiny}/${r.total}</b></span>
          </div>
        </header>

        <div class="dex-filters">
          ${m.map(v=>`
              <button class="dex-filter-btn ${n===v.id?"active":""}" data-filter="${v.id}">
                ${v.label}
              </button>
            `).join("")}
        </div>

        <div class="dex-body">
          <div class="dex-grid">${x}</div>
          <aside class="dex-detail-pane">${_}</aside>
        </div>
      </div>
    `,(u=i.querySelector("#btn-dex-back"))==null||u.addEventListener("click",()=>{Ge.play("click"),e.goTo("hub")}),i.querySelectorAll("[data-filter]").forEach(v=>{v.addEventListener("click",()=>{const M=v.dataset.filter;n=M==="all"||M==="seen"||M==="shiny"||M==="Tanque"||M==="Lutador"||M==="Atirador"||M==="Mago"?M:Number(M),Ge.play("click"),a()})}),i.querySelectorAll("[data-dex-id]").forEach(v=>{v.addEventListener("click",()=>{s=v.dataset.dexId,Ge.play("click"),a()})})};a()}const pi=document.getElementById("app");if(pi){let i=null,e=null;const t=s=>{i&&(i.destroy(),i=null),e&&(e(),e=null),pi.innerHTML="",s==="login"?Tg(pi,{goTo:t}):s==="hub"?e=Ag(pi,{goTo:t}):s==="trainer"?e=Pg(pi,{goTo:t}):s==="pokedex"?Ig(pi,{goTo:t}):s==="game"&&(i=new Eg(pi,()=>t("hub")))},n=Gt.currentAccount?"hub":"login";t(n)}
