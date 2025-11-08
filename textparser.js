(function(Scratch) {
  'use strict';

  const vm = Scratch.vm;

  class TextParser {
    getInfo() {
      return {
        id: 'textparser',
        name: 'Text Parser',
        color1: '#4C97FF',
        color2: '#3373CC',
        blocks: [
          {
            opcode: 'find',
            blockType: Scratch.BlockType.REPORTER,
            text: 'найти [char] в [text]',
            arguments: {
              char: { type: Scratch.ArgumentType.STRING, defaultValue: '@' },
              text: { type: Scratch.ArgumentType.STRING, defaultValue: 'olekskap15@gmail.com' }
            }
          },
          {
            opcode: 'substring',
            blockType: Scratch.BlockType.REPORTER,
            text: 'вырезать текст из [start] по [end] в [text]',
            arguments: {
              start: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              end: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 },
              text: { type: Scratch.ArgumentType.STRING, defaultValue: 'Hello world' }
            }
          },
          {
            opcode: 'split',
            blockType: Scratch.BlockType.REPORTER,
            text: 'разделить [text] по [char]',
            arguments: {
              text: { type: Scratch.ArgumentType.STRING, defaultValue: 'a,b,c' },
              char: { type: Scratch.ArgumentType.STRING, defaultValue: ',' }
            }
          },
          {
            opcode: 'removeAfter',
            blockType: Scratch.BlockType.REPORTER,
            text: 'удалить всё после [char] в [text]',
            arguments: {
              char: { type: Scratch.ArgumentType.STRING, defaultValue: '@' },
              text: { type: Scratch.ArgumentType.STRING, defaultValue: 'olekskap15@gmail.com' }
            }
          },
          {
            opcode: 'replaceAll',
            blockType: Scratch.BlockType.REPORTER,
            text: 'заменить [from] на [to] в [text]',
            arguments: {
              from: { type: Scratch.ArgumentType.STRING, defaultValue: '.' },
              to: { type: Scratch.ArgumentType.STRING, defaultValue: '_' },
              text: { type: Scratch.ArgumentType.STRING, defaultValue: 'alex.smirnov' }
            }
          }
        ]
      };
    }

    find(args) {
      return args.text.indexOf(args.char) + 1;
    }

    substring(args) {
      const start = Math.max(1, args.start) - 1;
      const end = Math.max(start, args.end);
      return args.text.substring(start, end);
    }

    split(args) {
      return args.text.split(args.char);
    }

    removeAfter(args) {
      const index = args.text.indexOf(args.char);
      return index === -1 ? args.text : args.text.substring(0, index);
    }

    replaceAll(args) {
      const regex = new RegExp(args.from, 'g');
      return args.text.replace(regex, args.to);
    }
  }

  Scratch.extensions.register(new TextParser());
})(Scratch);