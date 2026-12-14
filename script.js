/*  SCRIPT PAGINA PRINCIPAL*/

var pantalla = document.querySelector("canvas");
var pincel = pantalla.getContext("2d");
pincel.fillStyle = "#F9F9FD";
pincel.fillRect(0,0,500,300);
/*  cabeza */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(250,150,35,0,2*3.14);
pincel.fill();
/*  cabeza interior */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(250,150,30,0,2*3.14);
pincel.fill();
/*  columna */
pincel.fillStyle = "#0A3871";
pincel.fillRect(245,185,5,50);
/*  barra base */
pincel.fillStyle = "#0A3871";
pincel.fillRect(80,285,150,5);
/*  barra superior */
pincel.fillStyle = "#0A3871";
pincel.fillRect(125,15,125,5);
/*  barra bases */
pincel.fillStyle = "#0A3871";
pincel.fillRect(125,15,5,275);

/*  barra base cabeza */
pincel.fillStyle = "#0A3871";
pincel.fillRect(250,15,5,100);

/*  ojo 1 */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(235,150,12,0,2*3.14);
pincel.fill();

/*  ojo 1.2 */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(235,150,7,0,2*3.14);
pincel.fill();

/*  ojo 2.1 */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(265,150,12,0,2*3.14);
pincel.fill();

/*  ojo 2.2 */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(265,150,7,0,2*3.14);
pincel.fill();

/*  barra bases */
pincel.fillStyle = "#0A3871";
pincel.fillRect(240,165,20,5);

/* CRUZ IZ SUP*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(200,110);
pincel.lineTo(300,230);
pincel.stroke(); 

/* CRUZ DE SUP*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(300,110);
pincel.lineTo(200,230);
pincel.stroke(); 


/*  2DA PERSONA*/

/*  cabeza */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(400,150,35,0,2*3.14);
pincel.fill();
/*  cabeza interior */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(400,150,30,0,2*3.14);
pincel.fill();

/*  ojo 1 */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(385,145,13,0,2*3.14);
pincel.fill();

/*  ojo 1.2 */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(385,145,8,0,2*3.14);
pincel.fill();

/*  ojo 2 */
pincel.fillStyle = "#0A3871";
pincel.beginPath();
pincel.arc(410,145,10,0,2*3.14);
pincel.fill();

/*  ojo 2.2 */
pincel.fillStyle = "#F9F9FD";
pincel.beginPath();
pincel.arc(410,145,5,0,2*3.14);
pincel.fill();
/* boca*/
pincel.fillStyle = "#0A3871";
pincel.fillRect(385,165,20,5);

/* cuerpo columna*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(400,182);
pincel.lineTo(450,265);
pincel.stroke();

/* CRUZ BR  del inf*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(420,210);
pincel.lineTo(450,190);
pincel.stroke();

/* CRUZ BR  del sup*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(450,190);
pincel.lineTo(445,165);
pincel.stroke();

/* CRUZ BR  tra sup*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(420,210);
pincel.lineTo(380,210);
pincel.stroke();

/* CRUZ BR  tra inf*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(380,210);
pincel.lineTo(365,235);
pincel.stroke();

/* cuerpo zi pie*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(450,263);
pincel.lineTo(400,290);
pincel.stroke();

/* cuerpo ede pie*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(440,250);
pincel.lineTo(490,250);
pincel.stroke();

/* cuerpo ede pie*/
pincel.beginPath();
pincel.lineWidth = 5;
pincel.strokeStyle = "#0A3871";
pincel.moveTo(490,250);
pincel.lineTo(470,280);
pincel.stroke();