/* Halaman showcase: demo form, snapshot beranotasi, tombol salin prompt */
{
const $=i=>document.getElementById(i),
T=[['Ceria','Cheerful','活泼'],['Lembut','Soft','温柔'],['Imut','Cute','可爱'],['Berat','Deep','低沉'],['Narator','Narrator','旁白'],['Antagonis','Villain','反派']],
A=[['Tersedia untuk proyek baru','Available for new projects','可接新项目'],['Sedang penuh','Fully booked','档期已满']],G=['Indonesia','English','中文'];
const C=['#ffe48a','#ffc6d3','#c9e4ff','#dccfff','#ffd3b0','#c8efd9'],
B=['<circle cx="40" cy="42" r="29"/>','<path d="M9 22h62v42H9zM9 22l31 14 31-14"/>','<path d="M10 14h60q5 0 5 5v34q0 5-5 5H38L24 71V58H10q-5 0-5-5V19q0-5 5-5z"/>','<rect x="7" y="16" width="66" height="50" rx="16"/>','<path d="M8 38 40 9l32 29v32H8z"/>','<path d="M40 71C-8 43 12 7 40 23 68 7 88 43 40 71z"/>'],
face=i=>`<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="#fff" stroke="#221e12" stroke-width="3.5" stroke-linejoin="round">${B[i]}</g><circle cx="30" cy="44" r="3.5" fill="#221e12"/><circle cx="50" cy="44" r="3.5" fill="#221e12"/><path d="M35 50q5 6 10 0" fill="none" stroke="#221e12" stroke-width="3" stroke-linecap="round"/></svg>`;
let on=new Set([0,4]),a=0,g=1;
const mk=(id,arr,f)=>{$(id).innerHTML=arr.map((x,i)=>`<button type="button" data-i="${i}">${x}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('button');if(b){f(+b.dataset.i);draw()}}},
press=(id,f)=>[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',f(i))),
draw=()=>{press('tags',i=>on.has(i));press('av',i=>i===a);press('lang',i=>i===g);$('out').innerHTML=T.filter((_,i)=>on.has(i)).map(x=>`<span>${x[g]}</span>`).join('');$('st').textContent=A[a][g]};
mk('tags',T.map(x=>x[0]),i=>on.has(i)?on.delete(i):on.add(i));mk('av',A.map(x=>x[0]),i=>a=i);mk('lang',G,i=>g=i);draw();
$('wave').innerHTML=Array.from({length:32},(_,i)=>`<i style="height:${18+Math.abs(Math.sin(i*.55)*Math.cos(i*.21))*82}%"></i>`).join('');
$('ideas').innerHTML=[
['Setup cukup jalankan satu fungsi','Script-nya membuat spreadsheet, dua form, dan pemicu otomatisnya sekaligus. Nggak perlu menyusun puluhan pertanyaan satu per satu.'],
['Edit profil tanpa login','Setelah mengisi form, talent mendapat email berisi link untuk mengubah jawabannya sendiri. Jadi aku nggak perlu bikin sistem akun.'],
['Terjemahan disimpan dan bisa dikoreksi','Hasil terjemahan otomatis masuk ke satu tab di sheet. Kalau ada yang aneh, tinggal betulkan di situ. Teks yang sama nggak diterjemahkan ulang.'],
['Cukup tempel link','Link YouTube, TikTok, Instagram, atau Google Drive berubah jadi pemutar di halaman. Websitenya hanya menyimpan link, bukan file.'],
['Satu data, dua halaman','Tiap talent punya halaman di website KBBI dan halaman mandiri tanpa menu atau merek KBBI, supaya bisa dibagikan sebagai portofolio pribadi.'],
['Gagal update, website tetap hidup','Kalau data gagal diambil, proses build berhenti dan pengunjung tetap melihat versi terakhir yang berhasil.']
].map((x,i)=>`<li style="background:${C[i]}">${face(i)}<h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('');
const ar='<svg viewBox="0 0 78 44" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff" stroke-width="10"><path d="M4 26Q34 2 68 22M54 10l15 13-18 8"/></g><g stroke="#d9343a" stroke-width="5"><path d="M4 26Q34 2 68 22M54 10l15 13-18 8"/></g></svg>',
S=[[0,600,'Profil: foto, nama, bio, voice tag, dan tombol',['l','pk','Kenalan dulu','Foto, bio, dan voice tag. Status "Tersedia" langsung kelihatan.'],['r','ye u1','3 bahasa','Klien tinggal pilih Indonesia, Inggris, atau Mandarin.']],
[635,1015,'Demo reel',['r','','Demo reel','Potongan terbaik ditaruh paling atas.']],
[1035,1305,'Tentang suara',['l','ye','Cocok nggak suaranya?','Bahasa, aksen, rentang usia, dan kemampuan khusus.']],
[1335,1785,'Voice sample',['r','pk','Dengar langsung','Sample diputar di halaman, tanpa pindah aplikasi.']],
[1810,2475,'Portofolio karya',['l','','Waktunya show off!','Pernah main apa, jadi siapa, dan perannya sebesar apa.'],['r','ye u2','Bisa disaring','Pilih kategori, misalnya Short Drama atau Animasi.']],
[3895,4275,'Video dan reels',['l','pk','Video & reels','Cukup tempel link Instagram, TikTok, YouTube, atau Drive.']],
[5165,5670,'Home studio',['r','','Siap rekam dari rumah','Mic, software, format file, sampai sesi live-directed.']],
[5685,6005,'Kontak',['l','ye','Suka? Tinggal DM','Klien langsung menghubungi Instagram talent-nya.']]];
$('snap').innerHTML=S.map(([a,b,alt,...c])=>`<div class="sr">${c.map(([s,k,t,d])=>`<div class="call ${s} ${k}"><h3>${t}</h3>${d}${ar}</div>`).join('')}<div class="crop" role="img" aria-label="${alt}" style="aspect-ratio:1000/${b-a};background-position:0 ${a/(6600-(b-a))*100}%"></div></div>`).join('');
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText($('pr').textContent);$('cp').textContent='Tersalin'}catch{getSelection().selectAllChildren($('pr'));$('cp').textContent='Teks sudah dipilih, tinggal salin'}};
}
