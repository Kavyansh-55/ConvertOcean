// Unique SEO Titles, Meta Descriptions, Copy, and FAQs for ConvertOcean tools
// Conforming to DESIGN.md styling: sentence-case headers, period-terminated, clean HTML structures

interface SEOData {
  title: string;
  description: string;
  content: string;
  faqs: { question: string; answer: string }[];
}

export const seoContentMap: Record<string, SEOData> = {
  'word-counter': {
    title: 'Word Counter & Text Analyzer — Free & Private | ConvertOcean',
    description: 'Count words, characters, sentences & paragraphs instantly. Get reading time, speaking time & keyword density — 100% private, all in your browser.',
    content: `
<div class="content-card">
  <h2>Count Words, Characters, and Reading Time Instantly.</h2>
  <p>A word counter measures the length and structure of your writing in real time — words, characters (with and without spaces), sentences, paragraphs, and lines. Whether you are trimming an essay to a strict limit, fitting a meta description under 160 characters, or checking a social post against Twitter/X's 280-character cap, seeing the count update as you type removes the guesswork.</p>
  <p>ConvertOcean runs the entire analysis inside your browser using JavaScript. Nothing you type is uploaded, logged, or stored — your draft never leaves your device, which makes it safe for confidential reports, unpublished articles, and client work.</p>
  <h3>Reading Time, Speaking Time, and Keyword Density.</h3>
  <p>Reading time is estimated at 200 words per minute (the average adult reading speed) and speaking time at 130 words per minute (a natural presentation pace) — useful for bloggers estimating "5 min read" labels and speakers timing a script. The keyword density panel lists your most-repeated significant words, helping writers and SEO editors catch over-optimization and keep prose varied.</p>
</div>
    `,
    faqs: [
      { question: 'Is my text stored or sent anywhere?', answer: 'No. All text analysis happens entirely inside your browser using client-side JavaScript. Your text never leaves your device — it is never uploaded, never stored, and never sent to our analytics or anyone else.' },
      { question: 'How is reading time calculated?', answer: 'Reading time is estimated at an average adult reading speed of 200 words per minute. Speaking time is estimated at 130 words per minute, which is the average conversational speech rate.' },
      { question: 'What are the social media character limit presets?', answer: 'We include presets for Twitter/X (280 characters), Meta Description (160 characters), Instagram captions (2,200 characters), and LinkedIn posts (3,000 characters). Select any to see a real-time fill bar as you type.' },
      { question: 'How does keyword density work?', answer: 'The tool counts all significant words (excluding common stop words like "the", "and", "is") and shows the top 10 most frequent keywords with their occurrence count and a visual frequency bar. This helps identify keyword repetition for SEO.' },
      { question: 'Does it work offline?', answer: 'Yes. Once the page is loaded, the word counter works completely offline. All computation is done in your browser tab — no internet connection is needed.' }
    ]
  },
  'json-formatter': {
    title: 'JSON Formatter & Validator - Free & Private | ConvertOcean',
    description: 'Format, validate and minify JSON in your browser: syntax highlighting, error detection with line numbers, key count and nesting depth. 100% client-side.',
    content: `
<div class="content-card">
  <h2>Format, Validate, and Debug JSON Without Leaving Your Browser.</h2>
  <p>JSON that machines exchange is rarely fit for humans to read — API responses arrive minified into a single endless line, and one missing comma somewhere inside can break an entire integration. A JSON formatter does three jobs at once: it pretty-prints the structure with indentation and syntax highlighting so you can actually see the hierarchy, validates the syntax, and pinpoints exactly where any error lives.</p>
  <p>ConvertOcean formats and validates as you type (after a short pause), with a status badge that reads VALID or INVALID, a <strong>Format</strong> button for an immediate check, and <strong>Paste</strong>, <strong>Copy</strong> and <strong>Download</strong> buttons around the editor. Output is indented with two spaces and colour-coded by token type: keys, strings, numbers, booleans and null.</p>
  <p>Validation uses the browser's own <code>JSON.parse()</code> engine as the source of truth — the exact same rules your JavaScript application will apply, so if it passes here, it parses in production. For <em>where</em> an error is, the tool runs its own scanner instead of trusting the browser's message, because browser error text varies and sometimes gives no position at all.</p>

  <h3>Find the Exact Error Fast.</h3>
  <p>When parsing fails, the panel shows a plain-English reason, the line and column, and a short excerpt of the offending line with a caret pointing at the character. The usual suspects, in order of frequency, each get a specific message rather than a generic failure:</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What you pasted</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What the tool tells you</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{"a": 1,}</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Trailing comma — JSON does not allow a comma after the last property</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{'a': 1}</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">JSON strings must use double quotes, not single quotes</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{"a": 1} // note</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">JSON does not allow comments</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>“a”</code> pasted from Word</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Curly smart quotes detected — JSON needs straight double quotes</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{a: 1}</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Property names must be in double quotes</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{"a": NaN}</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">NaN is not a valid JSON value — use null or a string</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>{"a": 01}</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Numbers cannot have a leading zero — write 1 or quote it as a string</td></tr>
      </tbody>
    </table>
  </div>
  <p>JSON is stricter than JavaScript object syntax — several of the cases above are legal in a JS file and illegal in JSON. An unclosed string, a missing bracket or brace at the end of a hand-edited file, and an HTML error page pasted instead of an API response are reported at the point the scan stops.</p>

  <h3>Beautify for Reading, Minify for Shipping.</h3>
  <p>Formatted output uses two-space indentation for reviewing, diffing, and committing configuration files. Toggle <strong>Minify</strong> in the output panel and the tool re-renders the same object as a single line with every unnecessary space removed — useful when the JSON is a payload where bytes matter, or a config value that must live on one line. Toggle it back to return to the indented view. Alongside the output, three metrics update live: total key count (including nested keys), maximum nesting depth, and output size in bytes or kilobytes. Watch the key count against file size to spot a bloated API response, or the depth number to catch an accidentally recursive structure.</p>

  <h3>Where It Fits in a Developer Workflow.</h3>
  <ul>
    <li><strong>Debugging API responses:</strong> paste a minified response and instantly see the structure you are actually receiving.</li>
    <li><strong>Inspecting webhooks:</strong> make event payloads readable before writing the handler.</li>
    <li><strong>Editing config files:</strong> validate package or app configuration after hand edits, before they break a build.</li>
    <li><strong>Preparing fixtures:</strong> clean up test data so diffs stay reviewable.</li>
    <li><strong>Checking converted data:</strong> read the output of <a href="/csv-to-json/">CSV to JSON</a> or <a href="/xml-to-json/">XML to JSON</a> here first — a mis-typed column or flattened key shows up immediately.</li>
  </ul>
  <p>Working between formats? Convert spreadsheet exports with <a href="/csv-to-json/">CSV to JSON</a>, flatten API data for analysts with <a href="/json-to-csv/">JSON to CSV</a>, or migrate legacy payloads with <a href="/xml-to-json/">XML to JSON</a>. For a deeper look at the error messages and how to fix each one, read <a href="/guides/json-syntax-errors/">common JSON syntax errors and how to fix them</a>. Everything runs client-side: pasted payloads — often full of tokens, emails, and customer records — are never transmitted, logged, or stored.</p>
</div>
    `,
    faqs: [
      { question: 'Is my JSON data sent to a server?', answer: 'No. JSON formatting and validation is performed entirely in your browser using client-side JavaScript. Your data never leaves your device — there are no server uploads, no logs, and no data storage.' },
      { question: 'How does the JSON validator work?', answer: 'The browser’s native JSON.parse() decides whether the document is valid, following exactly the rules your JavaScript application will apply. To locate an error, the tool scans the text itself and reports the reason, line, column and a caret under the offending character — browser error messages alone vary between engines and sometimes give no position at all.' },
      { question: 'How many spaces does the formatter indent with?', answer: 'Two spaces per nesting level, the standard JSON.stringify(value, null, 2) indentation. The formatting is fixed; the Minify toggle switches the output to a single line with no indentation.' },
      { question: 'Can I minify JSON with this tool?', answer: 'Yes. Toggle the "Minify" switch in the output panel to convert the pretty-printed JSON into a single-line minified string. Toggle it back to return to indented formatting. Copy and Download both respect whichever mode is active.' },
      { question: 'What metadata does the tool show?', answer: 'The output panel shows three metrics: total key count (including nested keys), maximum nesting depth, and the size of the current output (formatted or minified) in bytes or kilobytes.' },
      { question: 'Does it work offline?', answer: 'Yes. Once the tool page is loaded in your browser, the JSON formatter works completely offline. No network connection is required for formatting, validation, copy, or download.' }
    ]
  },
  'excel-to-pdf': {
    title: 'Convert Excel to PDF Online - 100% Private | ConvertOcean',
    description: 'Convert XLS, XLSX, and CSV spreadsheets to PDF directly in your browser. Keep your financial calculations, formulas, and cells 100% private.',
    content: `
<div class="content-card">
  <h2>Converting Spreadsheets to Print-Ready Documents.</h2>
  <p>Excel workbooks (.xlsx, .xls) are dynamic infinite grids, while PDF is a fixed-page layout format designed for consistency. When sharing reports or accounting statements, converting them to PDF ensures that formatting, grids, and numbers look identical on any device.</p>
  <p>ConvertOcean parses Excel cells and compiles a standard PDF layout completely client-side. The formulas, grid lines, and alignments are evaluated and rendered locally. Your financial figures and confidential business numbers are kept safe on your machine.</p>

  <h3>What Converts — and What Gets Left Behind.</h3>
  <p>The converter prints the <em>calculated value</em> of every cell, not the formula behind it. A cell showing <code>=SUM(B2:B14)</code> exports as the total figure, which means you can send a client a price sheet without exposing the pricing logic that produced it. Cell text, number formatting, column widths, cell background fills, and grid alignment carry over; macros, pivot-table interactivity, embedded charts and images, and conditional-formatting rules do not, because PDF is a static page format with no calculation engine. Comments and notes are not printed either. Hidden rows, columns and sheets are a separate case: they still exist in the workbook, so they are included unless you delete them or untick <em>Include all sheets</em> — the same honesty applies to Excel's own print areas, which the converter does not read.</p>

  <h3>How a Worksheet Becomes Pages.</h3>
  <p>Drop an .xlsx, .xls or .csv file (up to 25 MB) and every non-empty sheet appears as a preview tab. Three options sit above the preview: <em>First row is a header</em> (on by default — the first row becomes a bold, shaded header that repeats at the top of every page the table continues onto), <em>Landscape orientation</em> (on by default), and <em>Include all sheets</em> (on by default). Each sheet starts on a new A4 page with 30-point margins; when a workbook contains more than one sheet, the sheet name prints above each table. Long cell text wraps within its column, columns size from the workbook's declared widths and scale down together if the total exceeds the page width, and a long sheet simply flows onto more pages instead of being squashed. The text in the PDF is real selectable text, not an image of the sheet.</p>

  <h3>Handling Wide Spreadsheets.</h3>
  <p>The single most common Excel-to-PDF complaint is columns falling off the right edge of the page. That does not happen here: the converter reads the workbook's own column widths and, when their total is wider than the page, scales every column down together so the whole sheet fits. Landscape is on by default, and long cell text wraps rather than running off the edge. The real trade is legibility — a 40-column sheet still fits, but small. Two things that genuinely help: delete the helper columns rather than hiding them, because a hidden column is still a column and comes through like any other, and split a very wide workbook with <a href="/split-excel/">Split Excel</a> first. For the full walkthrough — scale-to-fit, repeating header rows, and what does not carry across — see our guide on <a href="/guides/excel-to-pdf/">converting Excel to PDF without losing formatting</a>.</p>

  <h3>Common Uses for Spreadsheet PDFs.</h3>
  <ul>
    <li><strong>Client deliverables:</strong> quotes, rate cards, and project budgets that must look identical on every device — and cannot be edited after sending.</li>
    <li><strong>Financial records:</strong> month-end statements and reconciliations frozen as fixed pages for audit trails.</li>
    <li><strong>Printing:</strong> attendance sheets, rosters, and inventory lists formatted to physical pages instead of an endless grid.</li>
  </ul>
  <p>Working with other spreadsheet formats? The same client-side engine powers our <a href="/xls-to-pdf/">XLS to PDF</a> and <a href="/csv-to-pdf/">CSV to PDF</a> converters, and you can combine several exported reports into one file with <a href="/merge-pdf/">Merge PDF</a>.</p>
</div>
    `,
    faqs: [
      { question: "Why are some columns cut off on the right of the PDF?", answer: "They should not be. The converter reads the workbook's own column widths and, when their total is wider than the page, scales every column down together so the whole sheet fits instead of being clipped. Long cell text wraps onto extra lines rather than running off the edge, and landscape orientation is on by default. If a very wide sheet comes out too small to read comfortably, that is the trade the scaling makes — split the sheet into fewer columns before converting." },
      { question: "how to convert excel to pdf without losing formatting", answer: "Select your .xlsx, .xls or .csv above and download the PDF. Column widths from the workbook are honoured rather than guessed, each sheet becomes a real bordered table with a shaded header row that repeats on every page, and the text stays selectable and searchable instead of being flattened into an image. What cannot carry over is anything that needs a calculation engine: macros, pivot-table interactivity and conditional-formatting rules, because a PDF is a static page." },
      { question: "how to convert excel to pdf in one page", answer: "Leave landscape orientation ticked and the converter scales the columns to fit the page width, so the sheet is never clipped sideways. Width is what it fits; a long sheet still continues onto further pages, with the header row repeated at the top of each. To get closer to a single page, delete the helper columns outright — hiding a column does not drop it, it still comes through — and the converter already trims empty trailing rows for you." },
      { question: "how to save excel as pdf", answer: "In Excel itself, use File then Save As (or Export) and choose PDF. If Excel is not installed, or the figures are confidential, drop the workbook into the converter above instead — it builds the PDF in your browser, so the file never leaves your device. All sheets in the workbook are included by default, and only the calculated value of each cell is printed, never the formula behind it." },
      { question: "Are formulas visible inside the exported PDF document?", answer: "No. The PDF shows the value each cell displayed when the workbook was last saved, never the formula behind it, so the calculation logic stays private." },
      { question: "Can I convert multiple worksheets to a single PDF?", answer: "Yes. Every sheet in the workbook goes into the one PDF, each starting on its own page. Hidden sheets are included too, so delete any sheet you do not want to share before converting, or untick “Include all sheets” to export only the sheet you are previewing." }
    ]
  },
  'csv-to-json': {
    title: 'Convert CSV to JSON Online - Private CSV Parser | ConvertOcean',
    description: 'Convert CSV files to structured JSON arrays locally in your browser. Fast, free, offline-ready developer tools with zero data uploads.',
    content: `
<div class="content-card">
  <h2>Transforming Comma-Separated Data to Structured JSON.</h2>
  <p>CSV is a line-based format used for database dumps and tabular spreadsheets, while JSON is the standard hierarchical format for API integrations and web development. Converting CSV exports to JSON lets web developers ingest raw lists directly into JavaScript applications.</p>
  <p>ConvertOcean parses CSV text structures, maps the first line headers as key names, and serializes the data rows into a structured JSON array. This parsing compiles locally inside your browser memory cache.</p>

  <h3>How the Mapping Works.</h3>
  <p>The first row of your file becomes the property names: a CSV with headers <code>id,name,email</code> produces objects shaped like <code>{"id": 104, "name": "Priya", "email": "priya@example.com"}</code>, one per data row, collected into a single array. Values are typed by conservative rules: plain decimals become JSON numbers, <code>true</code>/<code>false</code> become booleans, while values with a leading zero (ZIP codes, phone numbers) and numbers longer than 15 significant digits stay strings so they are not stripped or rounded. ISO dates such as <code>2026-07-09</code> are written to the JSON output as the exact string you wrote. The parser strips a UTF-8 BOM, handles RFC 4180 quoting (commas, quotes and line breaks inside quoted fields), and auto-detects comma, semicolon, tab, or pipe from the first line. In a semicolon-delimited European export, comma decimals are understood too: <code>12,5</code> becomes <code>12.5</code>.</p>

  <h3>Where Developers Use This.</h3>
  <ul>
    <li><strong>API fixtures and tests:</strong> turn a product or user list maintained in a spreadsheet into mock-response JSON for integration tests.</li>
    <li><strong>Database seeding:</strong> convert exported reference data into a format that <code>JSON.parse()</code> or an ORM seed script can consume directly.</li>
    <li><strong>Front-end prototyping:</strong> feed spreadsheet data into a chart library or React component without standing up a backend.</li>
    <li><strong>Configuration migration:</strong> lift lookup tables out of legacy CSV exports into modern JSON config files.</li>
  </ul>

  <h3>Things to Check Before Converting.</h3>
  <p>Three CSV quirks cause most conversion surprises. First, files exported from Excel as "CSV UTF-8" begin with an invisible byte-order mark (BOM) that can attach itself to the first header name — this parser strips it automatically. Second, CSV has no types, so the converter must infer them: numeric-looking values become numbers and <code>true</code>/<code>false</code> become booleans, but leading-zero codes (<code>02139</code>) and long IDs stay text, and ISO dates keep their original form. If your schema needs a different type, cast deliberately at import time and spot-check identifier columns. Third, headers are literal: a column named <code>user.name</code> stays the flat key <code>"user.name"</code> rather than unfolding into a nested object — nesting only happens in the reverse direction with <a href="/json-to-csv/">JSON to CSV</a>. For a deeper treatment — including type coercion, regional delimiters and nesting caveats — read the <a href="/guides/csv-to-json/">CSV to JSON developer guide</a>, and use the <a href="/json-formatter/">JSON Formatter</a> to validate the output. Convert Excel workbooks straight to JSON with <a href="/xlsx-to-json/">XLSX to JSON</a>.</p>
</div>
    `,
    faqs: [
      { question: "How are CSV headers converted to JSON keys?", answer: "The parser reads the first row of your CSV file as keys, and converts every subsequent row into a key-value object in a JSON array. Column names are kept literally, including dots and spaces — a header like user.name becomes the flat key \"user.name\" rather than a nested object." },
      { question: "Does the converter support custom delimiters like semicolons?", answer: "Yes. The parser auto-detects comma, semicolon, tab, or pipe from the first line, and treats comma decimals as decimal points when a semicolon delimiter is detected." },
      { question: "Are numbers and booleans converted to JSON types?", answer: "Plain numbers become JSON numbers and true/false become booleans. Values with a leading zero (such as ZIP code 02139) and numbers longer than 15 significant digits stay strings to avoid losing digits, and ISO dates like 2026-07-09 remain exact date strings." },
      { question: "Is there a row count limit for CSV to JSON conversion?", answer: "There is no row limit, and the input file is capped at 25 MB. Because parsing runs entirely on your own device, very large files take longer on a slower phone or laptop; exports up to roughly 100,000 rows are comfortable in a browser tab." }
    ]
  },
  'json-to-csv': {
    title: 'Convert JSON to CSV Online - Flat Table Export | ConvertOcean',
    description: 'Convert structured JSON arrays to CSV spreadsheets locally. Flatten nested object properties into standard rows and columns offline.',
    content: `
<div class="content-card">
  <h2>Converting JSON Arrays to Tabular CSV Layouts.</h2>
  <p>JSON text is the backbone of modern web APIs, but it is difficult to audit or view without programming skills. Converting JSON arrays to CSV allows accountants, analysts, and project managers to open and inspect API data directly in Microsoft Excel or Google Sheets.</p>
  <p>The converter reads the property keys of your JSON objects to construct the CSV header row and flattens nested values to output a clean tabular string client-side.</p>

  <h3>How Nested Data Becomes Rows and Columns.</h3>
  <p>JSON is hierarchical; CSV is flat. The converter bridges the two by flattening nested objects with dot-notation column names — <code>{"user": {"name": "John", "city": "Pune"}}</code> becomes two columns, <code>user.name</code> and <code>user.city</code>. Keys are collected across <em>all</em> objects in the array, so records with missing fields simply produce empty cells instead of breaking the table. Values containing commas, quotes, or line breaks are escaped with double quotes per the CSV standard, which keeps the file openable in Excel, Google Sheets, and LibreOffice without corruption.</p>

  <h3>Why Convert API Data to a Spreadsheet.</h3>
  <ul>
    <li><strong>Non-technical review:</strong> analysts, accountants, and managers can filter and pivot API exports in a spreadsheet without touching code.</li>
    <li><strong>Reporting:</strong> a webhook log or orders endpoint dump becomes a sortable sheet for month-end reconciliation.</li>
    <li><strong>Data migration:</strong> many CRMs, e-commerce platforms, and bulk-import tools accept CSV but not JSON.</li>
    <li><strong>Quick auditing:</strong> eyeballing 2,000 records is far faster in a grid than in raw braces and brackets.</li>
  </ul>

  <h3>Round-Trip Caveats.</h3>
  <p>Flattening is lossy by design: deeply nested arrays cannot be fully represented in a flat table, and converting the CSV back with <a href="/csv-to-json/">CSV to JSON</a> reproduces the dot-notation keys as plain column names rather than rebuilding the original hierarchy. If you need to inspect or repair the JSON before converting, run it through the <a href="/json-formatter/">JSON Formatter</a> first — it pinpoints syntax errors with line numbers. To land the data directly in a native spreadsheet with typed cells instead of plain text, use <a href="/json-to-xlsx/">JSON to XLSX</a>. Like every ConvertOcean tool, the whole pipeline runs in your browser: API responses containing customer data never leave your machine.</p>
</div>
    `,
    faqs: [
      { question: "What JSON structures are supported by the converter?", answer: "An array of objects is the standard case: each object becomes a row. If the file is a single object that wraps an array, such as {\"data\": [ ... ]}, the largest array of objects inside it is used as the rows. A single object with no array inside becomes one row." },
      { question: "How does the tool handle nested objects or arrays?", answer: "Nested object parameters are flattened using dot-notation (e.g., {'user': {'name': 'John'}} becomes a column named 'user.name')." },
      { question: "Are special characters and commas in text values escaped?", answer: "Yes. Fields containing commas, newlines, or quote marks are wrapped in double quotes in the CSV output." }
    ]
  },
  'xlsx-to-csv': {
    title: 'Convert XLSX to CSV Online - Extract Excel Sheets | ConvertOcean',
    description: 'Convert XLSX Excel sheets to standard CSV format client-side in your browser. Lightweight text exports for database imports.',
    content: `
<div class="content-card">
  <h2>Converting Excel Workbook Sheets to CSV Text.</h2>
  <p>XLSX is a zipped XML container used by Microsoft Excel to pack styles, formulas, and multiple sheets, while CSV is a raw text file format. When importing spreadsheet data into databases, scripting tools, or machine learning datasets, converting XLSX worksheets to CSV is a standard processing step.</p>
  <p>Our SheetJS compiler reads XLSX binaries client-side, extracts the raw cell values, and formats them into standard comma-separated text files instantly.</p>

  <h3>What Survives the Trip — and What Does Not.</h3>
  <p>CSV stores nothing but values, and that is precisely why import pipelines want it. Only the result Excel saved for each formula is written; colors, borders, merged cells, charts, and macros are dropped; and only the first worksheet — the leftmost tab, even a hidden one — is exported, so move the sheet you need to the front of the workbook before converting. One classic gotcha to check: date cells. Excel stores dates as serial numbers under formatted display text, and different importers interpret bare values differently — if your target system is strict about date formats, format the column as text in Excel first.</p>

  <h3>Where XLSX-to-CSV Fits in Real Workflows.</h3>
  <ul>
    <li><strong>Database imports:</strong> MySQL, PostgreSQL, and most admin panels bulk-load CSV directly, but not XLSX.</li>
    <li><strong>Scripts and data tools:</strong> Python, R, and command-line utilities read CSV with zero dependencies.</li>
    <li><strong>Machine-learning datasets:</strong> training pipelines almost universally expect plain CSV inputs.</li>
    <li><strong>Legacy systems:</strong> older ERPs and accounting tools accept CSV long after their Excel support has aged out.</li>
  </ul>

  <h3>Encoding and Delimiter Notes.</h3>
  <p>Output is UTF-8, which every modern importer reads correctly — accented names and non-Latin characters survive intact. Values containing commas or line breaks are quoted per the CSV standard. Because parsing happens client-side in your browser, payroll exports and customer lists never leave your machine. Need the reverse — turning a CSV into a real workbook? Use <a href="/csv-to-xlsx/">CSV to XLSX</a>. Feeding application code instead of a database? <a href="/xlsx-to-json/">XLSX to JSON</a> skips the CSV middle step entirely, and <a href="/excel-to-pdf/">Excel to PDF</a> covers the print-ready direction.</p>
</div>
    `,
    faqs: [
      { question: "Which spreadsheet gets exported when converting XLSX files?", answer: "The first sheet in the workbook, as ordered by its tabs, including when that sheet is hidden. If you need a different sheet, move it to the first position in Excel and save, or use Split Excel to pull out the sheet you want." },
      { question: "Are formatting elements, colors, or graphs preserved in the CSV?", answer: "No. CSV files are plain text files that only store cell values. All styling, charts, and macros are discarded." },
      { question: "Does the local converter support legacy XLS files?", answer: "Yes, both legacy XLS (Excel 97-2003) and modern XLSX workbook formats are parsed client-side." }
    ]
  },
  'csv-to-xlsx': {
    title: 'Convert CSV to XLSX Online - Create Excel Workbook | ConvertOcean',
    description: 'Compile CSV spreadsheets into formatted Microsoft Excel XLSX sheets. Process all conversions locally with zero server uploads.',
    content: `
<div class="content-card">
  <h2>Compiling CSV Spreadsheets into Excel XLSX Workbooks.</h2>
  <p>CSV files are lightweight but lack cell formatting, multiple tabs, formulas, and sheet properties. Converting CSV to Microsoft Excel XLSX compiles raw database lists into a format suitable for accounting, spreadsheet styling, and corporate sharing.</p>
  <p>ConvertOcean compiles the CSV data stream into a binary ZIP package that matches the Microsoft OpenXML spreadsheet standard, triggering a local download.</p>

  <h3>The Problem This Solves: Excel Mangles Raw CSVs.</h3>
  <p>Double-clicking a CSV straight into Excel triggers its aggressive auto-detection, and that is where data quietly breaks: leading zeros vanish from phone numbers and postal codes, sixteen-digit IDs collapse into scientific notation like <code>1.23457E+15</code>, and anything resembling a date gets rewritten into Excel's local date format — the infamous reason gene names like <em>MARCH1</em> had to be renamed. Converting the CSV into a proper XLSX first writes each value into a typed cell deliberately, so what you loaded is what you see.</p>

  <h3>When to Package Data as a Workbook.</h3>
  <ul>
    <li><strong>Sharing with business users:</strong> an .xlsx attachment opens cleanly in Excel, Google Sheets, and Numbers with no import wizard.</li>
    <li><strong>Building reports:</strong> the converted sheet is a starting point you can style, filter, and chart immediately.</li>
    <li><strong>Consolidating exports:</strong> convert several CSV exports and combine them into one multi-sheet workbook with <a href="/merge-excel/">Merge Excel</a>.</li>
    <li><strong>Archiving:</strong> XLSX preserves typing metadata that a re-imported CSV would have to guess at again.</li>
  </ul>

  <h3>How Each CSV Value Lands in Excel.</h3>
  <p>The converter reads the CSV as UTF-8 (stripping a leading BOM), auto-detects comma, semicolon, tab, or pipe delimiters, and writes a single worksheet named <em>Data</em> with the header row on row 1. Values are typed the same conservative way as our other spreadsheet tools:</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">CSV value</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Cell in the XLSX</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>42</code>, <code>-3.5</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Number — sums and charts work immediately</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>02139</code>, <code>0044123456</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Text — leading zeros preserved</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>1234567890123456789</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Text — long IDs stay exact instead of rounding</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>true</code> / <code>false</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Boolean</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>2026-07-09</code></td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Date cell formatted <code>yyyy-mm-dd</code></td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><code>12,5</code> in a semicolon file</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Number <code>12.5</code> (European decimal comma)</td></tr>
      </tbody>
    </table>
  </div>
  <p>Whole numbers of 12 or more digits (such as barcodes and account numbers kept as numbers) are given a plain-integer format so Excel displays every digit instead of switching to <code>1,23457E+13</code>. What the workbook does <em>not</em> add is visual styling: no colours, borders, bold headers, or formulas — those are yours to add in Excel after import. The exact header spellings and value types are preserved from the CSV, so treat the XLSX as the styled, typed starting point rather than a template. As with every ConvertOcean tool, compilation happens in browser memory — sales exports and subscriber lists are never uploaded.</p>
  <p>Going the other direction for a database import? That is <a href="/xlsx-to-csv/">XLSX to CSV</a>. Combining several monthly exports? <a href="/merge-excel/">Merge Excel</a> keeps each source worksheet as its own tab in one workbook. To freeze the formatted result for sharing, see our guide on <a href="/guides/excel-to-pdf/">converting Excel to PDF</a>; for when to keep XLSX versus CSV, read <a href="/guides/xlsx-vs-xls-vs-csv/">XLSX vs XLS vs CSV</a>. Starting from API data instead of a CSV file? <a href="/json-to-xlsx/">JSON to XLSX</a> builds the workbook straight from JSON. Once the workbook is assembled, <a href="/compress-excel/">Compress Excel</a> shrinks a bloated file, and <a href="/excel-to-pdf/">Excel to PDF</a> freezes it as a share-ready PDF.</p>
</div>
    `,
    faqs: [
      { question: "Will the CSV values keep their original data types?", answer: "The converter infers types conservatively: plain numbers become numeric cells, true/false become booleans, and ISO dates become date cells formatted yyyy-mm-dd. Leading-zero codes like 02139 and numbers longer than 15 significant digits are kept as text so digits are never lost — the same protection Excel's raw CSV import lacks." },
      { question: "Can I add styles or columns after importing the CSV?", answer: "Yes. The downloaded XLSX is a normal workbook with one sheet named Data, fully editable in Microsoft Excel, Apple Numbers, or Google Sheets. The converter writes values and types only; colours, borders and formulas are added by you afterwards." },
      { question: "How are different character encodings handled?", answer: "UTF-8 input is read directly and a UTF-8 BOM is stripped, so accented and non-Latin characters survive. Files saved in legacy single-byte encodings (such as Windows-1252) should be re-saved as UTF-8 CSV before converting to avoid garbled characters." },
      { question: "Is there a file size or row limit?", answer: "The input CSV can be up to 25 MB and there is no fixed row limit; practical speed depends on your device's memory. Conversion runs entirely in your browser tab." }
    ]
  },
  'json-to-xlsx': {
    title: 'Convert JSON to XLSX Online - Export API Data | ConvertOcean',
    description: 'Transform JSON text arrays into standard Excel (.xlsx) workbooks locally inside your browser tab memory. No server uploads.',
    content: `
<div class="content-card">
  <h2>Exporting JSON Data directly to Excel Workbooks.</h2>
  <p>Web applications utilize JSON, but business users require Excel reports. Converting JSON data directly to XLSX lets developers offer spreadsheet downloads from web tools without round-tripping data to the server.</p>
  <p>Our JavaScript library processes the JSON keys to construct headers, populates cell coordinates, and builds a fully compatible XLSX file locally.</p>

  <h3>The "Can You Send That as Excel?" Conversion.</h3>
  <p>Every developer eventually gets the request: the data lives in an API, and a stakeholder wants it as a spreadsheet. This tool answers it without writing an export feature — paste or drop in the JSON array, download the .xlsx, done. Object keys become the header row, values land in typed cells (numbers as numbers, so sums and filters work immediately), and nested objects flatten into dot-notation columns the same way our <a href="/json-to-csv/">JSON to CSV</a> converter handles them.</p>
  <p>The workbook route beats CSV whenever a human is the destination: no import wizard, no Excel auto-detection rewriting IDs and dates, and the recipient can chart and pivot immediately. Up to tens of thousands of records compile in seconds, entirely in browser memory — API responses full of customer data never touch a server. Validate messy input first with the <a href="/json-formatter/">JSON Formatter</a>, and for the reverse trip — spreadsheet back into application code — use <a href="/xlsx-to-json/">XLSX to JSON</a>.</p>
</div>
    `,
    faqs: [
      { question: "How is the sheet named in the generated Excel file?", answer: "The worksheet is named “Data”. You can rename it in Excel, Google Sheets or LibreOffice after opening the file." },
      { question: "Are nested JSON data structures flattened in the output?", answer: "Yes, nested object parameters are flattened to fit standard spreadsheet columns." },
      { question: "Is there a limit to how many JSON records I can convert?", answer: "There is no record limit, only a 25 MB file-size limit. The conversion runs on your own device, so a very large file takes longer on a slower machine." }
    ]
  },
  'xml-to-json': {
    title: 'Convert XML to JSON Online - Parse XML trees | ConvertOcean',
    description: 'Convert XML documents to clean structured JSON arrays offline in your browser. 100% device-level privacy and developer friendly.',
    content: `
<div class="content-card">
  <h2>Converting XML Document Hierarchies to JSON.</h2>
  <p>XML is a tag-based markup format often used in legacy enterprise systems, configuration models, and SOAP APIs. JSON is a lighter, cleaner alternative that is native to JavaScript. Converting XML documents to JSON streamlines data ingestion for modern web APIs.</p>
  <p>The client-side parser parses the XML node tree, maps attributes and elements to JSON keys, and outputs a formatted JSON string.</p>

  <h3>How XML Concepts Map to JSON.</h3>
  <p>The two formats do not correspond one-to-one, so the converter follows predictable rules. Element nesting becomes object nesting. Tag <em>attributes</em> — which JSON has no native concept of — are kept distinct from child elements by prefixing (an <code>id="7"</code> attribute becomes an <code>"@id"</code>-style key). Repeated sibling elements, XML's way of expressing lists, are collected into a JSON array. Self-closing tags become nulls or empty objects. Knowing these rules ahead of time means the output shape will not surprise the code that consumes it.</p>

  <h3>Where This Conversion Shows Up.</h3>
  <ul>
    <li><strong>Legacy integrations:</strong> SOAP responses, RSS/Atom feeds, and sitemap files converted for applications that speak JSON.</li>
    <li><strong>Configuration migration:</strong> older XML config files translated into the JSON a modern framework expects.</li>
    <li><strong>Enterprise exports:</strong> ERP and government systems still hand out XML; your dashboard or script probably wants JSON.</li>
    <li><strong>One-off inspection:</strong> reading deeply nested XML is painful; converted JSON drops straight into familiar tooling.</li>
  </ul>

  <h3>Validation Comes Free.</h3>
  <p>Because the converter runs a real DOM parse, malformed XML — an unclosed tag, mismatched nesting, a stray ampersand — is caught and reported before any mapping happens, which makes the tool a quick XML well-formedness checker even when you keep the original format. After converting, run the output through the <a href="/json-formatter/">JSON Formatter</a> to validate and pretty-print it for review. Tabular XML heading for a spreadsheet instead? <a href="/xml-to-csv/">XML to CSV</a> and <a href="/xml-to-xlsx/">XML to XLSX</a> flatten it directly, and <a href="/csv-to-json/">CSV to JSON</a> covers the spreadsheet-to-code direction. Parsing is 100% local — enterprise payloads never leave your browser.</p>
</div>
    `,
    faqs: [
      { question: "How are XML tag attributes represented in the JSON output?", answer: "Attributes become ordinary keys on the element’s object, alongside its child elements, with no prefix. An element that has attributes and text keeps the text under a \"#text\" key. If an attribute and a child element share a name, the child element’s value wins, so check files where that can happen." },
      { question: "Does the parser validate the XML document syntax?", answer: "Yes, the local DOM parser checks if the XML is well-formed and alerts you if there are parsing errors." },
      { question: "How are self-closing XML tags handled in the JSON structure?", answer: "An empty element such as <note/> becomes an empty string. If it carries attributes, such as <item id=\"7\"/>, it becomes an object holding those attributes." }
    ]
  },
  'png-to-jpg': {
    title: 'Convert PNG to JPG Online - Reduce Image Size | ConvertOcean',
    description: 'Convert PNG photos to compressed JPG / JPEG format client-side in your browser. Lossless to lossy conversion with customizable quality.',
    content: `
<div class="content-card">
  <h2>Converting Lossless PNG Images to Compressed JPGs.</h2>
  <p>PNG images utilize lossless compression which keeps screenshots and graphic designs crisp, but yields massive file sizes. Converting PNG files to JPG compresses the image data, dramatically reducing file size to optimize website loading speeds and storage usage.</p>
  <p>The local image engine draws the PNG file onto an off-screen HTML5 canvas element and rasterizes the canvas output stream to JPEG compression at your preferred quality level.</p>

  <h3>When JPG Is the Right Choice.</h3>
  <p>JPG compression is built for photographs — images with soft gradients, natural textures, and millions of colors — where discarding detail the eye cannot perceive shrinks files by 5–10× with no visible difference. Convert to JPG when a photo needs to clear an upload size limit, travel by email, or load fast on a web page. Keep the original PNG when the image is a screenshot, logo, diagram, or anything with sharp text edges: lossy compression smears crisp lines into visible halo artifacts.</p>

  <h3>Choosing a Quality Setting.</h3>
  <p>At 90% quality, most photos are visually indistinguishable from the source at a fraction of the size. 75–85% is the practical web default. Below about 60%, blocky artifacts appear in gradients and around edges. One caution: JPG loss is cumulative — every re-save compresses again — so convert from the PNG original rather than re-exporting an existing JPG.</p>

  <h3>Transparency Gets Flattened.</h3>
  <p>JPG has no alpha channel. Any transparent region in your PNG is filled with a solid background (white by default) during conversion. If the image must keep its transparency — a logo that sits on colored backgrounds, for instance — stay with PNG, or use <a href="/png-to-webp/">PNG to WebP</a>, which compresses harder while preserving the alpha channel. To understand exactly when each format wins, read our <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a>, and use <a href="/jpg-to-png/">JPG to PNG</a> for the reverse direction. All rasterization runs in your browser — photos never leave your device.</p>
</div>
    `,
    faqs: [
      { question: "Why does my transparent PNG background turn white or black after converting?", answer: "JPG has no transparency, so transparent areas are always filled with white before the image is encoded. There is no background-colour option. Use PNG to WebP instead if you need smaller files that keep transparency." },
      { question: "How do I control the compression size of the output JPG?", answer: "There is no quality slider: the JPG is always encoded at 92% quality, which is visually indistinguishable from the original for photos. If you need the file under a specific size, such as 50 KB for a form, use the Image Resizer’s “Compress to File Size” mode instead." },
      { question: "Does the conversion happen on my device?", answer: "Yes, all canvas rendering and format writing occur entirely in your local browser sandbox memory." }
    ]
  },
  'jpg-to-png': {
    title: 'Convert JPG to PNG Online - Lossless Image Wrap | ConvertOcean',
    description: 'Convert JPG / JPEG photos to PNG format locally in your browser. Lock visual qualities and prevent future compression artifacts.',
    content: `
<div class="content-card">
  <h2>Rasterizing JPG Images to Lossless PNG format.</h2>
  <p>JPG is a compressed, lossy format that can suffer from compression artifacts around text borders or sharp vector lines. Converting JPG files to PNG wraps the image data in a lossless format, preventing further compression artifacts during future edits.</p>
  <p>Our canvas engine parses the JPG color channel data locally and outputs a high-fidelity PNG structure.</p>

  <h3>Why Wrap a Lossy Image in a Lossless Format.</h3>
  <p>The real enemy is <em>generational loss</em>. Every time a JPG is edited and saved as JPG again, the compressor runs again and throws away a little more detail — after a few editing rounds, artifacts become clearly visible. Converting to PNG first freezes the image exactly as it is now: you can crop, annotate, and re-save the PNG a hundred times and the pixels never degrade further. That makes JPG-to-PNG the correct first step of any editing workflow that involves multiple saves.</p>

  <h3>What This Conversion Cannot Do.</h3>
  <p>PNG faithfully preserves what the JPG currently contains — including any compression artifacts already baked in. It does not sharpen, upscale, or restore detail the original compression discarded. If a JPG already shows blockiness, the PNG will show the identical blockiness, just without adding more.</p>

  <h3>Practical Reasons to Convert.</h3>
  <ul>
    <li><strong>Editing pipelines:</strong> lock the image before multiple rounds of cropping and annotation.</li>
    <li><strong>Adding transparency later:</strong> PNG supports an alpha channel, so a background removed in an editor can actually stay transparent.</li>
    <li><strong>Print and archival workflows</strong> that require lossless input formats.</li>
  </ul>
  <p>Expect the PNG to be noticeably larger than the JPG — often 2–5× — because lossless storage keeps every pixel. When the edits are done, compress the final result back down with <a href="/png-to-jpg/">PNG to JPG</a> or the even smaller <a href="/png-to-webp/">PNG to WebP</a>. For the full format comparison, see the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a>. Conversion happens entirely client-side in your browser.</p>
</div>
    `,
    faqs: [
      { question: "Does converting a JPG image to PNG improve its visual resolution?", answer: "No. The converter preserves the current details. It cannot restore pixels or detail lost during the original lossy JPG compression." },
      { question: "Can I add transparency to the image after converting to PNG?", answer: "Yes, the exported PNG supports transparency channels which can be edited in image editors." },
      { question: "Why is the downloaded PNG file larger than the original JPG?", answer: "PNG stores image data in a lossless format that does not compress pixel information as aggressively as WebP or JPG." }
    ]
  },
  'png-to-webp': {
    title: 'Convert PNG to WebP Online - Optimize Web Images | ConvertOcean',
    description: 'Convert PNG images to modern, highly compressed WebP format client-side. Keep transparent backgrounds while reducing file sizes.',
    content: `
<div class="content-card">
  <h2>Converting PNG Images to Modern WebP Format.</h2>
  <p>WebP is a next-generation format developed by Google that offers superior compression. Converting PNG files to WebP yields files that are 25-30% smaller while preserving alpha transparency, making WebP the ideal choice for modern web layouts.</p>

  <h3>Why Web Developers Convert PNG Assets.</h3>
  <p>Image weight is usually the single largest contributor to page size, and oversized images are a leading cause of slow Largest Contentful Paint scores. Swapping PNG interface assets — logos, icons, illustrations, screenshots — for WebP typically cuts that weight by a quarter or more with zero visible change, because WebP supports both a lossless mode (a direct, pixel-perfect replacement for PNG) and a lossy mode with an alpha channel, something JPG never offered. Transparency survives either way: a transparent PNG converts to a transparent WebP.</p>

  <h3>Quality Settings That Work.</h3>
  <p>For photographic content, a lossy quality of 80–85% is the sweet spot — significant savings, no visible loss. For flat graphics with text or sharp edges, prefer the higher end so anti-aliased edges stay clean. As with any lossy format, convert from the PNG source rather than re-compressing an already-compressed file.</p>

  <h3>When to Keep the PNG.</h3>
  <p>Print workflows, legacy desktop editors, and some upload forms still expect PNG or JPG, and email clients are inconsistent with WebP attachments. Keep the PNG master for those pipelines and serve WebP on the web — modern browsers (Chrome, Safari, Edge, Firefox) all support it. On sites that must support very old browsers, the HTML <code>&lt;picture&gt;</code> element lets you serve the WebP with an automatic PNG fallback, so nothing breaks for anyone. Need to go back? <a href="/webp-to-png/">WebP to PNG</a> unwraps the file losslessly. Converting photos instead of graphics? <a href="/jpg-to-webp/">JPG to WebP</a> handles that side, and the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a> covers how WebP fits alongside both. All conversion runs locally in your browser.</p>
</div>
    `,
    faqs: [
      { question: "Will my transparent background be preserved in the WebP output?", answer: "Yes. WebP has a full alpha channel, so transparent and semi-transparent areas stay transparent. The WebP is encoded lossily at 92% quality, so the colour pixels are not bit-for-bit identical to the PNG, but the difference is not visible at normal viewing sizes." },
      { question: "Is WebP widely supported by web browsers?", answer: "Yes, WebP is supported by all modern browsers, including Safari, Chrome, Edge, and Firefox." },
      { question: "What quality level should I choose for WebP compression?", answer: "You do not need to choose one. The tool always encodes at 92% quality, which keeps photos and graphics visually unchanged while producing a smaller file than the PNG in most cases. There is no quality slider." }
    ]
  },
  'webp-to-png': {
    title: 'Convert WebP to PNG Online - Lossless Compatibility | ConvertOcean',
    description: 'Convert WebP files to compatible lossless PNG image format locally in your browser sandbox. Ideal for older editors.',
    content: `
<div class="content-card">
  <h2>Converting WebP Images back to Lossless PNG.</h2>
  <p>WebP is excellent for web optimization but is less supported by legacy image editing software, desktop applications, and print systems. Converting WebP back to PNG ensures maximum compatibility across all software pipelines and media editors.</p>

  <h3>The "Saved an Image and Nothing Accepts It" Problem.</h3>
  <p>This conversion exists mostly because of one everyday situation: you right-click and save an image from a website, and it arrives as a .webp file — which your photo editor, an upload form, a print shop, or an older version of Office then refuses to open. Websites increasingly serve WebP for speed, but plenty of software outside the browser has not caught up. Converting to PNG produces a file that effectively everything opens.</p>

  <h3>A Lossless Unwrap.</h3>
  <p>The conversion decodes the WebP pixels and stores them in PNG without applying any new compression, so the output is pixel-identical to what the WebP displayed — including any transparency. Two expectations to set: the PNG will usually be larger (that is the price of universal compatibility), and an <em>animated</em> WebP converts to a static PNG of its first frame, since standard PNG does not animate. Dimensions, colors, and transparency all carry through unchanged — only the container format differs.</p>

  <h3>Typical Jobs.</h3>
  <ul>
    <li><strong>Editing:</strong> bring a downloaded WebP into an editor or slide deck that rejects the format.</li>
    <li><strong>Uploads:</strong> convert for portals and forms that only whitelist JPG/PNG.</li>
    <li><strong>Print:</strong> hand a print pipeline the lossless PNG it expects.</li>
  </ul>
  <p>If the target is a photo destined for email or further size limits, <a href="/webp-to-jpg/">WebP to JPG</a> produces a smaller file instead. Going the other way for web performance? Use <a href="/png-to-webp/">PNG to WebP</a>, and see the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a> for choosing between the destination formats. Decoding happens in your browser — downloaded images are never re-uploaded anywhere.</p>
</div>
    `,
    faqs: [
      { question: "Does WebP to PNG conversion cause any quality loss?", answer: "No. Converting to PNG is lossless, meaning the pixel arrangement of your WebP image is preserved without new compression artifacts." },
      { question: "Will animation frames in WebP be preserved in PNG?", answer: "No, standard PNG only supports static images. Animating WebP frames will be converted to a static image of the first frame." },
      { question: "Why is my converted PNG file size larger than the WebP?", answer: "PNG stores image data in a lossless format that does not compress pixel information as aggressively as WebP." }
    ]
  },
  'txt-to-pdf': {
    title: 'Convert TXT to PDF Online - Document Formatting | ConvertOcean',
    description: 'Convert raw text files (.txt) into formatted PDF documents client-side. Configure margins, font sizes, and layout outlines.',
    content: `
<div class="content-card">
  <h2>Compiling Plain Text Files into PDF Documents.</h2>
  <p>Plain text (.txt) files are highly compatible but lack fixed margins, page boundaries, headers, and professional layouts. Converting TXT to PDF formats your raw text into standard document pages, making them suitable for distribution, printing, or sharing as business records.</p>

  <h3>How Raw Text Becomes Pages.</h3>
  <p>A .txt file is a single unbroken stream of characters — it has no idea what a "page" is. The converter measures your chosen font size and line height, wraps long lines at the margin, and inserts page breaks so the stream flows cleanly across A4 or Letter pages. You control font size, line spacing, margins, and orientation, so a dense log file can be packed small in landscape while a letter reads comfortably in portrait. Line endings from any platform (Windows CRLF or Unix LF) and UTF-8 characters are handled automatically.</p>

  <h3>What People Actually Convert.</h3>
  <ul>
    <li><strong>Meeting notes and transcripts</strong> that need to be shared as a fixed, uneditable record.</li>
    <li><strong>Logs and reports</strong> from scripts or systems, frozen for audits and tickets.</li>
    <li><strong>Manuscripts and drafts</strong> written in plain-text editors, paginated for reviewers.</li>
    <li><strong>Code listings and configuration files</strong> attached to documentation or coursework.</li>
  </ul>

  <h3>Why PDF Rather Than Sending the TXT.</h3>
  <p>Text files open differently everywhere — one recipient sees wrapped lines, another sees one endless row; fonts and spacing are whatever their editor chooses. The PDF freezes pagination and typography so every reader and printer sees the identical document, and the file cannot be casually edited in transit. Extraction works in reverse too: <a href="/pdf-to-txt/">PDF to TXT</a> pulls the raw text back out of any digital PDF. For documents that need styling — headings, bold, images — write in Word and use <a href="/word-to-pdf/">Word to PDF</a> instead, and bundle several converted files into one document with <a href="/merge-pdf/">Merge PDF</a>. The jsPDF compiler runs in your browser, so notes and logs never leave your machine.</p>
</div>
    `,
    faqs: [
      { question: "How does the converter split text into pages?", answer: "The compiler measures line heights and character counts, wrapping long lines and inserting page breaks to fit within A4/Letter margins." },
      { question: "Can I customize the font or layout settings?", answer: "No. Every PDF uses the same layout: A4 portrait, 10-point Courier, and margins of about 16 mm, with long lines wrapped. A fixed monospaced layout keeps logs and code aligned the way they are in the text file." },
      { question: "Is my text data secure when converting to PDF?", answer: "Absolutely. The layout compiling library (jsPDF) runs locally in browser memory, meaning no text is ever sent over the network." }
    ]
  },
  'pdf-to-txt': {
    title: 'Extract Text from PDF Online - PDF to TXT | ConvertOcean',
    description: 'Extract raw text contents from PDF documents locally in your browser. Fast client-side character extraction with no uploads.',
    content: `
<div class="content-card">
  <h2>Extracting Raw Text Content from PDF Files.</h2>
  <p>PDF is designed for visual layout representation, making it difficult to copy-paste continuous paragraphs, scrape text databases, or edit raw text. Converting PDF to TXT isolates the underlying character strings and compiles them into a plain text document.</p>

  <h3>Check First: Digital PDF or Scanned PDF.</h3>
  <p>This extractor reads the text objects <em>embedded</em> in the PDF — which digitally created documents (exports from Word, invoicing systems, web pages) always have. A scanned document is different: its pages are photographs, and there are no characters to extract. Quick test: if you can highlight text in your PDF viewer, this tool will extract it; if you cannot, run the pages through <a href="/image-to-text/">Image to Text OCR</a> instead, which recognizes characters from pixels.</p>

  <h3>Stripping Layout Is the Feature, Not a Flaw.</h3>
  <p>TXT output deliberately discards fonts, colors, columns, and positioning, leaving pure machine-readable text. That is exactly what downstream uses need: feeding a document into a script or data pipeline, indexing content for search, pasting clean paragraphs into notes without dragging formatting along, or preparing text for analysis. Be aware that multi-column layouts are linearized in reading order — usually correct, occasionally surprising in newsletters and academic papers — and tables flatten to plain lines.</p>

  <h3>Common Extraction Jobs.</h3>
  <ul>
    <li><strong>Quoting and research:</strong> lift passages from reports and e-books into your own notes.</li>
    <li><strong>Data pipelines:</strong> convert statements and reports to text a script can parse.</li>
    <li><strong>Content audits:</strong> extract an entire document, then run it through the <a href="/word-counter/">Word Counter</a> for length and keyword statistics.</li>
    <li><strong>Re-editing:</strong> when only the words matter, TXT is faster than reconstructing layout.</li>
    <li><strong>Accessibility:</strong> plain text works with every screen reader and text-to-speech tool without PDF-viewer quirks.</li>
  </ul>
  <p>Need the formatting kept — headings, tables, paragraph styles? <a href="/pdf-to-word/">PDF to Word</a> rebuilds an editable document instead. Extraction runs on pdf.js inside your browser sandbox: contracts and statements are never uploaded.</p>
</div>
    `,
    faqs: [
      { question: "Can I extract text from scanned PDF documents?", answer: "No. This tool extracts embedded text characters. For scanned, image-only PDFs, you must use our dedicated Image to Text OCR page." },
      { question: "Will the TXT file preserve the visual layout of my tables?", answer: "The text extractor maps characters in reading order. Complex multi-column layouts and nested grids will be converted to linear paragraphs." },
      { question: "How does ConvertOcean extract PDF text securely?", answer: "The extraction utilizes pdf.js directly in your browser window sandbox. Your private files, legal agreements, and records remain entirely on your device." }
    ]
  },
  'image-to-text': {
    title: 'Image to Text OCR Online - Extract Text from Scans | ConvertOcean',
    description: 'Extract text from screenshots, scans, and receipts inside your browser. Private WebAssembly OCR running completely on your device.',
    content: `
<div class="content-card">
  <h2>Extracting Edit-Ready Text from Images and Scans.</h2>
  <p>Screenshots, book scans, and digital bills contain textual information that cannot be highlighted, copied, or searched. Image-to-Text OCR uses advanced optical algorithms to analyze pixel patterns, identify characters, and export them as plain text.</p>
  <p>ConvertOcean compiles Tesseract.js using WebAssembly to process images directly inside your browser window. This guarantees that your sensitive invoices, IDs, and screenshots remain secure.</p>

  <h3>What Determines OCR Accuracy.</h3>
  <p>Recognition quality depends far more on the input image than on the engine. Four factors matter most: <strong>resolution</strong> (aim for the equivalent of 300 DPI — text at least 20–30 pixels tall), <strong>contrast</strong> (dark text on a clean, light background), <strong>skew</strong> (straight, level lines of text), and <strong>font type</strong> (printed fonts read reliably; decorative fonts and handwriting do not). A sharp phone photo taken square-on in good light routinely beats a higher-megapixel shot taken at an angle under a shadow. If a receipt scan comes back garbled, retaking the photo closer and straighter usually fixes more than any setting can.</p>

  <h3>Everyday OCR Jobs This Tool Handles.</h3>
  <ul>
    <li><strong>Receipts and invoices:</strong> lift amounts and line items out of a photographed bill for expense reports.</li>
    <li><strong>Screenshots:</strong> recover text from an error message, chat, or slide when the original cannot be copied.</li>
    <li><strong>Book and document scans:</strong> convert photographed pages into editable, searchable text for notes and quotes.</li>
    <li><strong>Printed forms:</strong> digitize typed records without retyping them by hand.</li>
  </ul>

  <h3>Privacy Is the Whole Point.</h3>
  <p>OCR inputs are among the most sensitive files people handle — identity documents, medical letters, financial statements. Uploading them to a server-based OCR service means trusting a third party with exactly the documents you least want copied. Because the recognition model runs in your browser via WebAssembly, nothing is transmitted: the image, the intermediate data, and the extracted text all stay in local tab memory. Curious how character recognition actually works under the hood? Read our guide on <a href="/guides/how-ocr-works/">how OCR works</a>. To pull text out of a PDF instead of an image, use <a href="/pdf-to-txt/">PDF to TXT</a>, and check the length of what you extracted with the <a href="/word-counter/">Word Counter</a>.</p>
</div>
    `,
    faqs: [
      { question: "What image formats are supported by the OCR engine?", answer: "We support PNG, JPG, JPEG, and WebP formats. High-contrast images yield the best recognition rates." },
      { question: "How accurate is the character recognition?", answer: "Our engine is highly accurate for printed, standard font text. Handwriting or blurred images may yield errors." },
      { question: "Are my scanned documents private?", answer: "Yes. The image is read by the OCR engine inside your browser and never leaves your device. The engine and its English language data are downloaded to your browser the first time you use the tool; that download carries nothing of yours." }
    ]
  },
  'merge-pdf': {
    title: 'Merge PDF Online - Secure PDF Joiner | ConvertOcean',
    description: 'Merge multiple PDF files client-side in your browser. Stitch forms, tax papers, and business records together offline securely.',
    content: `
<div class="content-card">
  <h2>Stitching Multiple PDF Files into a Single Document.</h2>
  <p>Managing multiple reports, tax statements, or scanning records can be difficult. Merging PDFs combines separate documents into a single sequential file, simplifying cataloging, emailing, and archiving.</p>
  <p>Our PDF engine compiles files locally, merging page structures and directories securely inside your device's RAM sandbox.</p>

  <h3>What Actually Happens When PDFs Merge.</h3>
  <p>A PDF is not a simple stream of pages — it is a database of cross-referenced objects: page trees, embedded fonts, images, links, and form fields. Merging correctly means appending each document's pages to a new master page tree, de-duplicating shared resources (so two reports using the same font do not embed it twice), and re-pointing bookmarks and internal links at their new page positions. Our engine does all of this in browser memory using pdf-lib; the output is a standards-compliant PDF, not a lossy re-print.</p>

  <h3>Typical Merge Jobs.</h3>
  <ul>
    <li><strong>Tax and loan bundles:</strong> combine salary slips, bank statements, and ID scans into the single attachment a portal demands.</li>
    <li><strong>Applications:</strong> stitch a cover letter, résumé, and certificates into one file so nothing gets separated in an inbox.</li>
    <li><strong>Scanned paperwork:</strong> phone scanners often produce one PDF per page — merge them back into a single document in the right order.</li>
    <li><strong>Client deliverables:</strong> assemble a proposal, pricing sheet, and terms into one professional package.</li>
  </ul>

  <h3>Getting a Clean Result.</h3>
  <p>Order the files before merging — the tool preserves your arrangement exactly, so put the cover page first. Password-protected files must be unlocked beforehand, since encrypted page trees cannot be parsed. Mixed page sizes are legal in PDF and will merge fine, but a landscape slide between portrait letters looks jarring; normalize orientation first if the document will be printed. Expect the merged file size to be roughly the sum of its parts — if it needs to be smaller, compress images before merging rather than after. For the full step-by-step process, read our guide on <a href="/guides/merge-multiple-pdf-files/">how to merge multiple PDF files</a>. Need the opposite operation? <a href="/split-pdf/">Split PDF</a> extracts pages back out, and <a href="/image-to-pdf/">Image to PDF</a> turns loose JPG or PNG scans into PDF pages you can then merge. Merging other file types? <a href="/merge-word/">Merge Word</a> joins Word documents, <a href="/merge-pptx/">Merge PowerPoint</a> joins slide decks, and <a href="/merge-excel/">Merge Excel</a> joins workbooks tab by tab. If a source is still a Word file or slide deck, convert it first with <a href="/word-to-pdf/">Word to PDF</a> or <a href="/pptx-to-pdf/">PPTX to PDF</a> — this tool reads PDFs only. If the merged file is over a portal limit, <a href="/compress-pdf/">Compress PDF</a> shrinks it, and if you need to edit the result, <a href="/pdf-to-word/">PDF to Word</a> turns it back into an editable document.</p>
</div>
    `,
    faqs: [
      { question: "Is there a file count limit when merging PDFs?", answer: "There is no limit on how many PDFs you add, but each file can be up to 25 MB. Everything is held in your browser’s memory, so a very large set of files merges more slowly on a phone than on a desktop." },
      { question: "Will the bookmarks and links remain active?", answer: "Links drawn on the pages, such as web links, come through with their pages. The bookmarks panel (the document outline) does not: the merged PDF has no bookmarks, even when the source files had them. Password-protected PDFs need their password removed before merging." },
      { question: "Does merging compress the file size?", answer: "No. The pages are copied as they are, so the merged file is roughly the size of the source files added together. If the result is too large, run it through Compress PDF afterwards." }
    ]
  },
  'split-pdf': {
    title: 'Split PDF Online - Into Separate Files, Parts or Pages | ConvertOcean',
    description: 'Split a PDF into separate files, into a number of equal parts, or into parts under a size you set. Runs in your browser — nothing is sent to a server.',
    content: `
<div class="content-card">
  <h2>Extracting Specific Pages and Slicing PDF Files.</h2>
  <p>Large PDF files containing dozens of pages can be difficult to share. Splitting PDFs lets you isolate specific pages, extract target sections, and compile them as independent documents.</p>

  <h3>Four Ways to Split, and When Each One Is the Right One.</h3>
  <p>"Split" means four different jobs, and the tool asks which one you want before it starts:</p>
  <ul>
    <li><strong>One PDF of the pages you pick</strong> — the signature page, the one chapter, the appendix. Click the page thumbnails or type ranges.</li>
    <li><strong>A separate PDF for every page you pick</strong>, returned as a ZIP. This is what people mean by splitting a PDF "into pages" or "into separate files": 40 pages become 40 files, named by page number and zero-padded so they sort correctly.</li>
    <li><strong>The whole document in a number of equal parts</strong> — into 2, into 4, into as many as 100. Pages that do not divide evenly go to the earlier parts, so 10 pages in 3 parts gives 4, 3 and 3 rather than a stray part at the end.</li>
    <li><strong>Parts that each stay under a size in MB</strong> — for an email attachment cap or a portal that rejects anything over a limit.</li>
  </ul>

  <h3>Selecting Pages and Ranges.</h3>
  <p>The split panel accepts individual page numbers (<code>1, 3, 7</code>), ranges (<code>5-10</code>), or a combination (<code>1, 5-10, 14</code>), and the page thumbnails and the range box stay in sync with each other. Extraction copies the original page objects — text, vector graphics, and images — into the new file without re-rendering or re-compressing anything, so a split page is pixel-identical to the original. That also makes splitting fast: pulling three pages out of a 300-page manual takes about a second, because nothing is being redrawn.</p>

  <h3>Splitting to a File Size, Honestly.</h3>
  <p>When you set a size limit, each part is filled with as many consecutive pages as will fit and is then <em>measured as a real file</em> before it is written — not estimated from the pages that went into it. If the measured part is over your limit, pages are handed back to the next part until it genuinely fits. There is one case the tool cannot solve and says so instead of hiding: a single page that is already larger than your limit — a full-page scan, usually — cannot be made smaller by splitting. That page becomes a part of its own, the tool names it, and <a href="/compress-pdf/">Compress PDF</a> is the thing that will actually bring it down.</p>

  <h3>When Splitting Beats Sending the Whole File.</h3>
  <ul>
    <li><strong>Signature pages:</strong> extract just the page that needs signing from a long contract instead of emailing the entire agreement.</li>
    <li><strong>Selective sharing:</strong> send a vendor the one chapter that concerns them — not the internal sections around it.</li>
    <li><strong>Attachment limits:</strong> break a scan archive that exceeds an email or portal upload cap into smaller parts.</li>
    <li><strong>Re-organizing:</strong> pull chapters out of several documents, then reassemble them in a new order with <a href="/merge-pdf/">Merge PDF</a>.</li>
  </ul>

  <h3>Limits Worth Knowing.</h3>
  <p>Encrypted PDFs must be unlocked before splitting — the engine cannot parse a password-protected page tree. Interactive form fields and bookmarks that point at pages you did not extract are dropped from the output, since their targets no longer exist. Page numbers printed on the page itself do not renumber either: page "47" of the manual stays labeled 47 in the extract, which is usually what you want for citations and references. And because everything runs client-side in browser memory, a confidential contract never touches a server: the pages you extract exist only on your device. If the extracted pages need editing afterward, convert them with <a href="/pdf-to-word/">PDF to Word</a>, or pull just the raw text with <a href="/pdf-to-txt/">PDF to TXT</a>. Need the pages as images instead? <a href="/pdf-to-jpg/">PDF to JPG</a> exports each page as a JPG. Splitting a Word file or slide deck? Use <a href="/split-word/">Split Word</a> or <a href="/split-pptx/">Split PowerPoint</a>; for an oversized single page that splitting cannot fix, <a href="/compress-pdf/">Compress PDF</a> is the remaining lever.</p>
</div>
    `,
    faqs: [
      { question: "How do I specify which pages to extract?", answer: "You can enter individual pages (e.g. '1, 3') or a range (e.g. '5-10') in the split panel to extract them, or click the page thumbnails — the two stay in sync." },
      { question: "Can I split a PDF into separate files, one per page?", answer: "Yes. Choose 'A separate PDF for every page I pick', select the pages, and the tool returns a ZIP holding one PDF per page. Each file is named by its page number, zero-padded so the files sort correctly in any file manager." },
      { question: "Can I split a PDF into 2 equal parts?", answer: "Yes. Choose the equal-parts option and enter how many parts you want, from 2 up to 100. The document is divided into that many runs of consecutive pages and returned as a ZIP. When the page count does not divide evenly, the earlier parts each take one extra page — 10 pages in 3 parts gives 4, 3 and 3." },
      { question: "Can I split a PDF by file size?", answer: "Yes. Enter a size in MB and each part is filled with as many consecutive pages as fit under it. Every part is measured as a real file before it is written, so the limit you set is the limit you get. A single page that is already over your limit cannot be shrunk by splitting — it becomes a part of its own, and the tool names that page rather than quietly handing you an oversized file." },
      { question: "How large a PDF can I split?", answer: "Up to 25MB. The file is held in your browser's memory rather than on a server, so the ceiling is what a browser tab can comfortably work with. A large scanned document is slower to split than a text one, because each page carries its images with it." },
      { question: "Can I split a password-protected PDF file?", answer: "No. The file must be unlocked or decrypted before the client-side engine can parse its pages." },
      { question: "Does splitting pages reduce document quality?", answer: "No, the PDF extraction process copies page structures without re-encoding, preserving text and image quality." }
    ]
  },
  'image-to-pdf': {
    title: 'Convert Image to PDF Online - 100% Private | ConvertOcean',
    description: 'Convert JPG, PNG, and WebP images to PDF documents directly in your browser. No server uploads. 100% private, secure, and offline capable.',
    content: `
<div class="content-card">
  <h2>Turning Photos and Scans into Shareable PDF Documents.</h2>
  <p>Images and documents live in different worlds: a photo of a receipt is a loose file that portals reject, prints at strange sizes, and gets lost among camera-roll screenshots — the same content inside a PDF is a document with proper pages that uploads, prints, and archives like one. Image-to-PDF conversion places each picture onto a standard A4 page, and multiple images become a single multi-page document in the order you add them.</p>
  <p>ConvertOcean draws each image onto PDF pages entirely inside your browser using client-side rendering — receipts, IDs, and signed forms are never uploaded to any server.</p>

  <h3>The Phone-Scan Workflow.</h3>
  <p>The most common use is paperwork photographed with a phone: expense receipts, signed contracts, ID documents for verification, homework, and handwritten notes. Photograph each page square-on in good light, add the images in page order, and download one clean PDF — the format every expense system, application portal, and email chain actually expects. For multi-page paperwork, this beats sending five loose JPGs that arrive in whatever order the email client chooses. Our guide on <a href="/guides/photos-to-pdf-scanning/">turning photos and scans into one PDF</a> walks through capture and file-size control in detail.</p>

  <h3>How Pages Are Built.</h3>
  <ul>
    <li><strong>A4 portrait, 40-point margins:</strong> every page is A4 portrait with a 40-point margin on all sides. There is no landscape option — a wide whiteboard photo is scaled down to fit the page width, not rotated, so rotate the image first (with your photo editor or <a href="/image-resizer/">Image Resizer</a>) if you want it to fill the page.</li>
    <li><strong>Scaled to fit, never enlarged:</strong> each image is centred and scaled down to fit the printable area. A small image keeps its original pixel size on the page instead of being stretched and blurred; a large photo shrinks to fit one page.</li>
    <li><strong>Rotation applied:</strong> phone photos are stored as landscape pixels plus an EXIF rotation tag. The converter applies that orientation, so photographed IDs and portrait receipts display upright instead of sideways.</li>
    <li><strong>Input formats:</strong> JPG/JPEG, PNG, and WebP all work. An upright JPG, PNG, or WebP is embedded as-is, so PDF size tracks the combined size of your images; rotated phone JPEGs are re-encoded at 92% quality after orientation is applied.</li>
    <li><strong>Order matters:</strong> pages follow the order you select the files, not the order they finish loading. There is no drag-to-reorder — to move an image, remove it and add it again at the end.</li>
  </ul>

  <h3>Keeping the PDF Small Enough to Send.</h3>
  <p>Because each source image is embedded as a page, a ten-photo PDF is roughly the sum of the ten photos. Two levers keep it inside upload limits: use JPG rather than PNG for photographic pages, and shrink unusually large camera images with the <a href="/image-resizer/">Image Resizer</a> first — 1500–2000 pixels on the long edge keeps text readable at a fraction of the bytes. Our guides on <a href="/guides/why-is-my-pdf-so-big/">why a PDF is so big</a> and <a href="/guides/photos-to-pdf-scanning/">photos to PDF</a> cover the trade-offs. If the assembled PDF is still above a portal's limit, <a href="/compress-pdf/">Compress PDF</a> re-encodes the oversized embedded images without touching any text.</p>

  <h3>Related Document Jobs.</h3>
  <p>If the photographed pages contain text you need as editable words rather than pictures, run them through <a href="/image-to-text/">Image to Text OCR</a> instead — a PDF made of images remains non-searchable pictures of text. Combine an image-based PDF with existing documents using <a href="/merge-pdf/">Merge PDF</a>, or extract pages back out later with <a href="/split-pdf/">Split PDF</a>. Everything runs offline in your browser once the page loads. Going the other way — turning an existing PDF into images — <a href="/pdf-to-jpg/">PDF to JPG</a> exports every page as a separate JPG.</p>
</div>
    `,
    faqs: [
      { question: 'Can I combine multiple images into one PDF?', answer: 'Yes. Add as many JPG, PNG or WebP images as you need, in the order you want the pages, and each image becomes one page of a single PDF. Pages follow the order you select the files; to move an image, remove it and add it again at the end.' },
      { question: 'Are my photos uploaded to a server?', answer: 'No. The PDF is compiled entirely inside your browser using client-side rendering. Receipts, IDs, and personal photos never leave your device, and the tool works offline once loaded.' },
      { question: 'Will the PDF text be searchable?', answer: 'No. Images convert to pictures placed on PDF pages, so any text in them remains part of the image. If you need searchable, editable text, extract it first with the Image to Text OCR tool.' },
      { question: 'What page size does the PDF use?', answer: 'Every page is A4 portrait with a 40-point margin. Each image is scaled down to fit inside it and centred; small images are not enlarged, and a wide image is not turned to landscape, so rotate it first if you want it to fill the page.' },
      { question: 'Which image formats can I convert to PDF?', answer: 'JPG/JPEG, PNG, and WebP are supported. JPG photos produce the smallest PDFs; PNG is best when the source is a screenshot or graphic with sharp text. Upright images are embedded without re-encoding; rotated phone photos are re-encoded after their orientation tag is applied.' },
      { question: 'Why is my image-to-PDF file so large?', answer: 'Each image is embedded as a full page, so the PDF is roughly the combined size of your source images (plus a small document overhead). Shrink large camera photos with the Image Resizer before converting, and use JPG rather than PNG for photographic pages.' }
    ]
  },
  'xls-to-pdf': {
    title: 'Convert XLS to PDF Online - Legacy Excel Compiler | ConvertOcean',
    description: 'Convert legacy Excel XLS spreadsheets to print-ready PDF files offline in your browser. Keep your financial computations safe and offline.',
    content: `
<div class="content-card">
  <h2>Converting Legacy XLS Sheets to PDF Format.</h2>
  <p>Legacy Microsoft Excel XLS files (used prior to 2007) are binary formats that struggle to render consistently across modern office tools. Converting XLS to PDF locks the data in a universally supported visual document format.</p>

  <h3>Rescuing Old Workbooks as Permanent Records.</h3>
  <p>XLS files tend to be the old ones — accounting archives, inherited business records, exports from retired systems — and every year fewer applications open them faithfully. Converting them to PDF turns an aging binary file into a fixed document that will render identically decades from now, which is usually the actual goal: nobody edits a 2005 ledger, they just need to be able to read and file it. Each formula prints as the value Excel last saved for it, so the figures match what Excel last calculated.</p>
  <p>As with any spreadsheet-to-PDF export, page width is the thing to watch: wide sheets need landscape orientation or trimmed columns to avoid cut-offs — our <a href="/guides/excel-to-pdf/">Excel to PDF guide</a> covers the fixes. Working with modern .xlsx files instead? Use <a href="/excel-to-pdf/">Excel to PDF</a> directly, or migrate the legacy data forward first with <a href="/xls-to-csv/">XLS to CSV</a>. All parsing runs in your browser — old financial records stay on your machine.</p>
</div>
    `,
    faqs: [
      { question: "How is XLS table wrapping handled during PDF conversion?", answer: "Standard numeric rows and columns are mapped and wrapped to fit standard A4 landscape or portrait pages." },
      { question: "Can I convert protected XLS sheets?", answer: "A workbook that needs a password to open cannot be read; remove the password in Excel first. Sheets that are only protected against editing open normally and convert like any other." },
      { question: "Is my corporate data uploaded to a server?", answer: "No. Our XLS converter uses local JavaScript libraries to parse the binary structure in browser memory." }
    ]
  },
  'csv-to-pdf': {
    title: 'Convert CSV to PDF Online - Tabular PDF Layout | ConvertOcean',
    description: 'Convert CSV spreadsheet text to printed PDF tables directly in your browser. 100% private offline compilation.',
    content: `
<div class="content-card">
  <h2>Converting CSV Database Sheets to PDF.</h2>
  <p>CSV files are standard plain text database records that are hard to present to managers or clients. Converting CSV files to PDF structures the raw text fields into formatted tables, complete with a shaded header row, borders, and gridlines on A4 pages.</p>

  <h3>From Raw Export to Readable Record.</h3>
  <p>A CSV is data in transit; a PDF is data at rest. The conversion matters most when an export needs to become a <em>record</em>: a filtered order list attached to a monthly report, an inventory snapshot for a stock-take, a member list frozen at a cutoff date. Emailing the raw CSV invites two problems — recipients open it in Excel where autodetection can mangle dates and IDs, and nothing stops a value being edited before it is forwarded. The PDF version sidesteps both: it renders as a clean bordered table, on every device, exactly as generated.</p>

  <h3>How the CSV Becomes a Table.</h3>
  <ul>
    <li><strong>Delimiters detected automatically:</strong> comma, semicolon, tab, or pipe is sniffed from the first line. Quoted fields may contain delimiters, doubled quotes, or line breaks; a UTF-8 BOM from Excel is stripped.</li>
    <li><strong>Values kept as written:</strong> the CSV is parsed as text rather than through a spreadsheet import, so leading-zero codes such as <code>0044123456</code> are not turned into numbers. That is a real advantage over opening the CSV in Excel first.</li>
    <li><strong>Header row on by default:</strong> the first row is styled bold on a light grey background and repeats at the top of every page. If your CSV has no header row, untick <em>First row is a header</em> and the first line prints as ordinary data.</li>
    <li><strong>A4 pages, landscape by default:</strong> 30-point margins surround a table whose columns size to their content. Long cell text wraps inside its column instead of clipping. Landscape gives roughly 782 points of usable width; for a narrow three- or four-column list, untick it to get portrait's taller page and larger type.</li>
    <li><strong>Real text:</strong> the PDF stores selectable, searchable text rather than a screenshot, so recipients can copy a value or search for an order number.</li>
  </ul>
  <p>Very wide exports (15+ columns) are readable in landscape but the scaled text gets small; if a sheet is huge, summarize or filter it first — a thousand-page table PDF serves nobody. If the data needs editing before export, go through <a href="/csv-to-xlsx/">CSV to XLSX</a>, make changes in Excel, then export with <a href="/excel-to-pdf/">Excel to PDF</a> — the same engine handles both. See the guide on <a href="/guides/excel-to-pdf/">converting Excel to PDF without losing formatting</a> for layout tips. Files up to 25 MB are accepted, and everything compiles in your browser; your data never uploads. Combining several monthly exports first? <a href="/merge-excel/">Merge Excel</a> joins workbooks tab by tab. If the finished PDF exceeds an email limit, <a href="/compress-pdf/">Compress PDF</a> brings it down.</p>
</div>
    `,
    faqs: [
      { question: "How does the tool handle long text columns in CSV?", answer: "Long cell text wraps inside its column and the row grows to accommodate it, so nothing is clipped off the edge. Columns size to their content automatically." },
      { question: "Can I set the column widths manually?", answer: "No — a CSV contains no column widths, so the table engine sizes each column from its content. Columns are never clipped: if the total is wider than the page it is fitted to the available width, and text wraps as needed." },
      { question: "Does it support custom delimiters like tabs?", answer: "The delimiter is detected automatically from the first line: comma, semicolon, tab or pipe. There is nothing to choose, and a semicolon-separated export from European Excel works without changes." },
      { question: "Does CSV to PDF keep leading zeros?", answer: "Yes. Fields are read as text, not run through Excel's number autodetection, so codes like 0044123456 and 02139 print exactly as they appear in the file." },
      { question: "Can I switch the PDF to portrait or remove the header styling?", answer: "Yes. Untick Landscape orientation to print A4 portrait (better for narrow tables), and untick First row is a header if the first line is data rather than column names. Both options apply instantly in the preview." }
    ]
  },
  'xlsx-to-json': {
    title: 'Convert XLSX to JSON Online - Spreadsheet Data Extract | ConvertOcean',
    description: 'Convert XLSX Excel workbooks to clean structured JSON datasets offline. 100% private client-side parsing.',
    content: `
<div class="content-card">
  <h2>Converting XLSX Spreadsheets to Structured JSON.</h2>
  <p>XLSX is the default Microsoft Excel spreadsheet container. Converting XLSX files to JSON allows developer teams to ingest business spreadsheets directly into web databases, configuration modules, or API endpoints.</p>

  <h3>The Spreadsheet-as-Source-of-Truth Workflow.</h3>
  <p>In most teams, reference data lives in a spreadsheet because the people who maintain it — operations, sales, content editors — work in Excel, not in a code editor. Product catalogs, price lists, translation strings, location tables: someone owns the workbook, and the application needs the data. This converter is the bridge for that handoff: the header row becomes the JSON keys, each data row becomes an object, and the resulting array drops straight into a seed script, fixture file, or config module without anyone writing a parser.</p>
  <p>Practical notes: the first visible sheet is parsed, empty cells arrive as nulls or empty strings, and Excel dates can be exported as ISO strings, formatted text, or raw serial numbers — pick the one your pipeline expects <em>before</em> importing, because date bugs are the classic failure of spreadsheet ingestion. Validate the output with the <a href="/json-formatter/">JSON Formatter</a>, or if your source arrives as CSV exports instead, the <a href="/guides/csv-to-json/">CSV to JSON guide</a> covers that path. Parsing is 100% local — business data never uploads.</p>
</div>
    `,
    faqs: [
      { question: "How does the parser handle empty spreadsheet cells?", answer: "An empty cell inside the table becomes an empty string (\"\") on that row’s object, so every object has the same keys." },
      { question: "Does the converter parse multiple sheets?", answer: "No. Only the first sheet is converted. To convert another sheet, move it to the first position in Excel, or pull it out on its own with Split Excel first." },
      { question: "Are date formatting styles preserved?", answer: "Dates and numbers come out as the text Excel displays: a cell formatted as 03/15/2026 becomes \"03/15/2026\", not a serial number or an ISO date. There is no option to change this, so set the date format you want in Excel before converting." }
    ]
  },
  'xls-to-json': {
    title: 'Convert XLS to JSON Online - Legacy Binary Parser | ConvertOcean',
    description: 'Parse legacy XLS binary spreadsheet files into JSON arrays locally. Secure client-side developer utility.',
    content: `
<div class="content-card">
  <h2>Parsing Legacy XLS Excel Files into JSON Arrays.</h2>
  <p>Legacy XLS spreadsheets are complex binary files. Converting XLS to JSON converts legacy data columns into standard structured arrays, facilitating integration with databases and web scripts.</p>

  <h3>One-Time Migrations from the Binary Era.</h3>
  <p>This conversion is almost always a migration job: a folder of pre-2007 spreadsheets from a retired system, an old supplier database, years of records maintained by someone long gone — and a modern application that speaks JSON waiting on the other side. The parser reads the legacy binary structure directly, evaluates formulas to their stored values, and emits the same header-keyed object array a modern export would produce, so downstream code cannot tell the data came from a twenty-year-old file.</p>
  <p>Know the era's limits: legacy XLS caps at 65,536 rows and 256 columns per sheet, and only the primary worksheet is parsed — multi-sheet archives need one pass per sheet. If the file has already been opened and re-saved as .xlsx somewhere along the way, use <a href="/xlsx-to-json/">XLSX to JSON</a> instead. Check the output with the <a href="/json-formatter/">JSON Formatter</a> before wiring it into anything. Old business data is still business data: parsing stays entirely in your browser.</p>
</div>
    `,
    faqs: [
      { question: "Is the binary XLS structure parsed securely?", answer: "Yes, the parser reads the raw binary file directly inside your browser sandbox. No file data is sent online." },
      { question: "Does it handle formula strings or just values?", answer: "The parser extracts the calculated values from the cells, not the raw formula strings." },
      { question: "What is the row limit for legacy XLS conversion?", answer: "The .xls format itself stops at 65,536 rows per sheet. The tool has no row limit of its own, only a 25 MB file-size limit." }
    ]
  },
  'xls-to-csv': {
    title: 'Convert XLS to CSV Online - Legacy Sheet Export | ConvertOcean',
    description: 'Convert legacy Excel XLS files to CSV format client-side instantly. Zero server uploads, completely private database formatting.',
    content: `
<div class="content-card">
  <h2>Exporting Legacy XLS Worksheets to Clean CSV.</h2>
  <p>Legacy binary XLS files are prone to compatibility errors on modern servers. Converting XLS spreadsheets to standard CSV text simplifies data migrations, database ingestion, and batch file handling.</p>

  <h3>The Universal Escape Hatch for Old Spreadsheets.</h3>
  <p>When an old .xls file needs to go <em>anywhere</em> modern — a database import, a CRM upload, a Python script, a Google Sheets paste — CSV is the lowest-friction route, because plain text is the one format nothing has ever stopped supporting. The converter reads the legacy binary in your browser, extracts the calculated cell values from the primary worksheet, and writes clean UTF-8 comma-separated text, preserving accented and non-Latin characters that older exports commonly corrupted.</p>
  <p>Remember what CSV deliberately discards: styling, formulas (values are kept, logic is not), extra worksheets, and cell typing — a downstream importer will re-guess what is a number or date, so spot-check ID columns and dates after import. Modern .xlsx sources should use <a href="/xlsx-to-csv/">XLSX to CSV</a>; if the destination is Excel again rather than a pipeline, <a href="/csv-to-xlsx/">CSV to XLSX</a> rebuilds a clean typed workbook from the exported text. Everything parses locally — decades-old payroll files included.</p>
</div>
    `,
    faqs: [
      { question: "Are multiple tabs consolidated when converting XLS to CSV?", answer: "No. A CSV holds one sheet, so only the first sheet in the workbook is converted, including when that sheet is hidden. Use Split Excel with CSV output to get every sheet as its own file." },
      { question: "How are special characters encoded in the output CSV?", answer: "The generated CSV file is compiled in standard UTF-8 encoding, preserving localized characters." },
      { question: "Is my spreadsheet data safe?", answer: "Yes, the file is parsed locally on your device, with no network transmission." }
    ]
  },
  'xml-to-csv': {
    title: 'Convert XML to CSV Online - Flatten XML Elements | ConvertOcean',
    description: 'Convert XML schema files to tabular CSV spreadsheets locally. Extract tag values into row-based tables offline.',
    content: `
<div class="content-card">
  <h2>Converting Structured XML Trees to Tabular CSV.</h2>
  <p>XML utilizes nested tag trees, which are difficult to import into spreadsheet applications. Converting XML elements to CSV extracts the hierarchical parameters and aligns them into tabular rows and columns.</p>

  <h3>Turning Feeds and Exports into Analyzable Tables.</h3>
  <p>Most XML that lands on an analyst's desk is list-shaped underneath the tags: an RSS feed of articles, a sitemap of URLs, an ERP order export, a government open-data file. Each repeated element is really a row, and its child tags and attributes are really columns — the converter makes that mapping explicit, scanning every record to build the complete column list so entries with missing optional fields still line up correctly with empty cells.</p>
  <p>The practical payoff is doing spreadsheet things to XML data: sorting products by price, filtering orders by date, counting entries per category — thirty seconds in a pivot table instead of writing a parser. Deeply nested structures flatten with the usual caveat that hierarchy becomes repetition, so heavily tree-shaped documents may suit <a href="/xml-to-json/">XML to JSON</a> better, and analysts who want typed cells and filters immediately can skip the CSV step with <a href="/xml-to-xlsx/">XML to XLSX</a>. Parsing uses the browser's own DOM engine — feeds and exports never leave your machine.</p>
</div>
    `,
    faqs: [
      { question: "How does the tool align XML fields into CSV columns?", answer: "The engine scans all XML tags to compile a complete list of fields, mapping repeating child nodes into CSV rows." },
      { question: "What happens if tags have optional parameters?", answer: "The columns are the union of every field found across all the records, so a field that only some records have still gets a column. Records that lack it get an empty cell there." },
      { question: "Is the XML parsed locally?", answer: "Yes, using the browser's standard DOMParser engine. No data is sent to external servers." }
    ]
  },
  'xml-to-xlsx': {
    title: 'Convert XML to XLSX Online - Parse XML to Excel | ConvertOcean',
    description: 'Convert structured XML datasets to Excel XLSX workbooks locally. Complete browser-level data confidentiality.',
    content: `
<div class="content-card">
  <h2>Importing XML Files directly to Excel XLSX Workbooks.</h2>
  <p>XML files are text structures that are hard for business analysts to read. Converting XML data directly into Excel XLSX formats the tags into editable worksheets, complete with columns, gridlines, and filters.</p>

  <h3>Why Skip the CSV Middle Step.</h3>
  <p>The classic route from XML to Excel goes through CSV — convert, save, import, then let Excel re-guess every column type and quietly mangle the IDs and dates it guesses wrong. Converting straight to XLSX removes that second lottery: values land in typed cells once, the file double-clicks open with no import wizard, and filtering, sorting, and pivoting work immediately. For a report someone needs to <em>use</em> rather than ingest, the workbook is simply the better destination.</p>
  <p>Repeated XML elements become worksheet rows and their fields become columns, the same flattening logic as <a href="/xml-to-csv/">XML to CSV</a> — so the same caveat applies to deeply nested trees, where <a href="/xml-to-json/">XML to JSON</a> preserves hierarchy instead. The output is a standard OpenXML workbook you can style, chart, and share, or eventually pass onward through <a href="/xlsx-to-csv/">XLSX to CSV</a> when a pipeline does want plain text. Enterprise exports are parsed entirely in browser memory — nothing is uploaded.</p>
</div>
    `,
    faqs: [
      { question: "How are repeated elements handled in the XLSX worksheet?", answer: "The largest group of repeating sibling elements becomes the rows. Nested child elements are flattened into columns named with dots, such as address.city, and a child that repeats inside one record gets numbered columns, such as tag.0 and tag.1." },
      { question: "Does the output support Excel formatting properties?", answer: "The spreadsheet is created with standard OpenXML parameters and can be styled in Excel." },
      { question: "Is there a limit on XML file complexity?", answer: "Files can be up to 25 MB. Nesting is followed to 12 levels deep; anything deeper is kept as plain text in its column." }
    ]
  },
  'jpg-to-webp': {
    title: 'Convert JPG to WebP Online - Compress Photos | ConvertOcean',
    description: 'Convert standard JPG/JPEG images to Google WebP format client-side. Optimize website load speeds with smaller image files.',
    content: `
<div class="content-card">
  <h2>Converting JPG Photos to Highly Compressed WebP.</h2>
  <p>JPG is the standard photographic format but has large file footprints. Converting JPG images to modern WebP compression reduces file sizes by 25-30% with no noticeable loss in visual quality, speeding up websites.</p>

  <h3>Why Photo-Heavy Pages Convert to WebP.</h3>
  <p>Product galleries, hero banners, and portfolio pages live or die by image weight — photos routinely account for more page bytes than everything else combined. WebP's encoder predicts pixel values from neighboring blocks more cleverly than the 1992-era JPEG algorithm, which is why the same photo at the same visible quality comes out meaningfully smaller. Across a fifty-image gallery, the savings compound into faster loads, better Core Web Vitals, and less bandwidth on mobile connections.</p>

  <h3>Lossy-to-Lossy: One Rule to Respect.</h3>
  <p>Both JPG and WebP (in its default mode) are lossy, so this is a lossy-to-lossy conversion — done once, invisible; repeated back and forth, degrading. Convert from the best JPG you have, keep that original as the master, and never re-convert an already-converted file. A WebP quality of 80–85% suits most photography; drop lower only where slight softness is acceptable, such as small thumbnails.</p>

  <h3>Compatibility Situation in Practice.</h3>
  <ul>
    <li><strong>Browsers:</strong> Chrome, Safari, Firefox, and Edge all render WebP — the web side is solved.</li>
    <li><strong>Everything else:</strong> email clients, older editors, and some upload forms remain hit-or-miss, so keep JPG masters for those channels.</li>
    <li><strong>Fallbacks:</strong> the <code>&lt;picture&gt;</code> element serves WebP with a JPG fallback where ancient browser support matters.</li>
  </ul>
  <p>Conversion is drawn on an off-screen canvas in your own browser — no photo uploads, and it works offline once loaded. Need to go back for a stubborn upload form? <a href="/webp-to-jpg/">WebP to JPG</a> reverses the trip. Converting interface graphics rather than photos? <a href="/png-to-webp/">PNG to WebP</a> preserves transparency, and the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a> maps out the full format landscape.</p>
</div>
    `,
    faqs: [
      { question: "Does converting to WebP degrade photographic details?", answer: "WebP is a lossy format, so the image is re-encoded, but at 92% quality the difference from your JPG is not visible at normal viewing sizes. As with any lossy format, avoid converting the same image back and forth repeatedly." },
      { question: "Does WebP support transparency if my JPG is flat?", answer: "WebP supports transparency, but since JPG files do not have an alpha channel, the output remains a flat image." },
      { question: "How much space can I save?", answer: "It depends on the photo. Re-encoded at the fixed 92% quality setting, a JPG usually comes out smaller as WebP, and the preview shows the result before you download it. There are no quality settings to adjust." }
    ]
  },
  'webp-to-jpg': {
    title: 'Convert WebP to JPG Online - Photo Format Compatibility | ConvertOcean',
    description: 'Convert modern WebP images to standard JPG format client-side. Fast, secure offline conversion for legacy graphic tools.',
    content: `
<div class="content-card">
  <h2>Converting WebP Images to Standard JPG.</h2>
  <p>WebP is optimized for web browsers but lacks compatibility with older operating systems, image viewers, and custom graphic pipelines. Converting WebP back to JPG ensures that images can be opened in any photo editing software.</p>

  <h3>JPG Is Still the Universal Photo Currency.</h3>
  <p>Thirty years of software assumed photos mean JPG, and much of it still does: marketplace listing forms, print kiosks, government portals, photo-frame devices, embroidery and print-on-demand pipelines, older versions of Photoshop and Office. When a WebP photo gets rejected by any of these, converting to JPG is the two-second fix — and because JPG is the assumption everywhere, it is the safest format to attach to an email destined for an unknown inbox.</p>

  <h3>What Happens During Conversion.</h3>
  <p>The WebP is decoded to raw pixels and re-encoded as JPEG at the quality you pick — 85–90% keeps photographs visually identical to the source. For marketplace and portal uploads, stay at the top of that range: those platforms re-compress images on their side, and a cleaner input survives their pipeline visibly better. Two format differences to know: JPG has no alpha channel, so any transparent regions are flattened onto a white background; and JPG is strictly static, so an animated WebP exports its first frame. If the image is a logo or graphic whose transparency matters, choose <a href="/webp-to-png/">WebP to PNG</a> instead — the rule of thumb is photos to JPG, graphics to PNG.</p>

  <h3>Common Triggers for This Conversion.</h3>
  <ul>
    <li><strong>Upload rejections:</strong> a form that whitelists .jpg/.jpeg and nothing else.</li>
    <li><strong>Printing:</strong> photo labs and kiosks that predate WebP entirely.</li>
    <li><strong>Editing:</strong> older desktop software that cannot open the downloaded file.</li>
    <li><strong>Sharing:</strong> recipients on old devices where a JPG simply works.</li>
  </ul>
  <p>Decoding and re-encoding run on an off-screen canvas in your browser — the photo never uploads anywhere. Heading the other direction to shrink a site's images? That is <a href="/jpg-to-webp/">JPG to WebP</a>, and the <a href="/guides/png-vs-jpg/">format guide</a> covers when each destination makes sense.</p>
</div>
    `,
    faqs: [
      { question: "Will my transparent pixels turn black or white in the JPG?", answer: "Because JPG does not support transparency, empty background pixels will be converted to solid white." },
      { question: "Can I adjust the JPEG export compression?", answer: "No. The JPG is always encoded at 92% quality at the image’s original pixel size, and there is no quality slider or resize control on this page. To reach a specific file size or dimensions, use the Image Resizer." },
      { question: "Is my image uploaded during the conversion?", answer: "No. The conversion is drawn on an off-screen HTML5 Canvas directly in browser memory." }
    ]
  },
  'heic-to-jpg': {
    title: 'Convert HEIC to JPG Online - Free, No Upload | ConvertOcean',
    description: "Convert iPhone HEIC photos to universal JPG right in your browser — free and private, nothing uploaded. Fix photos that Windows and upload forms can't open.",
    content: `
<div class="content-card">
  <h2>Converting iPhone HEIC Photos to Standard JPG.</h2>
  <p>Every photo an iPhone takes is, by default, a HEIC file — Apple's implementation of the HEIF standard, using HEVC compression to store the same picture in roughly half the space of a JPG. That efficiency is invisible until the photo leaves the Apple ecosystem: copy it to a Windows PC, attach it to an email, or feed it to an upload form, and the file that looked perfectly normal on the phone suddenly refuses to open.</p>

  <h3>Why HEIC Photos Fail Outside the iPhone.</h3>
  <p>Windows frequently cannot display HEIC out of the box — on many systems the required HEVC codec is a separate add-on from the Microsoft Store rather than something preinstalled. Upload forms are stricter still: portals that whitelist .jpg and .png reject the extension before the file is even inspected. Older photo software, printing kiosks, and plenty of email recipients have the same gap. JPG is the format three decades of software agrees on, which is why converting is the standard fix for a photo that needs to work anywhere.</p>

  <h3>How This Tool Converts Without Uploading.</h3>
  <p>Most HEIC converters upload your photo to their servers. This one does not — it fetches an open-source decoder (about 1MB, downloaded once on your first file and cached) and runs it inside your browser, so the conversion happens on your own device. The distinction matters: code downloads to you; your photo never travels the other way. The decoded image is re-encoded as a JPG at 92% quality, visually indistinguishable for photographs, and camera metadata such as GPS location is not carried into the output — a privacy bonus for photos headed to public uploads.</p>

  <h3>Worth Knowing Before You Convert.</h3>
  <ul>
    <li><strong>Live Photos:</strong> the motion part lives in a separate video file on the phone. Converting the HEIC gives you the still image, which is normally exactly what forms and documents need.</li>
    <li><strong>Burst / multi-image files:</strong> a HEIC container can hold several frames; the primary image is converted.</li>
    <li><strong>Stopping the problem at the source:</strong> on the iPhone, Settings → Camera → Formats → "Most Compatible" makes the camera shoot JPG directly — useful if you constantly share to non-Apple devices, at the cost of larger files on the phone.</li>
  </ul>
  <p>If the destination also enforces pixel dimensions or a file-size cap — passport photos, exam portals, job applications — the <a href="/image-resizer/">Image Resizer</a> handles that next step the same client-side way. Need a lossless copy for editing instead? <a href="/heic-to-png/">HEIC to PNG</a> keeps every pixel exact. The web's other modern formats have the same escape hatch via <a href="/avif-to-jpg/">AVIF to JPG</a> and <a href="/webp-to-jpg/">WebP to JPG</a>, and the <a href="/guides/resize-photo-signature-for-online-forms/">photo-for-online-forms guide</a> walks through the full upload-requirements workflow.</p>
</div>
    `,
    faqs: [
      { question: "Why can't Windows open my iPhone photos?", answer: "iPhones save photos as HEIC, and many Windows systems lack the HEVC codec needed to display them — it is often a separate Microsoft Store add-on rather than preinstalled. Converting to JPG produces a file that opens on any Windows version with no extra software." },
      { question: "Is my photo uploaded to a server during conversion?", answer: "No. The tool downloads an open-source decoder (about 1MB, once) and runs it in your browser — the photo itself is decoded and re-encoded entirely on your device and never transmitted. This is the reverse of most HEIC converters, which upload your photo to process it." },
      { question: "Does converting HEIC to JPG lose quality?", answer: "The JPG is encoded at 92% quality, which is visually indistinguishable for photos. HEIC's own compression is already part of the source pixels, so a single conversion is safe; just avoid repeatedly re-saving between lossy formats." },
      { question: "What happens to a Live Photo?", answer: "A Live Photo's motion is stored as a separate video file on the iPhone. The .heic contains the still image, and that is what gets converted — for upload forms and documents, the still is what you need." },
      { question: "Can I stop my iPhone from creating HEIC files?", answer: "Yes: Settings → Camera → Formats → 'Most Compatible' switches the camera to JPG. Photos will take roughly twice the storage on the phone, but they will work everywhere without conversion." }
    ]
  },
  'heic-to-png': {
    title: 'Convert HEIC to PNG Online - Free, Lossless | ConvertOcean',
    description: "Convert HEIC photos to lossless PNG entirely in your browser. No uploads — ideal for editing, transparency, and software that cannot read Apple's format.",
    content: `
<div class="content-card">
  <h2>Converting HEIC Images to Lossless PNG.</h2>
  <p>When a HEIC file needs to become something editable rather than merely shareable, PNG is the better destination than JPG. PNG stores the decoded image losslessly — no second round of compression stacked on top of the original — which makes it the right master copy to open in an editor, place into a document, or archive before retouching. Every design tool, office suite, and upload form accepts it without complaint.</p>

  <h3>JPG or PNG: Choosing the Destination.</h3>
  <p>The rule of thumb is the same one that governs all photo formats: photographs headed for sharing or upload suit <a href="/heic-to-jpg/">JPG</a>, whose smaller files are indistinguishable to the eye; images headed for editing, and any graphic with hard edges, text, or transparency, suit PNG. A JPG re-encode adds its own compression each time a file is saved, so if the picture will pass through an editor before its final destination, converting to PNG first means the editing starts from exact pixels instead of already-recompressed ones.</p>

  <h3>What to Expect from the Output.</h3>
  <p>The conversion runs on an open-source HEIC decoder fetched once (about 1MB) on your first file and cached afterwards; the decoding and PNG encoding both happen inside your browser, so the image itself is never uploaded. If the HEIC carries an alpha channel — some apps export cut-out subjects and stickers in the format — the transparency survives into the PNG rather than being flattened. The honest trade-off is size: PNG stores every pixel without lossy compression, so for an ordinary photograph the output will be several times larger than the HEIC. That is the correct price for an editing master, and the wrong one for an email attachment — pick the destination by the job.</p>

  <h3>Typical Uses.</h3>
  <ul>
    <li><strong>Editing masters:</strong> start retouching from exact decoded pixels, not re-compressed ones.</li>
    <li><strong>Documents and slides:</strong> place iPhone photos into Word or PowerPoint as a format they embed reliably.</li>
    <li><strong>Cut-outs and stickers:</strong> keep transparent backgrounds transparent.</li>
    <li><strong>Software gaps:</strong> feed HEIC-illiterate tools a format every application reads.</li>
  </ul>
  <p>The same lossless route exists for the web's formats via <a href="/webp-to-png/">WebP to PNG</a> and <a href="/avif-to-png/">AVIF to PNG</a>, and the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a> covers the destination decision in depth. A finished PNG headed back to the web can be shrunk again with <a href="/png-to-webp/">PNG to WebP</a>.</p>
</div>
    `,
    faqs: [
      { question: "Is HEIC to PNG conversion lossless?", answer: "The PNG stores the decoded pixels exactly, with no additional compression loss. The HEIC's own original compression is already part of its pixels — the PNG preserves the image precisely as it decodes and never degrades it further." },
      { question: "Why is the PNG so much larger than my HEIC?", answer: "HEIC uses modern lossy compression roughly twice as efficient as JPG; PNG stores data losslessly. For photographs the output can be several times larger, which is the right trade for editing masters and the wrong one for sharing — use JPG output for that." },
      { question: "Is transparency preserved?", answer: "Yes. If the HEIC carries an alpha channel — cut-out subjects and stickers exported by some apps — it survives into the PNG's transparency rather than being flattened onto a background." },
      { question: "Does my photo get uploaded?", answer: "No. An open-source decoder (about 1MB) is downloaded once and runs in your browser; the photo is decoded and re-encoded entirely on your device. Nothing is transmitted, and after the first conversion the tool keeps working offline." },
      { question: "What is the difference between .heic and .heif?", answer: "HEIF is the container standard; .heic is that container holding HEVC-compressed images, which is what Apple devices produce. This tool accepts both extensions and treats them the same way." }
    ]
  },
  'avif-to-jpg': {
    title: 'Convert AVIF to JPG Online - Free, No Upload | ConvertOcean',
    description: 'Convert AVIF images to universal JPG right in your browser — free, private, offline-capable. Fix files that email clients and upload forms reject.',
    content: `
<div class="content-card">
  <h2>Converting AVIF Images to Standard JPG.</h2>
  <p>AVIF is the web's newest mainstream image format — built on the AV1 video codec, it packs the same visual quality as a JPG into roughly half the bytes, which is exactly why websites increasingly serve it. That is also where these files usually come from: right-click and save a picture from a modern site, and the download is often an .avif whether you wanted one or not. The trouble begins the moment that file meets software written before the format existed.</p>

  <h3>Why an AVIF Won't Open Where You Need It.</h3>
  <p>Browser support for AVIF is excellent; almost everything else lags behind. Many email clients will not display it inline, chat and office apps are hit-or-miss with previews, stock photo viewers on older Windows versions frequently need a codec add-on before they show anything, and upload forms that whitelist .jpg and .png reject the extension outright. Older releases of desktop editors simply refuse the file. JPG is the opposite case — thirty years of software treats it as the definition of a photograph — so converting is the reliable fix when a saved image will not open, attach, or upload.</p>

  <h3>How the Conversion Works.</h3>
  <p>Your browser already ships a complete AVIF decoder — the same one it uses to render AVIF images on web pages. This tool hands your file to that decoder locally, draws the decoded pixels onto an off-screen canvas, and re-encodes them as a JPEG at 92% quality, which is visually indistinguishable for photographs. Two format differences worth knowing: JPG has no alpha channel, so transparent regions are flattened onto a white background, and JPG is strictly static, so an animated AVIF exports its first frame. Expect the JPG to come out larger than the AVIF — that is AVIF's compression advantage running in reverse, not quality being wasted.</p>

  <h3>Common Reasons for This Conversion.</h3>
  <ul>
    <li><strong>Saved from the web:</strong> an image downloaded from a modern site arrived as .avif and nothing on the PC opens it.</li>
    <li><strong>Upload rejections:</strong> a portal or form accepts only .jpg/.jpeg/.png extensions.</li>
    <li><strong>Email attachments:</strong> a JPG is the safe format to send when the recipient's setup is unknown.</li>
    <li><strong>Editing:</strong> an older image editor that predates AVIF needs a format it understands.</li>
  </ul>
  <p>If the image is a logo or graphic whose transparency matters, <a href="/avif-to-png/">AVIF to PNG</a> keeps the alpha channel instead of flattening it. The same compatibility trip exists for the web's other modern format via <a href="/webp-to-jpg/">WebP to JPG</a>, and if the destination also enforces pixel dimensions or a KB cap, the <a href="/image-resizer/">Image Resizer</a> handles that in the same client-side way. The <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a> covers choosing between the destination formats. Decoding and re-encoding both run inside your browser — the image is never uploaded anywhere.</p>
</div>
    `,
    faqs: [
      { question: "Why won't my AVIF file open in my photo viewer or editor?", answer: "AVIF is newer than most installed software. Browsers decode it natively, but many desktop viewers and older editors need updates or codec add-ons that are often missing. Converting to JPG produces a file every application understands." },
      { question: "Does converting AVIF to JPG lose quality?", answer: "The tool re-encodes the decoded image at 92% JPEG quality, which is visually indistinguishable for photos. The AVIF's own compression is already baked into its pixels, so a single conversion is safe — just avoid repeatedly converting back and forth between lossy formats." },
      { question: "Why is the JPG larger than my AVIF file?", answer: "AVIF compresses roughly twice as efficiently as JPEG at similar quality, so recreating the image as a JPG genuinely needs more bytes. The size increase is the price of universal compatibility, not a flaw in the conversion." },
      { question: "What happens to an animated AVIF?", answer: "JPG is a static format, so the export contains the animation's first frame only. If you need the motion preserved, keep the original AVIF alongside the JPG copy." },
      { question: "Is my image uploaded during the conversion?", answer: "No. The file is decoded by your browser's own AVIF engine and re-encoded on an off-screen canvas in local memory. Nothing is transmitted, and the tool keeps working offline once the page has loaded." }
    ]
  },
  'avif-to-png': {
    title: 'Convert AVIF to PNG Online - Keep Transparency | ConvertOcean',
    description: 'Convert AVIF to lossless PNG with transparency preserved, entirely in your browser. No uploads — ideal for editing, documents, and picky upload forms.',
    content: `
<div class="content-card">
  <h2>Converting AVIF Images to Lossless PNG.</h2>
  <p>PNG is the workhorse format for anything that is not a photograph: logos, screenshots, diagrams, interface graphics, and any image where transparency or pixel-exact fidelity matters. When one of those arrives as an AVIF — usually saved from a website that serves the modern format to cut bandwidth — converting it to PNG restores a file that every editor, office suite, and upload form accepts without complaint.</p>

  <h3>Why PNG Is the Right Target for Graphics.</h3>
  <p>The choice between this tool and <a href="/avif-to-jpg/">AVIF to JPG</a> comes down to what the image is. Photographs tolerate JPG's lossy compression and benefit from its smaller files; graphics do not. Hard edges, flat colour areas, and text develop visible compression artifacts in a JPG, and its missing alpha channel means a transparent logo gets flattened onto a solid background. PNG sidesteps both problems: the encoding is lossless, so the pixels your browser decodes from the AVIF are stored exactly, and the alpha channel carries across untouched — a logo with a transparent background stays transparent.</p>

  <h3>What to Expect from the Output.</h3>
  <p>The conversion happens with your browser's own AVIF decoder: the file is decoded to raw pixels locally and rewritten as a PNG on an off-screen canvas, with no further quality decisions to make because PNG has no lossy setting. One honest trade-off: the PNG will be substantially larger than the AVIF, especially for photographic content, because it stores every pixel without AVIF's aggressive compression. For a photo you intend to share or upload rather than edit, <a href="/avif-to-jpg/">JPG output</a> is usually the more practical size. An animated AVIF exports its first frame, since PNG here is a single-image target.</p>

  <h3>Typical Uses.</h3>
  <ul>
    <li><strong>Editing pipelines:</strong> get a lossless master into an editor that cannot read AVIF, without adding compression artifacts before the work starts.</li>
    <li><strong>Logos and UI assets:</strong> preserve transparency for use in documents, slides, and design tools.</li>
    <li><strong>Screenshots and diagrams:</strong> keep text and hard edges pixel-crisp.</li>
    <li><strong>Strict upload forms:</strong> satisfy platforms that accept PNG but reject modern formats.</li>
  </ul>
  <p>The same route exists for WebP files via <a href="/webp-to-png/">WebP to PNG</a>, and a finished PNG headed back to the web can be shrunk again with <a href="/png-to-webp/">PNG to WebP</a>. Everything runs in your browser sandbox — the image never leaves your device, and the tool works offline once loaded.</p>
</div>
    `,
    faqs: [
      { question: "Is the AVIF's transparency preserved in the PNG?", answer: "Yes. PNG has a full alpha channel, so transparent and semi-transparent regions in the AVIF carry across exactly as they are — nothing is flattened onto a background colour." },
      { question: "Is AVIF to PNG conversion truly lossless?", answer: "The PNG stores the decoded pixels exactly, with no new compression loss. Note that if the AVIF itself was saved with lossy compression, that is already part of its pixels — the PNG faithfully preserves the image as it decodes, and never degrades it further." },
      { question: "Why is the PNG so much bigger than the AVIF?", answer: "AVIF uses modern lossy compression; PNG stores data losslessly. For photographs the difference can be dramatic, which is why PNG suits graphics and editing masters while JPG suits photos headed for sharing." },
      { question: "Which browsers can run this conversion?", answer: "The tool relies on the browser's native AVIF decoder: Chrome and Edge 85+, Firefox 93+, and Safari 16.4 or newer. On an older browser the file cannot be decoded and the tool will say so rather than failing silently." },
      { question: "Does my image get uploaded?", answer: "No. Decoding and PNG encoding both happen in your browser's local memory. The file is never transmitted to a server, and the conversion works offline once the page has loaded." }
    ]
  },
  'svg-to-png': {
    title: 'Convert SVG to PNG Online - Vector Rasterizer | ConvertOcean',
    description: 'Convert vector SVG files to transparent PNG images in your browser. High resolution scaling client-side.',
    content: `
<div class="content-card">
  <h2>Rasterizing Vector SVG Graphics to Transparent PNGs.</h2>
  <p>SVG files are vector documents composed of XML math coordinates, which are ideal for scaling but cannot be used in standard image upload fields on social media or mobile apps. Converting SVG to PNG rasterizes the shapes into static transparent pixels.</p>

  <h3>Pick the Resolution Before You Rasterize.</h3>
  <p>This is the one decision that matters in vector-to-raster conversion. An SVG has no inherent pixel size — it scales infinitely — but the moment it becomes a PNG, the resolution is locked. Export at the size you will actually use, or larger: a logo destined for a website header might rasterize at 2× its display size so it stays crisp on high-DPI screens, while an icon for an app store listing should be exported at exactly the required dimensions. Upscaling a too-small PNG later produces blur that the original SVG would never have had; when in doubt, export big and scale down.</p>

  <h3>Where PNG Is Required.</h3>
  <ul>
    <li><strong>Social and marketplace uploads:</strong> profile images, product photos, and post attachments almost never accept SVG.</li>
    <li><strong>Office documents:</strong> Word, PowerPoint, and email signatures embed PNG far more reliably.</li>
    <li><strong>Favicons and app icons:</strong> build pipelines and store listings expect fixed-size raster assets.</li>
    <li><strong>Anywhere SVG is a security concern:</strong> because SVG is executable XML, many platforms block it outright — PNG sidesteps the policy.</li>
  </ul>

  <h3>Rendering Fidelity.</h3>
  <p>The conversion uses your browser's own layout engine to draw the SVG — the same renderer that displays it on screen — so gradients, curves, and text render exactly as you see them, and transparent backgrounds carry into the PNG's alpha channel untouched. Logos and vector files are often unreleased brand assets; they are drawn and exported entirely in local memory, never uploaded. Need a smaller flat photo-style export instead? <a href="/svg-to-jpg/">SVG to JPG</a> trades transparency for size, and a finished PNG can be squeezed further for the web with <a href="/png-to-webp/">PNG to WebP</a>.</p>
</div>
    `,
    faqs: [
      { question: "Will the SVG transparency be preserved in the PNG?", answer: "Yes. PNG supports alpha transparency, meaning transparent SVG background properties are preserved." },
      { question: "Can I specify the output resolution of the PNG?", answer: "Not directly. The size is set automatically: a small SVG is scaled up until its shorter side is 1,024 pixels, a large one is capped at 4,096 pixels on its longer side, and an SVG with no size of its own is drawn at 1,024 × 768. For exact pixel dimensions, resize the PNG afterwards with the Image Resizer." },
      { question: "How does the conversion process SVG paths?", answer: "The browser's layout engine parses the SVG paths locally and draws them onto a standard pixel canvas." }
    ]
  },
  'svg-to-jpg': {
    title: 'Convert SVG to JPG Online - Graphic Asset Rasterizer | ConvertOcean',
    description: 'Convert SVG vector shapes to compressed JPG format client-side. Fast graphic rendering with zero server uploads.',
    content: `
<div class="content-card">
  <h2>Converting Vector SVG Designs to Standard JPG format.</h2>
  <p>SVGs are scale-independent vectors but are not accepted as standard profile pictures or attachments. Converting SVG graphics to JPG rasterizes the vector paths into a flat compressed format for easy sharing.</p>

  <h3>When JPG Is the Right Raster Target for a Vector.</h3>
  <p>Rasterizing an SVG forces one choice: PNG or JPG. JPG wins when the artwork is rich and photographic in character — illustrations with gradients, textures, and full backgrounds — and the destination cares about file size: email attachments, marketplace listings, previews in a gallery. It loses when the graphic is a logo or line-art icon, where lossy compression smudges crisp edges and the mandatory white background fill (JPG has no transparency) breaks placement on colored surfaces; those jobs belong to <a href="/svg-to-png/">SVG to PNG</a>.</p>
  <p>Because the source is a vector, resolution is yours to choose at export time — the paths render sharply at whatever width and height you set <em>before</em> JPEG compression is applied, so export at or above the final display size. Inline styles and fills inside the SVG render exactly as your browser displays them, since the browser's own engine does the drawing, locally. Building web pages instead? <a href="/svg-to-webp/">SVG to WebP</a> produces the smaller modern format.</p>
</div>
    `,
    faqs: [
      { question: "What background color is used to fill transparent SVG layers?", answer: "The converter fills transparent SVG backgrounds with solid white during JPG rasterization." },
      { question: "Does the output JPG suffer from pixelation?", answer: "Small SVGs are drawn at a minimum of 1,024 pixels on the shorter side, so edges and text come out crisp at normal viewing sizes. The size is chosen automatically; there is no width or height control on this page." },
      { question: "Does the local converter support inline CSS styles inside the SVG?", answer: "Styles written inside the SVG, including a <style> block, fills and strokes, are rendered. Anything the SVG loads from elsewhere is not: web fonts, linked images and external stylesheets are blocked when a browser draws an SVG as an image, so text falls back to a system font. Convert text to outlines in your design tool if the typeface must be exact." }
    ]
  },
  'svg-to-webp': {
    title: 'Convert SVG to WebP Online - Next-Gen Image Export | ConvertOcean',
    description: 'Rasterize SVG vector sheets to modern compressed WebP images client-side. Speed up web pages with lightweight assets.',
    content: `
<div class="content-card">
  <h2>Rasterizing SVG Vectors to Modern WebP Format.</h2>
  <p>SVG is great for simple icons, but complex vector graphics with thousands of nodes can cause rendering lag in browsers. Converting complex SVGs to WebP creates a static raster image that loads efficiently while maintaining transparency.</p>

  <h3>The Counterintuitive Case: When Raster Beats Vector.</h3>
  <p>Vector files are usually the efficient choice — but not always. A detailed illustration exported from a design tool can carry tens of thousands of path nodes, making the SVG both heavier than a raster version <em>and</em> more expensive for the browser to render on every paint. For decorative artwork that never needs to rescale — hero illustrations, background art, marketing graphics — a WebP at the right resolution is often smaller, faster, and visually identical. Keep SVG for icons and logos; rasterize the complex art.</p>
  <p>WebP is the natural target because it keeps the SVG's transparency (unlike JPG) while compressing far harder than PNG. Export at the largest size the design will display — ideally 2× for high-DPI screens — since the pixels are fixed from that moment. The browser renders the vector and encodes the WebP locally; unreleased design assets never upload. Need maximum compatibility instead of minimum size? <a href="/svg-to-png/">SVG to PNG</a> is the safer target, and existing PNGs compress the same way via <a href="/png-to-webp/">PNG to WebP</a>.</p>
</div>
    `,
    faqs: [
      { question: "Does WebP support vector scaling?", answer: "No, WebP is a raster format. Once converted, the image consists of fixed pixels and will pixelate if stretched." },
      { question: "Can I adjust the quality settings during rasterization?", answer: "No. The WebP is always encoded at 92% quality, and the canvas size is chosen automatically (at least 1,024 pixels on the shorter side, at most 4,096 on the longer). There are no quality or size controls on this page." },
      { question: "Is the rasterization processed on client hardware?", answer: "Yes. The browser reads the SVG and writes the WebP binary using local codecs." }
    ]
  },
  'word-to-pdf': {
    title: 'Convert Word to PDF Online - Keep Layout Styles | ConvertOcean',
    description: 'Convert DOCX Word documents to print-ready PDF files in your browser. Headings, tables, images and header/footer are kept; files stay on your device.',
    content: `
<div class="content-card">
  <h2>Converting Word Documents to PDF Layouts.</h2>
  <p>Microsoft Word files (.docx) can display differently depending on the operating system, font libraries, and word processor used. Converting Word documents to PDF locks the fonts, paragraphs, and images into standard pages.</p>

  <h3>Why Word Files Shift — and PDFs Do Not.</h3>
  <p>A .docx file does not store a picture of your document; it stores instructions — "this paragraph, in this font, with this spacing" — that every device re-interprets at open time. If the recipient's machine lacks your font, Word substitutes another, and suddenly line breaks move, tables reflow, and your two-page résumé becomes two and a half. A PDF stores the final rendered layout itself, so the document is frozen: what you approved is what every recipient, printer, and phone screen shows.</p>

  <h3>Documents That Should Always Travel as PDF.</h3>
  <ul>
    <li><strong>Résumés and CVs:</strong> applicant-tracking systems and recruiters see your intended layout, not a reflowed approximation.</li>
    <li><strong>Contracts and agreements:</strong> fixed pagination means clause numbers and signature lines stay where both parties saw them.</li>
    <li><strong>Invoices and letters:</strong> a PDF cannot be casually edited in transit the way a Word file can.</li>
    <li><strong>Print-ready material:</strong> flyers and notices print identically from any machine.</li>
  </ul>

  <h3>Conversion Notes.</h3>
  <p>The converter parses modern OpenXML .docx files; if you have a legacy .doc from Word 97–2003, re-save it as .docx first. Microsoft's own fonts cannot be redistributed, so each run is drawn in a substitute matched by category — Roboto for sans-serif faces such as Calibri, Arial or Aptos, Noto Serif for serif faces such as Times New Roman or Georgia, and Noto Mono for monospaced text — and that substitute is embedded in the PDF. Line breaks can therefore differ slightly from Word's. Because the substitute is an approximation rather than a copy of your font, spaced-out letterhead and tight display type are the first places a difference shows; ordinary body copy is usually indistinguishable.</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Part of the document</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What happens in the PDF</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Headings, paragraphs, bold and italic, alignment, text and table colours</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept, including relative font sizes, centred and right-aligned paragraphs, and table cell shading</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Bulleted and numbered lists, tables</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept, with numbered list counters carrying on through the document</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Inline images</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Embedded in the document flow at the display size the document specifies</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">First section's default header and footer</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Repeated on every page; PAGE and NUMPAGES fields are evaluated. Later sections' own headers and first-page or even-page variants are not used</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Page breaks</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">A break at the start of a paragraph begins a new PDF page; a break in the middle of a paragraph is not a page split</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">A later section in landscape or portrait</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Starts a new page in the new orientation, so a landscape appendix stays landscape — but page size, margins and running header still come from the first section</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Hyperlinks</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept as clickable link annotations</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Floating shapes and text boxes</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Not reproduced — check any document that depends on them</td></tr>
      </tbody>
    </table>
  </div>
  <p>Two practical limits come with working in the browser. Files can be up to 15 MB, and an empty .docx is rejected before conversion rather than turning into a blank page. Serif or monospace documents fetch the Noto substitute once from a CDN and the browser caches it; a document set entirely in sans-serif (Calibri, Arial, Aptos) downloads no font at all. If a complex file takes longer than 25 seconds to lay out, the tool exports the on-screen text preview as a fallback PDF rather than hanging.</p>
  <p>Everything else renders locally in your browser sandbox, so unpublished manuscripts and confidential letters never leave your device. Going the other direction? Use <a href="/pdf-to-word/">PDF to Word</a> to make a PDF editable again, extract plain text with <a href="/docx-to-txt/">Word to TXT</a>, or bundle several converted documents into one file with <a href="/merge-pdf/">Merge PDF</a>.</p>
</div>
    `,
    faqs: [
      { question: "Does the converter preserve embedded images?", answer: "Yes, inline pictures are carried into the PDF at the display size the document sets. Inline images, margins, lists, tables and the first section's default header and footer are carried into the PDF. Floating shapes and text boxes are not reproduced, and anchored images lose their floating position, so check a document that depends on them." },
      { question: "Can I convert legacy .doc files?", answer: "This tool is optimized for modern OpenXML DOCX files. For legacy .doc files, save them as .docx in Word before converting." },
      { question: "How does the local converter handle missing fonts?", answer: "Fonts are not taken from your computer. Text is drawn in a substitute that matches its category: Roboto for sans-serif faces such as Calibri or Arial, Noto Serif for serif faces such as Times New Roman, and Noto Mono for monospaced text. The substitute is embedded in the PDF, so it looks the same on every machine, but line breaks can differ slightly from Word’s." }
    ,
      { question: "how to save word doc as pdf", answer: "Two ways. In Word itself, use File then Save As (or Export) and pick PDF from the file-type list. If Word is not installed, or the document is confidential, drop the .docx into the converter above instead — it produces the PDF in your browser, so the file never leaves your device. Either route keeps headings, images, tables and page breaks; ours also embeds the substitute fonts it draws with so the layout holds on any machine." }
    ]
  },
  'pdf-to-word': {
    title: 'Convert PDF to Word Free - Editable DOCX | ConvertOcean',
    description: 'Convert PDF to Word free in your browser. Paragraphs, headings, colours and detected tables rebuild into an editable .docx — nothing is uploaded.',
    content: `
<div class="content-card">
  <h2>Converting PDF Files into Editable Word Documents.</h2>
  <p>PDFs are static files designed to look consistent, which makes them difficult to edit. Converting PDF to Word (.docx) parses absolute coordinates, reconstructs paragraphs, and wraps text flow elements into editable formats.</p>

  <h3>Digital vs. Scanned: Know Your PDF First.</h3>
  <p>The single biggest factor in conversion quality is how the PDF was born. A <strong>digitally created</strong> PDF — exported from Word, Google Docs, or an invoicing app — contains real text objects with exact positions, and converts cleanly into editable paragraphs. A <strong>scanned</strong> PDF is just photographs of pages: there is no text to extract, only pixels. Quick test: try selecting text in your PDF viewer. If you cannot highlight it, run the pages through <a href="/image-to-text/">Image to Text OCR</a> first, then bring the recognized text into Word.</p>

  <h3>How the Reconstruction Works.</h3>
  <p>PDF stores characters at absolute coordinates — it has no concept of a paragraph. The converter reads those positioned glyphs, groups them into lines by their vertical positions, merges lines into paragraphs based on spacing patterns, and detects aligned bounding boxes to rebuild tables as real Word tables rather than strings of spaces. The result is a .docx that flows and re-wraps naturally when you edit it, not a frozen snapshot.</p>

  <h3>What to Expect in the Output.</h3>
  <p>Results are honest rather than magical: text-based PDFs come back as editable text, and anything the PDF drew in a way Word cannot express comes back as a picture or a simpler layout.</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">In the PDF</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">In the Word file</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Body text, bold, italic, underline, colours and font sizes</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Editable text with matching runs, colours and sizes</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Headings</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Editable text at the larger size with extra spacing — styled like a heading, but not tagged with Word's built-in Heading 1/2 styles, so an automatic table of contents will not pick them up</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Alignment and indentation</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Centred paragraphs stay centred and indents are reproduced; right-aligned lines sit at their measured indent rather than being set flush right</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Tables</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Ruled tables with aligned columns rebuild as real Word tables; heavily merged or borderless layouts may need touch-up</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Diagrams, charts, figures</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Captured as inline pictures in reading order and rendered at 2.5× for a crisp result; only drawn regions roughly 40 point wide and 24 point tall or larger qualify, so a tiny inline logo can be missed</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Multi-column pages</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Columnar lines become tab-stop lines; a simple two-column page reads in order, but complex newsletter and academic layouts can reflow</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Page size and margins</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Page size (Letter, A4, …) comes from the first page; side margins are estimated from where the text sits, with half-inch top and bottom margins</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Custom-encoded fonts</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Rare decorative fonts can produce garbled characters; standard PDFs translate cleanly</td></tr>
      </tbody>
    </table>
  </div>
  <p>Two limits worth knowing before you start. Files can be up to 25 MB, and the converter works on one PDF at a time. A PDF with no selectable text and no vector drawings — a phone scan, for example — is stopped before conversion with a link to <a href="/image-to-text/">Image to Text OCR</a>, rather than returning an empty document. An encrypted PDF cannot be read, so remove the password first.</p>
  <p>For a checklist that prevents formatting loss — including the five-minute post-conversion cleanup routine — read our guide on <a href="/guides/pdf-to-word-without-losing-formatting/">converting PDF to Word without losing formatting</a>. If you only need the raw words and not the layout, <a href="/pdf-to-txt/">PDF to TXT</a> is faster, and the finished document can go back to fixed form anytime with <a href="/word-to-pdf/">Word to PDF</a>. As always, parsing happens in your browser — contracts and financial statements are never uploaded.</p>
</div>
    `,
    faqs: [
      { question: "Will my PDF tables be editable in the Word document?", answer: "Ruled tables with aligned columns become real Word tables rather than strings of spaces. Heavily merged or borderless layouts may need touch-up." },
      { question: "Why do some characters display as garbled text in Word?", answer: "This occurs if the PDF uses custom font encodings that do not map to standard unicode tables. Standard PDFs translate cleanly." },
      { question: "Is my legal or financial data safe?", answer: "Absolutely. The parsing and document compilation occur client-side in browser memory with no network uploads." },
      { question: "how to convert pdf to word", answer: "Select your PDF in the converter above and download the .docx it produces. Headings, bold and italic runs, colours, font sizes, indentation and detected tables are rebuilt as editable Word formatting, and diagrams and figures are embedded as inline pictures near their place in the text. The conversion runs entirely in your browser, so the document never leaves your device." },
      { question: "how to turn pdf into word", answer: "Drop the PDF into the tool above and it returns an editable Word (.docx) file. Digitally created, text-based PDFs turn into Word most accurately. A scanned PDF is a picture of text rather than text itself, so run it through our image to text tool at /image-to-text/ first, then convert the result." }
    ]
  },
  'docx-to-txt': {
    title: 'Convert Word to TXT Online - Extract DOCX text | ConvertOcean',
    description: 'Strip XML styling sheets and extract clean plain text from DOCX files client-side. Fast, private manuscripts parser.',
    content: `
<div class="content-card">
  <h2>Extracting Plain Text from Word Documents.</h2>
  <p>DOCX documents contain complex XML files detailing styles, columns, and properties. Converting Word to TXT strips away formatting, fonts, and images, leaving only plain text characters for script processing.</p>

  <h3>Why Strip a Document Down to Bare Text.</h3>
  <p>Formatting is for humans; most machine workflows want it gone. Extracting plain text from a Word file is the standard first step for: feeding a document into a script, search index, or AI tool that expects raw text; comparing two versions with a diff tool, where XML styling noise would swamp the actual wording changes; pasting into systems that mangle rich formatting; and archiving the words themselves in the most future-proof format that exists. Writers use it too — a clean .txt of the manuscript is the honest word count and the safest backup of the words, independent of Word or its styles.</p>

  <h3>What the Plain Text Keeps — and Drops.</h3>
  <p>The converter opens the .docx package directly in your browser, reads <code>word/document.xml</code>, and walks every paragraph in document order. It does not use a cloud service or an HTML round-trip, so the words are extracted as written.</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Content</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What happens</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Paragraphs, headings, list item text</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept, one paragraph per line in reading order</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Tabs and soft line breaks</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept as tab and newline characters</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Text inside tables</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Kept as paragraphs, one line per cell paragraph — row and column structure is lost</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Headers, footers, footnotes, endnotes, comments</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Omitted — stored in separate parts of the .docx and not read</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Images, shapes, charts, colours, fonts, styles</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Discarded — plain text has no formatting</td></tr>
      </tbody>
    </table>
  </div>
  <p>The download is UTF-8 plain text (<code>your-document.txt</code>) named after the source file, and extraction of an ordinary document is typically well under a second on your own device. Check the result's length and keyword profile with the <a href="/word-counter/">Word Counter</a>, combine several extracted files with <a href="/merge-txt/">Merge TXT</a>, re-paginate it for sharing with <a href="/txt-to-pdf/">TXT to PDF</a>, or pull text from PDFs instead via <a href="/pdf-to-txt/">PDF to TXT</a>. Need to combine or divide Word files before extracting? <a href="/merge-word/">Merge Word</a> and <a href="/split-word/">Split Word</a> handle that in the browser; when the finished document should stay formatted, <a href="/word-to-pdf/">Word to PDF</a> makes it shareable, and <a href="/pdf-to-word/">PDF to Word</a> goes the other way.</p>
</div>
    `,
    faqs: [
      { question: "Are footnotes and annotations extracted?", answer: "Only the main body text is extracted: paragraphs, list items and the text inside tables, one paragraph per line. Headers, footers, footnotes, endnotes and comments are stored separately in a .docx and are not included." },
      { question: "Will images in the Word document be saved?", answer: "No, plain text files only support character data. All images and graphics are discarded during extraction." },
      { question: "How fast is the extraction process?", answer: "Usually well under a second for an ordinary document, because the text is read straight from the file’s XML on your own device. Word files can be up to 15 MB." },
      { question: "Does it convert old .doc files?", answer: "No — only the modern .docx format. A legacy .doc is a different binary format; open it in Word or LibreOffice and save it as .docx first, then convert that copy." },
      { question: "Are tables kept as tables in the TXT file?", answer: "No. Plain text has no cells or columns; the text inside each table cell is kept, one paragraph per line in document order, so a table becomes a vertical list of its cell contents." }
    ]
  },
  'pptx-to-pdf': {
    title: 'Convert PowerPoint (PPT) to PDF Online | ConvertOcean',
    description: 'Convert PowerPoint slides to PDF in your browser, one slide per page with the theme and layout kept. Old .ppt files need re-saving as .pptx first.',
    content: `
<div class="content-card">
  <h2>Converting PowerPoint Slides to PDF Documents.</h2>
  <p>PowerPoint presentations (.pptx) require specific presentation software to open. Converting PPTX slide decks to PDF compiles the slides into standard landscape document pages that can be opened on any mobile or desktop screen.</p>

  <h3>Why Decks Get Sent as PDF.</h3>
  <p>Three reasons come up constantly. First, <strong>the recipient problem</strong>: not everyone has PowerPoint, and web viewers mangle fonts and spacing — a PDF renders identically on every phone, tablet, and laptop. Second, <strong>the accidental-edit problem</strong>: a .pptx opens straight into editing mode, where a stray keystroke moves a text box before forwarding; a PDF is read-only by default. Third, <strong>the font problem</strong>: your deck's typography only displays correctly on machines that have your fonts installed, while the PDF bakes the rendered result in. A fourth, quieter reason: a PDF export is a fixed snapshot, which makes it the natural format for approval trails and versioned records of what was actually presented.</p>

  <h3>What Converts and What Goes Still.</h3>
  <p>Each slide becomes one PDF page at its native aspect ratio — a 16:9 widescreen deck produces 16:9 landscape pages, and a 4:3 deck stays 4:3. Each slide is re-rendered for export at 2,600 pixels across (over 220 DPI on an A4-landscape-width page) as a high-quality JPEG, with the slide's own text laid over it in an invisible layer so the PDF stays selectable, searchable and readable by a screen reader. Speaker notes are carried into that invisible layer too — searchable and copyable, but not printed over the slide.</p>
  <p>Anything time-based is frozen: transitions, build animations, and embedded video and audio. If an animation reveals content step-by-step, the PDF shows the slide's final state, and a video slide exports as its poster frame. A few slide objects are not drawn at all, so check any deck that depends on them:</p>
  <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
    <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
      <thead>
        <tr style="background-color: var(--colors-canvas-soft-2);">
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Slide content</th>
          <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">In the PDF</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Slide size and aspect ratio, backgrounds, theme colours and fonts, layouts and masters</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Rendered as you see them; each page matches the deck's proportions</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Text, tables, shapes, connectors and lines</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Drawn on the slide, with text also placed invisibly underneath so it can be selected, searched and read aloud</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Pictures in PNG, JPG/JPEG, GIF, WebP, SVG or BMP</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Drawn at their slide position and rotation</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Speaker notes</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Carried in the invisible text layer as searchable, copyable text — not printed on the slide</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Transitions, build animations, video and audio</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Frozen: the final state is shown, and a video appears as its poster frame</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Charts and SmartArt</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Not drawn — convert them to pictures in PowerPoint before exporting</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">EMF and WMF images</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Skipped — replace them with PNG or JPG first</td></tr>
        <tr><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Fonts not installed on your device</td><td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Drawn with the closest font the browser has, because a font embedded in the .pptx is not loaded</td></tr>
      </tbody>
    </table>
  </div>
  <p>Decks can be up to 25 MB. If an animation reveals content step-by-step, check that overlapping build elements still read clearly in the final state before sending the PDF on.</p>

  <h3>Typical Jobs.</h3>
  <ul>
    <li><strong>Client proposals and pitch decks</strong> sent as uneditable, portable attachments.</li>
    <li><strong>Lecture and training handouts</strong> that print cleanly, one slide per page.</li>
    <li><strong>Conference submissions</strong> where organizers require PDF uploads.</li>
    <li><strong>Archives</strong> of finished presentations viewable years later without PowerPoint.</li>
  </ul>
  <h3>Old .ppt Files from PowerPoint 97–2003.</h3>
  <p>Most people who search "PPT to PDF" have a modern .pptx and can drop it straight in. A true legacy .ppt is different: it is an OLE compound binary, not the ZIP-based package every browser-based converter (this one included) opens, so no tool that runs in a browser can read it directly, whatever its marketing says. Drop one here and you get a clear message instead of a broken file. The fix takes a few seconds: open the deck in PowerPoint or the free LibreOffice Impress, choose File → Save As, pick .pptx, and convert that file here.</p>

  <p>Slides are parsed and compiled entirely in your browser — unreleased strategy decks never leave your machine. Afterward, combine the deck PDF with supporting documents into one package using <a href="/merge-pdf/">Merge PDF</a>.</p>
</div>
    `,
    faqs: [
      { question: "Are my slide dimensions and proportions preserved?", answer: "Yes. Standard slide ratios (16:9 widescreen or 4:3 standard) are converted to matching landscape PDF dimensions." },
      { question: "Will slide transition animations work in the PDF?", answer: "No, PDF is a static document format. Slide transitions and interactive triggers are disabled." },
      { question: "Is my presentation uploaded to a third party?", answer: "No, all slide text, images, and coordinates are compiled locally on your device." },
      { question: "How does the tool handle legacy .ppt files?", answer: "It tells you the truth rather than producing a broken file: .ppt is an OLE compound binary that browsers cannot open, so selecting one shows a message asking you to re-save it as .pptx first. Open it in PowerPoint or the free LibreOffice Impress, use File → Save As and choose .pptx, then select that file here. Conversion still runs entirely on your device." },
      { question: "Are speaker notes included in the PDF?", answer: "Yes, in the PDF's invisible text layer: each slide's notes are added as searchable, copyable text that does not print over the slide. That means notes can be found with Ctrl+F or copied out, while the page still looks like the slide." },
      { question: "Are charts and SmartArt converted?", answer: "No. Charts and SmartArt are not drawn into the PDF, and EMF or WMF pictures are skipped too. In PowerPoint, right-click the chart or graphic and choose Save as Picture, then insert that PNG or JPG on the slide and export again." },
      { question: "how to save ppt as pdf", answer: "In PowerPoint, use File then Save As (or Export) and choose PDF. If PowerPoint is not installed, or the deck is confidential, select the .pptx above instead and the PDF is built in your browser, so the file never leaves your device. Each slide becomes one page, and the slide's text is laid invisibly over the rendered image, so the PDF stays selectable, searchable and readable by a screen reader rather than being a stack of flat pictures." },
      { question: "how to convert ppt to pdf", answer: "Select your .pptx above and download the PDF — one page per slide, in the deck's own proportions. Note this converter needs the modern .pptx format; a legacy .ppt has to be opened in PowerPoint or LibreOffice and re-saved as .pptx first. Speaker notes are carried across into the PDF's invisible text layer, so they stay searchable and copyable without printing over the slide. Embedded video cannot play inside a PDF, so a video slide exports as its poster frame." },
      { question: "how to print ppt to pdf without white border", answer: "The white bands appear when a 16:9 deck is printed onto a fixed A4 page — the slide keeps its shape and the leftover paper shows as margin. This converter sizes each PDF page to the deck's own aspect ratio and draws the slide across the whole of it, corner to corner, so there is no border to remove. If you have already got a bordered PDF from PowerPoint, re-export from the .pptx here rather than trying to crop the result." }
    ]
  },
  'pdf-to-excel': {
    title: 'Convert PDF to Excel Online - Secure Table Extraction | ConvertOcean',
    description: 'Extract PDF data tables directly to Excel XLSX worksheets client-side. Keep commercial data tables secure and offline.',
    content: `
<div class="content-card">
  <h2>Extracting Tables from PDF to Excel Spreadsheets.</h2>
  <p>PDF report documents frequently hide tabular finance data. Converting PDF to Excel (.xlsx) parses the coordinate alignments of columns and text rows, reconstructing them as database-ready spreadsheet cells.</p>

  <h3>How Tables Come Back Out of a PDF.</h3>
  <p>A PDF does not store a "table" — it stores characters positioned at coordinates, and any sense of rows and columns exists only visually. The extractor reverse-engineers that layout: characters sharing a vertical band become a row, consistent horizontal alignment across rows becomes a column, and the reconstructed grid is written into typed spreadsheet cells. Clean, regular tables — bank statements, invoice line items, price lists — reconstruct well. Tables with heavily merged cells, wrapped multi-line entries, or no consistent alignment need more cleanup after import.</p>

  <h3>Scanned Statements Need a Different First Step.</h3>
  <p>Everything above applies to <em>digitally created</em> PDFs. If your statement is a scan — a photographed or photocopied page — there are no characters to read, only pixels. Run the pages through <a href="/image-to-text/">Image to Text OCR</a> first to recover the raw text, then structure it in Excel manually. Quick check: if you can select text in the PDF, this tool can extract it directly.</p>

  <h3>After the Import: a Two-Minute Audit.</h3>
  <ul>
    <li><strong>Verify totals:</strong> re-sum a column and compare against the PDF's printed total — the fastest way to catch a misaligned row.</li>
    <li><strong>Check number formats:</strong> currency symbols and thousands separators sometimes import as text; convert those cells to numeric.</li>
    <li><strong>Scan for merged rows:</strong> long descriptions that wrapped in the PDF may have split across two rows.</li>
  </ul>
  <p>Financial documents are exactly what should never touch a third-party server, and here they do not: extraction runs in your browser's memory. Once the data is clean, <a href="/excel-to-pdf/">Excel to PDF</a> re-freezes the finished sheet for sharing, and <a href="/xlsx-to-csv/">XLSX to CSV</a> passes it onward into databases and scripts. Collecting several statements? <a href="/merge-excel/">Merge Excel</a> joins the extracted workbooks tab by tab; if a single sheet is too large to work with, <a href="/split-excel/">Split Excel</a> divides it, and <a href="/compress-excel/">Compress Excel</a> slims a workbook weighted down by formatting.</p>
</div>
    `,
    faqs: [
      { question: "Will Excel spreadsheet formulas be reconstructed?", answer: "No. The converter parses the static numeric values on the page. Formulate calculations must be entered in Excel manually." },
      { question: "How does the engine identify table borders?", answer: "It does not use the ruled lines. It reads the position of every piece of text on the page, rebuilds the lines, and aligns the words into columns by where they sit. Tables with clear column spacing convert best; a table whose cells wrap onto several lines may need tidying in Excel." },
      { question: "Is my document secure?", answer: "Yes. All extraction algorithms execute locally inside browser memory, keeping your documents confidential." }
    ,
      { question: "how to copy a table from pdf to excel", answer: "Select the PDF above and the converter reads the position of every text fragment on the page, merges the fragments back into real lines, and aligns them into columns — so a table arrives as rows and cells rather than as one pasted blob you have to clean up by hand. Copy-pasting from a PDF reader loses the column structure because a PDF stores placed glyphs, not a grid. Each page is separated by a blank row in the output." },
      { question: "convert bank statement pdf to excel", answer: "Drop the statement in and the transaction rows come out as spreadsheet columns. This is the case where running the conversion in your own browser matters most: the statement is never transmitted anywhere, which is not true of the hosted bank-statement converters that require an account. If your bank sends OFX, QFX or QBO files instead, those convert more accurately still — see /ofx-to-csv/, /qfx-to-csv/ and /qbo-to-csv/." },
      { question: "how to export pdf to excel", answer: "Select the PDF above and download the .xlsx. Numbers are written as real numeric cells rather than text, so SUM and AVERAGE work on the result instead of returning zero. One limit worth knowing up front: a scanned PDF is a picture of a page with no selectable text, so there is nothing to extract — the tool says so rather than handing back an empty sheet, and points you at /image-to-text/ to read it with OCR first." }
    ]
  },
  'merge-excel': {
    title: 'Merge Excel & CSV Online - Secure Sheets Merger | ConvertOcean',
    description: 'Merge multiple Excel workbooks (.xlsx, .xls) and CSV sheets into a single spreadsheet document offline. Tab alignment client-side.',
    content: `
<div class="content-card">
  <h2>Merging Excel and CSV Files into a Single Workbook.</h2>
  <p>Managing multiple weekly or monthly worksheets can be tedious. Merging puts every worksheet from several Excel or CSV files into one organised workbook, each as its own tab — names preserved, nothing overwritten — locally in your browser.</p>

  <h3>What Merge Excel Actually Does.</h3>
  <p>Each source worksheet is copied into the output workbook as a separate tab, named <code>file_sheet</code> so you can see where it came from. Tabs are added in the order of your file list, which you can rearrange before merging. If two tabs would end up with the same name, the tool makes the name unique rather than failing. The result downloads as <code>merged_spreadsheet.xlsx</code> (or whatever name you type in the Output Filename box).</p>
  <p>This is a <em>tab-preserving</em> merge, not a row-appending one: data is never stacked under a single header row, and columns are never matched up between files. That is deliberate — files with different columns stay intact instead of being misaligned, and you can copy or consolidate what you need in Excel afterwards. It also means correctness does not depend on spelling headers identically.</p>
  <p><strong>Formatting is preserved for .xlsx inputs.</strong> When every file is .xlsx, the merger operates on the XLSX packages directly, so fills, fonts, borders, column widths, number formats, merged cells and frozen panes survive. A .xls or .csv input has to be re-read and written via the spreadsheet library, so its values, formulas and structure come through but its visual styling does not. Mixed .xlsx, .xls and .csv inputs merge together fine; each file may be up to 25 MB.</p>
  <p>After consolidating, extract chosen tabs again with <a href="/split-excel/">Split Excel</a>, flatten a sheet for a database import with <a href="/xlsx-to-csv/">XLSX to CSV</a>, or freeze the result for reporting with <a href="/excel-to-pdf/">Excel to PDF</a> — our guide on <a href="/guides/excel-to-pdf/">converting Excel to PDF</a> explains how each tab becomes its own section. Every row stays in browser memory — sales data never uploads.</p>
</div>
    `,
    faqs: [
      { question: "Can I merge CSV files with XLSX files?", answer: "Yes. Each file’s worksheets are added as separate tabs in the output workbook regardless of whether the source is .xlsx, .xls or .csv. Values come through from all three; visual styling is preserved only for .xlsx inputs." },
      { question: "How does the tool handle columns that do not match?", answer: "Columns are never matched up. Each source sheet is copied into the merged workbook as its own tab, named after its source file and sheet, so sheets with different columns stay separate rather than being combined into one table." },
      { question: "Are cell styles and formulas kept?", answer: "For .xlsx files, yes — the workbook package is reassembled directly, so styles, fills, number formats and formulas are preserved. For .xls and .csv files the values and formulas are carried over but styling is not." },
      { question: "What happens if two sheets have the same name?", answer: "The merger appends a number to make the tab name unique, so both sheets survive instead of one overwriting the other." },
      { question: "Is there a row count limit for merging?", answer: "There is no row limit. Each file can be up to 25 MB, and the whole merge happens in your browser’s memory." }
    ]
  },
  'split-excel': {
    title: 'Split Excel & CSV Online - Partition Spreadsheets | ConvertOcean',
    description: 'Split sheets and database CSV lists by rows locally. Keep numbers, lists, and tables private on your machine.',
    content: `
<div class="content-card">
  <h2>Splitting Sheets and CSV rows into Separate Files.</h2>
  <p>Large spreadsheet databases can be slow to compile. Splitting spreadsheets lets you extract individual tabs from a workbook or partition a large sheet into smaller files by row count — one 25 MB upload in, a ZIP of ready-to-send files out.</p>

  <h3>Share the Tab, Not the Workbook.</h3>
  <p>The most important use of a spreadsheet splitter is confidentiality, not convenience. Workbooks accumulate tabs — the client-facing quote next to the internal cost sheet, one region's numbers next to everyone else's — and forwarding the file sends <em>all</em> of it, including whatever hides behind the visible sheet. Extracting just the tab someone needs into its own file is the clean way to share: the vendor gets their price list, the regional manager gets their region, and the rest of the workbook stays home.</p>
  <p>Choose <strong>Extract Worksheets</strong> to tick the sheets you want; each selected worksheet becomes its own file, delivered together in a ZIP. When the input is .xlsx and the output format is XLSX, each file is a copy of the original workbook with the other sheets removed, so fills, fonts, borders, column widths and frozen panes stay exactly as they were. Extracting from .xls or .csv, or choosing CSV output, writes values without that styling.</p>

  <h3>Break a Big Sheet into Chunks.</h3>
  <p>Choose <strong>Split Worksheet Rows</strong> to partition one worksheet into files of a fixed number of rows (1,000 by default, any positive number you set). Tick <em>First row is header</em> — on by default — and the header row is copied into every chunk, so each file can be opened and filtered on its own. For example, a 2,500-row export with 1,000 rows per file produces three files: two of 1,000 data rows and one of 500, each with the header at the top. Output format can be XLSX (the default) or CSV, which is the handy route when a system accepts uploads only as CSV.</p>
  <p>There is no split-by-column-value mode: the two ways to split are by worksheet, or by row count. If you need one file per region, filter or sort by that column in your spreadsheet first, then split the rows. Outputs download together as a single ZIP, named after the source file. Reassemble later with <a href="/merge-excel/">Merge Excel</a>, or hand a split sheet to a pipeline via <a href="/xlsx-to-csv/">XLSX to CSV</a>. Accepted inputs are .xlsx, .xls and .csv up to 25 MB each, and all partitioning runs locally — nothing leaves your machine. New to the formats? Our guide comparing <a href="/guides/xlsx-vs-xls-vs-csv/">XLSX, XLS and CSV</a> covers which keeps styling and which is safest for interchange. If the source workbook is bloated by formatting on empty cells or heavy screenshots, <a href="/compress-excel/">Compress Excel</a> shrinks it before you split.</p>
</div>
    `,
    faqs: [
      { question: "Can I split a sheet by a specific column value?", answer: "No. There are two ways to split: each worksheet into its own file, or one sheet into chunks of a fixed number of rows. Splitting by the values in a column is not available." },
      { question: "Are Excel cell styles preserved in the split files?", answer: "When you split an .xlsx by worksheet with .xlsx output, each file is a copy of the original workbook with the other sheets removed, so fills, fonts, borders, column widths and frozen panes stay as they were. Splitting by row count, splitting a .xls or .csv, or choosing CSV output writes the values without that styling." },
      { question: "Is the header row repeated in every row-chunk file?", answer: "Yes, when First row is header is ticked (the default). The header row is copied to the top of every chunk file and is not counted as one of the data rows, so a 2,500-row sheet split at 1,000 rows per file gives two pieces of 1,000 data rows and one of 500, each with the header." },
      { question: "How do I download the split sheets?", answer: "The splitter packages the files and exports them as a single ZIP archive client-side, named after your source file (for example report_split_sheets.zip)." }
    ]
  },
  'merge-images': {
    title: 'Merge Images Online - Secure Image Joiner | ConvertOcean',
    description: 'Merge multiple images (PNG, JPG, WebP) into a single PDF or stitch them into a single image layout offline.',
    content: `
<div class="content-card">
  <h2>Merging Multiple Images into a Single File.</h2>
  <p>Stitching images, screenshots, or design assets together is useful for comparison reports or scrolling layout previews. Merging images combines files vertically, horizontally, or compiles them as PDF pages.</p>

  <h3>Three Stitching Jobs This Solves.</h3>
  <ul>
    <li><strong>The long screenshot:</strong> a chat thread, web page, or receipt captured in overlapping pieces stitches vertically into one continuous image — far easier to read and share than five fragments arriving out of order.</li>
    <li><strong>The comparison strip:</strong> before/after edits, design variants, or competitor screenshots aligned horizontally in one frame, ready to drop into a review doc or social post without opening an editor.</li>
    <li><strong>The evidence bundle:</strong> multiple photos or screenshots compiled as pages of a single PDF for expense claims, support tickets, and documentation.</li>
  </ul>
  <p>Drag thumbnails to set the order before merging — sequence is everything in a stitched chat or tutorial. Mixed formats (JPG, PNG, WebP, SVG) combine freely; choose PNG output when any source has transparency worth keeping, JPG when the result is photographic and size matters. For document-style output with proper pages, <a href="/image-to-pdf/">Image to PDF</a> is the dedicated tool, and <a href="/split-image/">Split Image</a> reverses the operation. Stitching happens on a local canvas — screenshots of private conversations stay private.</p>
</div>
    `,
    faqs: [
      { question: "What formats can I merge together?", answer: "You can upload and merge JPG, PNG, WebP, and SVG files together." },
      { question: "Will transparency be kept in the combined image?", answer: "Yes. A stitched image is always saved as PNG, so transparent areas stay transparent. In the PDF output, images are placed on white pages." },
      { question: "Can I rearrange the order of the images?", answer: "Yes. Each image in the list has ▲ and ▼ buttons that move it one place up or down; the merged image or PDF follows the order shown. There is no drag-and-drop, so use the arrows." }
    ]
  },
  'split-image': {
    title: 'Split Image Online - Slice Graphics Locally | ConvertOcean',
    description: 'Split images into custom grids, equal rows/columns, or slices client-side in your browser. Package tile cuts into ZIPs.',
    content: `
<div class="content-card">
  <h2>Cutting Images into Grids and Slices.</h2>
  <p>Dividing graphics is standard for social media grids, web design assets, and texture maps. Splitting images slices a single file into custom rows, columns, or equal grid tiles locally.</p>

  <h3>Where Sliced Images Are the Point.</h3>
  <p>The headline use is the Instagram-style grid: one wide artwork cut into a 3×1 carousel or a 3×3 profile mosaic, where each tile posts separately but the profile view reassembles the full picture. The same mechanical slice serves quieter jobs too — cutting a sprite sheet into individual game or UI assets, dividing a large map or poster into printer-sized tiles that reassemble at full scale, and breaking an extremely tall screenshot into readable page-sized segments.</p>
  <p>Set the grid by rows and columns for equal tiles, or enter exact pixel dimensions when the cut lines must land precisely — sprite sheets and print tiles both care about exact boundaries. Every tile downloads together in one ZIP, named in order so reassembly is unambiguous. Choose PNG tiles to preserve sharp edges and transparency, JPG for photographic content headed to size-limited uploads. The inverse operation is <a href="/merge-images/">Merge Images</a>, and finished tiles bound for the web can shrink further via <a href="/png-to-webp/">PNG to WebP</a>. Slicing runs on a local canvas — unpublished artwork never uploads.</p>
</div>
    `,
    faqs: [
      { question: "Can I specify the crop coordinates manually?", answer: "No. You choose a grid of rows and columns, or a number of equal horizontal or vertical slices, and every piece is the same size. Cutting at custom coordinates is not available." },
      { question: "What output formats are supported for the tiles?", answer: "Tiles keep the source format family: a PNG is cut into PNG tiles, and a JPG or WebP is cut into JPG tiles. There is no format choice on this page." },
      { question: "How are the cropped tiles downloaded?", answer: "The crop engine packages all tiles into a single ZIP archive for instant local download." }
    ]
  },
  'merge-txt': {
    title: 'Merge Text & TXT Online - Concatenate Log Files | ConvertOcean',
    description: 'Concatenate multiple text base logs, code sheets, and MD documents client-side. Select separator delimiters.',
    content: `
<div class="content-card">
  <h2>Concatenating Text and Log Files.</h2>
  <p>Developers frequently need to compile text notes, markdown documents, data exports or system logs. Merging text files concatenates the inputs in your chosen order into a single download — one combined.txt to search, share or feed to another tool.</p>

  <h3>One File Beats Twenty, More Often Than You Think.</h3>
  <p>Concatenation is trivial technically, but the situations that need it are constant: combining a night's rotated log files so one search pass covers the whole incident; assembling chapter files written separately into a single manuscript; gathering scattered notes into one searchable document; and — increasingly common — packing a set of files into one text block to paste into an AI assistant as context. In each case, the win is the same: one file to search, share, or feed forward instead of a folder of fragments.</p>

  <h3>Separators, Provenance, and Order.</h3>
  <p>The separator options are what keep the result usable. Choose between <em>Single Newline</em> (ready to paste as numbered lines), <em>Double Newline</em> (keeps prose chapters cleanly divided), <em>No Separator</em>, or <em>Custom Text Separator</em> — a marker of your own such as <code>--- FILE SEPARATOR ---</code> that gives downstream scripts an unambiguous split point. Separately, <em>Prefix file content with filename?</em> can insert each file's name as a header line like <code>=== notes.txt ===</code>, which preserves provenance for merged logs and AI context packs.</p>
  <p>Files are merged in the order shown in the list, and you can move any entry up or down before clicking Merge & Download. Accepted formats are <code>.txt</code>, <code>.md</code>, <code>.log</code>, <code>.csv</code>, <code>.xml</code> and <code>.json</code>, up to 5 MB each. Other source-code extensions are not in the file picker's accept list — rename them to <code>.txt</code> first if you need them in the merge; the contents are copied as plain text either way. Because a custom or filename separator is just text, the merged file can be split back apart later with <a href="/split-txt/">Split TXT</a>, which matches the delimiter literally.</p>
  <p>Check the combined size with the <a href="/word-counter/">Word Counter</a>, or paginate it for sharing via <a href="/txt-to-pdf/">TXT to PDF</a>. Combining documents rather than plain text? See our walkthrough on <a href="/guides/merge-split-word-powerpoint-text/">merging and splitting Word, PowerPoint and text files</a>. Everything runs locally in your browser — nothing is uploaded.</p>
</div>
    `,
    faqs: [
      { question: "Can I separate the merged files with custom headers?", answer: "Yes. Choose Single Newline, Double Newline, No Separator, or Custom Text Separator between files, and optionally prefix each file’s content with its filename as a header like === notes.txt ===." },
      { question: "Does the tool support markdown and code files?", answer: "It accepts .txt, .md, .log, .csv, .xml and .json files, up to 5 MB each. Source code files with other extensions are not accepted by the file picker; rename them to .txt first." },
      { question: "Can I change the order the files are merged in?", answer: "Yes. Each file in the list has ▲ and ▼ buttons to move it up or down; the merged output follows the order shown." },
      { question: "Is my text data safe?", answer: "All files are concatenated client-side in standard browser sandbox memory. No contents are uploaded." }
    ]
  },
  'split-txt': {
    title: 'Split Text & TXT Online - Partition Log Files | ConvertOcean',
    description: 'Split large text or log files by line count, size boundaries, or delimiters locally. Manage massive logs offline.',
    content: `
<div class="content-card">
  <h2>Partitioning Large Text and Log Files.</h2>
  <p>Massive log files can lock up standard editors. Splitting text files partitions large documents into smaller segments based on line count, maximum file size, or custom search delimiters.</p>

  <h3>Three Ways to Cut, and When Each Is Right.</h3>
  <ul>
    <li><strong>By line count</strong> — the workhorse for logs and data exports: 100,000-line chunks open instantly in editors that choke on the original, and process in bounded batches.</li>
    <li><strong>By file size</strong> — for hard limits: upload forms, email attachments, and tools that reject files over a threshold get segments guaranteed to fit.</li>
    <li><strong>By text delimiter</strong> — the smart cut: split a server log at a repeated marker to get one file per section or day, or a combined export at every record separator, so segments follow the <em>meaning</em> of the content rather than arbitrary counts. The delimiter is matched as literal text, not as a regular expression, so enter the exact string that appears in the file (for example <code>=== DAY:</code>).</li>
  </ul>
  <p>Segments preserve UTF-8 encoding and download together as an ordered ZIP, so nothing is lost or shuffled. The delimiter mode pairs with the custom separator or filename-header option in <a href="/merge-txt/">Merge TXT</a> rather than being an exact inverse of it — choose a distinctive marker before merging if you plan to split the combined file again. Gigabyte-scale processing runs at local disk speed in your browser — production logs, which are full of IPs, tokens, and user data, never leave the machine they are on.</p>
</div>
    `,
    faqs: [
      { question: "Can I split a log file by a specific date or string pattern?", answer: "Yes, by a text marker. Choose “By Text Delimiter” and enter the exact text to split on, such as a date prefix or a separator line. It is matched literally, not as a regular expression." },
      { question: "Are character encodings preserved?", answer: "Yes. The local parser reads and writes files in standard UTF-8 encoding." },
      { question: "How do I download the partition outputs?", answer: "The segments are compressed into a single ZIP file and downloaded locally." }
    ]
  },
  'merge-word': {
    title: 'Merge Word Documents Online - Join DOCX files | ConvertOcean',
    description: 'Merge multiple Word documents (.docx) into a single document client-side. Keep paragraphs, headers, and images intact.',
    content: `
<div class="content-card">
  <h2>Stitching Multiple DOCX Files into a single Word Document.</h2>
  <p>Combining drafts, reports, or corporate documentation is simple. Merging Word files stitches multiple DOCX files sequentially into a single file while maintaining standard layouts and styles.</p>

  <h3>Assembling Multi-Author Documents.</h3>
  <p>The classic scenario is contribution assembly: chapters from co-authors, sections written by different departments, weekly reports that must become a quarterly one. Manual copy-paste between Word documents is where formatting goes to die — styles collide, numbering restarts, images jump. Merging the files programmatically appends each document with its own formatting carried in section-wise, including tables, images, headers, and margins, in exactly the order you arrange the files.</p>
  <p>One honest tip improves results more than anything else: documents born from the <em>same template</em> merge almost seamlessly, while documents with clashing style definitions (two different "Heading 1" fonts, for example) keep their own look per section — consistent, but visibly stitched. If a unified look matters, align the source template first, or do a five-minute style pass in Word afterward. The finished document is ready for <a href="/word-to-pdf/">Word to PDF</a> when it ships, and <a href="/split-word/">Split Word</a> reverses the operation by heading or section. DOCX parsing runs fully in your browser — internal drafts never upload.</p>
</div>
    `,
    faqs: [
      { question: "Will my paragraph formatting and fonts be preserved?", answer: "Formatting written directly on the text comes through, but style definitions are not merged: the combined document uses the first document’s styles, so a heading or body style from a later document takes on the first document’s appearance for that style name." },
      { question: "Can I merge document pages with different margins?", answer: "No. The combined document takes its page size, margins and orientation from the first document, so a later document with different margins or a landscape layout is reflowed onto the first document’s pages." },
      { question: "Does it support tables and images?", answer: "Yes. Embedded tables and images are compiled into the output document." }
    ]
  },
  'split-word': {
    title: 'Split Word Documents Online - Partition chapters | ConvertOcean',
    description: 'Split Word documents (.docx) by heading structures or paragraph counts client-side. Safe offline document partitioning.',
    content: `
<div class="content-card">
  <h2>Splitting Word Documents by Headings.</h2>
  <p>Editing large manuscripts can be difficult. Splitting Word files partitions a large DOCX document into separate chapters based on Heading 1 boundaries or paragraph count.</p>

  <h3>Heading-Based Splitting Rewards Good Structure.</h3>
  <p>The elegant part of splitting by headings is that a well-structured document already knows where its chapters begin. Choose the heading tier — every Heading 1 for chapters, Heading 2 for finer sections — and the splitter cuts at each occurrence, naming the output files so the sequence stays obvious. A 300-page manual becomes one file per chapter in a single operation; a combined year of reports becomes twelve monthly documents again.</p>
  <p>The everyday motives are review and reuse: send an editor only the chapter under revision instead of the whole manuscript, extract the one policy section a client actually needs, or break a monolith into pieces that multiple people can edit in parallel without version-collision misery. Headers and footers replicate into each segment, and everything downloads as an ordered ZIP. Reassemble edited pieces with <a href="/merge-word/">Merge Word</a>, publish a finished section via <a href="/word-to-pdf/">Word to PDF</a>, or reduce one to raw text with <a href="/docx-to-txt/">Word to TXT</a>. Manuscripts are split entirely in local browser memory.</p>
</div>
    `,
    faqs: [
      { question: "Can I split a document at custom headings?", answer: "It splits at Heading 1 only, or after a set number of paragraphs. Headings are recognised by Word’s built-in Heading 1 style, so a heading formatted by hand with a large bold font is not a split point." },
      { question: "Are headers and footers preserved in the split files?", answer: "Standard headers and footers are replicated across the split document segments." },
      { question: "How are the split documents downloaded?", answer: "The segmented DOCX files are packaged into a single ZIP archive for instant download." }
    ]
  },
  'merge-pptx': {
    title: 'Merge PowerPoint Presentations Online - Join Slides | ConvertOcean',
    description: 'Merge multiple slide decks (.pptx) client-side in your browser. Combine presentations offline with no slide templates skewed.',
    content: `
<div class="content-card">
  <h2>Combining PowerPoint slide decks client-side.</h2>
  <p>Combining presentations from different department teams is a regular project chore. Merging PowerPoint files joins slides from multiple PPTX presentations into a single slide deck locally.</p>

  <h3>Building the Combined Deck Without the Reformat Marathon.</h3>
  <p>Every all-hands, pitch day, and quarterly review produces the same task: five presenters, five files, one deck needed by tomorrow. Copying slides between open presentations tempts PowerPoint to "helpfully" restyle everything it pastes. Merging the files directly instead appends each deck's slides with their own layouts and master references intact, in the file order you set — sales keeps its template, product keeps its own, and nothing silently reformats.</p>
  <p>Two checks before merging save the most cleanup afterward. First, aspect ratio: combine 16:9 decks with 16:9 — mixing in a 4:3 file produces distorted or letterboxed slides. Second, slide count sanity: a merged monster deck is harder to present than to build, so consider merging only each team's key slides. The combined file remains fully editable for the final polish pass. Extract sections back out later with <a href="/split-pptx/">Split PPTX</a>, or freeze the finished deck for distribution via <a href="/pptx-to-pdf/">PPTX to PDF</a>. Unreleased strategy decks are merged entirely in your browser's memory.</p>
</div>
    `,
    faqs: [
      { question: "Will slide layouts and background designs be preserved?", answer: "Each slide’s layout is copied with it, but every layout is attached to the first presentation’s slide master. Slides from a later deck with a different theme can therefore take on the first deck’s master background, colours or fonts, so check them after merging." },
      { question: "Can I merge slides of different ratios?", answer: "We recommend merging presentations of the same aspect ratio (e.g. both 16:9) to prevent slide distortion." },
      { question: "Is my presentation uploaded?", answer: "No. PPTX zip files are parsed and compiled client-side in browser memory." }
    ]
  },
  'split-pptx': {
    title: 'Split PowerPoint Presentations Online - Slide Cutter | ConvertOcean',
    description: 'Split PowerPoint slides and extract selected ranges client-side in your browser. Package extracted slides into files locally.',
    content: `
<div class="content-card">
  <h2>Splitting PowerPoint slide ranges.</h2>
  <p>Large slide decks are difficult to email. Splitting PowerPoint presentations extracts specific slide numbers or saves every slide as an independent presentation file.</p>

  <h3>The Master-Deck Workflow.</h3>
  <p>Most teams maintain one big master deck — every product slide, case study, and pricing table in a single 80-slide file — and then need tailored subsets: the six slides for Tuesday's client, the intro section for onboarding, the three case studies relevant to one industry. Extracting ranges ("1-5, 12, 30-34") builds those tailored decks in seconds while the master stays untouched, which beats the usual save-as-and-delete-seventy-slides routine and its inevitable accidentally-kept internal slide.</p>
  <p>Extraction copies slides with their layouts, media, and speaker notes intact at original quality — nothing is re-rendered. The every-slide-separately mode has its own uses: turning a deck into individual review units, or building a library where each slide can be re-imported independently. Outputs arrive as an ordered ZIP. Recombine selections into new decks with <a href="/merge-pptx/">Merge PPTX</a>, or send a finished subset as an uneditable attachment via <a href="/pptx-to-pdf/">PPTX to PDF</a>. Client lists and pricing slides never leave your browser's memory.</p>
</div>
    `,
    faqs: [
      { question: "How do I specify which slides to extract?", answer: "You can input slide ranges (e.g. '1-5') or list specific slide numbers in the split console." },
      { question: "Are slide notes preserved in the split presentation files?", answer: "Yes. Speaker notes associated with the slides remain inside the split presentation." },
      { question: "Does the splitting process degrade image resolutions?", answer: "No, slide properties and media are copied directly, maintaining their original dimensions." }
    ]
  },
  'ofx-to-csv': {
    title: 'Convert OFX to CSV & Excel Online - Free | ConvertOcean',
    description: 'Convert OFX bank statements to CSV or Excel right in your browser. Reads both OFX versions, keeps every account, and never uploads your financial data.',
    content: `
<div class="content-card">
  <h2>Turning an OFX Bank Statement Into a Spreadsheet.</h2>
  <p>OFX — Open Financial Exchange — is the format banks have used to hand transaction data to accounting software since 1997. It is the file behind the download button labelled "Web Connect", "for Microsoft Money", or simply "for accounting software", and it holds far more structure than the PDF sitting next to it: every transaction as a discrete record with a type, a posted date, an amount, a payee and a unique identifier the bank assigns so the same transaction is never imported twice. The trouble is that almost nothing except accounting software will open one. Converting to CSV or Excel turns that structure into rows you can actually sort, filter and total.</p>

  <h3>Why So Many OFX Converters Choke on Real Files.</h3>
  <p>There are two OFX dialects, and the older one is not XML. OFX 1.x is SGML, where a tag is allowed to omit its closing counterpart entirely — a line reads <code>&lt;TRNAMT&gt;-42.50</code> and simply stops. Feed that to a strict XML parser and it rejects the whole document. Most banks still issue this dialect today. On top of that, real payee names contain raw ampersands: "AT&amp;T", "H&amp;M", "BARNES &amp; NOBLE" go into the file unescaped, which is invalid XML even in version 2.x. This converter reads the markup with a tolerant scanner built for exactly those conditions, so both dialects and both quirks come through intact rather than producing a parse error on a file that opened fine in your bank's own software.</p>

  <h3>What Lands in Your Spreadsheet.</h3>
  <p>Full detail gives you date, transaction type, description, memo, amount, cheque number, currency and the bank's transaction ID. Two compact layouts are available for import wizards: Date, Description and Amount, or a version splitting money out and money in into separate Debit and Credit columns. Dates can be written ISO, US or UK style, and the Excel export writes genuine date and number cells rather than text, so sorting and totals work the moment the file opens. If your statement covers several accounts, all of them are converted and an Account column identifies each row — a converter that quietly keeps only the first account loses data without telling you.</p>

  <h3>One Deliberate Choice About Dates.</h3>
  <p>OFX timestamps often carry a timezone, like <code>20260101120000[-5:EST]</code>. Converting those into whatever zone the reader happens to sit in is how a January 1 transaction shows up as December 31 and quietly crosses a tax year. This tool reports the date the file states, with no shifting at all.</p>
  <p>Everything runs in your browser, which matters more here than for an ordinary file conversion: an OFX file typically contains your account number, your routing number and your complete transaction history. Once the spreadsheet exists you can move it onward with <a href="/csv-to-xlsx/">CSV to XLSX</a> or flatten a workbook back down with <a href="/xlsx-to-csv/">XLSX to CSV</a>, and the <a href="/guides/xlsx-vs-xls-vs-csv/">XLSX vs XLS vs CSV guide</a> explains which of those formats to keep for the long term. Statements from Quicken and QuickBooks use the same underlying format under different extensions — see <a href="/qfx-to-csv/">QFX to CSV</a> and <a href="/qbo-to-csv/">QBO to CSV</a>.</p>
</div>
    `,
    faqs: []
  },
  'qfx-to-csv': {
    title: 'QFX to CSV - Convert Quicken Files Free | ConvertOcean',
    description: 'Convert Quicken QFX files to CSV or Excel without Quicken and without uploading. Reads Web Connect bank statements straight in your browser, completely free.',
    content: `
<div class="content-card">
  <h2>Reading a Quicken QFX File Without Quicken.</h2>
  <p>A QFX file is a bank statement you own but frequently cannot open. It is Quicken's Web Connect format, and the reason other software turns it away has nothing to do with the data inside: QFX is Intuit's licensed variant of the open OFX standard, carrying extra identifiers that mark the file as intended for Quicken. Banks pay to issue it. Applications that are not Quicken tend to refuse it on sight. Meanwhile the transactions themselves sit there in a plain text structure, perfectly readable, waiting for something willing to read them.</p>

  <h3>QFX and OFX Are the Same File Wearing Different Badges.</h3>
  <p>Strip away the Intuit header block and a QFX file is an OFX file — same tags, same transaction records, same everything that matters. The distinction is commercial rather than technical, which is why converting works so cleanly: there is no lossy translation step, no guessing at what a field meant. The tool reads the transaction list directly and writes it out as rows. What you get is what the bank sent.</p>

  <h3>When This Is the Tool You Need.</h3>
  <ul>
    <li><strong>A lapsed Quicken subscription.</strong> The QFX your bank generates does not need Quicken to unlock it. Convert it and the transactions are yours in a spreadsheet, independent of any renewal.</li>
    <li><strong>Software that is not Quicken.</strong> Spreadsheet-based bookkeeping, a different accounting package, or your own analysis — all of them read CSV.</li>
    <li><strong>Building a record that outlives the software.</strong> A CSV or XLSX file will still open in thirty years. A proprietary format tied to a subscription is a weaker bet.</li>
    <li><strong>Checking the numbers.</strong> Sorting by amount or filtering by payee in a spreadsheet is simply faster than clicking through a register.</li>
  </ul>

  <h3>Brokerage Files, Honestly Handled.</h3>
  <p>If your QFX comes from a broker rather than a bank, part of it will not convert — and the tool says so rather than pretending otherwise. Cash activity such as dividends swept to cash, transfers and fees converts normally, because those are ordinary transactions. Securities trades are a different shape: a trade records units, a unit price and a security identifier, none of which fits a bank-statement row without inventing meaning. Those rows are counted and reported on screen, so you know exactly what was left out instead of discovering a short file later.</p>
  <p>The conversion happens entirely inside your browser — relevant when the file lists your account number alongside every transaction on the statement. Once exported, <a href="/csv-to-xlsx/">CSV to XLSX</a> converts the result into a formatted workbook, and figures pulled from a statement feed naturally into the <a href="/profit-margin-calculator/">profit margin calculator</a> or the <a href="/break-even-calculator/">break-even calculator</a>. The same conversion exists for the other two extensions in this family: <a href="/ofx-to-csv/">OFX to CSV</a> and <a href="/qbo-to-csv/">QBO to CSV</a>.</p>
</div>
    `,
    faqs: []
  },
  'qbo-to-csv': {
    title: 'QBO to CSV - Convert QuickBooks Files Free | ConvertOcean',
    description: 'Convert QuickBooks QBO Web Connect files to CSV or Excel in your browser. Review and fix transactions before they reach your books — nothing is uploaded.',
    content: `
<div class="content-card">
  <h2>Converting a QuickBooks Web Connect File to a Spreadsheet.</h2>
  <p>A .qbo file is QuickBooks Web Connect: the format a bank produces when you choose to download transactions for QuickBooks specifically. Internally it is the long-established OFX structure with Intuit's identifiers attached. Two situations send people looking for a converter, and they are opposites. In the first, QuickBooks refuses the file. In the second, it accepts it a little too readily — straight into the books, unreviewed, where a mislabelled or duplicated batch is considerably harder to remove than it would have been to check beforehand.</p>

  <h3>Review Before Import, Not After.</h3>
  <p>Converting the statement to a spreadsheet first puts a checkpoint where bookkeeping practice says one belongs. You see the statement period and the transaction count before anything is committed, so a file covering the wrong month is obvious immediately. You can total the debits and credits against the closing balance the bank stated. Descriptions can be cleaned up or categorised in bulk while they are still rows in a sheet rather than entries in a ledger. It is the difference between reading a batch and undoing one.</p>

  <h3>When QuickBooks Rejects the File.</h3>
  <p>Import failures on a valid QBO file are usually about the file's bank identifier rather than its contents — the transactions are intact even when the import is refused. Converting to CSV routes around the problem: the manual CSV upload path accepts the data that the Web Connect path would not. Choose the 3-column layout for Date, Description and Amount with money out as negative numbers, or the 4-column layout to split those into separate Debit and Credit columns. Import wizards ask you to map columns onto their own fields, so check that mapping step and pick whichever layout matches your setup.</p>

  <h3>Client Data That Stays on Your Machine.</h3>
  <p>For anyone keeping other people's books this is the part that decides it. Uploading a client's complete transaction history — account number included — to an unknown web service is a disclosure you would have to be able to justify. Here there is nothing to justify, because the parsing runs in your browser and the file never leaves your device. That property holds whether you are converting one month or a year of statements, and it does not depend on trusting a privacy policy.</p>
  <p>Exported figures fit naturally alongside the rest of the bookkeeping set: raise a document against them with the <a href="/invoice-generator/">invoice generator</a>, check margins in the <a href="/profit-margin-calculator/">profit margin calculator</a>, or work out tax positions with the <a href="/sales-tax-calculator/">sales tax calculator</a>. Files carrying the other two extensions in this family convert the same way — <a href="/ofx-to-csv/">OFX to CSV</a> and <a href="/qfx-to-csv/">QFX to CSV</a> — and <a href="/csv-to-xlsx/">CSV to XLSX</a> turns any of the exports into a formatted workbook.</p>
</div>
    `,
    faqs: []
  },
  'exif-viewer': {
    title: "EXIF Viewer - See Your Photo's Hidden Data | ConvertOcean",
    description: 'See the hidden data inside your photos — GPS location, camera, serial number, date taken. Read entirely in your browser; the photo is never uploaded.',
    content: `
<div class="content-card">
  <h2>What Your Photos Record That You Cannot See.</h2>
  <p>Every photo a camera or phone takes carries a second payload alongside the picture: a block of structured data called EXIF, written by the device at the moment of capture. It notes the make and model, the lens, the shutter speed and aperture, the date and time to the second, and — whenever location services were switched on — the latitude and longitude where you were standing. None of this appears when you open the image. It travels with the file regardless.</p>

  <h3>The Coordinates Are the Part People Do Not Expect.</h3>
  <p>Camera settings are harmless. Location is not. GPS tags are stored as degrees, minutes and seconds, which resolve to a spot far more precise than a neighbourhood — typically the room, not the postcode. A photo of an item for sale, taken at home and sent to a buyer, carries the address it was taken at. So does a picture sent to someone you have only met online. This is not a hypothetical: it is the ordinary behaviour of a phone with location on, and the file gives no indication it is happening.</p>

  <h3>Reading It Without Handing the Photo Over.</h3>
  <p>There is an obvious problem with an online metadata viewer that uploads your photo: to find out whether a picture reveals your address, you have given the picture — and its address — to a stranger's server. This one parses the file's bytes inside your browser, so nothing is transmitted. The same reasoning drives a smaller decision: when coordinates are found, <strong>no map is loaded on the page</strong>, because fetching map tiles would send those coordinates to a tile server. The numbers are shown as text, and a link lets you open them elsewhere if you actively want to.</p>

  <h3>What You Will See.</h3>
  <ul>
    <li><strong>Location:</strong> latitude and longitude converted to decimal, plus altitude and GPS timestamps where present.</li>
    <li><strong>Device:</strong> camera make and model, lens, software version, and in many files a body or lens serial number that ties every photo from that camera together.</li>
    <li><strong>Time:</strong> when the shot was taken, digitised and last modified.</li>
    <li><strong>Attribution:</strong> artist, copyright and the Windows title, author and comment fields, which quietly pick up your account name.</li>
    <li><strong>Capture settings:</strong> exposure, aperture, ISO and focal length — genuinely useful, and the part that says nothing about you.</li>
  </ul>
  <p>Tags that identify a person, a device or a place are marked, so the list separates what is merely technical from what is worth acting on. If a photo comes back empty, that is a real answer too: the major social platforms strip metadata when you upload, so a picture saved back from one is usually clean already.</p>
  <p>Once you can see what is there, <a href="/exif-remover/">EXIF Remover</a> takes it out without re-compressing the image, and the <a href="/guides/what-your-photos-reveal/">guide to what photos reveal</a> explains field by field what each tag gives away and where metadata survives sharing. iPhone photos need converting first with <a href="/heic-to-jpg/">HEIC to JPG</a>, since Apple's format stores metadata in a different container. If the picture is also headed for a form with size limits, the <a href="/image-resizer/">Image Resizer</a> handles dimensions and file size, and the <a href="/privacy-first/">privacy-first approach</a> explains why all of these run on your device rather than ours.</p>
</div>
    `,
    faqs: []
  },
  'exif-remover': {
    title: 'Remove EXIF Data from Photos Online Free | ConvertOcean',
    description: 'Strip GPS location and camera metadata from photos without re-compressing them. Runs in your browser — the image data is left byte-for-byte identical.',
    content: `
<div class="content-card">
  <h2>Removing Photo Metadata Without Damaging the Photo.</h2>
  <p>Stripping EXIF sounds like it should be free of consequences, and done properly it is. Done the usual way it is not. The common approach in a browser is to draw the photo onto a canvas and export it again — which does remove the metadata, by discarding the original compressed data and generating a completely new JPEG. The metadata goes, and so does a generation of image quality, every single time. For a job that requires no decoding whatsoever, that is a poor trade.</p>

  <h3>Why This One Does Not Lose Quality.</h3>
  <p>Metadata does not live inside the compressed image data; it sits beside it, in separate container structures — APP segments in a JPEG, ancillary chunks in a PNG, RIFF chunks in a WebP. Removing them is a copying operation, not an image operation. In a JPEG every metadata segment appears before the first Start-of-Scan marker, so everything from that marker to the end of the file is copied across untouched. The result is not "visually identical" or "almost lossless" — the compressed image data in the output is byte for byte the same as the input's. Nothing was decoded, so nothing could degrade.</p>

  <h3>The Rotation Trap.</h3>
  <p>One EXIF field deserves to survive. Orientation is the flag that tells a viewer a photo was shot sideways and should be turned before display. Strip it along with everything else and portrait photos suddenly appear on their side — a familiar and baffling result of naive metadata removal. Orientation says nothing about you, your camera or where you were, so by default a minimal block containing only that flag is written back and everything else is deleted. If you would rather have nothing at all, that is one checkbox away, with the consequence stated rather than discovered later. The colour profile is treated the same way: ICC data describes colour, not you, and dropping it can visibly shift the colours of a wide-gamut photo.</p>

  <h3>When Metadata Actually Leaks.</h3>
  <p>It is worth being accurate about the risk instead of overselling it. Any service that re-compresses your photo for display discards the metadata as a side effect of re-encoding, which is why a normal feed post on a major platform is usually not where the exposure lies. It lies in every route where the file travels as a file, untouched:</p>
  <ul>
    <li><strong>Marketplace and classified listings</strong> where the photo was taken at home.</li>
    <li><strong>Email attachments and cloud-drive links,</strong> which preserve the original bytes exactly.</li>
    <li><strong>Messaging apps sending "as a document"</strong> or "original quality", which deliberately skip the re-compression that would have stripped it.</li>
    <li><strong>Forums, dating profiles and job applications</strong> that accept a direct file upload.</li>
    <li><strong>Photos you publish yourself</strong> on a site you run, where nothing sits in between to clean them.</li>
  </ul>
  <p>Sharing modes differ between apps and change between versions, so treat any list of "safe" platforms as a starting point rather than a guarantee — check a photo instead of trusting a rule of thumb. The <a href="/exif-viewer/">EXIF Viewer</a> shows what is actually there before you decide, and an image that has already been through a platform is often clean, which the tool will say rather than inventing work. The <a href="/guides/what-your-photos-reveal/">photo metadata guide</a> covers what each field gives away. iPhone HEIC files need <a href="/heic-to-jpg/">HEIC to JPG</a> first. For photos that also need to meet dimension or file-size rules, the <a href="/image-resizer/">Image Resizer</a> covers that step, and <a href="/png-to-jpg/">PNG to JPG</a> handles format changes. Everything here runs on your own machine, which is the only arrangement that makes sense for a tool whose entire job is to stop a file telling strangers where you live.</p>
</div>
    `,
    faqs: []
  }
};

