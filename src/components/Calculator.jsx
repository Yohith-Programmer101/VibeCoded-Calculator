import { useState, useEffect, useRef } from "react";
import Display from "./Display";
import Button from "./Button";

function applyOperator(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "×": return a * b;
    case "÷": return b === 0 ? null : a / b;
    default: return b;
  }
}

function formatResult(value) {
  return parseFloat(value.toFixed(10)).toString();
}

const KEY_TO_OPERATOR = {
  "+": "+",
  "-": "-",
  "*": "×",
};

const MAX_DIGITS = 12;

function Calculator() {
  const [currentInput, setCurrentInput] = useState("0");
  const [previousInput, setPreviousInput] = useState("");
  const [operator, setOperator] = useState(null);
  const [waitingForNextNumber, setWaitingForNextNumber] = useState(false);
  const [lastOperand, setLastOperand] = useState("");
  const [lastOperator, setLastOperator] = useState(null);

  const actionsRef = useRef(null);

  const inputDigit = (digit) => {
    if (waitingForNextNumber) {
      setCurrentInput(digit);
      setWaitingForNextNumber(false);
    } else if (currentInput === "0") {
      setCurrentInput(digit);
    } else if (currentInput.replace(/[-.]/g, "").length < MAX_DIGITS) {
      setCurrentInput(currentInput + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForNextNumber) {
      setCurrentInput("0.");
      setWaitingForNextNumber(false);
    } else if (!currentInput.includes(".")) {
      setCurrentInput(currentInput + ".");
    }
  };

  const reset = () => {
    setCurrentInput("0");
    setPreviousInput("");
    setOperator(null);
    setWaitingForNextNumber(false);
    setLastOperand("");
    setLastOperator(null);
  };

  const evalExpression = (a, b, op) => {
    const result = applyOperator(a, b, op);
    if (result === null) return null;
    return formatResult(result);
  };

  const selectOperator = (nextOp) => {
    if (operator && previousInput !== "" && !waitingForNextNumber) {
      const resultStr = evalExpression(
        parseFloat(previousInput),
        parseFloat(currentInput),
        operator,
      );

      if (resultStr === null) {
        reset();
        return;
      }

      setCurrentInput(resultStr);
      setPreviousInput(resultStr);
    } else {
      setPreviousInput(currentInput);
    }

    setOperator(nextOp);
    setWaitingForNextNumber(true);
  };

  const evaluate = () => {
    if (!operator || previousInput === "") {
      if (lastOperator && lastOperand !== "") {
        const resultStr = evalExpression(
          parseFloat(currentInput),
          parseFloat(lastOperand),
          lastOperator,
        );
        if (resultStr === null) {
          reset();
          return;
        }
        setCurrentInput(resultStr);
        setWaitingForNextNumber(true);
      }
      return;
    }

    const resultStr = evalExpression(
      parseFloat(previousInput),
      parseFloat(currentInput),
      operator,
    );

    if (resultStr === null) {
      reset();
      return;
    }

    setLastOperand(currentInput);
    setLastOperator(operator);
    setCurrentInput(resultStr);
    setPreviousInput("");
    setOperator(null);
    setWaitingForNextNumber(true);
  };

  const toggleSign = () => {
    if (currentInput === "0") return;
    setCurrentInput(
      currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput
    );
  };

  const percentage = () => {
    const num = parseFloat(currentInput);
    if (isNaN(num)) return;
    if (operator && previousInput !== "") {
      const base = parseFloat(previousInput);
      setCurrentInput(formatResult(base * num / 100));
    } else {
      setCurrentInput(formatResult(num / 100));
    }
  };

  const backspace = () => {
    if (currentInput.length === 1 || currentInput === "0.") {
      setCurrentInput("0");
    } else {
      const next = currentInput.slice(0, -1);
      setCurrentInput(next === "-" || next === "-0" || next === "" ? "0" : next);
    }
  };

  actionsRef.current = {
    inputDigit,
    inputDecimal,
    reset,
    selectOperator,
    evaluate,
    percentage,
    backspace,
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const a = actionsRef.current;
      const { key } = e;

      if (key >= "0" && key <= "9") {
        a.inputDigit(key);
      } else if (key === ".") {
        a.inputDecimal();
      } else if (key === "/") {
        e.preventDefault();
        a.selectOperator("÷");
      } else if (KEY_TO_OPERATOR[key]) {
        a.selectOperator(KEY_TO_OPERATOR[key]);
      } else if (key === "Enter") {
        e.preventDefault();
        a.evaluate();
      } else if (key === "Backspace") {
        e.preventDefault();
        a.backspace();
      } else if (key === "Escape") {
        a.reset();
      } else if (key === "%") {
        a.percentage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="calculator">
      <Display value={currentInput} />
      <div className="calc-buttons">
        <Button label="AC" onClick={reset} className="btn-special" />
        <Button label="+/-" onClick={toggleSign} className="btn-special" />
        <Button label="%" onClick={percentage} className="btn-special" />
        <Button label="÷" onClick={() => selectOperator("÷")} className="btn-operator" />

        <Button label="7" onClick={() => inputDigit("7")} className="btn-number" />
        <Button label="8" onClick={() => inputDigit("8")} className="btn-number" />
        <Button label="9" onClick={() => inputDigit("9")} className="btn-number" />
        <Button label="×" onClick={() => selectOperator("×")} className="btn-operator" />

        <Button label="4" onClick={() => inputDigit("4")} className="btn-number" />
        <Button label="5" onClick={() => inputDigit("5")} className="btn-number" />
        <Button label="6" onClick={() => inputDigit("6")} className="btn-number" />
        <Button label="-" onClick={() => selectOperator("-")} className="btn-operator" />

        <Button label="1" onClick={() => inputDigit("1")} className="btn-number" />
        <Button label="2" onClick={() => inputDigit("2")} className="btn-number" />
        <Button label="3" onClick={() => inputDigit("3")} className="btn-number" />
        <Button label="+" onClick={() => selectOperator("+")} className="btn-operator" />

        <Button label="0" onClick={() => inputDigit("0")} className="btn-number btn-zero" />
        <Button label="." onClick={inputDecimal} className="btn-number" />
        <Button label="=" onClick={evaluate} className="btn-equals" />
      </div>
    </div>
  );
}

export default Calculator;
