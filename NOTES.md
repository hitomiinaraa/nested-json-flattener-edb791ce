A nested structure is a tree wearing a disguise, and flattening it means walking every branch until only leaves remain.
Each leaf earns its address from the path taken to reach it, joined piece by piece so no two addresses collide by accident.
When sibling records disagree about which fields they carry, the table grows wider than any single record expected.
Sparse rows are honest rows; an empty cell says the value was never there, which differs from a value that is empty.
Quoting is a courtesy to whatever reads the table later, because a comma inside a name should not invent a new column.
Order matters quietly: readers trust that columns arrive in the sequence they were first discovered, not shuffled by chance.
Arrays complicate the picture, since position becomes part of identity and the third element is not interchangeable with the first.
Numbers and booleans travel best when they keep their plain spelling, free of decoration that a parser would have to strip away.
Speed comes from touching each node once and remembering what has already been seen instead of searching again and again.
The hardest part is rarely the walking; it is deciding what counts as a leaf when an empty container shows up.
A careful implementation treats null as a real answer, distinct from absence, and gives it a cell of its own.
In the end the flat table is a compromise: it loses the shape of the tree, but it gains the ability to be sorted, filtered, and compared.
That trade is worth making whenever the next reader is a spreadsheet, a database loader, or a tired human scanning rows at midnight.