// Named content exports for tools added after the seoContentMap pattern (S8+):
// referenced directly from tools.ts entries rather than via the override map.

export const imageResizerContent = `
<div class="content-card">
  <h2>Resize Images to Exact Pixels or an Exact File Size.</h2>
  <p>Image resizing is really two different jobs. Sometimes you need exact <strong>pixel dimensions</strong> — a 200×230 photo for an application form, a 1280×720 thumbnail. Just as often you need an exact <strong>file size</strong> — "photo must be under 20 KB" — and no photo editor tells you what quality setting produces 19.8 KB. This resizer does both: set dimensions with an aspect-ratio lock, or set a target size in KB and let the tool find the combination that hits it.</p>
  <p>Everything runs in your browser — the photo, the resized result, and every step in between stay on your device.</p>

  <h3>Why Upload Forms Reject Your Photos.</h3>
  <p>Exam portals, job applications, visa systems, and government forms enforce strict upload rules from both directions: exact or maximum dimensions (commonly 200×230 px for photographs, 140×60 px for signatures) <em>and</em> a file-size cap (10, 20, or 50 KB are typical). A phone camera photo is 3–8 <em>megabytes</em> — often two hundred times over the limit — so the form rejects it instantly. The fix is always the same two steps this tool performs: scale the pixels down, then compress the encoding until the byte count fits.</p>

  <h3>How the "Compress to File Size" Mode Works.</h3>
  <p>Enter a target like 20 KB and the tool searches for the highest JPEG quality that still fits under it, re-encoding several times and measuring each attempt. If even the lowest quality overshoots — common when a huge photo targets a tiny size — it steps the dimensions down and searches again. You see the final dimensions and exact size <em>before</em> downloading, so there is no upload-reject-retry loop with the form. If a target is physically unreachable, the tool says so instead of silently failing.</p>

  <h3>Getting the Best Results.</h3>
  <ul>
    <li><strong>Start from the original photo,</strong> not a screenshot of it — every generation loses quality.</li>
    <li><strong>Use JPG output for photographs and forms</strong> — it compresses far smaller than PNG. Keep PNG only for graphics that need transparency or razor-sharp line art.</li>
    <li><strong>Crop before resizing</strong> when a form wants a specific ratio like 200×230 — resizing a 4:3 photo to a portrait box will squash it, so crop to the shape first.</li>
    <li><strong>Transparent sources going to JPG</strong> are flattened onto white automatically, which is what forms expect.</li>
  </ul>
  <p>Once resized, forms sometimes also dictate the extension spelling — <a href="/jpeg-to-jpg/">JPEG to JPG</a> switches between the two spellings in one click. Batch several resized images into one document with <a href="/image-to-pdf/">Image to PDF</a>, convert graphics with <a href="/png-to-jpg/">PNG to JPG</a>, or read the full format trade-offs in the <a href="/guides/png-vs-jpg/">PNG vs JPG guide</a>.</p>
</div>
`;

