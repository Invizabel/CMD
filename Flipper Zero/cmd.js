let eventLoop = require("event_loop");
let gui = require("gui");
let textInputView = require("gui/text_input");
let dialogView = require("gui/dialog");

let keyboard = textInputView.makeWith({
    header: "a=+, s=-, m=*, d=/, x=(, y=)",
    minLength: 3,
    maxLength: 32,
    defaultTextClear: true,
  });

let dialog = dialogView.make();

function compute(choice)
{
  // verify valid input
    for (let i = 0; i < choice.length; i++)
    {
        if (choice[i] !== "0" && choice[i] !== "1" && choice[i] !== "2" && choice[i] !== "3" && choice[i] !== "4" && choice[i] !== "5" && choice[i] !== "6" && choice[i] !== "7" && choice[i] !== "8" && choice[i] !== "9" && choice[i] !== "a" && choice[i] !== "s" && choice[i] !== "m" && choice[i] !== "d" && choice[i] !== "x" && choice[i] !== "y")
        {
          return "Invalid choice";
        }
      }

    // parse input
    let hits = [];
    let temp = "";
    for (let i = 0; i < choice.length; i++)
    {
        if (choice[i] !== "a" && choice[i] !== "s" && choice[i] !== "m" && choice[i] !== "d" && choice[i] !== "x" && choice[i] !== "y")
        {
            temp += choice[i]
        }
        else
        {
            hits.push(temp);
            temp = "";
            hits.push(choice[i])
        }
    }
    hits.push(temp);

    // run calculations
    let calc = parseInt(hits[0]);
    for (let i = 1; i < hits.length; i+=2)
    {
        let operator = hits[i];

        if (operator === "a")
        {
            calc += parseInt(hits[i+1]);
        }
        else if (operator === "s")
        {
            calc -= parseInt(hits[i+1]);
        }
        else if (operator === "m")
        {
            calc *= parseInt(hits[i+1]);
        }
        else if (operator === "d")
        {
            calc /= parseInt(hits[i+1]);
        }
    }

    return calc.toString();
}

eventLoop.subscribe(keyboard.input,function (_sub, choice, button) {
    keyboard.set("defaultText", choice);
    let calc = compute(choice);
    dialog.set("text", calc);
    dialog.set("center", "OK");
    gui.viewDispatcher.switchTo(dialog);
}, gui);

eventLoop.subscribe(dialog.input, function (_sub, button) {
    if (button === "center")
    {
        gui.viewDispatcher.switchTo(keyboard);
    }
}, gui);

gui.viewDispatcher.switchTo(keyboard);
eventLoop.run();
