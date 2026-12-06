const fs=require('fs'),assert=require('assert');
const h=fs.readFileSync(process.argv[2],'utf8');
const core=h.split('/*NH-CORE-START*/')[1].split('/*NH-CORE-END*/')[0];
const NH=new Function(core+';return NH;')();
const r=x=>Math.round(x*100)/100;
const harap=[
 {p:'LOLOS',  L:[8,0.25,0.04,0.19,1], g:0.34, m:2},
 {p:'DITAHAN',L:null,g:0.34,m:2},
 {p:'DITOLAK',L:null,g:1.8,m:2}];
NH.CONTOH.forEach((c,i)=>{
  const a=NH.analisis(c.A,c.B); const L=a.lipat;
  const v=[L.cyp3a7,L.cyp3a45,L.cyp1a2,L.ugt,L.sult].map(r);
  console.log(c.nama,'|',a.putusan,'| lipat',v.join(' / '),'| G:S',r(a.rasio.r2),'| MDZ',r(a.rasio.r1),'| pola',a.pola.daftar.map(d=>d.label+(d.ok?'✓':'✗')).join(' '));
  const e=harap[i]; assert.strictEqual(a.putusan,e.p);
  assert.strictEqual(r(a.rasio.r2),e.g); assert.strictEqual(r(a.rasio.r1),e.m); assert.ok(a.rasio.r1Ok);
  if(e.L) assert.deepStrictEqual(v,e.L);
});
const c2=NH.analisis(NH.CONTOH[1].A,NH.CONTOH[1].B).pola.daftar;
assert.ok(!c2[0].ok && !c2[4].ok && c2[1].ok && c2[2].ok && c2[3].ok);
assert.strictEqual(r(NH.analisis(NH.CONTOH[0].A,NH.CONTOH[0].B).rasio.r2Dewasa),1.8);
const K=NH.kepekaan(NH.PK_AWAL.neo,99,139,8), J=NH.jembatan(NH.PK_AWAL.neo,NH.PK_AWAL.dws);
console.log('Kepekaan 99→139:',K.persen.toFixed(1)+'%  CLh',K.titik[0].clh.toFixed(2),'→',K.titik[8].clh.toFixed(2));
console.log('PK: neo',J.neo.clh.toFixed(2),'dws',J.dws.clh.toFixed(2),'rasio',J.rasio.toFixed(2),'paparan',J.paparan.toFixed(2));
console.log('SEMUA UJI LOLOS');