export const jpegToJpgContent = `
<div class="content-card">
  <h2>JPEG and JPG Are One Format with Two Spellings.</h2>
  <p>The .jpeg and .jpg extensions point to the identical image format, the JPEG standard. There is no quality difference and no size difference between them. The split is a fossil from early computing: MS-DOS and Windows 3.x allowed only <strong>three-character</strong> file extensions, so ".jpeg" was cut to ".jpg" on PCs, while Mac and Unix systems kept the full spelling. The limit disappeared decades ago, but both spellings survived, and .jpg is now the more common one.</p>

  <h3>Which Way This Page Converts.</h3>
  <p>It works in both directions, decided by the file you choose. Choose a <code>.jpeg</code> and you get a <code>.jpg</code> back; choose a <code>.jpg</code> and you get a <code>.jpeg</code>. The download button shows which one you are about to save before you click it.</p>

  <h3>When the Spelling Actually Matters.</h3>
  <ul>
    <li><strong>Upload forms with a strict whitelist.</strong> If a developer configured "accept .jpg only" (or ".jpeg only"), a perfectly valid photo is rejected for its name alone. Application portals, CMS platforms and older enterprise software are the usual offenders.</li>
    <li><strong>Older Windows software and scripts</strong> written around three-letter extensions.</li>
    <li><strong>Mixed folders in a build pipeline.</strong> A pattern such as <code>*.jpg</code> silently skips every <code>.jpeg</code>, so normalising to one spelling prevents gaps nobody notices.</li>
  </ul>

  <h3>What Happens to Your Image.</h3>
  <p>Honestly, renaming the file is enough for most forms. This tool goes one step further: it decodes the image and re-encodes it as a fresh JPEG at 92% quality, which is visually indistinguishable for photographs. That helps in two cases. Some validators inspect the file's contents as well as its name. And re-encoding through the browser canvas removes camera EXIF data such as GPS location and device model, which is usually what you want before a public upload. If you need the metadata kept, rename the file instead.</p>

  <h3>Before You Upload.</h3>
  <p>The same picky forms usually enforce a size limit too. If the portal wants the photo under a set number of KB or at exact pixel dimensions, run it through the <a href="/image-resizer/">Image Resizer</a> next. Converting from a different format entirely? <a href="/png-to-jpg/">PNG to JPG</a> handles screenshots and graphics, and <a href="/webp-to-jpg/">WebP to JPG</a> fixes the modern format some software refuses. Everything runs in your browser, so the photo never leaves your device.</p>
</div>
`;

