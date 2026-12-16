// Artwork in local coordinates. Each fisher's grip is (108,114).
const svg=(v,b,c='')=>'<svg class="'+c+'" viewBox="'+v+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke="#512e27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none">'+b+'</svg>';
const path=(d,f='none',a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const oval=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const thin='stroke-width="1.5"',none='stroke="none"',milk='#fff6d6',gold='#ffc347',skin='#ffd1a1';
function fisher(girl=false,color=0,head=false){
 const [base,shade,light]=[['#52bdb0','#267a80','#a4ead0'],['#ff8174','#bd4c50','#ffbf96'],['#ac8be9','#7052a5','#e1cbff'],['#ffd251','#ef8b32','#fff7a3'],['#68bafa','#405596','#acf1ff']][color];
 const hair=girl?'#873d30':'#68352a',shine=girl?'#d47349':'#a35836';
 const boot='<path d="M49 140v16q0 5 5 5h21q6 0 4-7-1-7-10-7v-8Z" fill="#ae5738"/><path d="M49 155q10 2 30 0v4q0 4-5 4H54q-5 0-5-4Z" fill="#734031"/><path d="M48 141v5q8 3 22 0v-6Z" fill="#ffbd53"/><path d="M67 151l4-1" stroke="#ffbe77"/>';
 const eye='<ellipse rx="5.4" ry="8.2" fill="#351e24" stroke-width="1.6"/><ellipse cy="4" rx="3.6" ry="2.6" fill="#994627" stroke="none"/><circle cx="1.5" cy="-4" r="2.3" fill="white" stroke="none"/><circle cx="-2" cy="3" r="1" fill="#ffdd8e" stroke="none"/>';
 const h=(girl?path("M41 67C8 52 6 85 17 94q-3 6-9 5 6 10 18 7-4 6-8 6 31 12 37-25L76 65Z",hair)+path('M20 92q-8-18 9-20-9 7-9 20M37 94q-1 13-12 14l8-11',shine,none)+oval(38,81,7,11,base):'')+
 path('M26 65Q21 31 65 32q52-4 46 39l4 9-7-1q1 6-6 11L62 99q-6 8-18 5l2-5q-13 2-18-11l-6 1 4-11-6-4Z',hair)+
 path('M47 58Q99 29 105 65C110 83 108 97 78 99Q48 100 43 83C33 85 31 67 46 71Z',skin)+
 path('M40 75q4-3 6 3m12 11q10 11 34 6-38 12-41-13Z','#f69a71',none)+
 path('M51 77q-9-5-10-16 0-23 31-24 36-1 42 29-8-2-14-11l2 10Q91 63 84 53q-2 11-20 15l4-9q-8 3-13 13l-2 10Z',hair)+
 path('M31 60q-2 12 6 17l-2-9 6 2-3-13M57 61l6-13 11-1-4 6-4-1ZM76 48l7 1-6 9 2-6-6 2ZM31 83q3 11 12 11l-9-11',shine,none)+
 oval(60,85,7,3.8,'#f58971',none)+oval(102,84,5.3,3.3,'#f58971',none)+
 '<g class="eyes"><g transform="translate(69 77)">'+eye+'</g><g transform="translate(97 76) scale(.85 1)">'+eye+'</g>'+(girl?path('M63 71l-3-2m41 2 3-3'):'')+'</g>'+
 path('M81 86q3 4 7-1','none','stroke-width="2"')+path('M58 84l-1 2m5-2-1 2m38-2-1 1','none','stroke="#ffd0a1" stroke-width="1.4"')+
 // stitched sun hat, enamel fish pin
 path('M19 40Q18 2 62 5q44 0 46 36Z','#ffc962')+
 path('M26 30Q32 6 66 8L54 14Q40 15 34 32','#ffe899',none)+
 path('M19 33Q59 20 106 32l3 11H19Z',base)+path('M23 39l-5 5 90-3-2-5q-52-6-83 3',shade,none)+
 path('M12 42Q36 33 72 35q48 0 55 12c7 13-22 14-38 8Q67 49 23 57 2 58 5 49Z','#ffcd68')+
 path('M12 46Q47 32 104 42M41 18l7-3','none','stroke="#fff4b4" stroke-width="4"')+
 path('M76 51q31-2 47-1 2 10-28 5Z','#c47a35',thin)+
 path('M29 28l-9-3 3 8-1 7 8-5c6 3 14 0 15-6-2-5-12-6-16-1Z','#ff8961','stroke-width="2"')+oval(40,29,1.4,1.4,'#381815',none)+path('M31 31l1 2','#fff', 'stroke="#ffdf81"');
 if(head)return h;
 return '<g transform="translate(21 -3)">'+boot+'</g>'+
 path('M49 125l43-1 1 17q-9 5-20 1H51Z','#294764')+boot+
 path('M45 98Q20 90 18 114l-2 14q0 9 17 10l14-2Z','#b15d34')+
 path('M18 106q-4 5-3 10l23 5 5-12q-14-8-25-3Z','#eea84c')+
 path('M23 111l-1 11h6l2-10Z',gold,thin)+
 path('M48 89q-15 18-6 43 18 10 49 0L88 96Z',base)+
 path('M46 114l-4 16q17 9 47 0l-1-7q-28 6-42-9Z',shade,none)+
 path('M47 94q4 20 35 12l-4-14Z',milk)+
 path('M55 107v24l31-1-2-24-8 2-1 6H63v-7Z','#5683ac',thin)+
 oval(59,116,2.6,2.6,gold,thin)+oval(80,116,2.6,2.6,gold,thin)+
 path('M43 97q-10 8-7 30l6 3 8-27Z','#ed9b4a')+
 path('M82 112q4 12 21 8l5-12-18-6Z',shade)+oval(106,111,7,7,skin)+
 '<g class="face">'+h+'</g>'+
 path('M61 108Q52 125 75 127l19-2-2-16-19 3',base)+path('M62 116q0 13 30 4l1 4q-32 9-31-8',shade,none)+
 path('M67 111l6 3','none','stroke="'+light+'" stroke-width="3"')+
 oval(99,116,9,8,skin)+path('M85 108q-1 9 3 18l8-2-3-17Z',milk)+
 path('M100 112q2-2 4 0','none','stroke="#fff3bf"');
}
function portrait(g,c){return svg('0 0 130 106',fisher(g,c,true))}
const icons={
coin:oval(32,32,26,27,'#db7a1e')+oval(32,29,25,25,'#ffda47')+oval(32,29,18,18,'#ffaf15','stroke="#e18018"')+path('M32 13l4 10 11 4-11 5-4 11-5-11-10-5 10-4Z','#fff58c',none)+path('M13 23q2-7 9-10','none','stroke="white" stroke-width="4"'),
bag:path('M22 17Q21 1 33 3q12 0 10 15','#d18446')+path('M13 32Q5 29 4 38l1 13 9 2h38l7-3V35l-10-1','#b55c32')+path('M11 24q0-14 21-14t21 16v26q-2 7-21 7t-21-7Z','#f09a3d')+path('M12 28l41 1v9L11 37Z','#bd6334',none)+path('M9 24Q8 9 32 9t23 15l-3 6q-21 8-39 0Z','#ffb952')+path('M19 41h26v14H19Z','#d1702e')+path('M18 40h28v6H18Z','#ffda76',thin)+path('M27 24h10v13H27Z',milk)+path('M18 19q2-4 10-4','none','stroke="#fff2af" stroke-width="4"'),
shop:path('M9 24h46v33H9Z','#c47943')+path('M15 28h34v17H15Z','#654337')+path('M6 44h52v6H6Z','#ffce75')+path('M4 22L13 7h38l9 15v5q-6 10-14 0-7 10-14 0-7 10-14 0-7 9-14 0Z','#ff745d')+path('M18 26l5-17h6l2 17q-6 9-13 0M33 26l1-17h7l5 17q-7 9-13 0',milk,none)+path('M15 14h33','none','stroke="white" opacity=".45"')+oval(27,40,7,4,'#91dcd2',thin)+path('M32 40l7-5v8Z','#91dcd2',thin),
book:path('M9 12Q9 6 17 6h33v44l4 6H15q-6 0-6-7Z','#327593')+path('M13 43h39v12H15q-11-4-2-12Z',milk)+path('M10 14q0-6 7-6h36v37H15l-5 2Z','#53bac6')+path('M18 10v33M26 51h24','none',thin)+path('M36 47v14l5-3 5 3V47','#ff7a60',thin)+path('M39 22l9-4-2 8 2 7-9-3q-9 5-16-4 7-10 16-4Z',milk,'stroke-width="2"')+oval(30,25,1.6,1.6,'#563630',none),
quest:path('M21 14H5Q3 36 26 36M43 14h16q0 22-21 22','none','stroke-width="6"')+path('M21 14H5Q3 36 26 36M43 14h16q0 22-21 22','none','stroke-width="2.6" stroke="#ffc03a"')+path('M14 9h36Q49 34 36 39l2 9h5v6H21v-6h5l2-9Q15 34 14 9Z','#ffa41b')+path('M16 11h30q-3 22-16 25Q18 34 16 11Z','#ffda43',none)+path('M32 13l3 7 8 1-6 6 1 7-6-4-7 4 2-7-6-6 8-1Z',milk,'stroke="#e5831c" stroke-width="1.5"')+path('M16 50h32v9H16Z','#c47d3a')+path('M13 6h38v6H13Z','#ffe766'),
worm:path('M11 47C-2 24 24 19 31 38s24 2 15-16','none','stroke-width="17"')+path('M11 47C-2 24 24 19 31 38s24 2 15-16','none','stroke-width="11" stroke="#ff8e81"')+oval(43,17,13,12,'#ffa194')+oval(39,16,2,3,'#412420',none)+oval(48,15,2,3,'#412420',none)+path('M41 21q4 3 6-1M14 32l-3-6m15 5-6 6m18 4-1 8m8-13 7 1','none',thin),
lure:path('M26 36Q15 64 5 46l2-6 5 5M44 30q9 22-5 18l-3-6 6 2','none','stroke-width="3"')+path('M18 30Q21 5 54 11q9 17-27 27l-14 3Z','#55ced0')+path('M37 16Q49 5 54 13l-2 9q-13 1-15-6','#ff7972',none)+oval(47,15,3,3,milk,thin)+path('M24 26l6 2m-1-8 6 4','none','stroke="#fffedf" stroke-width="3"'),
corn:oval(21,38,14,15,gold)+oval(41,35,15,15,'#ffe44d')+oval(28,22,14,13,'#ffcd28')+path('M21 21l4-5m13 17 3-5','none','stroke="white" stroke-width="4"'),
star:path('M32 3l9 18 20 3-14 15 3 19-18-9-18 9 3-19L3 24l20-3Z',gold)+path('M32 12l-7 14-12 2','none','stroke="#fff69d" stroke-width="4"'),
sun:oval(32,32,18,18,gold)+path('M32 3v5m0 48v5M3 32h5m48 0h5M11 11l5 5m32 32 5 5M11 53l5-5m32-32 5-5','none','stroke="#ffae20" stroke-width="5"'),
moon:path('M40 6A26 26 0 1 0 58 43Q24 49 40 6Z',gold)+path('M48 9l4 10 9 3-9 3-4 10-3-10-9-3 9-3Z',milk,thin),
bob:path('M29 24V4h6v20M29 49v10h6V49Z','#f25937')+oval(32,35,18,18,milk)+path('M14 35a18 18 0 0 1 36 0Z','#ff5844')+path('M22 29l4-5','none','stroke="white" stroke-width="4"'),
gear:'<g stroke-width="8" stroke="#603b2a">'+oval(32,32,19,19,'#fff1b5')+Array.from({length:8},(_,i)=>path('M32 10V4','none','transform="rotate('+i*45+' 32 32)"')).join('')+oval(32,32,6,6,milk)+'</g>',
close:path('M17 17l30 30m0-30L17 47','none','stroke-width="9"'),
rod:path('M10 55Q34 12 57 10','none','stroke-width="7"')+path('M10 55Q34 12 57 10','none','stroke="#ffba4b" stroke-width="3.5"')+path('M7 53l7 5 13-21-7-5Z','#ae643d')+oval(28,43,8,8,'#83d9d9')+oval(28,43,3,3,milk,thin)+path('M57 12v25','none',thin)+oval(56,40,5,7,'#ff664d',thin),
};
const icon=k=>svg('0 0 64 64',icons[k],'ico');
