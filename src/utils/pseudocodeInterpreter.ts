export interface InterpreterResult {
  output: string[];
  error: string | null;
}

interface Variable {
  [key: string]: any;
}

export class PseudocodeInterpreter {
  private variables: Variable = {};
  private output: string[] = [];
  private lines: string[] = [];
  private currentLine: number = 0;

  execute(code: string): InterpreterResult {
    this.variables = {};
    this.output = [];
    this.currentLine = 0;

    this.lines = code
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    try {
      while (this.currentLine < this.lines.length) {
        this.executeLine(this.lines[this.currentLine]);
        this.currentLine++;
      }
      return { output: this.output, error: null };
    } catch (error) {
      return {
        output: this.output,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  private executeLine(line: string): void {
    const upperLine = line.toUpperCase();

    if (upperLine.startsWith('PRINT ')) {
      this.executePrint(line);
    } else if (upperLine.startsWith('INPUT ')) {
      this.executeInput(line);
    } else if (upperLine.startsWith('IF ')) {
      this.executeIf(line);
    } else if (upperLine === 'ENDIF' || upperLine === 'ENDLOOP') {
      return;
    } else if (upperLine.startsWith('FOR ')) {
      this.executeFor(line);
    } else if (upperLine.startsWith('WHILE ')) {
      this.executeWhile(line);
    } else if (line.includes('=') && !line.includes('==') && !line.includes('!=') && !line.includes('<=') && !line.includes('>=')) {
      this.executeAssignment(line);
    } else if (upperLine.startsWith('ELSE')) {
      return;
    } else if (line.trim() !== '') {
      throw new Error(`Unknown command at line ${this.currentLine + 1}: ${line}`);
    }
  }

  private executePrint(line: string): void {
    const content = line.substring(line.toUpperCase().indexOf('PRINT') + 5).trim();
    const value = this.evaluateExpression(content);
    this.output.push(String(value));
  }

  private executeInput(line: string): void {
    const match = line.match(/INPUT\s+(.+)/i);
    if (!match) {
      throw new Error(`Invalid INPUT syntax at line ${this.currentLine + 1}`);
    }

    const varName = match[1].trim();
    const input = prompt(`Enter value for ${varName}:`) || '';

    const numValue = parseFloat(input);
    this.variables[varName] = isNaN(numValue) ? input : numValue;
  }

  private executeAssignment(line: string): void {
    const parts = line.split('=');
    if (parts.length !== 2) {
      throw new Error(`Invalid assignment at line ${this.currentLine + 1}`);
    }

    const varName = parts[0].trim();
    const expression = parts[1].trim();
    this.variables[varName] = this.evaluateExpression(expression);
  }

  private executeIf(line: string): void {
    const match = line.match(/IF\s+(.+)\s+THEN/i);
    if (!match) {
      throw new Error(`Invalid IF syntax at line ${this.currentLine + 1}`);
    }

    const condition = match[1].trim();
    const conditionResult = this.evaluateCondition(condition);

    if (conditionResult) {
      return;
    } else {
      let depth = 1;
      let foundElse = false;

      while (this.currentLine < this.lines.length - 1) {
        this.currentLine++;
        const checkLine = this.lines[this.currentLine].toUpperCase();

        if (checkLine.startsWith('IF ')) {
          depth++;
        } else if (checkLine === 'ENDIF') {
          depth--;
          if (depth === 0) {
            return;
          }
        } else if (checkLine === 'ELSE' && depth === 1) {
          foundElse = true;
          return;
        }
      }

      if (depth > 0) {
        throw new Error(`Missing ENDIF for IF at line ${this.currentLine + 1}`);
      }
    }
  }

  private executeFor(line: string): void {
    const match = line.match(/FOR\s+(\w+)\s*=\s*(.+)\s+TO\s+(.+)/i);
    if (!match) {
      throw new Error(`Invalid FOR syntax at line ${this.currentLine + 1}`);
    }

    const varName = match[1].trim();
    const startValue = this.evaluateExpression(match[2].trim());
    const endValue = this.evaluateExpression(match[3].trim());

    const loopStart = this.currentLine;
    let loopEnd = this.findLoopEnd(loopStart);

    for (let i = startValue; i <= endValue; i++) {
      this.variables[varName] = i;
      this.currentLine = loopStart + 1;

      while (this.currentLine < loopEnd) {
        this.executeLine(this.lines[this.currentLine]);
        this.currentLine++;
      }
    }

    this.currentLine = loopEnd;
  }

  private executeWhile(line: string): void {
    const match = line.match(/WHILE\s+(.+)/i);
    if (!match) {
      throw new Error(`Invalid WHILE syntax at line ${this.currentLine + 1}`);
    }

    const condition = match[1].trim();
    const loopStart = this.currentLine;
    const loopEnd = this.findLoopEnd(loopStart);

    while (this.evaluateCondition(condition)) {
      this.currentLine = loopStart + 1;

      while (this.currentLine < loopEnd) {
        this.executeLine(this.lines[this.currentLine]);
        this.currentLine++;
      }

      if (this.currentLine - loopStart > 10000) {
        throw new Error('Infinite loop detected');
      }
    }

    this.currentLine = loopEnd;
  }

  private findLoopEnd(startLine: number): number {
    let depth = 1;
    let line = startLine + 1;

    while (line < this.lines.length) {
      const upperLine = this.lines[line].toUpperCase();

      if (upperLine.startsWith('FOR ') || upperLine.startsWith('WHILE ')) {
        depth++;
      } else if (upperLine === 'ENDLOOP') {
        depth--;
        if (depth === 0) {
          return line;
        }
      }
      line++;
    }

    throw new Error(`Missing ENDLOOP for loop at line ${startLine + 1}`);
  }

  private evaluateExpression(expr: string): any {
    expr = expr.trim();

    if (expr.startsWith('"') && expr.endsWith('"')) {
      return expr.slice(1, -1);
    }

    if (expr.startsWith("'") && expr.endsWith("'")) {
      return expr.slice(1, -1);
    }

    if (!isNaN(Number(expr))) {
      return Number(expr);
    }

    if (this.variables.hasOwnProperty(expr)) {
      return this.variables[expr];
    }

    const operators = ['+', '-', '*', '/', '%'];
    for (const op of operators) {
      if (expr.includes(op)) {
        const parts = expr.split(op).map(p => p.trim());
        if (parts.length === 2) {
          const left = this.evaluateExpression(parts[0]);
          const right = this.evaluateExpression(parts[1]);

          switch (op) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/': return left / right;
            case '%': return left % right;
          }
        }
      }
    }

    return expr;
  }

  private evaluateCondition(condition: string): boolean {
    condition = condition.trim();

    if (condition.includes('>=')) {
      const [left, right] = condition.split('>=').map(s => s.trim());
      return this.evaluateExpression(left) >= this.evaluateExpression(right);
    }

    if (condition.includes('<=')) {
      const [left, right] = condition.split('<=').map(s => s.trim());
      return this.evaluateExpression(left) <= this.evaluateExpression(right);
    }

    if (condition.includes('!=')) {
      const [left, right] = condition.split('!=').map(s => s.trim());
      return this.evaluateExpression(left) != this.evaluateExpression(right);
    }

    if (condition.includes('==')) {
      const [left, right] = condition.split('==').map(s => s.trim());
      return this.evaluateExpression(left) == this.evaluateExpression(right);
    }

    if (condition.includes('>')) {
      const [left, right] = condition.split('>').map(s => s.trim());
      return this.evaluateExpression(left) > this.evaluateExpression(right);
    }

    if (condition.includes('<')) {
      const [left, right] = condition.split('<').map(s => s.trim());
      return this.evaluateExpression(left) < this.evaluateExpression(right);
    }

    return Boolean(this.evaluateExpression(condition));
  }
}