/**
 * /compress-excel/ article copy.
 *
 * The other three compressor pages all explain the same mechanism in a
 * different container: images stored bigger than they are shown. This one has
 * to explain a different cause entirely, and it has to disclose a trade the
 * others do not make — so the honesty is the differentiator rather than a
 * disclaimer bolted on the end.
 */
export const compressExcelContent = `
<div class="content-card">
  <h2>Why a Spreadsheet With 200 Rows Can Be 15 Megabytes.</h2>
  <p>Nearly every guide to reducing Excel file size starts with images. For spreadsheets that is usually the wrong answer, because most bloated workbooks contain no pictures at all. The real cause is formatting applied to cells that hold nothing.</p>
  <p>It happens the same way every time. You click the header of column A and drag across to Z to apply a border, a fill or a number format. Excel does not record "columns A to Z are bordered" — it records a cell for every position in that selection, down the entire sheet, and it keeps them. Each one is a few dozen bytes of XML that describes emptiness. Do it on a handful of columns and the file grows by megabytes while the data stays the same size. The same habit is why the scroll bar goes thin, why Ctrl+End jumps thousands of rows past anything you typed, and why the file takes so long to open.</p>

  <h3>What This Tool Removes, and What It Never Touches.</h3>
  <p>Four things, and the result panel reports each one on your actual file rather than promising a percentage:</p>
  <ul>
    <li><strong>Rows past the end of your data</strong> that carry formatting and nothing else. The boundary is the last row holding a value, a formula or text.</li>
    <li><strong>Empty formatted cells to the right of your data</strong>, row by row — the column half of the same habit.</li>
    <li><strong>The stored used range</strong>, corrected to match what is left, so Ctrl+End lands on your data again.</li>
    <li><strong>calcChain.xml</strong>, a cache of the order formulas were last evaluated in. Excel rebuilds it silently on open. It is not data and losing it changes nothing.</li>
  </ul>
  <p>Untouched: every value, every formula and its cached result, charts, pivot tables, conditional formatting, data validation, named ranges, sheet names, print areas, and all formatting inside the used range. A blank row sitting between two tables is kept as well — that is layout you chose, not bloat, and a tool that "tidies" it is editing your document rather than compressing it.</p>

  <h3>The One Honest Caveat.</h3>
  <p>Every other compressor on this site is lossless: the document you get back is the same document, stored better. <strong>This one is not, and it is worth being plain about that.</strong> Formatting on empty cells is still formatting, and there is a real case where it matters — a blank template whose bordered grid is waiting for next quarter's numbers. Remove it and typing into those cells no longer inherits the fill. If that describes your file, turn the trim off with the switch above; the tool will still compress pictures and drop the calculation cache, both of which are completely safe. If your file is a report, an export or a model that people read rather than fill in, the trim is what you came for.</p>

  <h3>Things That Make a Workbook Large That This Cannot Fix.</h3>
  <p>Worth knowing, because no tool can reach them from the outside. Pivot caches keep a full private copy of the source data so a pivot can be refreshed without it — on a large table that can double the file, and the fix is to untick "Save source data with file" in PivotTable Options. Very long shared-string tables from tens of thousands of unique text cells are simply your data. Old workbooks converted from .xls often carry thousands of unused cell styles. And an .xlsb or a workbook full of embedded objects is a different shape of file entirely. If a workbook stays large after trimming, one of those is usually why.</p>

  <h3>Getting Under an Email or Portal Limit.</h3>
  <p>Use <em>Or fit a size</em> and enter the number you actually need — 10 MB for most mail servers, 5 MB for many portals. For the overwhelming majority of oversized workbooks the used-range trim alone clears it, because that is where the bytes are. Where a target genuinely is not reachable the tool says so and reports the smallest it achieved rather than handing back something that meets the number by damaging the file. If you need the numbers rather than the spreadsheet, <a href="/excel-to-pdf/">Excel to PDF</a> is usually far smaller again, and <a href="/split-excel/">Split Excel</a> will break a workbook into one file per sheet.</p>
</div>
`;

