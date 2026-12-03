/* Clean "memoji"-style avatars. makeBoy(uid) / makeGirl(uid) -> SVG string */
(function(root){
var HEART='M0 4 C-7 -1 -5 -7 0 -3 C5 -7 7 -1 0 4 Z';

function tears(){
  return '<g class="tears">'
  +'<path class="tear" d="M70 122 C66 131 66 136 70 136 C74 136 74 131 70 122Z" fill="#9bd7ff" stroke="#62b4ec" stroke-width="1"/>'
  +'<path class="tear t2" d="M130 122 C126 131 126 136 130 136 C134 136 134 131 130 122Z" fill="#9bd7ff" stroke="#62b4ec" stroke-width="1"/>'
  +'</g>';
}

function makeBoy(u){
return ''
+'<svg class="av" viewBox="0 0 200 240" aria-hidden="true"><defs>'
+'<radialGradient id="bs'+u+'" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#ffdcb9"/><stop offset="1" stop-color="#f3bf96"/></radialGradient>'
+'<linearGradient id="bh'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a4326"/><stop offset="1" stop-color="#442a16"/></linearGradient>'
+'<linearGradient id="bt'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5aa8"/><stop offset="1" stop-color="#1f3d7a"/></linearGradient>'
+'</defs>'
+'<g class="body">'
 +'<path d="M16 240 C18 202 50 186 100 186 C150 186 182 202 184 240Z" fill="url(#bt'+u+')"/>'
 +'<path d="M84 150 L84 188 Q100 200 116 188 L116 150Z" fill="#eebb92"/>'
 +'<path d="M84 150 Q100 172 116 150Z" fill="#d9a07a" opacity=".6"/>'
 +'<path d="M82 188 Q100 212 118 188 Q100 198 82 188Z" fill="#eebb92"/>'
 +'<path d="M76 184 L100 194 L92 216 L64 198Z" fill="#3a68b8" stroke="#1f3d7a" stroke-width="1.4" stroke-linejoin="round"/>'
 +'<path d="M124 184 L100 194 L108 216 L136 198Z" fill="#3a68b8" stroke="#1f3d7a" stroke-width="1.4" stroke-linejoin="round"/>'
 +'<circle cx="100" cy="222" r="2.6" fill="#162b58"/>'
+'</g>'
+'<g class="head">'
 +'<circle cx="44" cy="112" r="10" fill="#f0b890"/><circle cx="44" cy="112" r="5" fill="#e3a47c"/>'
 +'<circle cx="156" cy="112" r="10" fill="#f0b890"/><circle cx="156" cy="112" r="5" fill="#e3a47c"/>'
 +'<path d="M42 100 C42 62 66 40 100 40 C134 40 158 62 158 100 C158 134 138 166 100 166 C62 166 42 134 42 100Z" fill="url(#bs'+u+')"/>'
 +'<circle cx="66" cy="132" r="10" fill="#ff8f8f" opacity=".28"/><circle cx="134" cy="132" r="10" fill="#ff8f8f" opacity=".28"/>'
 /* eyes */
 +'<g class="eyes-n"><ellipse cx="78" cy="112" rx="6.6" ry="8.2" fill="#2a170d"/><ellipse cx="122" cy="112" rx="6.6" ry="8.2" fill="#2a170d"/>'
  +'<circle cx="80.3" cy="108.6" r="2.7" fill="#fff"/><circle cx="124.3" cy="108.6" r="2.7" fill="#fff"/>'
  +'<circle cx="75.8" cy="115.6" r="1.3" fill="#fff" opacity=".85"/><circle cx="119.8" cy="115.6" r="1.3" fill="#fff" opacity=".85"/></g>'
 +'<g class="eyes-love" fill="#e63e6d"><g transform="translate(78 112) scale(2.5)"><path class="hb" d="'+HEART+'"/></g><g transform="translate(122 112) scale(2.5)"><path class="hb" d="'+HEART+'"/></g></g>'
 /* brows */
 +'<g class="brows-n" fill="none" stroke="#4a2d18" stroke-width="5" stroke-linecap="round"><path d="M64 95 Q78 86 92 92"/><path d="M108 92 Q122 86 136 95"/></g>'
 +'<g class="brows-sad" fill="none" stroke="#4a2d18" stroke-width="5" stroke-linecap="round"><path d="M64 98 Q78 96 92 86"/><path d="M108 86 Q122 96 136 98"/></g>'
 /* nose */
 +'<path d="M100 120 Q95 131 102 132" fill="none" stroke="#d99b74" stroke-width="2.6" stroke-linecap="round"/>'
 /* mouth */
 +'<g class="mouth-n"><path d="M82 139 Q100 158 118 139" fill="none" stroke="#a9504c" stroke-width="3.6" stroke-linecap="round"/>'
  +'<path d="M82 139 Q100 158 118 139 Q100 146 82 139Z" fill="#fff" opacity=".9"/>'
  +'<path d="M82 139 Q100 158 118 139" fill="none" stroke="#a9504c" stroke-width="3.6" stroke-linecap="round"/></g>'
 +'<path class="mouth-sad" d="M86 150 Q100 138 114 150" fill="none" stroke="#a9504c" stroke-width="3.6" stroke-linecap="round"/>'
 +'<g class="mouth-love"><path d="M80 138 Q100 168 120 138 Q100 145 80 138Z" fill="#a8404b"/><path d="M85 139.4 Q100 146 115 139.4 L113 145 Q100 150 87 145Z" fill="#fff"/><path d="M92 156 Q100 150 108 156 Q100 162 92 156Z" fill="#e0707a"/></g>'
 +tears()
 /* hair */
 +'<path d="M36 108 C26 66 42 28 84 20 C118 12 158 26 164 64 C168 84 164 100 160 112 C156 96 152 86 146 80 C134 86 120 76 108 72 C96 82 78 82 64 76 C54 86 46 98 40 112Z" fill="url(#bh'+u+')"/>'
 +'<g fill="url(#bh'+u+')"><circle cx="64" cy="46" r="18"/><circle cx="92" cy="32" r="20"/><circle cx="122" cy="34" r="20"/><circle cx="146" cy="50" r="17"/><circle cx="50" cy="70" r="12"/><circle cx="154" cy="74" r="12"/></g>'
 +'<g fill="#4c2f1a"><circle cx="72" cy="78" r="10"/><circle cx="90" cy="74" r="11"/><circle cx="110" cy="74" r="11"/><circle cx="128" cy="78" r="10"/><circle cx="144" cy="84" r="8"/></g>'
 +'<g fill="none" stroke="#98663a" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M60 40 Q70 30 82 32"/><path d="M96 26 Q110 22 122 28"/><path d="M130 30 Q142 34 148 44"/><path d="M52 60 Q54 54 60 52"/></g>'
+'</g></svg>';
}

function lockRings(u,side,y0,y1,cx){
  var L=[],R=[],hl='';
  for(var y=y0;y<=y1;y+=3){
    var p=(y-y0)/(y1-y0), w=(p<.12?12+(p/.12)*16:28-13*(p-.12)/.88), xc=cx+4*Math.sin((y-y0)/13)*(side<0?1:-1);
    L.push((xc-w/2).toFixed(1)+' '+y); R.push((xc+w/2).toFixed(1)+' '+y);
  }
  var wEnd=14, xe=cx+4*Math.sin((y1-y0)/13)*(side<0?1:-1);
  var d='M'+L.join(' L')+' L'+R.reverse().join(' L')+'Z';
  for(var y=y0+14;y<y1-10;y+=26){
    var p2=(y-y0)/(y1-y0), w2=(p2<.12?12+(p2/.12)*16:28-13*(p2-.12)/.88), xc2=cx+4*Math.sin((y-y0)/13)*(side<0?1:-1);
    hl+='<path d="M'+(xc2-w2/2+3).toFixed(1)+' '+(y+3)+' Q'+xc2.toFixed(1)+' '+(y-5)+' '+(xc2+w2/2-3).toFixed(1)+' '+(y+3)+'" fill="none" stroke="#e0b380" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>';
    hl+='<path d="M'+(xc2-w2/2+3).toFixed(1)+' '+(y+10)+' Q'+xc2.toFixed(1)+' '+(y+4)+' '+(xc2+w2/2-3).toFixed(1)+' '+(y+10)+'" fill="none" stroke="#4a2c14" stroke-width="2" stroke-linecap="round" opacity=".22"/>';
  }
  return '<path d="'+d+'" fill="url(#gh'+u+')"/><circle cx="'+cx+'" cy="'+(y0+1)+'" r="6.5" fill="#8c5c36"/><circle cx="'+xe.toFixed(1)+'" cy="'+y1+'" r="'+(wEnd/2).toFixed(1)+'" fill="#74492a"/>'+hl;
}

function makeGirl(u){
return ''
+'<svg class="av" viewBox="0 0 200 240" aria-hidden="true"><defs>'
+'<radialGradient id="gs'+u+'" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#ffe3c8"/><stop offset="1" stop-color="#f6c9a2"/></radialGradient>'
+'<linearGradient id="gh'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b17c4c"/><stop offset="1" stop-color="#73492a"/></linearGradient>'
+'<linearGradient id="gc'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3b6e"/><stop offset="1" stop-color="#1c2548"/></linearGradient>'
+'</defs>'
/* long curly hair behind */
+'<path d="M32 108 C20 54 56 12 100 12 C144 12 180 54 168 108 C162 128 176 148 168 170 C162 190 180 208 170 234 L30 234 C20 208 38 190 32 170 C24 148 38 128 32 108Z" fill="url(#gh'+u+')"/>'
+'<g class="body">'
 +'<path d="M20 240 C22 204 54 188 100 188 C146 188 178 204 180 240Z" fill="url(#gc'+u+')"/>'
 +'<path d="M84 150 L84 190 Q100 202 116 190 L116 150Z" fill="#f4c8a0"/>'
 +'<path d="M84 150 Q100 172 116 150Z" fill="#dfa77f" opacity=".6"/>'
 +'<path d="M74 190 Q100 226 126 190 L130 240 L70 240Z" fill="#fff6ec"/>'
 +'<path d="M74 190 Q100 226 126 190" fill="none" stroke="#ecdcc6" stroke-width="2"/>'
 +'<path d="M82 176 Q100 206 118 176" fill="none" stroke="#dcb45e" stroke-width="1.8"/>'
 +'<path d="M100 204 v10 M96 208 h8" stroke="#dcb45e" stroke-width="2.2" stroke-linecap="round"/>'
+'</g>'
+'<g class="head">'
 /* both ears visible with flower studs */
 +'<ellipse cx="46" cy="120" rx="6.5" ry="9.5" fill="#f1c19b"/><ellipse cx="154" cy="120" rx="6.5" ry="9.5" fill="#f1c19b"/>'
 +'<g transform="translate(46.5 127)"><circle cx="0" cy="-3.2" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="3" cy="-1" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="1.9" cy="2.6" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="-1.9" cy="2.6" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="-3" cy="-1" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="0" cy="0" r="1.6" fill="#dfe0ea"/></g><g transform="translate(153.5 127)"><circle cx="0" cy="-3.2" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="3" cy="-1" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="1.9" cy="2.6" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="-1.9" cy="2.6" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="-3" cy="-1" r="2.2" fill="#f4f4f8" stroke="#c9c9d4" stroke-width=".6"/><circle cx="0" cy="0" r="1.6" fill="#dfe0ea"/></g>'
 +'<path d="M46 100 C46 64 68 42 100 42 C132 42 154 64 154 100 C154 134 134 164 100 164 C66 164 46 134 46 100Z" fill="url(#gs'+u+')"/>'
 +'<circle cx="68" cy="134" r="10" fill="#ff8aa0" opacity=".3"/><circle cx="132" cy="134" r="10" fill="#ff8aa0" opacity=".3"/>'
 +'<g class="eyes-n"><ellipse cx="79" cy="111" rx="9.6" ry="11.6" fill="#7b5431"/><ellipse cx="121" cy="111" rx="9.6" ry="11.6" fill="#7b5431"/>'
  +'<ellipse cx="79" cy="112" rx="5.8" ry="7.2" fill="#1b0f08"/><ellipse cx="121" cy="112" rx="5.8" ry="7.2" fill="#1b0f08"/>'
  +'<path d="M72 118 Q79 124 86 118 M114 118 Q121 124 128 118" fill="none" stroke="#a7784a" stroke-width="2" stroke-linecap="round" opacity=".55"/>'
  +'<circle cx="82.6" cy="106.6" r="3.9" fill="#fff"/><circle cx="124.6" cy="106.6" r="3.9" fill="#fff"/>'
  +'<circle cx="75.6" cy="116.4" r="1.9" fill="#fff" opacity=".9"/><circle cx="117.6" cy="116.4" r="1.9" fill="#fff" opacity=".9"/>'
  +'<path d="M68 105 Q79 94.5 90.5 103.5 M109.5 103.5 Q121 94.5 132 105" fill="none" stroke="#24140a" stroke-width="3.2" stroke-linecap="round"/></g>'
 +'<g class="eyes-love" fill="#e63e6d"><g transform="translate(79 111) scale(3.1)"><path class="hb" d="'+HEART+'"/></g><g transform="translate(121 111) scale(3.1)"><path class="hb" d="'+HEART+'"/></g></g>'
 +'<g class="brows-n" fill="none" stroke="#6d4524" stroke-width="3.4" stroke-linecap="round"><path d="M67 89 Q79 80 92 87"/><path d="M108 87 Q121 80 133 89"/></g>'
 +'<g class="brows-sad" fill="none" stroke="#6d4524" stroke-width="3.4" stroke-linecap="round"><path d="M67 93 Q79 91 92 82"/><path d="M108 82 Q121 91 133 93"/></g>'
 +'<path d="M100 123 Q96.5 131 102 132" fill="none" stroke="#dfa27e" stroke-width="2.4" stroke-linecap="round"/>'
 +'<g class="mouth-n"><path d="M87 141 Q100 155 113 141 Q100 147 87 141Z" fill="#e88a98"/>'
  +'<path d="M86 140.5 Q100 153 114 140.5" fill="none" stroke="#c0566a" stroke-width="3.2" stroke-linecap="round"/></g>'
 +'<path class="mouth-sad" d="M89 151 Q100 141 111 151" fill="none" stroke="#c0566a" stroke-width="3.2" stroke-linecap="round"/>'
 +'<g class="mouth-love"><path d="M84 139 Q100 165 116 139 Q100 145 84 139Z" fill="#a8404b"/><path d="M89 140.4 Q100 146 111 140.4 L109 145.5 Q100 150 91 145.5Z" fill="#fff"/><path d="M94 155 Q100 150 106 155 Q100 160 94 155Z" fill="#e0707a"/></g>'
 +tears()
 /* hair on top: side parting, swept over both sides */
 +'<path d="M38 108 C28 62 54 24 100 24 C146 24 172 62 162 108 C160 94 152 84 140 76 C130 68 118 64 108 62 C98 66 82 70 70 78 C56 86 46 96 38 108Z" fill="url(#gh'+u+')"/>'
 +'<path d="M108 25 Q109 46 108 62" fill="none" stroke="#4a2c14" stroke-width="2" stroke-linecap="round"/>'
 +'<path d="M106 64 C88 66 70 78 58 98 M110 64 C126 66 144 76 154 94" fill="none" stroke="#d9aa78" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>'
 +'<path d="M80 40 Q92 32 104 34 M114 34 Q128 36 138 48 M56 64 Q60 52 74 46" fill="none" stroke="#d9aa78" stroke-width="3" stroke-linecap="round" opacity=".6"/>'
+'</g>'
/* curly ringlets over the shoulders (left covers ear, right ear stays open) */
+lockRings(u,-1,146,226,36)
+lockRings(u,1,146,226,164)
+'</svg>';
}

root.makeBoy=makeBoy; root.makeGirl=makeGirl;
if(typeof module!=='undefined') module.exports={makeBoy:makeBoy,makeGirl:makeGirl};
})(typeof window!=='undefined'?window:globalThis);
