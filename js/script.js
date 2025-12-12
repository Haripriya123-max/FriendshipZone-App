let friends = ["Priya", "Harini", "Charan", "Gokul", "Rahul"];

window.onload = function () {
    let list = document.getElementById("friendList");

    if (list) {
        friends.forEach(friend => {
            let li = document.createElement("li");
            li.textContent = friend;
            list.appendChild(li);
        });
    }
};
