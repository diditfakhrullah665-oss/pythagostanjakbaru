/* Data Cerita Pilihan. Ganti / tambah cerita di sini. Lihat PANDUAN.md bagian "Membuat cerita baru". */
window.DATA_CERITA=[
{id:'doa',judul:'Teman yang Berdoa',ikon:'🙏',bg:'pohon',pesan:'Setiap orang berdoa dengan caranya sendiri. Kita saling menghormati dan menunggu dengan tenang.',
 awal:[
  {say:['narator','Waktu istirahat. Kamu dan Bela ingin bermain bola.'],a:{kamu:{x:-.1,to:.3,pose:'idle'},bela:{x:-.2,to:.16,pose:'idle'},maria:{x:.74,pose:'doa',emo:'🙏'}}},
  {say:['bela','Ayo kita ajak Maria main bola juga!'],a:{bela:{pose:'senang'}},fx:[['nada','bela']]},
  {say:['narator','Tapi Maria sedang berdoa sebelum makan bekalnya.'],a:{bela:{pose:'idle'}},cam:'maria'},
  {say:['kamu','Hmm... apa yang harus aku lakukan ya?'],a:{kamu:{pose:'mikir',emo:'🤔'}}}],
 tanya:'Apa yang kamu lakukan?',
 opsi:[
  {e:'📢',t:'Berteriak: "Maria, ayo main bola sekarang!"',benar:false,
   hasil:[{say:['kamu','Maria! Ayo main bola sekarang!'],a:{kamu:{pose:'teriak',emo:null}},fx:[['marah','kamu']]},
          {say:['maria','Aduh! Aku jadi kaget... doaku terganggu.'],a:{maria:{pose:'sedih',emo:'😢'}},fx:[['sedih','maria']]}],
   kenapa:'Teman yang sedang berdoa perlu tenang. Berteriak membuat Maria kaget dan sedih.',ik:'💭'},
  {e:'🤫',t:'Menunggu dengan tenang sampai Maria selesai',benar:true,
   hasil:[{say:['kamu','Sssst... kita tunggu sebentar ya, Bela.'],a:{kamu:{pose:'diam',emo:'🤫'},bela:{pose:'diam'}}},
          {say:['maria','Amin. Terima kasih sudah menunggu, ya!'],a:{maria:{pose:'sapa',emo:'😊'},kamu:{pose:'idle',emo:null},bela:{pose:'idle'}},fx:[['hati','maria']]},
          {say:['kamu','Sama-sama! Ayo kita main bola bersama!'],a:{kamu:{pose:'senang',emo:'⚽'},bela:{pose:'senang'},maria:{pose:'senang',emo:null}},fx:[['bintang','kamu'],['nada','maria']]}],
   kenapa:'Menghormati teman beribadah berarti menunggu dengan tenang. Setelah selesai, baru kita ajak bermain.',ik:'🌟'},
  {e:'😝',t:'Mengejek: "Kok diam saja sih?"',benar:false,
   hasil:[{say:['kamu','Kok diam saja sih? Aneh!'],a:{kamu:{pose:'tawa',emo:'😝'}}},
          {say:['bela','Jangan begitu! Itu tidak sopan.'],a:{bela:{pose:'tunjuk',emo:'😠'},maria:{pose:'sedih',emo:'😢'}},fx:[['marah','bela'],['sedih','maria']]}],
   kenapa:'Berdoa itu penting bagi setiap orang. Mengejek menyakiti hati teman.',ik:'💭'}]},
{id:'baru',judul:'Murid Baru',ikon:'🎒',bg:'gerbang',pesan:'Berbeda itu indah. Sapa teman baru dengan senyum, dan ajak dia bermain.',
 awal:[
  {say:['narator','Hari ini ada murid baru bernama Mario. Ia berdiri sendirian di dekat gerbang.'],a:{mario:{x:1.15,to:.78,pose:'sedih',emo:'😟'},kamu:{x:-.1,to:.3,pose:'idle'},dimas:{x:-.2,to:.15,pose:'idle'},sari:{x:-.3,to:.46,pose:'idle'}}},
  {say:['dimas','Lihat, rambutnya keriting dan kulitnya gelap. Beda dengan kita ya!'],a:{dimas:{pose:'tunjuk'}},cam:'dimas'},
  {say:['sari','Beda itu tidak apa-apa. Tapi dia kelihatan sedih.'],a:{dimas:{pose:'idle'},sari:{pose:'mikir'}}},
  {say:['kamu','Hmm... aku mau...'],a:{kamu:{pose:'mikir',emo:'🤔'},sari:{pose:'idle'}}}],
 tanya:'Apa yang kamu lakukan?',
 opsi:[
  {e:'😆',t:'Menertawakan rambut Mario bersama Dimas',benar:false,
   hasil:[{say:['kamu','Hihihi! Rambutnya lucu ya!'],a:{kamu:{pose:'tawa',emo:'😆'},dimas:{pose:'tawa',emo:'😆'}}},
          {say:['mario','(Mario menunduk dan menjadi sedih...)'],a:{mario:{pose:'sedih',emo:'😢'},sari:{pose:'tunjuk',emo:'😠'}},fx:[['sedih','mario'],['marah','sari']]}],
   kenapa:'Setiap orang punya ciri fisik yang berbeda. Menertawakan ciri fisik membuat teman sedih.',ik:'💭'},
  {e:'🤝',t:'Menghampiri Mario dan mengajak berkenalan',benar:true,
   hasil:[{say:['kamu','Hai Mario! Aku teman sekelasmu. Mau main bersama?'],a:{kamu:{to:.62,pose:'sapa',emo:null},sari:{to:.5},dimas:{to:.35}},cam:'kamu'},
          {say:['mario','Mau! Terima kasih ya, kamu baik sekali!'],a:{mario:{pose:'senang',emo:'😄'},kamu:{pose:'idle'}},fx:[['hati','mario']]},
          {say:['dimas','Maaf ya tadi. Ayo kita main bersama-sama!'],a:{dimas:{pose:'senang'},sari:{pose:'senang'},kamu:{pose:'senang'}},fx:[['bintang','kamu'],['nada','sari']]}],
   kenapa:'Teman baru perlu disapa. Kita boleh berbeda, tetapi tetap bisa berteman.',ik:'🌟'},
  {e:'🚶',t:'Pura-pura tidak lihat lalu pergi',benar:false,
   hasil:[{say:['kamu','Ah, sudahlah. Aku pergi saja.'],a:{kamu:{exit:-.15,pose:'idle'}}},
          {say:['sari','Kasihan Mario, dia sendirian...'],a:{mario:{pose:'sedih',emo:'😢'},sari:{pose:'sedih'}},fx:[['sedih','mario']]}],
   kenapa:'Membiarkan teman sendirian membuatnya kesepian. Sapaan kecil sangat berarti.',ik:'💭'}]},
{id:'hobi',judul:'Hobi yang Berbeda',ikon:'🎤',bg:'lapangan',pesan:'Hobi boleh berbeda, tetapi kita tetap bersama. Dengan bergiliran, semua senang.',
 awal:[
  {say:['narator','Jam kosong! Kamu, Dimas, dan Sari ingin bermain bersama.'],a:{kamu:{x:-.1,to:.5,pose:'idle'},dimas:{x:-.2,to:.25,pose:'idle'},sari:{x:1.2,to:.75,pose:'idle'}}},
  {say:['dimas','Aku suka bola! Ayo main bola!'],a:{dimas:{pose:'senang',emo:'⚽'}},cam:'dimas'},
  {say:['sari','Aku suka menggambar. Ayo menggambar saja!'],a:{dimas:{pose:'idle'},sari:{pose:'senang',emo:'🎨'}},cam:'sari'},
  {say:['kamu','Aku suka menyanyi... Bagaimana ya?'],a:{sari:{pose:'idle'},kamu:{pose:'mikir',emo:'🎤'}}}],
 tanya:'Apa yang kamu lakukan?',
 opsi:[
  {e:'🎤',t:'Memaksa semuanya ikut menyanyi',benar:false,
   hasil:[{say:['kamu','Kita menyanyi saja! Harus ikut ya!'],a:{kamu:{pose:'teriak',emo:'🎤'}},fx:[['nada','kamu']]},
          {say:['dimas','Aku tidak mau! Aku mau main bola!'],a:{dimas:{pose:'telinga',emo:'😒'},sari:{pose:'telinga',emo:'😒'}},fx:[['marah','dimas']]}],
   kenapa:'Memaksa membuat teman tidak senang. Hobi setiap orang berbeda-beda.',ik:'💭'},
  {e:'🔄',t:'Bergiliran: main bola, menggambar, lalu menyanyi bersama',benar:true,
   hasil:[{say:['kamu','Bagaimana kalau kita bergiliran? Bola dulu, lalu menggambar, terakhir menyanyi!'],a:{kamu:{pose:'sapa',emo:null}}},
          {say:['dimas','Wah, ide bagus! Bola dulu!'],a:{dimas:{pose:'senang',emo:'⚽'},sari:{pose:'senang',emo:'🎨'},kamu:{pose:'senang',emo:'🎤'}},fx:[['bintang','dimas'],['nada','kamu']]},
          {say:['sari','Lalu kita menggambar bersama! Seru!'],a:{dimas:{emo:null},sari:{emo:null}},fx:[['hati','sari'],['bintang','kamu']]}],
   kenapa:'Hobi boleh berbeda. Dengan bergiliran, semua senang dan tetap bersama.',ik:'🌟'},
  {e:'😞',t:'Pergi sendiri karena hobi kita tidak sama',benar:false,
   hasil:[{say:['kamu','Hobi kita beda. Aku main sendiri saja.'],a:{kamu:{exit:1.15,pose:'idle',emo:null}}},
          {say:['dimas','Eh... kok dia pergi?'],a:{dimas:{pose:'idle',emo:'❓'},sari:{pose:'sedih',emo:'😢'}},fx:[['sedih','sari']]}],
   kenapa:'Beda hobi bukan alasan untuk menjauh. Kita bisa mencari cara supaya bersama.',ik:'💭'}]}
];;
window.DATA_TOKOH={
 /* pilihan tokoh pemain: [id tokoh di orang.js, label] */
 avatar:[['siswa','Anak laki-laki'],['siswi','Anak perempuan'],['siswi_hijab','Berhijab'],['joni','Joni']],
 /* nama tampil dan warna label dialog tiap pelaku */
 nama:{kamu:'Kamu',bela:'Bela',maria:'Maria',dimas:'Dimas',sari:'Sari',mario:'Mario',narator:''},
 warna:{kamu:'#2f9bd6',bela:'#ec5f8c',maria:'#d6336c',dimas:'#00838f',sari:'#43a047',mario:'#d32f2f'}
};
