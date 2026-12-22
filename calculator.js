class Calculator {
  input;
  output;
  buttons;

  constructor() {
    this.input = document.querySelector("#input");
    this.output = document.querySelector("#output");
    this.buttons = document.querySelectorAll(".btn");

    this.input.value = "";
    this.output.textContent = "";

    this.buttons.forEach((btn) => {
      btn.addEventListener("click", this.handleButtonClick);
    });
  }

  evaluate() {
    try {
      let value = this.input.value;
      value = value.replaceAll("✓", "sqrt");
      const result = math.evaluate(value, {
        sin: (x) => math.sin(math.unit(x, "deg")),
        cos: (x) => math.cos(math.unit(x, "deg")),
        tan: (x) => math.tan(math.unit(x, "deg")),
        log: (x) => math.log10(x),
        //Bug fix: Trigonometric functions now accept degrees as input and log is evaluated as log base 10.
      });
      this.output.textContent = result;
    } catch (error) {
      this.output.textContent = "Error: Invalid Expression";
    } //Bug Fix: Error Messages are now displayed in the output field instead of the console.
  }

  handleButtonClick = (event) => {
    const value = event.target.textContent;
    const operators = ["+", "-", "*", "x", "/", ".", "%"];
    const result = this.output.textContent;

    if (value === "ANS") {
      this.input.value = result;
      this.output.textContent = "";
    } else if (value === "AC") {
      this.input.value = "";
      this.output.textContent = "";
    } else if (value === "DEL") {
      this.input.value = this.input.value.slice(0, -1);
    } else if (value === "=") {
      this.evaluate();
    } else if (
      value === "sin" ||
      value === "cos" ||
      value === "tan" ||
      value === "log" ||
      value === "✓"
    ) {
      this.input.value += value + "(";
    } 
    
    else if (operators.includes(value)) {
      if (operators.includes(this.input.value.slice(-1))) {
        if (value === "x") {
          this.input.value = this.input.value.slice(0, -1) + "*";
        } else {
          this.input.value = this.input.value.slice(0, -1) + value;
        }
      } else if (value === "x") {
        this.input.value += "*";
      } else {
        this.input.value += value;
      }
    } //Bug Fix: The calculator now prevents multiple consecutive operators from being entered, and replaces the last operator with the new one if necessary.
     else if (value === "π") {
      this.input.value += math.round(math.pi, 3);
      //Bug Fix: The value of π is now evaluated and displayed as 3.142 instead of being a placeholder.
    } else {
      this.input.value += value;
    }
  };
}
