function makeButtons() {
    var container = document.getElementById('buttonContainer');
    
    for (var i = 1; i <= 10; i++) {
        var button = document.createElement('button');
        button.innerHTML = 'Button ' + i;
        button.id = 'btn' + i;
        
        
        var colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown'];
        var randomColor = colors[Math.floor(Math.random() * colors.length)];
        button.style.backgroundColor = randomColor;
        
        container.appendChild(button);
    }
}

function changeColors() {
    var select = document.getElementById('colorSelect');
    var color = select.value;
    
    if (color == 'red') {
        for (var i = 1; i <= 10; i++) {
            document.getElementById('btn' + i).style.backgroundColor = 'red';
        }
    }
    if (color == 'green') {
        for (var i = 1; i <= 10; i++) {
            document.getElementById('btn' + i).style.backgroundColor = 'green';
        }
    }
    if (color == 'blue') {
        for (var i = 1; i <= 10; i++) {
            document.getElementById('btn' + i).style.backgroundColor = 'blue';
        }
    }
    if (color == 'random') {
        var colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown'];
        for (var i = 1; i <= 10; i++) {
            var randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.getElementById('btn' + i).style.backgroundColor = randomColor;
        }
    }
    if (color == 'reset') {
        var colors = ['red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown'];
        for (var i = 1; i <= 10; i++) {
            var randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.getElementById('btn' + i).style.backgroundColor = randomColor;
        }
    }
}