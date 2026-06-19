const switchElement = document.querySelector('.switch')
const move=document.querySelector('.flicker')
switchElement.addEventListener('click', function () {
  localStorage.setItem('color','dark')
  let newcolor=localStorage.getItem('color')
  if(document.body.className==newcolor){
     move.style.transform='translateX(0)'
     document.body.classList.remove(newcolor)
     localStorage.clear()
    
    
  }
  else{
    document.body.className=newcolor
    move.style.transform='translateX(40px)'
  }
  
  

  
})
window.onload=function(){
  let ff=localStorage.getItem('color')
   if(ff==='dark'){
       document.body.className='dark'
     
   }

}
 

