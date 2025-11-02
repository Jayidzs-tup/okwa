setTimeout(()=>{
  document.getElementById("intro").style.opacity="0";
  setTimeout(()=>{
    document.getElementById("intro").style.display="none";
    document.getElementById("bg").style.opacity="1";
    setTimeout(()=>{
      const main=document.getElementById("main");
      main.style.opacity="1";
      main.style.transform="translateY(0)";
      setTimeout(()=>document.querySelector(".icons").style.opacity="1",400);
      setTimeout(()=>document.querySelector(".buttons").style.opacity="1",800);
    },600);
  },1500);
},11000);