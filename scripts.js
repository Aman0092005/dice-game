window.onload = function()
{
    if(sessionStorage.getItem("loadedBefore"))
        dice();
    else
        sessionStorage.setItem("loadedBefore",true)
}


function dice()
{
    var choice1 = Math.floor((Math.random()*6)+1);
    var choice2 = Math.floor((Math.random()*6)+1);
    var player1 = document.querySelectorAll(".one");
    var player2 = document.querySelectorAll(".two");
   if(choice1 == 1)
    player1[4].style.visibility="visible";
   else if(choice1 == 2)
   {
    player1[2].style.visibility="visible";
    player1[6].style.visibility="visible";
   }
   else if(choice1 == 3)
   {
    player1[2].style.visibility="visible";
    player1[4].style.visibility="visible";
    player1[6].style.visibility="visible";
   }
   else if(choice1 == 4)
   {
    player1[0].style.visibility="visible";
    player1[2].style.visibility="visible";
    player1[6].style.visibility="visible";
    player1[8].style.visibility="visible";
   }
   else if(choice1 == 5)
   {
    player1[0].style.visibility="visible";
    player1[2].style.visibility="visible";
    player1[4].style.visibility="visible";
    player1[6].style.visibility="visible";
    player1[8].style.visibility="visible";
   }
   else
   {
    player1[0].style.visibility="visible";
    player1[2].style.visibility="visible";
    player1[3].style.visibility="visible";
    player1[5].style.visibility="visible";
    player1[6].style.visibility="visible";
    player1[8].style.visibility="visible";
   }

    
   
   
   if(choice2 == 1)
    player2[4].style.visibility="visible";
   else if(choice2 == 2)
   {
    player2[2].style.visibility="visible";
    player2[6].style.visibility="visible";
   }
   else if(choice2 == 3)
   {
    player2[2].style.visibility="visible";
    player2[4].style.visibility="visible";
    player2[6].style.visibility="visible";
   }
   else if(choice2 == 4)
   {
    player2[0].style.visibility="visible";
    player2[2].style.visibility="visible";
    player2[6].style.visibility="visible";
    player2[8].style.visibility="visible";
   }
   else if(choice2 == 5)
   {
    player2[0].style.visibility="visible";
    player2[2].style.visibility="visible";
    player2[4].style.visibility="visible";
    player2[6].style.visibility="visible";
    player2[8].style.visibility="visible";
   }
   else
   {
    player2[0].style.visibility="visible";
    player2[2].style.visibility="visible";
    player2[3].style.visibility="visible";
    player2[5].style.visibility="visible";
    player2[6].style.visibility="visible";
    player2[8].style.visibility="visible";
   }


   if(choice1>choice2)
    document.getElementById("heading").innerHTML="Player 1 is Winner!!!";
   else if(choice1<choice2)
    document.getElementById("heading").innerHTML="Player 2 is Winnerr!!!";
   else
    document.getElementById("heading").innerHTML="Tie";

}