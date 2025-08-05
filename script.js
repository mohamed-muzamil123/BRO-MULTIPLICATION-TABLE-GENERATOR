 let multipleNumber = document.getElementById("multipleNumber");
    let submitNumber = document.getElementById("submitNumber");
    let multiBox = document.getElementById("multiBox");
    let multipleNumberError = document.getElementById("multipleNumberError");
    let multiplicationTable = document.getElementById("multiplicationTable");
    let checkNewElement = false;
    multipleNumberError.style.color = "red";

    function multipleNumberOnKeyUp() {
      if (isNaN(Number(multipleNumber.value))) {
        multipleNumberError.innerText = "Enter only Number";
        return false;
      } else if (multipleNumber.value === "") {
        multipleNumberError.innerText = "";
        return false;
      } else {
        return true;
      }
    }

    submitNumber.addEventListener("click", function () {
      if (checkNewElement) {
        for(let i = 1; i <= 10; i++) {
          let old = document.getElementById(i + "");
          if (old) old.remove();
        }
        checkNewElement = false;
      }

      if (multipleNumberOnKeyUp()) {
        multipleNumberError.innerText = "";
        multiplicationTable.innerText = "Multiplication Table of " + Number(multipleNumber.value);

        for (let i = 1; i <= 10; i++) {
          let result = i * Number(multipleNumber.value);
          let newElement = document.createElement("p");
          newElement.id = i + "";
          newElement.className = "result-line";
          newElement.textContent = i + " × " + Number(multipleNumber.value) + " = " + result;
          multiBox.appendChild(newElement);
          checkNewElement = true;
        }
      } else {
        multipleNumberError.innerText = "Enter a number";
        multiplicationTable.innerText = "Multiplication Table";
      }
    });