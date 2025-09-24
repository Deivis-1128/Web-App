function loguear(){
  let User=document.getElementById("usuario").value;
  let Password=document.getElementById("clave").value;
  
  if(User=="Sirly@FullStack.com" && Password=="23008606S")
{
  alert("Hola Sirly Bienvenida a mi sitio web tu sitio.....");
 window.location="Principal.html";
}else{  
  alert("El usuario o contraseña que haz ingresado son incorrectos");
}
  
}
  
