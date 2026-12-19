var el = document.getElementById("SonaliRamadan");

if (el) {
     var iftarSehriTime = {
        3: { 'ramadanNo': 1, 'sehri': '2022-04-03 04:27:00', 'iftar': '2022-04-03 18:19:00' },
        4: { 'ramadanNo': 2, 'sehri': '2022-04-04 04:26:00', 'iftar': '2022-04-04 18:19:00' },
        5: { 'ramadanNo': 3, 'sehri': '2022-04-05 04:24:00', 'iftar': '2022-04-05 18:20:00' },
        6: { 'ramadanNo': 4, 'sehri': '2022-04-06 04:24:00', 'iftar': '2022-04-06 18:20:00' },
 	    7: { 'ramadanNo': 5, 'sehri': '2022-04-07 04:23:00', 'iftar': '2022-04-07 18:21:00' },
        8: { 'ramadanNo': 6, 'sehri': '2022-04-08 04:22:00', 'iftar': '2022-04-08 18:21:00' },
        9: { 'ramadanNo': 7, 'sehri': '2022-04-09 04:21:00', 'iftar': '2022-04-09 18:21:00' },
        10: { 'ramadanNo': 8, 'sehri': '2022-04-10 04:20:00', 'iftar': '2022-04-10 18:22:00' },
        11: { 'ramadanNo': 9, 'sehri': '2022-04-11 04:19:00', 'iftar': '2022-04-11 18:22:00' },
        12: { 'ramadanNo': 10, 'sehri': '2022-04-12 04:18:00', 'iftar': '2022-04-12 18:23:00' },
      
        13: { 'ramadanNo': 11, 'sehri': '2022-04-13 04:17:00', 'iftar': '2022-04-13 18:23:00' },
        14: { 'ramadanNo': 12, 'sehri': '2022-04-14 04:15:00', 'iftar': '2022-04-14 18:23:00' },
        15: { 'ramadanNo': 13, 'sehri': '2022-04-15 04:14:00', 'iftar': '2022-04-15 18:24:00' },
        16: { 'ramadanNo': 14, 'sehri': '2022-04-16 04:13:00', 'iftar': '2022-04-16 18:24:00' },
        17: { 'ramadanNo': 15, 'sehri': '2022-04-17 04:12:00', 'iftar': '2022-04-17 18:24:00' },
        18: { 'ramadanNo': 16, 'sehri': '2022-04-18 04:11:00', 'iftar': '2022-04-18 18:25:00' },
        19: { 'ramadanNo': 17, 'sehri': '2022-04-19 04:10:00', 'iftar': '2022-04-19 18:25:00' },
        20: { 'ramadanNo': 18, 'sehri': '2022-04-20 04:09:00', 'iftar': '2022-04-20 18:26:00' },
        21: { 'ramadanNo': 19, 'sehri': '2022-04-21 04:08:00', 'iftar': '2022-04-21 18:26:00' },
        22: { 'ramadanNo': 20, 'sehri': '2022-04-22 04:07:00', 'iftar': '2022-04-22 18:27:00' },
      
        23: { 'ramadanNo': 21, 'sehri': '2022-04-23 04:06:00', 'iftar': '2022-04-23 18:27:00' },
        24: { 'ramadanNo': 22, 'sehri': '2022-04-24 04:05:00', 'iftar': '2022-04-24 18:28:00' },
        25: { 'ramadanNo': 23, 'sehri': '2022-04-25 04:05:00', 'iftar': '2022-04-25 18:28:00' },
        26: { 'ramadanNo': 24, 'sehri': '2022-04-26 04:04:00', 'iftar': '2022-04-26 18:29:00' },
        27: { 'ramadanNo': 25, 'sehri': '2022-04-27 04:03:00', 'iftar': '2022-04-27 18:29:00' },
        28: { 'ramadanNo': 26, 'sehri': '2022-04-28 04:02:00', 'iftar': '2022-04-28 18:29:00' },
        29: { 'ramadanNo': 27, 'sehri': '2022-04-29 04:01:00', 'iftar': '2022-04-29 18:30:00' },
        30: { 'ramadanNo': 28, 'sehri': '2022-04-30 04:00:00', 'iftar': '2022-04-30 18:30:00' },
        29: { 'ramadanNo': 29, 'sehri': '2022-05-01 03:59:00', 'iftar': '2022-04-01 18:31:00' },
        30: { 'ramadanNo': 30, 'sehri': '2022-05-02 03:58:00', 'iftar': '2022-04-02 18:31:00' }
    };

    var now = new Date();
    var currentDate = new Date().getDate();
  
    var currParsedDate = parseInt(currentDate);
    var nextDate = currParsedDate + 1;
    if (currParsedDate == 30) {
        nextDate = 1;
    }
    console.log(currentDate);
  
  
    var iftarTime1 = iftarSehriTime[currParsedDate].iftar;
    var sehriTime1 = iftarSehriTime[currParsedDate].sehri;
    var ramadanNo = iftarSehriTime[currParsedDate].ramadanNo;
  
    iftarTime = new Date(iftarTime1).getTime();
    sehriTime = new Date(sehriTime1).getTime();

    //if ( (now - sehriTime) < (now - iftarTime) ) {
    if (now > iftarTime) {
        sehriTime = iftarSehriTime[nextDate].sehri;
        sehriTime = new Date(sehriTime).getTime();
    }

    // Set the date we're counting down to
    var countDownDate = new Date().getTime();

    var labelText = 'Iftar';

    var currentTimeFlag = 'iftar';

    if (now > sehriTime && (iftarTime - now) > 0) {
        countDownDate = iftarTime;
        labelText = 'ইফতারের <div class="smalltext"> সময় বাকি আছে</div>';
    } else {
        countDownDate = sehriTime;
        labelText = 'সেহেরির <br> <div class="smalltext">সময় বাকি আছে</div>';
        currentTimeFlag = 'sehri';
    }

    var finalEnlishToBanglaNumber = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };

    String.prototype.getDigitBanglaFromEnglish = function() {
        var retStr = this;
        for (var x in finalEnlishToBanglaNumber) {
            retStr = retStr.replace(new RegExp(x, 'g'), finalEnlishToBanglaNumber[x]);
        }
        return retStr;
    };

    function update() {
        // Get todays date and time
        var now = new Date().getTime();
       
        // Find the distance between now an the count down date
        var distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var s = Math.floor((distance % (1000 * 60)) / 1000);

        var hours = ('0' + h).slice(-2);
        var minutes = ('0' + m).slice(-2);
        var seconds = ('0' + s).slice(-2);

        // Display the result in the element with id="iftarSahriTimeCount"
        if (days > 0) {
            document.getElementById("iftarSehriTimeCount").innerHTML = ("<span>" + labelText + "</span>" + days + "দিন " + hours + "ঘণ্টা " + minutes + " মিনিট " + seconds + "সেকেন্ড ").getDigitBanglaFromEnglish();
        } else {
            document.getElementById("iftarSehriTimeCount").innerHTML = ("<b class='rm_city'>আজ ঢাকায়</b><br><div class='rm_ifseh'><span class='rm_no'>" + ramadanNo + " রমজান </span><span>" + labelText + "</span></div>" + "<div> <span class='red hours'> " + hours + " <div class='smalltext'>ঘণ্টা</div>" + "</span></div>" + "<div><span class='red minutes'>" + (minutes) + "<div class='smalltext'> মিনিট </div>" + "</span></div>" + "<div><span class='red seconds'>" + seconds + " <div class='smalltext'>সেকেন্ড </div>" + "</span></div>").getDigitBanglaFromEnglish();
        }
    }

    // start before 1 hours
    var now = new Date().getTime();

    // Find the distance between now an the count down date
    var distance = countDownDate - now;
    // alert(distance);

    // Time calculations for days, hours, minutes and seconds
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (hours < 2) {
        document.getElementById("iftarSehriTimeCount").style.display = "block";
    } else {
        document.getElementById("SonaliRamadan").style.display = "block";
    }

    document.getElementById("iftarTS").innerHTML = ((new Date(iftarTime1).getHours() - 12) + ':' + new Date(iftarTime1).getMinutes()).getDigitBanglaFromEnglish();
    document.getElementById("sehriTS").innerHTML = (new Date(iftarSehriTime[nextDate].sehri).getHours() + ':' + new Date(iftarSehriTime[nextDate].sehri).getMinutes()).getDigitBanglaFromEnglish();

    if (distance < 0) {
        //  clearInterval(x);
        if (currentTimeFlag == 'iftar') {
            sehriTime = iftarSehriTime[nextDate].sehri;
            sehriTime = new Date(sehriTime).getTime();

            countDownDate = sehriTime;
            labelText = 'সেহেরির <br> <div class="smalltext">সময় বাকি আছে</div>';
        } else {
            countDownDate = iftarTime;
            labelText = 'ইফতারের <br> <div class="smalltext">সময় বাকি আছে</div>';
        }
    }
    // Update the count down every 1 second
    update();
    var x = setInterval(update, 1000);
}