/* GradeLens: deterministic synthetic dataset + multiple linear regression, no external libraries. */
(function(global){
  const features = [
  {key:'attendance',label:'Attendance',unit:'%',min:0,max:100,defaultValue:82,step:1,tip:'Percentage of classes attended'},
  {key:'study',label:'Study time',unit:'hrs/week',min:0,max:40,defaultValue:14,step:1,tip:'Weekly independent study hours'},
  {key:'previous',label:'Previous exam score',unit:'%',min:0,max:100,defaultValue:74,step:1,tip:'Most recent exam result'},
  {key:'assignments',label:'Assignment score',unit:'%',min:0,max:100,defaultValue:88,step:1,tip:'Average assignment mark'},
  {key:'practice',label:'Practice tests',unit:'tests',min:0,max:15,defaultValue:6,step:1,tip:'Practice tests completed'}
  ];
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  function generate(){
    const samples=global.GradeLensSamples||(typeof module!=='undefined'?require('./samples.js'):null);
    return samples.profiles.map(row=>({...row}));
  }
  function fit(train,epochs=1600){
    let means=features.map(f=>train.reduce((s,row)=>s+row[f.key],0)/train.length);
    let stds=features.map((f,j)=>Math.sqrt(train.reduce((s,row)=>s+(row[f.key]-means[j])**2,0)/train.length)||1);
    let X=train.map(row=>features.map((f,j)=>(row[f.key]-means[j])/stds[j]));
    let w=features.map(()=>0),b=train.reduce((s,row)=>s+row.final,0)/train.length;
    for(let e=0;e<epochs;e++){
      let db=0,dw=w.map(()=>0);
      for(let i=0;i<X.length;i++){
        let err=b+X[i].reduce((s,v,j)=>s+v*w[j],0)-train[i].final;
        db+=err;for(let j=0;j<w.length;j++)dw[j]+=err*X[i][j];
      }
      b-=.05*db/train.length;w=w.map((v,j)=>v-.05*dw[j]/train.length);
    }
    let coefficients=w.map((v,j)=>v/stds[j]);
    let intercept=b-coefficients.reduce((s,v,j)=>s+v*means[j],0);
    const predict=row=>clamp(intercept+features.reduce((s,f,j)=>s+row[f.key]*coefficients[j],0),0,100);
    return{means,stds,w,b,coefficients,intercept,predict};
  }
  function evaluate(model,test){
    let avg=test.reduce((s,r)=>s+r.final,0)/test.length,sae=0,sse=0,sst=0,within=0;
    let points=test.map(r=>{let predicted=model.predict(r),err=predicted-r.final;sae+=Math.abs(err);sse+=err**2;sst+=(r.final-avg)**2;if(Math.abs(err)<=5)within++;return{actual:r.final,predicted,id:r.id,name:r.name};});
    return{mae:sae/test.length,rmse:Math.sqrt(sse/test.length),r2:1-sse/sst,within:within/test.length*100,points};
  }
  function trainDemo(){const data=generate(),train=data.filter(r=>r.split==='Train'),test=data.filter(r=>r.split==='Test'),model=fit(train);return{data,train,test,model,metrics:evaluate(model,test)};}
  const grade=s=>s>=90?'A+':s>=80?'A':s>=70?'B':s>=60?'C':s>=50?'D':'Needs support';
  global.GradeLens={features,generate,fit,evaluate,trainDemo,grade,clamp};
  if(typeof module!=='undefined')module.exports=global.GradeLens;
})(typeof window!=='undefined'?window:globalThis);
