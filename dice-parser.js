#!/usr/bin/env node

function parseDiceNotation(notation) {
  const match = notation.match(/^(\d+)?d(\d+)([+-]\d+)?$/i);
  if (!match) {
    throw new Error('Invalid dice notation. Use format: XdY or XdY+Z');
  }
  
  const count = parseInt(match[1] || '1');
  const sides = parseInt(match[2]);
  const modifier = parseInt(match[3] || '0');
  
  return { count, sides, modifier };
}

function rollDice(notation) {
  const { count, sides, modifier } = parseDiceNotation(notation);
  const rolls = [];
  let total = 0;
  
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    rolls.push(roll);
    total += roll;
  }
  
  total += modifier;
  
  return {
    notation,
    rolls,
    modifier,
    total,
    breakdown: `${rolls.join(' + ')}${modifier !== 0 ? ` ${modifier >= 0 ? '+' : ''} ${modifier}` : ''} = ${total}`
  };
}

if (require.main === module) {
  const notation = process.argv[2];
  
  if (!notation || notation === '--help') {
    console.log('Dice Notation Parser');
    console.log('Usage: dice-parser <notation>');
    console.log('Examples:');
    console.log('  dice-parser 2d6      # Roll 2 six-sided dice');
    console.log('  dice-parser d20      # Roll 1 twenty-sided die');
    console.log('  dice-parser 3d8+5    # Roll 3 eight-sided dice, add 5');
    console.log('  dice-parser 1d12-2   # Roll 1 twelve-sided die, subtract 2');
    process.exit(0);
  }
  
  try {
    const result = rollDice(notation);
    console.log(result.breakdown);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

module.exports = { parseDiceNotation, rollDice };
// v2