/**
 * /compress-pdf/ article copy.
 *
 * Written around the one thing most "compress PDF" pages will not tell you:
 * whether the file is compressible at all. That is the question a reader
 * actually arrives with, and answering it honestly is also what makes the page
 * worth citing rather than worth skimming.
 */
export const compressPdfContent = `
<div class="content-card">
  <h2>Reduce PDF File Size Without Wrecking the Document.</h2>
  <p>Most oversized PDFs are oversized for a single reason: the images inside them are stored at far more resolution than the page ever displays. A phone photo dropped into a Word document arrives around 4,000 pixels wide and then gets drawn in a three-inch box — roughly 1,300 DPI of detail doing a 150 DPI job. Nothing renders that detail, nothing prints it, and it can account for well over 90% of the file.</p>
  <p>So compressing a PDF properly is not a matter of squeezing the whole file. It means finding the images that are bigger than their place on the page, redrawing those at a sensible resolution, and leaving everything else strictly alone. On scanned documents and photo-heavy reports that typically cuts 40–70%. Text, fonts, vector graphics, links, bookmarks and form fields are not modified at all, so the result is still a document rather than a picture of one.</p>

  <h3>Why Some Tools Make Your Text Unselectable.</h3>
  <p>The shortcut way to build a PDF compressor is to render every page to a bitmap and wrap the bitmaps in a new file. It produces impressive size figures and a broken document: the text stops being selectable and searchable, links stop working, form fields stop being fillable, and a crisp vector logo turns to mush. If you have ever compressed a PDF and then found you could no longer search it, that is what happened. This tool never does that, at any setting — and the <strong>What changed in your file</strong> panel lists every image individually with what was done to it and why, including the ones it deliberately left untouched.</p>

  <h3>Compressing a PDF to 100 KB, 200 KB, or an Email Limit.</h3>
  <p>Upload forms and mail servers impose hard caps — commonly 100 KB or 200 KB on government and exam portals, 25 MB for Gmail attachments and 20 MB for Outlook. Use <strong>Fit a size</strong>, enter the limit, and the tool searches for the gentlest setting that still comes in under it, then reports what it actually achieved. If a number is not physically reachable — a forty-page scan will not become 100 KB and remain readable — it says so and gives you the smallest size it could reach. That is more useful than a file that meets the number and cannot be read.</p>

  <h3>What It Reached on a Test Document.</h3>
  <p>To give real numbers rather than promises, we built a three-page test document the way a phone scan comes out — A4 pages at 300 DPI with paper grain, printed text, a stamp and a photograph, about 3 MB per page — combined it into a 9 MB PDF with <a href="/image-to-pdf/">Image to PDF</a>, and ran it through this tool:</p>
  <ul>
    <li><strong>Light:</strong> 2.1 MB. <strong>Recommended:</strong> 631 KB. <strong>Strong:</strong> 303 KB.</li>
    <li><strong>Fit a size, 1 MB:</strong> 1,018 KB, at 197 DPI.</li>
    <li><strong>Fit a size, 500 KB:</strong> 496 KB, at 147 DPI.</li>
    <li><strong>Fit a size, 200 KB:</strong> 193 KB, at 90 DPI — small print still readable, but visibly softer.</li>
    <li><strong>Fit a size, 100 KB:</strong> not reachable. The tool stopped at 137 KB and said so, rather than returning pages too blurred to read.</li>
  </ul>
  <p>A real document will land somewhere else — more photographs or coloured backgrounds weigh more, plain printed pages less — but the pattern holds: 1 MB is easy for a few scanned pages, 200 KB costs visible sharpness, and below that the page count decides whether it is possible at all.</p>

  <h3>When a PDF Will Not Get Smaller.</h3>
  <p>A text-only PDF is already efficient: its size is in embedded fonts and structure, not images, and there is no large win hiding in one. The same is true of a file whose images are already at the right resolution, of vector-only diagrams and charts, and of bilevel fax-encoded scans, which are smaller than any JPEG of them would be. The tool will tell you this instead of shaving off 2% and calling it compression. If the file is simply long rather than heavy, <a href="/split-pdf/">Split PDF</a> is the right tool — compression cannot remove pages you still need.</p>

  <h3>Everything Runs on Your Own Device.</h3>
  <p>The PDF is parsed, re-encoded and rewritten inside your browser tab. It is never transmitted anywhere, there is no account, and the page keeps working with your network disconnected once it has loaded — which is why contracts, medical records, ID scans and signed agreements are safe to compress here. The trade-off of working this way is honest: the browser's own JPEG encoder is what re-encodes your images, so a desktop tool with a specialist encoder may occasionally squeeze out a little more. We think that is the right side of the trade, and you can read the <a href="/privacy-first/">reasoning behind it</a>.</p>

  <h3>Related PDF Tools.</h3>
  <p>Need the opposite operation? <a href="/merge-pdf/">Merge PDF</a> combines several documents into one, and <a href="/split-pdf/">Split PDF</a> extracts the pages you actually need. If you are assembling a PDF out of photos in the first place, <a href="/image-to-pdf/">Image to PDF</a> and the <a href="/guides/photos-to-pdf-scanning/">guide to scanning with a phone</a> cover doing it at a sane resolution so there is less to compress later. For a single photograph rather than a document, the <a href="/image-resizer/">Image Resizer</a> targets exact pixel dimensions or an exact KB limit, and the rest of the set lives in <a href="/pdf-tools/">PDF Tools</a>.</p>
</div>
`;

