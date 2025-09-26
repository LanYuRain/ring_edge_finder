let gameCmd = document.querySelector(".game_cmd");
let enterCmdBtn = document.querySelector(".enter_cmd");
let changeNum = document.querySelector(".plus_num");
let plusBtn = document.querySelector(".plus_btn");
let subBtn = document.querySelector(".sub_btn");
let ringCount = document.querySelector(".ring_count");
let tp = document.querySelector(".tp");
let output2 = document.querySelector(".output2");
let loopTime = document.querySelector(".loop_time");
let startBtn = document.querySelector(".start");

let x = 0, z = 0, ringPos = 0, radian = 0, r = 0;
let gameCmdArr = [];
let result = "";

function errHint(err_message) {
    output2.innerHTML = `
        <p style="color:red">${err_message}</p>
    `;
    setTimeout(function() {
        output2.innerHTML = "";
    }, 1000);
}

function changeRingPos(mode) {
    try {
        value = parseInt(changeNum.value);

        if(Number.isNaN(value)) throw {
            name: "NaN",
            message: "請輸入數字"
        };

        if (mode === "add") {
            ringPos += value;
        } else if (mode === "sub"){
            ringPos -= value;
            if (ringPos < 0) ringPos = 0;
        } else return;
    }
    catch(err) {
        console.log(err.name, 1);
        errHint(err.message);
    }

}

function calResult() {
    gameCmdArr = gameCmd.value.split(" ");
    x = gameCmdArr[6];
    z = gameCmdArr[8];
    r = Math.sqrt(64 * (0x80000000 + 0x100000000 * ringPos));
    
    try {
        if (gameCmdArr[2] != "minecraft:the_end") throw {
            name: "GameCommandError",
            message: "請在終界使用F3+C並貼上於輸入欄"
        }
        x = Number(x);
        z = Number(z);
        if (isNaN(x) || isNaN(z)) throw {
            name: "NaN",
            message: "座標無效的指令"
        };
        radian = Math.atan2(z, x);
        result = `/tp ${parseInt((r*Math.cos(radian)).toString())} ~ ${parseInt((r*Math.sin(radian)).toString())}`;
    }
    catch(err) {
        console.log(err.name, 2);
        errHint(err.message);
    }
}

function printResult(mode) {
    try {
        if (mode === 0 && result != "") {
            output2.innerHTML = `
            <p class="ring_count">第${ringPos+1}環</p>
            <li>${result}</li>
            `;
        } else if (mode === 1) {
            output2.innerHTML = "";
            loop = parseInt(loopTime.value);

            if (Number.isNaN(loop)) throw {
                name: "NaN",
                message: "請輸入數字"
            };
            if (loop > 10000) throw {
                name: "LoopCountTooBig",
                message: "請輸入更小的數字"
            }

            for (let i = 0; i < loop; i++, ringPos++, calResult()) {
                
                let cmds = document.createElement("li");
                cmds.innerHTML = `
                <li>${result}</li>
                `;
                output2.append(cmds);
            }
            ringPos -= loop;
        } else if (mode === -1) {
            doPrint = false;
        }
    }
    catch(err) {
        console.log(err.name, 3);
        errHint(err.message);
    }
    finally {
        result = "";
    }
    
}

gameCmd.addEventListener("keyup", function(e) {
    if (e.key === "Enter"){
        calResult();
        printResult(0);
    }
})
enterCmdBtn.addEventListener("click", function() {
    calResult();
    printResult(0);
});

changeNum.addEventListener("keyup", function(e) {
    if (e.key === "Enter") changeRingPos("add");
});
plusBtn.addEventListener("click", function() {
    changeRingPos("add");
    calResult();
    printResult(0);
});
subBtn.addEventListener("click", function() {
    changeRingPos("sub");
    calResult();
    printResult(0);
});

startBtn.addEventListener("click", function() {
    calResult();
    printResult(1);
});
