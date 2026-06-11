function updateProximity() {

    let dist = document.getElementById("proximityRange").value;
    let msg = document.getElementById("alertMsg");

    if (dist == 1) {
        msg.innerHTML = "הנך בכיתה א'.<br>המחיר לשיעור הוא:<br>מדעים - 35 ש\"ח<br>מתמטיקה - 45 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 2) {
        msg.innerHTML = "הנך בכיתה ב'.<br>המחיר לשיעור הוא:<br>מדעים - 35 ש\"ח<br>מתמטיקה - 45 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 3) {
        msg.innerHTML = "הנך בכיתה ג'.<br>המחיר לשיעור הוא:<br>מדעים - 35 ש\"ח<br>מתמטיקה - 45 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 4) {
        msg.innerHTML = "הנך בכיתה ד'.<br>המחיר לשיעור הוא:<br>מדעים - 35 ש\"ח<br>מתמטיקה - 45 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 5) {
        msg.innerHTML = "הנך בכיתה ה'.<br>המחיר לשיעור הוא:<br>מדעים - 40 ש\"ח<br>מתמטיקה - 50 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 6) {
        msg.innerHTML = "הנך בכיתה ו'.<br>המחיר לשיעור הוא:<br>מדעים - 40 ש\"ח<br>מתמטיקה - 50 ש\"ח<br>אנגלית - 40 ש\"ח";
    }

    else if (dist == 7) {
        msg.innerHTML = "הנך בכיתה ז'.<br>המחיר לשיעור הוא:<br>מדעים - 45 ש\"ח<br>מתמטיקה - 60 ש\"ח<br>אנגלית - 50 ש\"ח";
    }

    else if (dist == 8) {
        msg.innerHTML = "הנך בכיתה ח'.<br>המחיר לשיעור הוא:<br>מדעים - 45 ש\"ח<br>מתמטיקה - 60 ש\"ח<br>אנגלית - 50 ש\"ח";
    }
}
