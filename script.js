function analyzeCode() {

  const code = document.getElementById("codeInput").value;

  const lines = code.split("\n");

  const callStack = document.getElementById("callStack");
  const microtaskQueue = document.getElementById("microtaskQueue");
  const macrotaskQueue = document.getElementById("macrotaskQueue");

  callStack.innerHTML = "";
  microtaskQueue.innerHTML = "";
  macrotaskQueue.innerHTML = "";

  lines.forEach(line => {

    if(line.includes("setTimeout")) {
      addItem(macrotaskQueue, "setTimeout()");
    }

    else if(line.includes("Promise")) {
      addItem(microtaskQueue, "Promise.then()");
    }

    else {
      addItem(callStack, line.trim());
    }

  });

}
function addItem(list, text) {

  const li = document.createElement("li");
  li.textContent = text;

  list.appendChild(li);

}
function simulateExecution() {

  const stackItems = document.querySelectorAll("#callStack li");

  stackItems.forEach((item, index) => {

    setTimeout(() => {
      item.style.background = "lightgreen";
    }, index * 1000);

  });

}