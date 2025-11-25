import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

type Operation = 'add' | 'subtract' | 'multiply' | 'divide' | 'power' | 'sqrt' | 'percentage';

interface CalculateRequest {
  operation: Operation;
  num1: number;
  num2?: number;
}

interface CalculateResponse {
  result: number | string;
  error?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: CalculateRequest = await request.json();
    const { operation, num1, num2 } = body;

    // Validate input
    if (typeof num1 !== 'number' || isNaN(num1)) {
      return NextResponse.json(
        { error: 'Invalid first number' },
        { status: 400 }
      );
    }

    let result: number;

    switch (operation) {
      case 'add':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for addition' },
            { status: 400 }
          );
        }
        result = num1 + num2;
        break;

      case 'subtract':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for subtraction' },
            { status: 400 }
          );
        }
        result = num1 - num2;
        break;

      case 'multiply':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for multiplication' },
            { status: 400 }
          );
        }
        result = num1 * num2;
        break;

      case 'divide':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for division' },
            { status: 400 }
          );
        }
        if (num2 === 0) {
          return NextResponse.json(
            { result: 'Error: Division by zero' },
            { status: 200 }
          );
        }
        result = num1 / num2;
        break;

      case 'power':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for power operation' },
            { status: 400 }
          );
        }
        result = Math.pow(num1, num2);
        break;

      case 'sqrt':
        if (num1 < 0) {
          return NextResponse.json(
            { result: 'Error: Cannot calculate square root of negative number' },
            { status: 200 }
          );
        }
        result = Math.sqrt(num1);
        break;

      case 'percentage':
        if (typeof num2 !== 'number' || isNaN(num2)) {
          return NextResponse.json(
            { error: 'Invalid second number for percentage' },
            { status: 400 }
          );
        }
        result = (num1 * num2) / 100;
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid operation' },
          { status: 400 }
        );
    }

    // Round to 10 decimal places to avoid floating point precision issues
    result = Math.round(result * 10000000000) / 10000000000;

    return NextResponse.json({ result }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process calculation' },
      { status: 500 }
    );
  }
}

// Support GET for health check
export async function GET() {
  return NextResponse.json(
    { status: 'ok', message: 'Calculator API is running' },
    { status: 200 }
  );
}