export const compressPowerpointContent = `
<div class="content-card">
  <h2>Why PowerPoint Files Get So Large.</h2>
  <p>A deck that started as a few slides of text can reach 80 MB after a handful of photos are pasted in, and the reason is almost always the same one. When you paste or insert a picture, PowerPoint stores the <em>original file</em> — a modern phone camera produces images around 4,000 pixels wide — and then displays it in a box a few inches across. That is roughly 400 to 1,000 DPI of detail doing a 150 DPI job. Nothing on screen renders it, no projector shows it, and it routinely accounts for more than 90% of the file.</p>
  <p>So compressing a presentation properly is not a matter of squeezing the whole file. A .pptx is a ZIP archive containing your slides as XML plus a media folder, and the media folder is the problem. This tool opens the archive, measures how large each picture is <em>actually displayed</em> on its slide, redraws only the ones stored bigger than that, and leaves every other part exactly as it was. Slides, text, layouts, masters, speaker notes, tables, charts, animations, transitions and embedded fonts are copied through untouched.</p>

  <h3>What It Refuses to Do.</h3>
  <p>The crude way to shrink a presentation is to re-encode every image at a fixed quality. That posts better numbers and quietly damages the deck, so this tool applies four rules instead, and tells you when each one fired:</p>
  <ul>
    <li><strong>It never makes an image bigger.</strong> A flat diagram, chart or screenshot of mostly solid colour often compresses to a few kilobytes already, and turning it into a JPEG would <em>grow</em> it. Every candidate is measured against what was there and discarded if it lost.</li>
    <li><strong>It never touches a picture that is already the right size.</strong> An image displayed at its natural resolution comes back byte-for-byte identical. Re-encoding it could only cost quality.</li>
    <li><strong>It never flattens transparency.</strong> JPEG has no transparent areas, so a logo with a transparent background would come back sitting in an opaque white box. Any image with even one non-opaque pixel is left alone — checked by examining the pixels, not by trusting the file extension.</li>
    <li><strong>It tells you what it skipped, and why.</strong> Open <strong>What changed in your file</strong> and every image is listed with its stored size, the size it is shown at, and what was decided. A tool that silently ignores half a file and announces that it compressed it has misrepresented its own work.</li>
  </ul>

  <h3>The Same Picture on Several Slides.</h3>
  <p>PowerPoint stores one copy of a picture even when you use it on ten slides, which is good for file size and a trap for a compressor. If the image is a small logo in the corner of nine slides and a full-bleed background on the tenth, sizing it for the logo would visibly wreck the background. This tool measures every placement of every image and sizes each one for its <em>largest</em> appearance, so the biggest use stays sharp.</p>

  <h3>Compressing for Email and Upload Limits.</h3>
  <p>Most attachment limits are the reason people compress a deck at all: Gmail caps attachments at 25 MB, Outlook at 20 MB, and many corporate mail servers at 10 MB. A photo-heavy presentation usually drops well under those on the Recommended setting. If it does not, the honest answer is often to split the deck rather than compress harder — past a point you are trading legibility on a projector for megabytes, and a blurry slide in a boardroom costs more than a second email.</p>

  <h3>What This Will Not Fix.</h3>
  <p>If your file is large for a reason other than pictures, this tool will say so rather than pretend. Embedded video and audio are by far the most common — a single 30-second clip can outweigh every image in the deck, and re-encoding video in a browser is not something we will claim to do well. Embedded fonts, many slide masters left over from a template, and retained revision history also add weight. In those cases the panel will show few or no images changed, which is the tool telling you the bytes are somewhere else.</p>

  <h3>Nothing Is Uploaded.</h3>
  <p>The presentation is unzipped, examined, re-encoded and rezipped entirely inside your browser tab. It is never transmitted anywhere, and it is discarded the moment you close the page — which is also why the tool keeps working if you disconnect your network after the page has loaded. Decks routinely contain unreleased financials, client names and internal strategy, and the safest way to handle that is not to have it leave the machine at all.</p>
</div>
`;

