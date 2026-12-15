# nested-json-flattener-edb791ce

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/hitomiinaraa/nested-json-flattener-edb791ce/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/hitomiinaraa/nested-json-flattener-edb791ce/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Flattens a JSON array of row objects into a dotted CSV table. Nested plain
objects become dot-joined column names, arrays stay as compact JSON text,
null and missing fields become empty cells, and the header holds every
column name in JavaScript's default string order. Fields are quoted only
when they contain a comma, a double quote, a line feed, or a carriage
return, and every line ends with a single LF.

The walk is a single recursive pass over the parsed input. Columns are
tracked in a null-prototype map, each row is kept as parallel arrays of
column indices and pre-escaped cells, and the output is written in chunks
through one open file descriptor.

## Run it

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

It reads the only `.in` file in the input directory and writes the same
basename with a `.out` extension into the output directory.

Bounty: https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce
