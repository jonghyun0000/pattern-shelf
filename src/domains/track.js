export default function track(e){
  if(e.pointerType==='touch')return
  const node=e.currentTarget
  const box=node.getBoundingClientRect()
  const x=(e.clientX-box.left)/box.width-.5, y=(e.clientY-box.top)/box.height-.5
  const props={x:(x+.5)*100+'%',y:(y+.5)*100+'%',dx:x*22+'px',dy:y*22+'px',rx:x*26+'deg',ry:-y*26+'deg'}
  for(const [k,v] of Object.entries(props))node.style.setProperty('--'+k,v)
}
