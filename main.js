function displayLevelInfo(){
    var levelEntry = Number(document.getElementById('levelEntry').value);

    switch (levelEntry){
        case 1:
            document.getElementById("Text").innerHTML=
            "Level: Easy Mode";
            break;

        case 2:
            document.getElementById("Text").innerHTML=
            "Level: Normal Mode";
            break;

        case 3:
            document.getElementById("Text").innerHTML=
            "Level: Difficult Mode";
            break;

        default:
            window.alert("Invalid Section Number");

    }
}