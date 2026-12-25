const assert=require("node:assert/strict");
for(let i=0;i<5;i++){
  for(const z of level(i).drums){
    let opts=[];
    for(const d of [null,40,50,60,70,80]){
      const s=level(i);s.state='run';s.x=z.x-227;s.y=z.y;s.lastFloor=s.roofs[z.i];s.chefs=[];
      if(d){press(s,()=>{});for(let q=0;q<.115;q+=STEP)advance(s,STEP,()=>{});release(s)}
      let clicked=false,launched=false,peak=0,top=false;
      function observe(k,b){if(k==='drum')launched=b.strong?'high':'normal';if(k==='land'&&b.perch)top=true}
      while(s.x<z.x+546){
        if(d&&!clicked&&z.x-s.x<=d){clicked=true;dive(s,observe)}
        advance(s,STEP,observe);
        peak=Math.max(peak,z.y-s.y);
      }
      opts.push([d,launched,Math.round(peak),top]);
    }
    assert.equal(opts[0][1],'normal');assert.ok(opts.some(x=>x[1]==='high'&&x[3]),JSON.stringify(opts));
  }
  console.log(i+1,'OK',level(i).drums.length,'drums including alternate path.');
}