export const compressWordContent = `
<div class="content-card">
  <h2>Why Word Documents Get So Large.</h2>
  <p>A .docx is a ZIP archive of XML plus a media folder, and when a document is unexpectedly large it is nearly always that media folder. Pasting a photo or a screenshot into Word stores the original image — often 4,000 pixels wide from a phone, or a full-resolution screen capture — and then displays it at whatever size you dragged it to on the page. The stored detail is never rendered, never printed, and can be well over 90% of the file.</p>
  <p>This tool opens the archive, measures how large each picture is <em>actually displayed</em> in the document, redraws only the ones stored bigger than that, and copies everything else through untouched. Text, styles, headings, tables, footnotes, headers and footers, tracked changes, comments and embedded fonts are not modified at all — the result is still an editable Word document, not a picture of one.</p>

  <h3>Four Rules, and What They Protect.</h3>
  <ul>
    <li><strong>It never makes an image bigger.</strong> Screenshots of documents, spreadsheets and user interfaces are mostly flat colour and already compress extremely well. Converting one to a JPEG would grow it, so every candidate is measured and discarded if it lost.</li>
    <li><strong>It never touches a picture already at the right size.</strong> Those come back byte-for-byte identical.</li>
    <li><strong>It never flattens transparency.</strong> A logo on a transparent background would come back in an opaque white box, so any image with a non-opaque pixel is left exactly as it was.</li>
    <li><strong>It tells you what it skipped, and why</strong> — every image listed with its stored size, its displayed size, and the decision made about it.</li>
  </ul>

  <h3>Screenshots Are the Usual Culprit.</h3>
  <p>Technical documents, manuals and reports are heavy with screen captures, and a modern display produces very large ones — a full-screen grab on a high-resolution monitor can be 3,840 pixels wide and several megabytes, pasted into a document that shows it six inches across. That is the single most common cause of a bloated .docx, and it is exactly the case this tool is built for. Because a screenshot of an interface is mostly flat colour, the tool will often keep it losslessly and simply reduce its resolution, rather than introducing JPEG artefacts into text you need to be able to read.</p>

  <h3>What This Will Not Fix.</h3>
  <p>If the bytes are not in pictures, the panel will show few or no images changed — which is the tool being honest rather than failing. Embedded objects such as a whole spreadsheet pasted in as an object, retained revision history from long editing sessions, and very large embedded font subsets all add weight that image compression cannot reach. In Word itself, accepting all tracked changes and saving a fresh copy often removes more than any compressor can.</p>

  <h3>Other Office Files.</h3>
  <p>If the oversized document is a slide deck or spreadsheet, <a href="/compress-powerpoint/">Compress PowerPoint</a> and <a href="/compress-excel/">Compress Excel</a> apply the same idea to their formats. When the document is final, <a href="/word-to-pdf/">Word to PDF</a> locks it into a share-ready PDF, and <a href="/pptx-to-pdf/">PPTX to PDF</a> does the same for slides. To combine or divide Word files before compressing, use <a href="/merge-word/">Merge Word</a> or <a href="/split-word/">Split Word</a>.</p>

  <h3>Nothing Is Uploaded.</h3>
  <p>The document is unzipped, examined and rebuilt entirely inside your browser tab, and discarded when you close the page. Contracts, reports, medical letters and anything else you would rather not hand to a stranger's server never leave your device — which is also why this keeps working with your network disconnected once the page has loaded.</p>
</div>
`;
