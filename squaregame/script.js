let s1=document.getElementById("sq1");
s1.addEventListener("mouseenter",function(){
    let r=Math.floor(Math.random()*100);
    s1.innerHTML=`<h1>${r}</h1>`
    s1.style.backgroundColor="red";
})
s1.addEventListener("mouseout",function(){
    s1.innerHTML="<h1>1</h1>";
    s1.style.backgroundColor="white";
})
let s2=document.getElementById("sq2")
  let color="green";
s2.addEventListener("mouseenter",function(){
    // s2.style.backgroundColor="green";
   
    if(color=="green"){
        s2.style.backgroundColor=color;
        color="red";}
    else if (color=="red"){
        s2.style.backgroundColor=color;
        color="pink";}
    else{
            s2.style.backgroundColor=color;
        color="green";
    }
    
})
s2.addEventListener("mouseleave",function(){
   s2.style.backgroundColor="white";
})
let s3=document.getElementById("sq3")
s3.addEventListener("mouseenter",function(){
    let r1=Math.floor(Math.random()*256);
     let r2=Math.floor(Math.random()*256);
      let r3=Math.floor(Math.random()*256);
      s3.style.backgroundColor=`rgb(${r1},${r2},${r3})`;
})
s3.addEventListener("mouseout",function(){
    s3.style.backgroundColor="white";
})
let s4=document.getElementById("sq4")
s4.addEventListener("mouseenter",function(){
     let r1=Math.floor(Math.random()*256);
     let r2=Math.floor(Math.random()*256);
      let r3=Math.floor(Math.random()*256);
      s1.style.backgroundColor=`rgb(${r1},${255},${255})`;
      s2.style.backgroundColor=`rgb(${255},${r2},${255})`;
      s3.style.backgroundColor=`rgb(${255},${255},${r3})`;
})