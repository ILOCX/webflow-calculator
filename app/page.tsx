'use client';

import { useState } from 'react';
import './calculator.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNumber = (num: string) => {
    if (waitingForSecondNumber) {
      setDisplay(num);
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForSecondNumber) {
      setDisplay('0.');
      setWaitingForSecondNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setFirstNumber(null);
    setOperation(null);
    setWaitingForSecondNumber(false);
  };

  const handleOperation = (op: string) => {
    const inputNumber = parseFloat(display);

    if (firstNumber === null) {
      setFirstNumber(inputNumber);
    } else if (operation) {
      performCalculation(operation, firstNumber, inputNumber);
      return;
    }

    setWaitingForSecondNumber(true);
    setOperation(op);
  };

  const performCalculation = async (op: string, num1: number, num2?: number) => {
    setLoading(true);

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          operation: op,
          num1: num1,
          num2: num2,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setDisplay('Error');
        setFirstNumber(null);
        setOperation(null);
      } else {
        const result = typeof data.result === 'string' ? data.result : String(data.result);
        setDisplay(result);
        setFirstNumber(data.result);
        setOperation(null);
      }
    } catch (error) {
      setDisplay('Error');
      setFirstNumber(null);
      setOperation(null);
    } finally {
      setLoading(false);
      setWaitingForSecondNumber(true);
    }
  };

  const handleEquals = () => {
    if (operation && firstNumber !== null) {
      const secondNumber = parseFloat(display);
      performCalculation(operation, firstNumber, secondNumber);
    }
  };

  const handleSqrt = () => {
    const currentNumber = parseFloat(display);
    performCalculation('sqrt', currentNumber);
  };

  const handlePercentage = () => {
    if (operation && firstNumber !== null) {
      const secondNumber = parseFloat(display);
      performCalculation('percentage', firstNumber, secondNumber);
    }
  };

  return (
    <div className="container">
      <div className="calculator">
        <div className="display">
          <div className="display-text">{loading ? 'Calculating...' : display}</div>
        </div>

        <div className="buttons">
          <button className="btn btn-function" onClick={handleClear}>AC</button>
          <button className="btn btn-function" onClick={handleSqrt}>√</button>
          <button className="btn btn-function" onClick={handlePercentage}>%</button>
          <button className="btn btn-operator" onClick={() => handleOperation('divide')}>÷</button>

          <button className="btn" onClick={() => handleNumber('7')}>7</button>
          <button className="btn" onClick={() => handleNumber('8')}>8</button>
          <button className="btn" onClick={() => handleNumber('9')}>9</button>
          <button className="btn btn-operator" onClick={() => handleOperation('multiply')}>×</button>

          <button className="btn" onClick={() => handleNumber('4')}>4</button>
          <button className="btn" onClick={() => handleNumber('5')}>5</button>
          <button className="btn" onClick={() => handleNumber('6')}>6</button>
          <button className="btn btn-operator" onClick={() => handleOperation('subtract')}>−</button>

          <button className="btn" onClick={() => handleNumber('1')}>1</button>
          <button className="btn" onClick={() => handleNumber('2')}>2</button>
          <button className="btn" onClick={() => handleNumber('3')}>3</button>
          <button className="btn btn-operator" onClick={() => handleOperation('add')}>+</button>

          <button className="btn btn-zero" onClick={() => handleNumber('0')}>0</button>
          <button className="btn" onClick={handleDecimal}>.</button>
          <button className="btn btn-equals" onClick={handleEquals}>=</button>
        </div>
      </div>

      <div className="info">
        <h1>Calculator for Webflow Cloud</h1>
        <p>This calculator uses Next.js API routes for server-side calculations.</p>
        <div className="features">
          <h3>Features:</h3>
          <ul>
            <li>Basic operations: +, −, ×, ÷</li>
            <li>Square root (√)</li>
            <li>Percentage (%)</li>
            <li>Server-side calculation processing</li>
            <li>Edge runtime for fast response</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
