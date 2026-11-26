/* v2.4.1 QC fixes (Nov 27). Layout only.
   1. Today on iPad held upright: 5 boxes in 3 columns left an empty black square. The last box now fills the row.
   2. History: big numbers like $14,600.50 ran into the next number on iPad upright and phones. They now get more room and shrink on phones. */
(function(){
  var st=document.createElement('style');
  st.textContent='@media(max-width:1023px) and (min-width:621px){.td .kpi:last-child{grid-column:span 2}}'
   +'.hsum{grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}'
   +'@media(max-width:620px){.hsum{grid-template-columns:1fr 1fr}.hsum b{font-size:26px!important}}';
  document.head.appendChild(st);
})();
