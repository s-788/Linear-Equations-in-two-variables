const $ = sel => document.querySelector(sel);
const a1=$('#a1'), b1=$('#b1'), c1=$('#c1'),
      a2=$('#a2'), b2=$('#b2'), c2=$('#c2');
const preview=$('#preview'), resultBox=$('#result');

function fmt(n){ return Number(n.toFixed(6)).toString(); }
function renderPreview(){
  const A1=a1.value||'a₁', B1=b1.value||'b₁', C1=c1.value||'c₁';
  const A2=a2.value||'a₂', B2=b2.value||'b₂', C2=c2.value||'c₂';
  preview.innerHTML=`${A1}x + ${B1}y = ${C1}<br>${A2}x + ${B2}y = ${C2}`;
}
function solve(){
  if([a1,b1,c1,a2,b2,c2].some(i=>i.value==='')){
    show(`<span class="badge bad">Error</span> Fill all coefficients.`); return;
  }
  const A1=+a1.value,B1=+b1.value,C1=+c1.value,
        A2=+a2.value,B2=+b2.value,C2=+c2.value;
  const D=A1*B2-A2*B1, Dx=C1*B2-C2*B1, Dy=A1*C2-A2*C1;
  if(Math.abs(D)>1e-10){
    show(`<span class="badge good">Unique Solution</span> x=${fmt(Dx/D)}, y=${fmt(Dy/D)}`);
  } else if(Math.abs(A1*B2-A2*B1)<1e-10 && Math.abs(A1*C2-A2*C1)<1e-10){
    show(`<span class="badge info">Infinite Solutions</span>`);
  } else {
    show(`<span class="badge bad">No Solution</span>`);
  }
}
function show(msg){ resultBox.style.display='block'; resultBox.innerHTML=msg; }
function clearAll(){ [a1,b1,c1,a2,b2,c2].forEach(i=>i.value=''); renderPreview(); resultBox.style.display='none'; }
function fillExample(){ a1.value=2;b1.value=3;c1.value=7;a2.value=1;b2.value=-4;c2.value=-2;renderPreview(); }

[a1,b1,c1,a2,b2,c2].forEach(inp=>{
  inp.addEventListener('input', renderPreview);
  inp.addEventListener('keypress', e=>{ if(e.key==='Enter') solve(); });
});
$('#solve').addEventListener('click',solve);
$('#clear').addEventListener('click',clearAll);
$('#example').addEventListener('click',fillExample);

renderPreview();
