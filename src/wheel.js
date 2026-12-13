export function steeringWheel(element) {
  let pointer=null, last=0, angle=0, cx, cy;
  const max=125;
  function paint() {
    element.style.setProperty('--turn',angle+'deg');
    element.setAttribute('aria-valuenow',Math.round(angle/max*100));
  }
  function reset() {
    pointer=null;
    angle=0;
    element.classList.remove('held');
    paint();
  }
  element.onpointerdown=e=>{
    if (pointer!==null) return;
    e.preventDefault();
    const r=element.getBoundingClientRect();
    cx=r.left+r.width/2;
    cy=r.top+r.height/2;
    if (Math.hypot(e.clientX-cx,e.clientY-cy)<r.width*.13) return;
    pointer=e.pointerId;
    element.setPointerCapture(pointer);
    element.classList.add('held');
    last=Math.atan2(e.clientY-cy,e.clientX-cx);
  };
  element.onpointermove=e=>{
    if (pointer!==e.pointerId || Math.hypot(e.clientX-cx,e.clientY-cy)<12) return;
    const next=Math.atan2(e.clientY-cy,e.clientX-cx);
    const delta=next-last;
    angle=Math.max(-max,Math.min(max,angle+Math.atan2(Math.sin(delta),Math.cos(delta))*180/Math.PI));
    last=next;
    paint();
  };
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    element.addEventListener(event,e=>{ if (pointer===e.pointerId) reset(); });
  }
  return {reset, value:()=>angle/max};
}
