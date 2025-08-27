"use script";

/* Execute the function to run and display the countdown timer */
runClock();
setInterval("runClock()", 1000)

/* Function to create run the countdown clock */
function runClock() {
   /* Store the current date and time */
   var currentDay = new Date()
   var dateStr = currentDay.toLocaleDateString();
   var timeStr = currentDay.toLocaleTimeString();

   /* Display the current date and time */
   document.getElementById("dateNow").innerHTML = dateStr + "<br />" + timeStr;

   /* Calculate the days until October 27 */
   var SPanniv = new Date(currentDay.getFullYear(), 9, 27);
   if (currentDay > SPanniv) {
      SPanniv.setFullYear(currentDay.getFullYear() + 1);
   }
   var daysLeft = (SPanniv - currentDay)/(1000*60*60*24)

   /* Calculate the hours left in the current day */
   var hrsLeft = (daysLeft - Math.floor(daysLeft)) * 24;

   /* Calculate the mins and secs left in the current day */
   var minsLeft = (hrsLeft - Math.floor(hrsLeft)) * 60
   var secsLeft = (minsLeft - Math.floor(minsLeft)) * 60
   /* Display the time left until New Year's Eve */

   document.getElementById("days").textContent = Math.floor(daysLeft);
   document.getElementById("hrs").textContent = Math.floor(hrsLeft);
   document.getElementById("mins").textContent = Math.floor(minsLeft);
   document.getElementById("secs").textContent = Math.floor(secsLeft);
}