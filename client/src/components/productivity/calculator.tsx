import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Calculator as CalculatorIcon } from "lucide-react";

interface CalculatorProps {
  onClose: () => void;
}

export default function Calculator({ onClose }: CalculatorProps) {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const result = performCalculation(currentValue, inputValue, operation);
      
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const performCalculation = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const calculate = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const result = performCalculation(previousValue, inputValue, operation);
      
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const clearEntry = () => {
    setDisplay("0");
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const inputPercentage = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const buttonClass = "h-12 text-lg font-semibold transition-colors";
  const numberButtonClass = `${buttonClass} bg-gray-100 hover:bg-gray-200 text-gray-900`;
  const operationButtonClass = `${buttonClass} bg-orange-500 hover:bg-orange-600 text-white`;
  const functionButtonClass = `${buttonClass} bg-gray-300 hover:bg-gray-400 text-gray-900`;

  return (
    <Card className="shadow-material-2 max-w-sm mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <CalculatorIcon className="h-5 w-5 mr-2" />
            Calculator
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            data-testid="button-close-calculator"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        {/* Display */}
        <div className="mb-4 p-4 bg-gray-900 text-white text-right rounded-lg">
          <div className="text-3xl font-mono overflow-hidden" data-testid="calculator-display">
            {display}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {/* First Row */}
          <Button
            className={functionButtonClass}
            onClick={clear}
            data-testid="button-clear"
          >
            AC
          </Button>
          <Button
            className={functionButtonClass}
            onClick={toggleSign}
            data-testid="button-toggle-sign"
          >
            ±
          </Button>
          <Button
            className={functionButtonClass}
            onClick={inputPercentage}
            data-testid="button-percentage"
          >
            %
          </Button>
          <Button
            className={operationButtonClass}
            onClick={() => inputOperation('÷')}
            data-testid="button-divide"
          >
            ÷
          </Button>

          {/* Second Row */}
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('7')}
            data-testid="button-7"
          >
            7
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('8')}
            data-testid="button-8"
          >
            8
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('9')}
            data-testid="button-9"
          >
            9
          </Button>
          <Button
            className={operationButtonClass}
            onClick={() => inputOperation('×')}
            data-testid="button-multiply"
          >
            ×
          </Button>

          {/* Third Row */}
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('4')}
            data-testid="button-4"
          >
            4
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('5')}
            data-testid="button-5"
          >
            5
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('6')}
            data-testid="button-6"
          >
            6
          </Button>
          <Button
            className={operationButtonClass}
            onClick={() => inputOperation('-')}
            data-testid="button-subtract"
          >
            -
          </Button>

          {/* Fourth Row */}
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('1')}
            data-testid="button-1"
          >
            1
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('2')}
            data-testid="button-2"
          >
            2
          </Button>
          <Button
            className={numberButtonClass}
            onClick={() => inputNumber('3')}
            data-testid="button-3"
          >
            3
          </Button>
          <Button
            className={operationButtonClass}
            onClick={() => inputOperation('+')}
            data-testid="button-add"
          >
            +
          </Button>

          {/* Fifth Row */}
          <Button
            className={`${numberButtonClass} col-span-2`}
            onClick={() => inputNumber('0')}
            data-testid="button-0"
          >
            0
          </Button>
          <Button
            className={numberButtonClass}
            onClick={inputDecimal}
            data-testid="button-decimal"
          >
            .
          </Button>
          <Button
            className={operationButtonClass}
            onClick={calculate}
            data-testid="button-equals"
          >
            =
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
