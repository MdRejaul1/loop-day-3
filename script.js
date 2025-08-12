//Print numbers from 5 to 1 using a while loop.
let i = 5;
while (i >= 1) {
    alert(i);
i--;}
//Print numbers from 1 to 5 using a do…while loop.
let j = 1;
do {
    alert(j);
    j++;
} while (j <= 5);

//Keep taking the user’s name until they type "stop" (use prompt).
let value;
do { value = prompt("Enter your name (type 'stop' to finish):", "Rafin");}
while ( value !== null);
alert("You entered: " + value);


