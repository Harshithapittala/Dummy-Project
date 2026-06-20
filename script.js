function calculateAttendance() {

    let total = document.getElementById("total").value;
    let attended = document.getElementById("attended").value;

    let percentage = (attended / total) * 100;

    document.getElementById("result").innerHTML =
        "Attendance Percentage: " + percentage.toFixed(2) + "%";
}