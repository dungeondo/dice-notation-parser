# Dice Notation Parser

Parse and roll standard RPG dice notation (XdY+Z format).

## Installation

```bash
npm install -g dice-notation-parser
```

Or use directly:
```bash
chmod +x dice-parser.js
./dice-parser.js 2d6
```

## Usage

```bash
dice-parser 2d6        # Roll 2 six-sided dice
dice-parser d20        # Roll 1 twenty-sided die
dice-parser 3d8+5      # Roll 3d8 with +5 modifier
dice-parser 1d12-2     # Roll 1d12 with -2 modifier
```

## Output

```
$ dice-parser 3d6+2
4 + 2 + 5 + 2 = 13
```

## API

```javascript
const { parseDiceNotation, rollDice } = require('./dice-parser');

// Parse notation
const parsed = parseDiceNotation('2d6+3');
// { count: 2, sides: 6, modifier: 3 }

// Roll dice
const result = rollDice('2d6+3');
// { notation: '2d6+3', rolls: [4, 2], modifier: 3, total: 9, breakdown: '4 + 2 + 3 = 9' }
```

## License

MIT
<!-- docs v1 -->
<!-- docs v2 -->
