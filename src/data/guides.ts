import {
  renderRateTableHtml,
  AS_OF,
  SOURCE_NAME,
  SOURCE_TITLE,
  SOURCE_URL,
  US_AVERAGE_COMBINED,
  DATA_YEAR,
  CHANGE_NOTE,
  pct,
  rate,
  byCombinedRank
} from './us-sales-tax-rates';
import { isPublished, displayDate, isoFromEnglishDate } from './publish';

/* The sales-tax guide states rates in prose and FAQs, and those figures are
   read from the same rows as the table, so a data refresh cannot leave the
   text contradicting it. Two sentences rest on rankings rather than figures;
   if a refresh makes them false the build stops here instead of publishing. */
const CO = rate('Colorado'), LA = rate('Louisiana'), AK = rate('Alaska'), CA = rate('California');
if (byCombinedRank[0].state !== 'Louisiana') {
  throw new Error(`us-sales-tax-by-state guide: ${byCombinedRank[0].state} now has the highest combined rate — rewrite the "Louisiana ... highest combined rate" sentence.`);
}
if (Math.max(...byCombinedRank.map(r => r.stateRate)) !== CA.stateRate) {
  throw new Error('us-sales-tax-by-state guide: California no longer has the highest statewide rate — rewrite the highest-rate FAQ.');
}
const TOP_FIVE = byCombinedRank.slice(0, 5);

export interface GuideData {
  slug: string;
  title: string;
  description: string;
  h1: string;
  readTime: string;
  /** What the reader sees: "July 10, 2026". */
  publishDate: string;
  /**
   * The same date as YYYY-MM-DD — schema.org datePublished, and the schedule:
   * a guide whose publishOn is in the future is not built yet (see publish.ts).
   */
  publishOn: string;
  relatedTools: string[];
  relatedGuides: string[];
  intro: string;
  contentHtml: string;
  faqs: { question: string; answer: string }[];
}

/** As written. A scheduled guide may give publishOn alone; publishDate is derived. */
type GuideSource = Omit<GuideData, 'publishDate' | 'publishOn'> & { publishDate?: string; publishOn?: string };

const allGuides: GuideSource[] = [
  {
    slug: 'pdf-to-word-without-losing-formatting',
    title: 'Convert PDF to Word Without Losing Formatting | ConvertOcean',
    description: 'Learn how to convert PDF documents to Word (.docx) while keeping layout, tables, and fonts intact — plus fixes for scanned files, broken tables, and font swaps.',
    h1: 'How to Convert PDF to Word Without Losing Formatting.',
    readTime: '7 min read',
    publishDate: 'July 10, 2026',
    relatedTools: ['pdf-to-word', 'word-to-pdf', 'pdf-to-txt', 'image-to-text'],
    relatedGuides: ['merge-multiple-pdf-files', 'excel-to-pdf', 'how-ocr-works'],
    intro: 'Converting a PDF to an editable Microsoft Word document can be frustrating when layouts split, fonts mismatch, or tables turn into scattered text strings. Learn why this happens and how to convert your documents without losing formatting.',
    contentHtml: `
      <h2>The Formatting Mismatch: Flow Layout vs. Absolute Coordinates</h2>
      <p>To understand why PDFs lose formatting when converted to Word, you must look at how both file formats represent text. PDFs are designed for visual consistency. They place characters at precise coordinates (e.g., "draw letter 'A' at X: 100, Y: 250"). There is no concept of paragraphs, lines, or table cells in a raw PDF—just positions on a canvas.</p>
      <p>Conversely, Microsoft Word utilizes a dynamic "flow" layout engine. Text flows from one line to the next based on margins, paragraph spacing, and page size. When a converter tries to translate absolute coordinates into flowing text, it often makes guesses. This results in double margins, random line breaks, and tables broken into floating text boxes.</p>

      <h2>Common Formatting Problems in PDF Conversion</h2>
      <ul>
        <li><strong>Broken Tables:</strong> Columns align visually in a PDF, but standard converters fail to translate them into a structured table, turning rows into plain text separated by dozens of tab keys.</li>
        <li><strong>Split Sentences:</strong> Paragraphs are often broken into separate lines, each terminated by a hard break (carriage return), making edit-flow impossible.</li>
        <li><strong>Font Substitutions:</strong> If the converter or your computer does not possess the embedded font used in the original PDF, a fallback font (like Times New Roman or Arial) will be substituted, throwing off margins and alignments.</li>
        <li><strong>Overlapping Elements:</strong> Text boxes, images, and backgrounds can overlap because the layout coordinates overlap, causing unreadable segments.</li>
      </ul>

      <h2>Digital vs. Scanned: Know Which PDF You Have</h2>
      <p>Before converting anything, run a ten-second test: open the PDF and try to <strong>select a sentence with your cursor</strong>. If text highlights, you have a <em>digital</em> PDF — the characters exist as real text and a converter can restructure them. If your cursor drags a selection box instead, the page is a <em>scanned image</em>: to the file, that "text" is just pixels, and a direct PDF-to-Word converter will output either nothing or an embedded picture.</p>
      <p>Scanned documents need a different pipeline: run them through <a href="/image-to-text/">Image to Text OCR</a> first, which recognizes the characters optically, then paste the recognized text into Word and reformat. Expect to redo the layout — OCR recovers <em>words</em>, not design. (Curious how that works? See our guide on <a href="/guides/how-ocr-works/">how OCR extracts text from images</a>.) Mixed PDFs exist too: a contract with typed pages plus a scanned signature page will convert cleanly except for that one page.</p>

      <h2>Step-by-Step: Converting PDF to Word on ConvertOcean</h2>
      <p>ConvertOcean's converter runs entirely in your browser. It reads the PDF with pdf.js (Mozilla's PDF engine, the one built into Firefox), keeps the position, font, size and colour of every piece of text, and rebuilds a real Word document from them. Here is what happens:</p>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Select Your File</h3>
        <p>Go to the <a href="/pdf-to-word/">PDF to Word Converter</a> tool. Drag and drop your target PDF file into the secure local drop zone. The file remains entirely on your device.</p>
        
        <h3>Step 2: Text Is Regrouped Into Paragraphs and Tables</h3>
        <p>Fragments that sit on the same line are joined, and lines are rejoined into paragraphs with their indents, centering, bold, italics and font sizes. Where consecutive lines share columns of empty space running straight down the page, the converter writes a real Word table; where it is not confident, it uses tab stops instead, because a false table mangles ordinary prose worse than tabs mangle a table.</p>

        <h3>Step 3: Figures Come Along as Images</h3>
        <p>Diagrams, charts and logos are drawn as images and placed in the document. If the PDF has no text at all — a scan or a photo — the tool tells you so and points you to OCR, rather than handing you an empty Word file.</p>
        
        <h3>Step 4: Download and Edit</h3>
        <p>Click the download button to save the editable DOCX directly. Open it in Microsoft Word or Google Docs to begin modifications.</p>
      </div>

      <h2>Best Practices for a Clean Conversion</h2>
      <p>To achieve high layout fidelity, make sure your source document matches these characteristics:</p>
      <ul>
        <li><strong>Ensure Text is Selectable:</strong> If you cannot select or copy text in your source PDF, the file is a scanned image. Use our <a href="/image-to-text/">Image to Text OCR</a> first to extract text.</li>
        <li><strong>Use Standard System Fonts:</strong> PDFs built with fonts Word already has, like Arial, Calibri or Times New Roman, keep their spacing; an unusual font gets swapped for a lookalike, which moves line breaks.</li>
        <li><strong>Limit Nested Overlays:</strong> Remove excessive background graphics or overlapping watermarks in the original application before printing to PDF.</li>
      </ul>

      <h2>Common Mistakes to Avoid</h2>
      <blockquote>
        <strong>Think before sending sensitive records to an online converter.</strong> A server-based converter receives a full copy of your file, and what happens to it next depends on that service's retention policy. ConvertOcean converts in your browser, so the file never leaves your device.
      </blockquote>
      <p>Another common error is converting a document that has already made the round trip (PDF to Word to PDF to Word). Each pass is an approximation of the one before, so the errors stack. Start from the original file whenever you can.</p>

      <h2>After Converting: A Five-Minute Cleanup Checklist in Word</h2>
      <p>Even a good conversion benefits from a quick pass in Word before you start editing. This checklist catches the classic artifacts:</p>
      <ul>
        <li><strong>Show formatting marks</strong> (the ¶ button, or Ctrl+Shift+8). Now you can <em>see</em> the conversion artifacts you are about to fix.</li>
        <li><strong>Remove stray hard line breaks.</strong> If every line ends in its own ¶, use Find &amp; Replace: search for a paragraph mark followed by a lowercase letter and rejoin those lines, so paragraphs flow again when you edit.</li>
        <li><strong>Check table boundaries.</strong> Click inside each table and confirm it is a real Word table (a grid appears in the ribbon) rather than text aligned with tabs. Real tables survive future edits; tab-aligned text collapses.</li>
        <li><strong>Reset the fonts.</strong> Select all (Ctrl+A) and apply your document font once, instead of fixing mismatched substituted fonts paragraph by paragraph.</li>
        <li><strong>Verify page count and numbering.</strong> Headers, footers, and page numbers often arrive as plain text on each page — delete those and re-insert proper Word headers/footers if you need them.</li>
      </ul>

      <h2>Troubleshooting Quick Reference</h2>
      <ul>
        <li><strong>Output is empty or one big image</strong> → the PDF is scanned; run OCR first (see above).</li>
        <li><strong>Table turned into scattered text</strong> → the source used invisible layout tables; rebuild with Insert → Table, pasting column by column.</li>
        <li><strong>Fonts look different</strong> → the original font is not installed on your machine; either install it or restyle with a system font.</li>
        <li><strong>Random boxes or symbols (□, ï, Â)</strong> → embedded symbol fonts or encoding artifacts; replace them via Find &amp; Replace once you spot the pattern.</li>
        <li><strong>Converter rejects the file</strong> → the PDF is password-protected; remove the open password first (you need the password to do this — protection exists precisely to prevent silent conversion).</li>
      </ul>

      <h2>Only Need the Text — or the Reverse Direction?</h2>
      <p>If layout does not matter and you just want clean, copyable text (for pasting into an email, a CMS, or a script), skip Word entirely: <a href="/pdf-to-txt/">PDF to TXT</a> extracts the raw text far faster than a full layout conversion. And once your editing is done, <a href="/word-to-pdf/">Word to PDF</a> takes the document back to a fixed, share-ready format — both tools run entirely client-side, like the <a href="/pdf-to-word/">PDF to Word converter</a> itself. Only need the pages as images? <a href="/pdf-to-jpg/">PDF to JPG</a> exports each page as a JPG. If the PDF is too large to handle, <a href="/compress-pdf/">Compress PDF</a> shrinks it first, and <a href="/split-pdf/">Split PDF</a> extracts just the pages you want to convert.</p>
    `,
    faqs: [
      {
        question: 'Why do my converted PDF tables look broken in Word?',
        answer: 'Most PDFs have no table structure inside them, only text placed at coordinates, so a converter has to infer the table from the layout. ConvertOcean looks for columns of empty space running down consecutive lines and writes a real Word table where it finds them. Where the evidence is weak it uses tab stops instead, which is why a table with irregular spacing can still arrive as tab-aligned text.'
      },
      {
        question: 'Can I convert a scanned PDF containing image-only pages to Word?',
        answer: 'A direct PDF-to-Word converter cannot parse image-only documents. For scanned files, you must use an OCR (Optical Character Recognition) engine like ConvertOcean\'s Image to Text OCR to recognize characters before editing.'
      },
      {
        question: 'Is my data secure when converting documents on this site?',
        answer: 'Yes. ConvertOcean reads the PDF and builds the DOCX in your browser, so the file never leaves your device.'
      },
      {
        question: 'Can I convert a password-protected PDF to Word?',
        answer: 'Not directly — encryption exists precisely to prevent that. You need to open the PDF with its password and remove the protection (or re-save an unprotected copy) first. A converter that silently bypassed PDF passwords would be a security flaw, not a feature.'
      },
      {
        question: 'Why did the fonts change after converting my PDF to Word?',
        answer: 'PDFs can embed fonts inside the file, but a DOCX only references fonts by name. If the original font is not installed on your computer, Word substitutes a similar system font, which shifts spacing and line breaks. Install the original font, or select all text and restyle it with a standard font once.'
      }
    ]
  },
  {
    slug: 'merge-multiple-pdf-files',
    title: 'How to Merge Multiple PDF Files Online - 100% Private | ConvertOcean',
    description: 'Combine multiple PDF files, reports, and scans into a single cohesive document client-side in your browser. Complete privacy with zero server uploads.',
    h1: 'How to Merge Multiple PDF Files Online.',
    readTime: '4 min read',
    publishDate: 'June 20, 2026',
    relatedTools: ['merge-pdf', 'split-pdf'],
    relatedGuides: ['pdf-to-word-without-losing-formatting', 'excel-to-pdf', 'why-is-my-pdf-so-big'],
    intro: 'Combining separate PDF pages, business reports, or tax forms into a single unified file is a common administrative chore. Discover how to merge your documents quickly and securely without uploading them to external servers.',
    contentHtml: `
      <h2>Why Merging PDFs Locally is Essential for Security</h2>
      <p>Most popular online PDF mergers require you to upload your documents to their servers. If you are combining invoices, medical history, or tax returns, uploading files exposes your data to interception, database leaks, or profiling. Processing files locally in browser tab memory ensures your private assets never leave your hardware.</p>

      <h2>The Technical Process of Merging PDFs</h2>
      <p>PDF documents are structured files with tables of references pointing to page trees, graphics, and embedded font blocks. Merging multiple PDFs involves more than stitching bytes; the merging software must:</p>
      <ul>
        <li><strong>Resolve Page Trees:</strong> Append the pages to the master reference table in the correct sequence.</li>
        <li><strong>Carry Resources Along:</strong> Copy each page's fonts and images with it, so the page renders exactly as it did in its original file.</li>
        <li><strong>Decide What Happens to Document-Level Features:</strong> Bookmarks, form fields and links that jump between pages belong to the original file as a whole, not to a single page, so a merge has to rebuild them or drop them.</li>
      </ul>

      <h2>Step-by-Step: Merging PDFs on ConvertOcean</h2>
      <p>ConvertOcean merges with pdf-lib, a JavaScript PDF library, directly in your browser. Follow these steps:</p>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Add Your Files in Order</h3>
        <p>Open the <a href="/merge-pdf/">Merge PDF</a> tool and choose or drop your PDFs, up to 25 MB each. You can add more in several goes. The files join in the order you add them, so add the cover page first.</p>

        <h3>Step 2: Check the Order</h3>
        <p>The list shows the sequence the merged file will have. To move a file, remove it with its ✕ button and add it again: it goes to the end of the list.</p>

        <h3>Step 3: Merge</h3>
        <p>Click "Merge PDF". Every page of every file is copied into one new document, in list order. Small files finish almost instantly; a stack of large scans takes a few seconds.</p>

        <h3>Step 4: Download Your File</h3>
        <p>Save the combined PDF. Nothing was sent anywhere, so there is no copy on a server to delete afterwards.</p>
      </div>

      <h2>Common Mistakes When Merging PDFs</h2>
      <ul>
        <li><strong>Merging Password-Protected Documents:</strong> Merging engines cannot parse encrypted documents. Decrypt or remove password protections before combining.</li>
        <li><strong>Ignoring File Size:</strong> Stitching dozens of high-resolution image PDFs creates a huge combined file. Compress your images before merging to keep the output file manageable, or run the finished file through <a href="/compress-pdf/">Compress PDF</a>. For a heavy slide deck, <a href="/compress-powerpoint/">Compress PowerPoint</a> shrinks it before conversion.</li>
        <li><strong>Expecting Bookmarks and Forms to Survive:</strong> The merged file has no bookmarks panel, links that jumped to another page of the original no longer work, and fillable form fields may not stay fillable. Web links come through. If a form matters, fill it in and print it to PDF (flatten it) before merging.</li>
      </ul>

      <h2>Best Practices for Document Compilation</h2>
      <p>Every page keeps its own size and orientation, so a landscape slide deck merged with portrait letters stays mixed: correct, but awkward to scroll and to print. If a uniform look matters, export the source documents at the same page size before merging.</p>
      <p>The reverse workflow is just as common: pulling a signed page out of a contract, or extracting a single chapter from a long report before merging it elsewhere. Our <a href="/split-pdf/">Split PDF</a> tool extracts selected pages or ranges into standalone files using the same client-side engine, so nothing is uploaded in either direction. Merging a different file type? <a href="/merge-word/">Merge Word</a> joins Word documents, <a href="/merge-pptx/">Merge PowerPoint</a> joins slide decks, and <a href="/merge-excel/">Merge Excel</a> joins workbooks tab by tab. If a source is a Word file or slide deck, convert it with <a href="/word-to-pdf/">Word to PDF</a> or <a href="/pptx-to-pdf/">PPTX to PDF</a> first, then merge the PDFs.</p>
    `,
    faqs: [
      {
        question: 'Is there a limit to how many PDF files I can merge at once?',
        answer: 'There is no limit on the number of files. Each file can be up to 25 MB, and because the merge runs in your browser, the practical ceiling for the total is your device\'s memory: a phone handles less than a laptop.'
      },
      {
        question: 'Do my private documents remain secure during the merge?',
        answer: 'Yes. The merge runs in your browser, so no file, page or piece of metadata is sent over the network.'
      },
      {
        question: 'Will merging files preserve internal links and bookmarks?',
        answer: 'Partly. Web links drawn on the pages come through with them. The bookmarks panel does not: the merged PDF has no bookmarks, and links that jumped to another page of an original file stop working. If you need bookmarks, add them to the merged file in a PDF editor afterwards.'
      }
    ]
  },
  {
    slug: 'png-vs-jpg',
    title: 'PNG vs JPG: Which Image Format Should You Use? | ConvertOcean',
    description: 'Compare PNG and JPG formats to understand compression types, transparency, image quality, and page load speed. Choose the best format for your files.',
    h1: 'PNG vs JPG: Which Format Should You Use?',
    readTime: '6 min read',
    publishDate: 'June 20, 2026',
    relatedTools: ['png-to-jpg', 'jpg-to-png', 'png-to-webp', 'webp-to-png', 'jpg-to-webp', 'webp-to-jpg', 'avif-to-jpg', 'avif-to-png', 'heic-to-png'],
    relatedGuides: ['how-ocr-works', 'resize-photo-signature-for-online-forms'],
    intro: 'Choosing the correct image extension determines your website\'s loading speed, graphic rendering quality, and layout presentation. Understand the differences between PNG and JPG to make the right choice.',
    contentHtml: `
      <h2>The Core Difference: Lossless vs. Lossy Compression</h2>
      <p>The primary distinction between PNG (Portable Network Graphics) and JPG (Joint Photographic Experts Group) is how they compress pixels to reduce file size:</p>
      <ul>
        <li><strong>PNG (Lossless):</strong> PNG uses compression algorithms that preserve every single pixel. When you save an image as PNG, no visual quality is discarded. It is ideal for graphics with sharp edges, line drawings, and text.</li>
        <li><strong>JPG (Lossy):</strong> JPG discards "unnecessary" color detail that the human eye is less likely to notice. This creates highly compressed, small file sizes, but repeating saves causes "compression artifacts" (visible blurriness or color blocks). It is ideal for photographs.</li>
      </ul>

      <h2>Comparison Matrix: PNG vs. JPG</h2>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Feature</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">PNG (Portable Network Graphics)</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">JPG / JPEG (Joint Photographic Experts Group)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Compression Type</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Lossless (100% detail preserved)</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Lossy (some data discarded)</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Transparency Support</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Yes (alpha channel transparency)</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">No — transparent areas must be flattened onto a solid colour (white in our converter)</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Best Used For</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Logos, screenshots, UI mockups, text graphics</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Photographs, realistic scenery, gradients</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Average File Size</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Large (detailed images lead to large sizes)</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Small (highly compressed)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Transparency and Alpha Channels</h2>
      <p>If your layout requires a logo or illustration to sit transparently over a colored background, <strong>JPG is out</strong>: you need a format with an alpha channel. PNG is the most widely supported one; WebP and AVIF support transparency too. Saving a transparent logo as a JPG will automatically fill the transparent areas with a solid color, usually white, breaking your page design.</p>

      <h2>What Actually Happens When You Convert</h2>
      <p>Both PNG and JPG store raster pixels, so converting between them is a re-encode rather than a redraw. ConvertOcean's <a href="/png-to-jpg/">PNG to JPG converter</a> draws the image onto a canvas over a white background — transparent pixels become white instead of the black some naive converters produce — and encodes it as JPEG at 92% quality. Pixel dimensions are preserved, so a 2400×1600 PNG produces a 2400×1600 JPG that is usually a fraction of the size. The conversion runs in both directions: <a href="/jpg-to-png/">JPG to PNG</a> re-encodes at lossless quality, which is useful for editing without repeated loss but cannot restore detail the original JPEG already discarded. Re-encoding through a canvas also drops metadata such as camera EXIF and GPS coordinates, which is worth knowing before you share a photo of a document or your home.</p>

      <h2>A 10-Second Decision Guide</h2>
      <ul>
        <li><strong>A photograph or realistic scene</strong> → JPG (or WebP for the web). Lossy compression is designed for exactly this content, and the file is much smaller.</li>
        <li><strong>A logo, icon, illustration, or UI mockup</strong> → PNG (or SVG for vector logos). Sharp edges and flat colours stay crisp; JPG adds fuzzy halos around them.</li>
        <li><strong>A screenshot containing text</strong> → PNG. Text is the worst case for JPEG: lossy compression blurs letter edges and the file often ends up no smaller than a well-compressed PNG.</li>
        <li><strong>Any image that needs a transparent background</strong> → PNG, WebP, or AVIF — never JPG.</li>
        <li><strong>A photo headed for a website</strong> → WebP or AVIF if the platform accepts them; keep JPG as the universal fallback for older software and upload forms.</li>
      </ul>

      <h2>When to Convert Image Formats</h2>
      <p>Understanding when to convert formats can improve web loading times and storage management:</p>
      <ul>
        <li><strong>Convert PNG to JPG:</strong> If you take screenshots of photographic contents or save detailed photos as PNG, the file sizes will be massive. Converting them with our <a href="/png-to-jpg/">PNG to JPG Converter</a> at high quality typically shrinks the file to a fraction of its size, because lossless compression is a poor fit for photographic detail.</li>
        <li><strong>Convert JPG to PNG:</strong> If you need to edit an image containing clean typography, logos, or solid color fields, convert it to PNG using our <a href="/jpg-to-png/">JPG to PNG Converter</a> so that repeated edits and saves stop adding new compression artifacts. It will not remove the ones already there.</li>
      </ul>

      <h2>Best Practices for Image Optimization</h2>
      <blockquote>
        <strong>Tip: WebP is a next-generation replacement.</strong> WebP supports both lossy and lossless compression plus transparency, and Google's own comparison study found lossy WebP files 25–34% smaller than JPGs of equivalent quality. Consider converting your images to WebP for production web environments.
      </blockquote>
    `,
    faqs: [
      {
        question: 'Why does my transparent PNG image get a white background when converted to JPG?',
        answer: 'JPG does not support transparency or alpha channels. When you convert a transparent PNG to JPG, the empty transparency pixels are automatically filled with a solid color (defaulting to white).'
      },
      {
        question: 'Does converting JPG to PNG improve image quality?',
        answer: 'No. Converting JPG to PNG will prevent further compression loss during future saves, but it cannot restore pixels or detail discarded during the original JPG compression.'
      },
      {
        question: 'Which image format loads faster on web pages?',
        answer: 'JPG generally loads faster because it yields significantly smaller file sizes. However, for simple icons and logos, a compressed PNG or vector SVG is often the best choice — and WebP or AVIF usually beats both for photos at equivalent quality.'
      },
      {
        question: 'Should screenshots and text images be PNG or JPG?',
        answer: 'PNG. Screenshots are dominated by sharp text and flat interface colours, which lossless PNG stores cleanly. JPEG compression adds ringing and blur around letter edges, making text harder to read while often saving little space on a mostly white screen.'
      },
      {
        question: 'Does converting PNG to JPG change the image dimensions?',
        answer: 'No. ConvertOcean keeps the original pixel width and height; only the encoding changes, with any transparent areas flattened onto white. If you need smaller dimensions as well, resize the image first with the Image Resizer and convert the resized result.'
      }
    ]
  },
  {
    slug: 'excel-to-pdf',
    title: 'Convert Excel to PDF Without Losing Formatting | ConvertOcean',
    description: 'Convert Excel to PDF without losing formatting: keep column widths, headers and number formats, stop columns being cut off, and fit a wide sheet on the page.',
    h1: 'How to Convert Excel to PDF Without Losing Formatting.',
    readTime: '7 min read',
    publishDate: 'July 10, 2026',
    relatedTools: ['excel-to-pdf', 'xls-to-pdf', 'csv-to-pdf', 'split-excel', 'merge-excel'],
    relatedGuides: ['merge-multiple-pdf-files', 'pdf-to-word-without-losing-formatting', 'xlsx-vs-xls-vs-csv', 'csv-to-json'],
    intro: 'A spreadsheet is an endless grid; a PDF is a fixed page. That mismatch is why columns get cut off, headers stop repeating and number formats come out wrong. Here is how to convert Excel to PDF without losing formatting — and what to change in the sheet first when a workbook is too wide for any page.',
    contentHtml: `
      <h2>The Layout Gap: Sheets vs. Fixed Page Sizes</h2>
      <p>Excel sheets are infinite grids designed to grow both horizontally and vertically. PDF files, however, utilize a fixed, print-ready document format (typically standard A4 or Letter sizes). When you convert a spreadsheet to a PDF, the conversion engine must slice the grid into pages. If a table has more columns than the page width allows, the extra columns are pushed to additional pages, creating a disjointed layout.</p>

      <h2>Key Challenges in Excel to PDF Conversion</h2>
      <ul>
        <li><strong>Horizontal Spillover:</strong> Wide spreadsheets often split columns across separate sheets of paper, making the table unreadable.</li>
        <li><strong>Font and Gridline Alignments:</strong> Text wrapping can break table rows, causing overlapping columns.</li>
        <li><strong>Hidden Information:</strong> Cells that look tidy on screen are not necessarily tidy on paper — a hidden column still takes up width in most converters, and cell comments or notes have no place in a fixed PDF. Formulas are the exception: a PDF shows the value each cell displays, not the formula behind it.</li>
      </ul>

      <h2>Scale-to-Fit: The Three Settings That Stop Cut-Offs</h2>
      <p>Almost every "my columns got cut off" problem is solved by three settings inside Excel (or LibreOffice/Google Sheets) <em>before</em> you convert. Set them once in the source file and every future export stays clean:</p>
      <ul>
        <li><strong>Orientation → Landscape.</strong> Under Page Layout, switch wide tables to landscape. A standard A4 portrait page fits roughly 8–9 typical columns; landscape fits 12–14. This single change fixes the majority of cut-off complaints.</li>
        <li><strong>Scaling → "Fit All Columns on One Page."</strong> In Excel's Page Setup, this shrinks the sheet's width to the page width while letting rows continue onto following pages — exactly what you want for long tables. Avoid "Fit Sheet on One Page" for anything longer than ~50 rows, because it shrinks text until it is unreadable.</li>
        <li><strong>Margins → Narrow.</strong> Default margins waste around 2 cm on either side. Narrow margins buy back an extra column or two of usable width.</li>
      </ul>
      <p>If your table is still too wide after all three — say a 30-column financial export — the honest answer is that no page size can hold it legibly. Split the data instead: hide non-essential columns before exporting, or break the workbook into logical parts with our <a href="/split-excel/">Split Excel tool</a> and convert each part separately.</p>

      <h2>Repeating Headers and Page Breaks for Long Tables</h2>
      <p>A multi-page PDF where only page one shows the column names is painful to read. When ConvertOcean builds the PDF, this is handled for you: leave <em>First row is a header</em> ticked and the shaded header row repeats at the top of every page the table flows onto. If you are exporting from Excel itself, set Print Titles (Page Layout → Print Titles → "Rows to repeat at top") because Excel needs to be told; ConvertOcean does not read Excel's print titles, print areas, or manual page breaks — it repeats the header row based on the checkbox and lets each sheet start on its own page.</p>

      <h2>Step-by-Step: Converting Excel to PDF Securely on ConvertOcean</h2>
      <p>ConvertOcean parses and renders spreadsheet data locally on your device. Follow these steps for clean conversions:</p>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Choose Your File</h3>
        <p>Go to the <a href="/excel-to-pdf/">Excel to PDF Converter</a>. Drop your XLS, XLSX, or CSV file (up to 25 MB). The file parses entirely inside sandboxed browser memory; a password-protected workbook cannot be read and must be unlocked first.</p>

        <h3>Step 2: Check the Preview and Options</h3>
        <p>Every non-empty sheet in the workbook appears as a tab in the preview and is included in the PDF by default. Three checkboxes sit above the preview: <em>First row is a header</em> (on by default), <em>Landscape orientation</em> (on by default), and <em>Include all sheets</em> (on by default). You do not need to set a print area in Excel first: the converter reads the workbook's own column widths and maps them to the table columns. Hidden sheets are included too, so delete any sheet you do not want to share, or untick <em>Include all sheets</em> to export only the sheet you are previewing.</p>

        <h3 style="margin-top: 0;">Step 3: Understand the Page Layout</h3>
        <p>The converter builds A4 pages with 30-point margins on every side. The first row, when marked as a header, is shaded light grey and bold and repeats at the top of every page the table continues onto. Long cell text wraps inside its column instead of running off the edge, and when the workbook's declared column widths exceed the page width they are scaled down together so the whole sheet fits sideways — nothing is clipped. Rows are never squeezed onto a single page; a long sheet flows onto as many pages as it needs, and each worksheet starts on a fresh page with its name above the table when the workbook has more than one sheet.</p>

        <h3 style="margin-top: 0;">Step 4: Download PDF</h3>
        <p>Click "Convert & Download PDF" to save the formatted document directly to your device. Every cell prints the value Excel saved for it, never the formula text; comments, notes, images, charts, macros, and conditional formatting do not carry over. The PDF text is real selectable text rather than a screenshot. No data is sent over the network. If the finished PDF exceeds an email or portal limit, run it through <a href="/compress-pdf/">Compress PDF</a>.</p>
      </div>

      <h2>What Carries Over — and What Does Not</h2>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Item</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Behaviour in the converter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Cell values &amp; number formats</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Uses the displayed value (formatted dates, currency, decimals), not raw serials or formulas</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Column widths</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Read from the workbook and applied; scaled together if wider than the page</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Cell fills</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Background fills are read from the .xlsx styles and repainted, with light text on dark fills</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Sheet structure</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">All sheets with data included by default, hidden sheets too; each starts on a new page</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Not carried over</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Formulas, cell comments/notes, embedded charts and images, conditional formatting, macros, pivot interactivity, Excel print areas and manual page breaks</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Limits</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">.xlsx, .xls, or .csv up to 25 MB; password-protected workbooks must be unlocked first</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Best Practices for Clean PDF Output</h2>
      <p>Avoid column formatting issues by following these pre-conversion formatting practices in your spreadsheet application:</p>
      <ul>
        <li><strong>Use Landscape Orientation:</strong> Because tables read horizontally, the landscape option is on by default and gives about 782 points of usable width against 535 in portrait. For a narrow three- or four-column list, switch landscape off so portrait uses the height better and prints larger text.</li>
        <li><strong>Delete what you do not want converted:</strong> a print area set in Excel does <em>not</em> carry over — the converter reads each sheet's used range, so anything holding a value is included. Hiding a row or column does not remove it either. Delete the helper rows and columns first, or pull the sheet you want out with <a href="/split-excel/">Split Excel</a>.</li>
        <li><strong>Auto-Fit Column Widths:</strong> Double-click column borders to auto-fit text. The converter honours the resulting column widths and scales them together to fit the page — a wide label column stays wide next to narrow numeric ones instead of every column being forced to equal width.</li>
      </ul>

      <h2>CSV Files: The Special Case</h2>
      <p>CSV files convert to PDF too, but they behave differently from XLSX: a CSV stores <em>only raw values</em> — no column widths, no bold headers, no cell colors, no number formats. Whatever formatting you see when a spreadsheet app opens the CSV was generated on the fly and is not in the file. When converting CSV directly, the converter treats every field as text — so leading-zero codes such as <code>0044123456</code> stay exactly as written instead of being turned into numbers — auto-detects the delimiter (comma, semicolon, tab, or pipe), and applies its own clean table styling: the first row is shaded and bold by default, long text wraps, and columns size to their content. That is usually fine for data dumps and reports; if you need custom styling (colored headers, currency formats), open the CSV in a spreadsheet first, format it, save as XLSX, and convert that. For plain data-to-document jobs, our dedicated <a href="/csv-to-pdf/">CSV to PDF converter</a> handles the direct route.</p>

      <h2>Multi-Sheet Workbooks: Split or Combine First</h2>
      <p>Two workflow tips for bigger workbooks:</p>
      <ul>
        <li><strong>Only need one sheet as PDF?</strong> Extract it first with the <a href="/split-excel/">Split Excel tool</a>, which breaks a workbook into individual sheet files — then convert just the one you need.</li>
        <li><strong>Combining monthly reports?</strong> Merge the source workbooks with <a href="/merge-excel/">Merge Excel</a> before converting. Each source worksheet is kept as its own tab, so the single PDF has one section per worksheet in tab order instead of separate files to stitch afterwards. (If you already have separate PDFs, <a href="/merge-pdf/">Merge PDF</a> joins them.)</li>
        <li><strong>Workbook too heavy to convert?</strong> If the source is bloated by formatting on empty cells or large embedded screenshots, shrink it first with <a href="/compress-excel/">Compress Excel</a>, then convert.</li>
      </ul>

      <h2>Troubleshooting Quick Reference</h2>
      <ul>
        <li><strong>Columns cut off on the right</strong> → not in ConvertOcean: it scales columns together whenever the workbook widths exceed the page. If a sheet is so wide that the scaled text is tiny, delete helper columns or split it before converting. For Excel's own export, switch to landscape and "Fit All Columns on One Page."</li>
        <li><strong>Text too small to read</strong> → you forced a long table onto one page. In ConvertOcean, keep landscape on and delete columns you do not need; in Excel, avoid "Fit Sheet on One Page" and let rows flow to more pages.</li>
        <li><strong>Numbers show as #####</strong> → this happens in Excel's own rendering when a column is too narrow; auto-fit the column width in the source. ConvertOcean wraps text instead of printing hash marks.</li>
        <li><strong>Headers missing after page 1</strong> → in ConvertOcean, tick <em>First row is a header</em> (it repeats automatically). In Excel's own export, set Print Titles → "Rows to repeat at top."</li>
        <li><strong>Empty pages at the end</strong> → stray formatting in far-away cells; the converter already drops trailing rows and columns that hold no value, so this is rarer here than in Excel's own export. If it still happens, select the unused columns and rows and delete them. Setting a print area will not help, because it is not read.</li>
      </ul>

      <h2>Why Keep Spreadsheet Data Private?</h2>
      <blockquote>
        <strong>Caution: Financial sheets contain trade secrets.</strong> Uploading company budgets, invoice calculations, or employee salaries to cloud-based converters exposes your raw business data. ConvertOcean processes everything client-side, keeping your commercial data secure on your local device.
      </blockquote>
    `,
    faqs: [
      {
        question: 'Why does my PDF cut off columns on the right side?',
        answer: 'This occurs because the columns exceed the page width of the PDF. To resolve this, adjust your page setup to landscape or scale your column widths to fit before converting.'
      },
      {
        question: 'Are sheet formulas visible in the generated PDF?',
        answer: 'No. The converter prints the value Excel saved for each cell and never the formula text, so the calculation logic stays private. If you change a formula in Excel, re-save the workbook so the stored value is current before converting.'
      },
      {
        question: 'Can I convert CSV text files to PDF using this tool?',
        answer: 'Yes. CSV files are parsed as plain text with automatic delimiter detection (comma, semicolon, tab, or pipe), so leading zeros stay intact, and the first row is treated as a header by default. The converter applies clean default table styling; for custom colors or number formats, save the file as XLSX first.'
      },
      {
        question: 'How do I convert only one worksheet from a multi-sheet workbook?',
        answer: 'Split the workbook into individual sheet files first with Split Excel, then convert just the sheet you need — that also keeps the output PDF smaller. Setting a print area does not work: the converter reads the used range of each sheet and includes every sheet in the workbook by default.'
      },
      {
        question: 'Why is the text in my converted PDF too small to read?',
        answer: 'This happens when a long table is forced onto a single page with "Fit Sheet on One Page" scaling. Use "Fit All Columns on One Page" instead — it fits the table width to the page while letting rows continue across multiple pages at a readable size.'
      }
    ]
  },
  {
    slug: 'how-ocr-works',
    title: 'How OCR Works: Extracting Text From Images | ConvertOcean',
    description: 'Understand the optical character recognition (OCR) pipeline. Learn how machines identify, isolate, and digitize text characters from images and screenshots.',
    h1: 'How OCR Extracts Text From Images.',
    readTime: '6 min read',
    publishDate: 'June 20, 2026',
    relatedTools: ['image-to-text'],
    relatedGuides: ['png-vs-jpg'],
    intro: 'Optical Character Recognition (OCR) converts static image pixels into editable text strings. Explore the detailed processing steps that happen behind the scenes when a computer reads a document.',
    contentHtml: `
      <h2>The Challenge: From Pixels to Vector Text</h2>
      <p>To a computer, a scanned document or screenshot is a grid of colored pixels. It has no understanding of letter shapes or word boundaries. OCR bridges this gap by analyzing dark and light patterns in an image to identify characters (like letters, numbers, and punctuation) and compile them into digital text formats.</p>

      <h2>The Step-by-Step OCR Pipeline</h2>
      <p>Modern OCR engines, such as Tesseract.js (which runs locally on ConvertOcean), parse image data using a series of processing steps:</p>
      
      <h3>1. Image Pre-Processing</h3>
      <p>Before recognizing letters, the engine cleans up the image to improve scanning accuracy:</p>
      <ul>
        <li><strong>Binarization:</strong> The engine converts the image to monochrome (pure black and white pixels), removing colored backgrounds and shadows.</li>
        <li><strong>Deskewing:</strong> If the document was scanned crookedly, the engine rotates the canvas to align text lines horizontally.</li>
        <li><strong>Noise Removal:</strong> Speckles and dust artifacts are cleaned up to prevent false character readings.</li>
      </ul>

      <h3>2. Layout Analysis (Segmentation)</h3>
      <p>The engine parses the page structure to isolate text regions from illustrations. It groups text into distinct columns, paragraphs, lines, and individual word blocks.</p>

      <h3>3. Character Recognition</h3>
      <p>Older OCR engines recognised one character at a time, in two ways:</p>
      <ul>
        <li><strong>Matrix Matching:</strong> comparing each character's shape against stored templates of known glyphs. This works for standard fonts but fails on unfamiliar ones and on distorted scans.</li>
        <li><strong>Feature Detection:</strong> breaking a character into strokes, loops and intersections. An uppercase "H" is two vertical lines joined by a horizontal bar, whatever the font.</li>
      </ul>
      <p>Tesseract 4 and later, the version ConvertOcean runs, works differently: a neural network (an LSTM) reads a whole line of text at once, the way you read a word rather than spelling it out. That is why it copes far better with unusual fonts and with letters that touch.</p>

      <h3>4. Post-Processing & Dictionary Checks</h3>
      <p>A language model then weighs the likely readings against the language's vocabulary, so an ambiguous "c0nvert" is more likely to come out as "convert". It is a tie-breaker, not a spell-checker: a clearly read but misspelled word stays as it was printed.</p>

      <h2>Step-by-Step: Extracting Text on ConvertOcean</h2>
      <p>ConvertOcean runs Tesseract.js, a WebAssembly build of the Tesseract engine, directly in your browser. Here is how it works:</p>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Choose a Scan or Screenshot</h3>
        <p>Go to the <a href="/image-to-text/">Image to Text OCR</a> tool and choose an image, up to 15 MB. It is opened by your browser and stays on your device.</p>

        <h3>Step 2: Recognition Runs on Your Device</h3>
        <p>The first run downloads the engine and its language data, which takes a moment; recognition then uses your own processor. The image is never sent to an OCR service.</p>

        <h3>Step 3: Review and Copy</h3>
        <p>The recognised text appears in a text box. Read it through before using it — OCR is never perfect — then copy or download it.</p>
      </div>

      <h2>Factors That Affect OCR Accuracy</h2>
      <p>Ensure high-quality text extraction by matching these parameters:</p>
      <ul>
        <li><strong>Image Resolution:</strong> Source scans should be at least 300 DPI for clear character rendering.</li>
        <li><strong>High Contrast:</strong> Sharp black text on clean white backgrounds yields the highest recognition rates.</li>
        <li><strong>Standard Fonts:</strong> Standard typefaces like Times New Roman, Arial, or Calibri scan much better than cursive fonts or handwriting.</li>
      </ul>
    `,
    faqs: [
      {
        question: 'Can OCR read handwritten notes?',
        answer: 'Standard OCR engines are optimized for typed and printed fonts. While they can scan neat handwriting, recognition accuracy is significantly lower compared to printed documents.'
      },
      {
        question: 'Does my image upload to a cloud service for text extraction?',
        answer: 'No. ConvertOcean processes OCR client-side using Tesseract.js WebAssembly. All pixel parsing and character recognition run locally in your browser memory.'
      },
      {
        question: 'Why does the OCR output contain random characters like "@" or "|"?',
        answer: 'This is usually caused by noise in the image, low resolution, or background graphics that the engine misinterprets as text strokes.'
      }
    ]
  },
  {
    slug: 'how-to-calculate-profit-margin',
    title: 'How to Calculate Profit Margin: Formula & Examples | ConvertOcean',
    description: 'Learn how to calculate gross and net profit margin step by step — the formula, worked examples, margin vs markup explained, and what counts as a good margin.',
    h1: 'How to Calculate Profit Margin (Formula + Examples).',
    readTime: '7 min read',
    publishDate: 'July 8, 2026',
    relatedTools: ['profit-margin-calculator', 'break-even-calculator', 'percentage-calculator', 'sales-tax-calculator', 'invoice-generator'],
    relatedGuides: ['how-to-calculate-break-even-point', 'us-sales-tax-by-state'],
    intro: 'Profit margin tells you what share of every sale you actually keep after costs — and it is the single most common number small businesses get wrong. This guide walks through the formula step by step, with worked examples for product and service businesses, and explains the margin-versus-markup trap that leads to underpricing.',
    contentHtml: `
      <h2>What Profit Margin Actually Tells You</h2>
      <p>Profit margin is the percentage of your selling price that is profit. If your margin is 40%, then for every $100 a customer pays you, $40 stays with you and $60 covers what it cost to deliver the product or service. It is a <em>ratio</em>, not a dollar amount — which is exactly why it is so useful: it lets you compare a $10 product against a $10,000 contract on equal terms, and it tells you instantly whether a price rise, a discount, or a supplier change is helping or quietly draining your business.</p>
      <p>There are three variants you will meet in practice:</p>
      <ul>
        <li><strong>Gross profit margin</strong> — only subtracts the direct cost of the goods or service sold (materials, manufacturing, wholesale price). This is what most pricing decisions use.</li>
        <li><strong>Operating margin</strong> — also subtracts running costs like rent, salaries, software, and marketing.</li>
        <li><strong>Net profit margin</strong> — subtracts <em>everything</em>, including interest and taxes. This is the "what actually ends up in the bank" number.</li>
      </ul>

      <h2>The Profit Margin Formula</h2>
      <p>The core formula is the same for all three variants — only what you count as "cost" changes:</p>
      <blockquote>
        <strong>Profit Margin (%) = ((Revenue − Cost) ÷ Revenue) × 100</strong>
      </blockquote>
      <p>Three steps, every time:</p>
      <ul>
        <li><strong>Step 1 — Find your profit:</strong> subtract total cost from the selling price (Revenue − Cost).</li>
        <li><strong>Step 2 — Divide by revenue:</strong> divide that profit by the <em>selling price</em>, not the cost. This is the step people get wrong.</li>
        <li><strong>Step 3 — Multiply by 100</strong> to express it as a percentage.</li>
      </ul>

      <h2>Worked Example 1: A Product Business</h2>
      <div class="content-card">
        <p style="margin-top: 0;">Say you make candles. Materials, packaging, and shipping cost <strong>$12.50</strong> per unit, and you sell each candle for <strong>$30.00</strong>.</p>
        <p><code>Profit = $30.00 − $12.50 = $17.50</code><br/>
        <code>Margin = ($17.50 ÷ $30.00) × 100 = 58.33%</code></p>
        <p style="margin-bottom: 0;">You keep about 58 cents of every sales dollar. Note that the same numbers give a <strong>markup</strong> of ($17.50 ÷ $12.50) × 100 = <strong>140%</strong> — a very different figure, from the same sale. More on that trap below.</p>
      </div>

      <h2>Worked Example 2: A Freelancer or Service Business</h2>
      <div class="content-card">
        <p style="margin-top: 0;">Service businesses have costs too, even without inventory. Suppose a freelance designer bills <strong>$4,800</strong> in a month, and spends <strong>$350</strong> on software, <strong>$600</strong> on an outsourced subcontractor, and <strong>$350</strong> on payment-processing fees and advertising — <strong>$1,300</strong> total.</p>
        <p><code>Profit = $4,800 − $1,300 = $3,500</code><br/>
        <code>Margin = ($3,500 ÷ $4,800) × 100 ≈ 72.9%</code></p>
        <p style="margin-bottom: 0;">High margins are normal in services — but so are forgotten costs. If this designer ignored the processing fees and ads, they would report a flattering number and misprice their next retainer.</p>
      </div>

      <h2>Gross, Operating and Net Margin on One P&amp;L</h2>
      <p>The three margins are easiest to understand when you compute them from the same income statement. Suppose a small design studio bills <strong>$120,000</strong> in a year, spends <strong>$48,000</strong> on subcontractors and production costs, <strong>$42,000</strong> on rent, salaries, software and marketing, and <strong>$8,000</strong> on interest and income tax:</p>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Line</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Amount</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Margin</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What it answers</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Revenue</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$120,000</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">—</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Total sales before costs</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Gross profit</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$72,000</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">60.0%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Is the product itself priced well? ($72,000 ÷ $120,000)</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Operating profit</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$30,000</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">25.0%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Does the business cover its running costs? ($30,000 ÷ $120,000)</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Net profit</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$22,000</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">18.3%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What actually remains after everything? ($22,000 ÷ $120,000)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>A business can look excellent at the gross line and still lose money once rent, salaries and acquisition costs are counted. That is why comparing your gross margin with a software company's gross margin says almost nothing about whether either business is healthy — compare the same margin level against the same kind of company.</p>

      <h2>Working Backwards: Price from a Target Margin</h2>
      <p>The most practical use of margin math is setting a price. The formula is <strong>not</strong> "cost plus margin percent" — that gives you markup. To hit a true margin target:</p>
      <blockquote>
        <strong>Selling Price = Cost ÷ (1 − Desired Margin ÷ 100)</strong>
      </blockquote>
      <p>Example: your product costs <strong>$45.00</strong> and you want a <strong>35%</strong> margin. Price = $45 ÷ (1 − 0.35) = $45 ÷ 0.65 = <strong>$69.23</strong>. Check it: profit is $24.23, and $24.23 ÷ $69.23 = 35% exactly. If you had instead added 35% <em>to the cost</em> ($60.75), your real margin would be only 25.9% — nearly ten points below target. Our <a href="/profit-margin-calculator/">Profit Margin Calculator</a> has a dedicated mode for this reverse calculation, and shows the formula with every result.</p>

      <h2>Margin vs. Markup: The Trap That Causes Underpricing</h2>
      <p>Margin divides profit by <em>revenue</em>; markup divides profit by <em>cost</em>. Because cost is always the smaller base, markup is always the bigger-sounding number:</p>
      <ul>
        <li>A <strong>50% markup</strong> is only a <strong>33.3% margin</strong>.</li>
        <li>A <strong>100% markup</strong> is a <strong>50% margin</strong>.</li>
        <li>A <strong>50% margin</strong> requires a <strong>100% markup</strong>.</li>
      </ul>
      <p>The danger is asymmetric: if a supplier tells you "the standard markup in this category is 80%" and you enter 80 into a <em>margin</em> field, you will underprice every unit you sell. When in doubt, compute both — the calculator reports margin and markup side by side for exactly this reason.</p>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Target margin</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Markup on cost needed</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Price on a $60 cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">20%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">25.0%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$75.00</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">30%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">42.9%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$85.71</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">40%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">66.7%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$100.00</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">50%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">100.0%</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">$120.00</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What Is a "Good" Profit Margin?</h2>
      <p>Honest answer: it depends heavily on your industry, and any universal number is a rough compass, not a rule. That said, a widely used rule of thumb for <em>net</em> margin in small businesses is that around <strong>10% is typical, 20% is strong, and 5% is thin</strong>. Gross margins vary far more: grocery and hardware retail often run single-digit net margins on enormous volume, restaurants commonly land in the 3–9% range, while software and digital services can carry 70%+ gross margins because each additional sale costs little to deliver. Compare yourself against your own sector — and against your own last quarter — rather than a global average.</p>

      <h2>Common Mistakes to Avoid</h2>
      <ul>
        <li><strong>Dividing by cost instead of revenue.</strong> That computes markup, not margin (see above).</li>
        <li><strong>Forgetting invisible costs.</strong> Payment processors typically take 2–3%, and shipping, returns, refunds, and free samples are all real costs of goods sold. Leaving them out overstates your margin.</li>
        <li><strong>Mixing tax-inclusive and tax-exclusive prices.</strong> If your shelf price includes sales tax or GST/VAT, strip the tax out before computing margin — the tax portion was never yours. Our <a href="/sales-tax-calculator/">Sales Tax Calculator</a> has a reverse mode that back-calculates the pre-tax price from a gross total.</li>
        <li><strong>Setting margins once and never revisiting.</strong> Supplier prices creep. A margin computed on last year's costs is a fiction — recheck whenever input costs change, and track the percentage change with the <a href="/percentage-calculator/">Percentage Calculator</a>.</li>
      </ul>

      <h2>Putting It Into Practice</h2>
      <p>Once your margins are set, the day-to-day work is applying them consistently: quote prices that hit your target margin, add the correct tax at billing time, and invoice cleanly — our <a href="/invoice-generator/">Invoice Generator</a> compiles itemized PDF invoices locally in your browser, so client and pricing data never leave your device. Margin also feeds directly into volume planning: your per-unit margin determines how many sales cover your fixed costs each month, a number the <a href="/break-even-calculator/">Break-Even Calculator</a> computes from your costs and price. Like every ConvertOcean tool, the <a href="/profit-margin-calculator/">Profit Margin Calculator</a> runs 100% client-side: your costs, prices, and margins are never uploaded anywhere.</p>
    `,
    faqs: [
      {
        question: 'What is the formula for calculating profit margin?',
        answer: 'Profit Margin (%) = ((Revenue − Cost) ÷ Revenue) × 100. Subtract your total cost from the selling price to get profit, divide that profit by the selling price (not the cost), then multiply by 100. For example, an item costing $60 and selling for $100 has a margin of (40 ÷ 100) × 100 = 40%.'
      },
      {
        question: 'What is the difference between profit margin and markup?',
        answer: 'Margin divides profit by revenue; markup divides profit by cost. The same sale always produces a higher markup number than margin — a $40 profit on a $100 sale is a 40% margin but a 66.7% markup. Confusing the two leads to systematic underpricing.'
      },
      {
        question: 'What is a good profit margin for a small business?',
        answer: 'It varies significantly by industry, but a common rule of thumb for net margin is that roughly 10% is typical, 20% is strong, and 5% is thin. Retail and food businesses normally run lower margins on higher volume, while services and software run much higher. Benchmark against your own sector rather than a universal number.'
      },
      {
        question: 'How do I calculate a selling price from a desired profit margin?',
        answer: 'Use Selling Price = Cost ÷ (1 − Desired Margin ÷ 100). For a $45 cost and a 35% target margin: $45 ÷ 0.65 = $69.23. Do not simply add the margin percentage on top of cost — that produces a markup and results in a lower real margin than you intended.'
      },
      {
        question: 'Is profit margin calculated before or after tax?',
        answer: 'Gross and operating margins are calculated before income tax; net profit margin is calculated after all expenses including tax. Whichever you use, be consistent — and if your selling prices include sales tax, GST, or VAT, remove the tax portion first, because that money is collected for the tax authority and was never revenue you keep.'
      },
      {
        question: 'What is the difference between gross, operating, and net profit margin?',
        answer: 'Gross margin subtracts only the direct cost of goods or services sold. Operating margin also subtracts running expenses such as rent, salaries, software, and marketing. Net margin subtracts everything, including interest and income tax. On $120,000 of revenue with $48,000 of direct costs, $42,000 of operating expenses, and $8,000 of interest and tax, the three margins are 60.0%, 25.0%, and 18.3%.'
      }
    ]
  },
  {
    slug: 'csv-to-json',
    title: 'How to Convert CSV to JSON: Developer Guide | ConvertOcean',
    description: 'When and how to convert CSV to JSON: header mapping, data types, delimiters, nested structures, and the parsing pitfalls that corrupt data — with examples.',
    h1: 'How to Convert CSV to JSON: A Developer Guide.',
    readTime: '6 min read',
    publishDate: 'July 9, 2026',
    relatedTools: ['csv-to-json', 'json-to-csv', 'json-formatter', 'xml-to-json', 'xlsx-to-json'],
    relatedGuides: ['convert-csv-to-json-in-code', 'json-syntax-errors', 'json-vs-csv-vs-xml'],
    intro: 'CSV and JSON solve different problems: one is a flat grid built for spreadsheets and database dumps, the other a typed, nested structure built for APIs and application code. This guide explains when converting between them makes sense, exactly how rows become objects, and the type-coercion and quoting pitfalls that silently corrupt data.',
    contentHtml: `
      <h2>Two Formats, Two Shapes of Data</h2>
      <p>A CSV file is a grid: one record per line, one value per column, with the first line usually acting as a header row. It has no hierarchy, no data types, and no official structure beyond "values separated by a delimiter." That simplicity is why every spreadsheet, database, and analytics platform can export it.</p>
      <p>JSON is the opposite: a typed, hierarchical format. Values can be strings, numbers, booleans, or null; objects can nest inside objects; arrays can hold anything. It is the native data language of JavaScript, REST APIs, and configuration files. Converting CSV to JSON is therefore not just a syntax swap — it is a translation from a flat, untyped grid into a typed, structured document, and every decision in that translation matters.</p>

      <h2>When Converting CSV to JSON Makes Sense</h2>
      <ul>
        <li><strong>Feeding data into a web application.</strong> JavaScript consumes JSON natively via <code>JSON.parse()</code> — no CSV-parsing library, no delimiter guessing.</li>
        <li><strong>Seeding an API or NoSQL database.</strong> Document stores like MongoDB and Firestore import JSON arrays directly; a converted CSV export gets you from spreadsheet to database in one step.</li>
        <li><strong>Mock data and fixtures.</strong> Turning a hand-maintained spreadsheet of test cases into a JSON fixture file keeps non-developers productive while the code consumes clean structured data.</li>
        <li><strong>Configuration migration.</strong> Legacy exports from ERP or CRM systems usually arrive as CSV; modern tooling almost always wants JSON.</li>
      </ul>
      <p>And when it does <em>not</em>: if humans need to read or edit the data in a spreadsheet, keep CSV (or convert JSON the other way with our <a href="/json-to-csv/">JSON to CSV converter</a>). CSV is also far more compact for very large, truly tabular datasets — JSON repeats every key name on every record.</p>

      <h2>How the Mapping Works: Headers Become Keys</h2>
      <p>The standard conversion treats the first CSV row as the key names and each subsequent row as one JSON object. Given this CSV:</p>
      <div class="content-card">
        <p style="margin-top: 0;"><code>id,name,city,active</code><br/>
        <code>1,Asha,Mumbai,true</code><br/>
        <code>2,Leo,"Berlin, DE",false</code></p>
        <p style="margin-bottom: 0;">…the converter produces:</p>
        <p style="margin-bottom: 0;"><code>[</code><br/>
        <code>&nbsp;&nbsp;{ "id": 1, "name": "Asha", "city": "Mumbai", "active": true },</code><br/>
        <code>&nbsp;&nbsp;{ "id": 2, "name": "Leo", "city": "Berlin, DE", "active": false }</code><br/>
        <code>]</code></p>
      </div>
      <p>Notice two things in that example. First, <code>"Berlin, DE"</code> survived intact: because the value contains a comma, the CSV wraps it in double quotes (the RFC 4180 quoting rule), and a correct parser respects that. Second, <code>1</code> and <code>true</code> came out as a number and a boolean — not strings — which brings us to the most important pitfall.</p>

      <h2>The Type Problem: Everything in CSV Is a String</h2>
      <p>CSV has no type system. <code>42</code>, <code>true</code>, and <code>2026-07-09</code> are all just text until something interprets them. Converters therefore apply <em>type inference</em> — and inference can guess wrong in ways that silently corrupt data:</p>
      <ul>
        <li><strong>Leading zeros disappear.</strong> A ZIP code <code>02139</code> or phone number inferred as a number becomes <code>2139</code>. IDs, postal codes, and phone numbers should stay strings.</li>
        <li><strong>Long numbers lose precision.</strong> JavaScript numbers are 64-bit floats; a 19-digit order ID will be rounded. Keep long identifiers as strings.</li>
        <li><strong>"true" the word vs. true the boolean.</strong> If a column legitimately contains the text "true" (say, a survey answer), boolean coercion changes its meaning.</li>
      </ul>
      <p>ConvertOcean's parser is deliberately conservative on the two precision traps: a numeric-looking value with a leading zero (<code>02139</code>, <code>0044</code>) or with more than 15 significant digits is kept as a string instead of becoming a JavaScript number, and a <code>true</code>/<code>false</code> cell becomes a real boolean. Plain decimals such as <code>42</code> or <code>-3.5</code> become numbers. ISO dates like <code>2026-07-09</code> are recognised internally, but for JSON output the converter writes the original date string exactly as it appeared in the CSV rather than converting it to a spreadsheet serial number — which is what an API consumer expects.</p>
      <p>The safe workflow: convert, then <em>inspect</em>. Paste the output into our <a href="/json-formatter/">JSON Formatter &amp; Validator</a> — it pretty-prints the structure, validates syntax, and makes a mis-typed column obvious in seconds.</p>

      <h2>Delimiters, Quoting, and Regional Gotchas</h2>
      <p>Not every "CSV" uses commas. Spreadsheets in much of Europe export with <strong>semicolons</strong> (because the comma is the decimal separator there), tab-separated files are common in data engineering, and pipes appear in log exports. A good converter auto-detects the delimiter; if your output collapses into one giant column, delimiter mismatch is almost always the cause. Quoting matters equally: values containing the delimiter, double quotes, or line breaks must be wrapped in double quotes, with inner quotes doubled (<code>""</code>). Hand-rolled parsers that just <code>split(",")</code> break on exactly these rows — usually the ones with real-world addresses or names.</p>
      <p>Regional number formatting is the other trap. In a semicolon-delimited export from Excel in much of Europe, the comma is the decimal mark: <code>12,5</code> means 12.5. ConvertOcean switches its number parsing when the detected delimiter is a semicolon, so <code>12,5</code> becomes <code>12.5</code> and <code>1.234,56</code> becomes <code>1234.56</code>. In a comma-delimited file, a value like <code>1,440</code> is ambiguous — one thousand four hundred forty, or 1.44? — so it stays as text instead of being guessed.</p>

      <h2>Nested JSON and Flattening</h2>
      <p>CSV cannot represent nesting, so the common bridge is <strong>dot notation</strong>. When you convert JSON <em>to</em> CSV, a nested object such as <code>{"user":{"name":"Asha"}}</code> is flattened into a column called <code>user.name</code>. ConvertOcean's <a href="/json-to-csv/">JSON to CSV converter</a> works this way; deeply nested arrays do not flatten cleanly and are the usual reason a round-trip loses shape.</p>
      <p>In the other direction, ConvertOcean's <a href="/csv-to-json/">CSV to JSON converter</a> keeps column names literal: a header called <code>user.name</code> becomes the single flat key <code>"user.name"</code>, not a nested <code>{"user":{"name":…}}</code> object. That is deliberate — plenty of real headers contain dots for other reasons (<code>first.name</code>, <code>version.2</code>), and silently splitting them would change your keys. If your application needs nested objects, reshape the flat rows with a short script after conversion, and inspect the result in the JSON Formatter first.</p>

      <h2>Step-by-Step: Converting CSV to JSON on ConvertOcean</h2>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Open the converter</h3>
        <p>Go to the <a href="/csv-to-json/">CSV to JSON converter</a>. Everything runs client-side in your browser — the file is never uploaded.</p>
        <h3>Step 2: Drop in your CSV</h3>
        <p>Drag the file into the drop zone. The parser auto-detects comma, semicolon, tab, and pipe delimiters, and reads the header row as key names.</p>
        <h3>Step 3: Review the output</h3>
        <p>Check the generated array: spot-check a row with quotes or special characters, and verify numeric-looking identifiers kept their leading zeros.</p>
        <h3>Step 4: Download or copy</h3>
        <p>Save the .json file or copy it straight into your codebase. Because processing is local, even confidential exports (customer lists, financial dumps) stay on your machine.</p>
      </div>

      <h2>Common Pitfalls Checklist</h2>
      <ul>
        <li><strong>Excel's hidden BOM.</strong> "CSV UTF-8" exports from Excel start with an invisible byte-order mark that can glue itself to your first header (<code>ï»¿id</code>). A correct parser strips it; if your first key looks corrupted, this is why.</li>
        <li><strong>Trailing empty rows and columns.</strong> Spreadsheets happily export blank trailing rows, which become useless <code>{}</code> objects. Delete them before converting.</li>
        <li><strong>Inconsistent column counts.</strong> A row with more values than headers means an unquoted delimiter inside a value — fix the quoting at the source.</li>
        <li><strong>Very large files.</strong> Browser-based conversion holds the data in tab memory, and the tool accepts files up to 25 MB. Datasets up to roughly 100,000 rows convert in seconds; for multi-gigabyte exports, use a streaming pipeline instead.</li>
      </ul>

      <h2>Privacy: Why Client-Side Conversion Matters for Data Work</h2>
      <p>CSV exports are frequently the most sensitive files in a company — customer databases, payroll, sales pipelines. Uploading them to a random cloud converter hands that data to an unknown server. ConvertOcean parses and serializes entirely inside your browser sandbox: disconnect from the internet after the page loads and the <a href="/csv-to-json/">converter</a> keeps working. If your dataset needs restructuring first, the same applies to our <a href="/xml-to-json/">XML to JSON</a> and <a href="/json-to-csv/">JSON to CSV</a> tools.</p>
    `,
    faqs: [
      {
        question: 'Does converting CSV to JSON change my data types?',
        answer: 'It depends on the converter. ConvertOcean infers plain numeric values as numbers and true/false as booleans, but deliberately keeps values with leading zeros (such as ZIP code 02139) and numbers longer than 15 significant digits as strings so they are not stripped or rounded. ISO dates like 2026-07-09 also stay exact strings in the JSON output rather than becoming spreadsheet serial numbers. Always spot-check identifier columns after conversion and cast deliberately at import time if your schema needs something else.'
      },
      {
        question: 'How do I handle commas inside CSV values when converting?',
        answer: 'Values containing commas must be wrapped in double quotes in the source CSV (RFC 4180), e.g. "Berlin, DE". A standards-compliant parser then treats it as one value. If your converted JSON has values split across two keys, the source file is missing those quotes.'
      },
      {
        question: 'Can I convert nested JSON structures to CSV and back?',
        answer: 'Only in one direction on ConvertOcean. JSON to CSV flattens a nested object like {"user":{"name":"Asha"}} into a column named user.name, but CSV to JSON keeps headers literal: a user.name column becomes a flat key called "user.name" rather than unfolding into nested objects. Deeply nested arrays do not round-trip cleanly either, so keep structures shallow if the data must move between a spreadsheet and code.'
      },
      {
        question: 'Why does my first column header look corrupted after converting an Excel CSV?',
        answer: 'Excel\'s "CSV UTF-8" export prepends an invisible byte-order mark (BOM). Parsers that do not strip it attach it to the first header name. ConvertOcean\'s parser strips the BOM automatically; if you see characters like ï»¿ in output from other tools, that is the cause.'
      },
      {
        question: 'Is there a file size limit for browser-based CSV to JSON conversion?',
        answer: 'The tool accepts CSV files up to 25 MB, and the practical limit within that is your device\'s RAM because the whole file is processed in browser tab memory. Tabular exports up to roughly 100,000 rows convert in seconds on a typical machine. For multi-gigabyte datasets, a streaming command-line pipeline is the better tool.'
      }
    ]
  },
  {
    slug: 'how-to-calculate-break-even-point',
    title: 'Break-Even Point Formula: How to Calculate It | ConvertOcean',
    description: 'The break-even point formula step by step — contribution margin, a worked café example, target-profit volumes, and the three levers that lower your break-even.',
    h1: 'How to Calculate Break-Even Point (Formula + Examples).',
    readTime: '6 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['break-even-calculator', 'profit-margin-calculator', 'percentage-calculator', 'invoice-generator'],
    relatedGuides: ['how-to-calculate-profit-margin'],
    intro: 'Break-even point is the sales volume where your revenue exactly covers your costs — the most important number a new business can know, and one of the easiest to calculate once you split your costs correctly. This guide works through the formula with a café example, shows how to plan for a target profit, and covers the three levers that bring a too-high break-even down.',
    contentHtml: `
      <h2>The Break-Even Formula</h2>
      <blockquote><strong>Break-Even Units = Fixed Costs ÷ (Price per Unit − Variable Cost per Unit)</strong></blockquote>
      <p>The bracket has its own name — <strong>contribution margin</strong> — because it is what each sale contributes toward covering your fixed costs. Once cumulative contributions equal your fixed costs, you have broken even; every unit after that is profit.</p>
      <p>Everything therefore depends on classifying costs correctly:</p>
      <ul>
        <li><strong>Fixed costs</strong> do not change with sales volume: rent, salaries, insurance, equipment leases, software subscriptions.</li>
        <li><strong>Variable costs</strong> occur per unit sold: ingredients or materials, packaging, payment-processing fees, sales commissions.</li>
      </ul>
      <p>Watch for costs with both parts — a card processor's monthly fee is fixed while its per-transaction percentage is variable. Split them, or your break-even will look better than it is.</p>

      <h2>Worked Example: A Small Café</h2>
      <div class="content-card">
        <p style="margin-top: 0;">A café pays <strong>₹60,000</strong> a month in rent, wages, and utilities (fixed). An average customer order sells for <strong>₹250</strong> and costs <strong>₹100</strong> in ingredients, packaging, and card fees (variable).</p>
        <p><code>Contribution margin = ₹250 − ₹100 = ₹150 per order</code><br/>
        <code>Break-even = ₹60,000 ÷ ₹150 = 400 orders per month</code></p>
        <p style="margin-bottom: 0;">That is roughly <strong>14 orders a day</strong> — a number the whole team can track on a whiteboard. Order 401 each month is where profit begins.</p>
      </div>

      <h2>Planning for Profit, Not Just Survival</h2>
      <p>Breaking even is the floor, not the goal. To find the volume that delivers a target profit, add the target to your fixed costs:</p>
      <blockquote><strong>Required Units = (Fixed Costs + Target Profit) ÷ Contribution Margin</strong></blockquote>
      <p>For the café to bank ₹30,000 a month: (₹60,000 + ₹30,000) ÷ ₹150 = <strong>600 orders</strong>, or about 20 a day. Our <a href="/break-even-calculator/">Break-Even Calculator</a> has a dedicated target-profit mode that computes this instantly — and shows the substituted formula with every result.</p>

      <h2>Working Backwards: Required Price for a Sales Target</h2>
      <p>Sometimes the volume is the constraint — you know roughly how many jobs or units you can sell, and need the minimum price that covers costs. Rearrange the formula around price:</p>
      <blockquote><strong>Required Price = Variable Cost per Unit + (Fixed Costs ÷ Expected Units)</strong></blockquote>
      <p>If the café expects 300 orders a month, its fixed costs need ₹60,000 ÷ 300 = ₹200 of contribution per order. Adding the ₹100 variable cost gives a minimum break-even price of <strong>₹300 per order</strong>. Any price above that produces profit; below it, 300 orders will not cover the rent. The third mode of the <a href="/break-even-calculator/">calculator</a> solves this for you.</p>

      <h2>Applying It to a Service Business</h2>
      <p>The same formula works when the "unit" is a project rather than a product. Suppose a two-person design studio has <strong>$8,000</strong> a month in fixed costs (salaries, software, insurance, electricity), bills <strong>$2,500</strong> per project, and spends <strong>$700</strong> per project on a freelance subcontractor and stock assets. Contribution per project is $2,500 − $700 = <strong>$1,800</strong>. Break-even is $8,000 ÷ $1,800 = 4.44, rounded up to <strong>5 projects</strong> a month — about one a week. Adding a $2,000 monthly profit target gives ($8,000 + $2,000) ÷ $1,800 = 5.56, so <strong>6 projects</strong> are needed. Service businesses often forget the per-project delivery cost: without the $700 subcontractor, the studio would think 4 projects cover its overheads and miss the true break-even by a full project.</p>

      <h2>Three Levers When Break-Even Is Too High</h2>
      <ul>
        <li><strong>Raise the price.</strong> The most powerful lever, because every rupee of price increase flows straight into contribution margin. Moving the café's average order to ₹275 cuts break-even from 400 to 343 orders — a 14% reduction from a 10% price rise.</li>
        <li><strong>Cut variable cost per unit.</strong> Cheaper packaging or better supplier terms work the same way: ₹10 saved per order drops break-even to 375.</li>
        <li><strong>Cut fixed costs.</strong> The linear lever — 10% off the rent bill is 10% off the break-even volume. Powerful, but usually the hardest to move quickly.</li>
      </ul>
      <p>Because contribution margin sits in the denominator, small per-unit changes move the answer dramatically — which is why testing scenarios in the calculator beats guessing. Tax matters here too: if your selling price includes sales tax, GST, or VAT, use the pre-tax amount as your price, because the tax portion is collected for the tax authority. Our <a href="/sales-tax-calculator/">Sales Tax Calculator</a> can back it out, and the <a href="/guides/us-sales-tax-by-state/">US sales tax guide</a> lists combined rates by state.</p>

      <h2>Break-Even and Margin Work Together</h2>
      <p>Contribution margin per unit is the same arithmetic as gross profit per sale, so this guide pairs naturally with <a href="/guides/how-to-calculate-profit-margin/">how to calculate profit margin</a>: margin math sets your price, break-even math tells you whether the volume that price can attract will keep the lights on. Track month-over-month changes with the <a href="/percentage-calculator/">Percentage Calculator</a>, and when sales start flowing, bill them cleanly with the <a href="/invoice-generator/">Invoice Generator</a>. Like every ConvertOcean tool, the calculators run entirely in your browser — cost structures and margins are never uploaded.</p>
    `,
    faqs: [
      {
        question: 'What is the break-even point formula?',
        answer: 'Break-Even Units = Fixed Costs ÷ (Price per Unit − Variable Cost per Unit). The denominator is called contribution margin. For example, with ₹60,000 fixed costs, a ₹250 price, and ₹100 variable cost, break-even is ₹60,000 ÷ ₹150 = 400 units per month.'
      },
      {
        question: 'What is contribution margin?',
        answer: 'Contribution margin is what each sale contributes toward fixed costs after its own variable costs are paid: Price − Variable Cost per Unit. It can also be expressed as a ratio of price — a ₹150 contribution on a ₹250 price is a 60% contribution margin ratio.'
      },
      {
        question: 'How do I calculate break-even in revenue instead of units?',
        answer: 'Multiply break-even units by your price, or divide fixed costs by the contribution margin ratio. The café example: 400 orders × ₹250 = ₹100,000 of monthly revenue to break even.'
      },
      {
        question: 'What if my selling price is lower than my variable cost?',
        answer: 'Then no sales volume can ever break even — each additional sale increases the loss. The fix must come from raising the price or cutting the per-unit cost; scale alone cannot save a negative contribution margin.'
      },
      {
        question: 'Is break-even analysis accurate for service businesses?',
        answer: 'Yes — treat a billable project, client, or hour as the "unit." Monthly overheads are the fixed costs, delivery costs per engagement are the variable costs, and your typical fee is the price. The formula is unchanged.'
      },
      {
        question: 'How do I calculate the minimum price I need to charge?',
        answer: 'Required Price = Variable Cost per Unit + (Fixed Costs ÷ Expected Units). For example, with $5,000 of fixed costs, $14 variable cost per unit, and 250 expected sales, the required contribution is $20 per unit and the minimum break-even price is $34.00.'
      }
    ]
  },
  {
    slug: 'resize-photo-signature-for-online-forms',
    title: 'How to Resize a Photo & Signature for Online Forms | ConvertOcean',
    description: 'Step-by-step: resize your photo and signature to the exact pixels and KB size online forms demand (200×230, 20 KB, 140×60) — and fix the common rejections.',
    h1: 'How to Resize a Photo and Signature for Online Forms.',
    readTime: '6 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['image-resizer', 'jpeg-to-jpg', 'png-to-jpg', 'image-to-pdf', 'heic-to-jpg'],
    relatedGuides: ['png-vs-jpg'],
    intro: 'Exam portals, job applications, and government forms reject millions of photo uploads a day for the same three reasons: wrong pixel dimensions, file too large, or wrong file extension. This guide walks through the exact fix for each — from taking a usable photo to hitting a 20 KB limit without destroying quality.',
    contentHtml: `
      <h2>Why Forms Reject Photos: The Three Rules</h2>
      <p>Upload validators typically check three things, and fail your file if any one is off:</p>
      <ul>
        <li><strong>Pixel dimensions</strong> — many portals demand an exact size, commonly around <strong>200×230 px</strong> for photos and <strong>140×60 px</strong> for signatures (always confirm your specific portal's numbers).</li>
        <li><strong>File size</strong> — caps like <strong>20 KB, 50 KB, or 100 KB</strong>, sometimes with a minimum too (e.g. "between 20 KB and 50 KB").</li>
        <li><strong>Format and extension</strong> — usually JPG/JPEG; some validators literally check the extension spelling.</li>
      </ul>
      <p>A phone camera photo fails all three at once: it is thousands of pixels wide, several megabytes, and sometimes saved as HEIC or PNG. The workflow below fixes them in order.</p>

      <h2>Step 1: Take a Photo That Can Survive Resizing</h2>
      <p>Quality lost at capture cannot be recovered later. Shoot against a plain, light background in even lighting, hold the camera square-on (not tilted), and fill the frame with the subject — face for photos, ink on white paper for signatures. Crop away excess background before resizing so the subject stays large within the final small image.</p>

      <h2>Step 2: Resize to the Exact Pixels</h2>
      <p>Open the <a href="/image-resizer/">Image Resizer</a>, load your photo, and use <em>Resize by Dimensions</em>. The resizer accepts JPG, JPEG, PNG, and WebP inputs up to 15 MB. Click a preset — <strong>Form Photo 200×230</strong> or <strong>Signature 140×60</strong> — to fill both fields exactly; selecting a preset also turns the aspect-ratio lock off so the result is not forced back to the photo's original proportions. For a custom requirement, type the portal's exact width and height (1–10000 px are allowed). Leave <em>Lock ratio</em> on only when the form asks for a maximum width or height rather than exact dimensions; with it on, editing one field recalculates the other. The output format menu opens on your source's format — JPEG stays JPG/JPEG, PNG stays PNG (keeping transparency), WebP stays WebP — and you can switch it freely; JPG is the smallest choice for photos. The quality slider (30–100, default 90) applies to JPG, JPEG and WebP; PNG is lossless and hides the slider. Click <strong>Resize Image</strong>, check the Result line, then download — the file is saved as <code>your-photo-resized.jpg</code> (or the matching extension).</p>

      <h2>Step 3: Compress to the KB Limit</h2>
      <p>Switch to <em>Compress to File Size</em>, use a preset (10, 20, 50, 100, or 200 KB) or type the cap (minimum 2 KB), and the tool re-encodes to fit. Choosing this mode automatically switches a PNG output to JPG, because PNG has no quality dial and cannot be aimed at a byte target. The compress mode works in this order: it first tries maximum quality (98%) at the original dimensions. If that already fits under the cap, the result comes back smaller than the target at full resolution. If not, it binary-searches JPEG quality at the current size, and only shrinks the pixel dimensions if even minimum quality still overshoots. Two behaviors to understand:</p>
      <ul>
        <li>If your image is already smaller than the cap at maximum quality, the result will be <em>well under</em> the target — that is success, not failure. Forms only check that you are under the limit. The tool says so in the Result panel.</li>
        <li>If the form also demands exact minimum pixel dimensions and the compress mode had to downscale to hit the KB cap, check the Result dimensions. Raising the KB target slightly or starting from a larger, sharper source usually lets it fit at the required pixel size. If the form specifies a <em>minimum</em> file size and your file is below it, go back to dimensions mode and increase the pixel size — more pixels legitimately means more kilobytes.</li>
      </ul>

      <h2>Step 4: Get the Extension Right</h2>
      <p>Strict validators sometimes whitelist one literal spelling — accepting <code>.jpeg</code> but rejecting <code>.jpg</code>, or the reverse. The formats are identical; only the extension differs. Our <a href="/jpeg-to-jpg/">JPEG to JPG</a> tool works in both directions: a <code>.jpeg</code> input downloads as <code>.jpg</code>, and a <code>.jpg</code> input downloads as <code>.jpeg</code>. Use it when your file's extension is the wrong one — if the file already has the extension the form demands, no conversion is needed. If your source is a PNG screenshot or scan, convert it with <a href="/png-to-jpg/">PNG to JPG</a> first (transparent areas are flattened onto white) — JPG compresses photos far smaller. Both directions re-encode the image at high JPEG quality, so avoid converting the same photo back and forth repeatedly. The Image Resizer can also output JPEG directly by choosing the JPEG option in its format menu, saving a separate step.</p>

      <h2>A Worked Example: Exam Photo at 200×230 px and 20 KB</h2>
      <ol>
        <li>Open the <a href="/image-resizer/">Image Resizer</a> and load a recent phone photo with a plain background.</li>
        <li>Stay in <em>Resize by Dimensions</em>, click <strong>Form Photo 200×230</strong>, and check the output format says JPG.</li>
        <li>Click <strong>Resize Image</strong>. If the Result shows 200×230 px and ≤ 20 KB, download and you are done.</li>
        <li>If it is still above 20 KB, switch to <em>Compress to File Size</em>, click the <strong>20 KB</strong> preset, and click <strong>Resize Image</strong> again. Read the Result dimensions: if they are still at least the form's minimum, download. If compression shrank them too far, retake the photo with less background clutter or raise the KB target within the form's allowed range.</li>
        <li>Rename is not needed — the download keeps your base name plus <code>-resized</code>. Double-check the portal accepts <code>.jpg</code> before you choose the file in its form.</li>
      </ol>

      <h2>Troubleshooting Rejections</h2>
      <ul>
        <li><strong>"Invalid dimensions"</strong> after resizing — recheck the portal's spec; some want width×height, a few list height×width.</li>
        <li><strong>"File too small"</strong> — upscale dimensions (Step 3, second bullet).</li>
        <li><strong>Blurry result</strong> — the source was cropped too tight or shot in poor light; retake rather than upscale a bad image.</li>
        <li><strong>Documents wanted as PDF</strong> — some portals want supporting documents as one PDF; bundle photographed pages with <a href="/image-to-pdf/">Image to PDF</a>. If the portal also caps the PDF size, run the result through <a href="/compress-pdf/">Compress PDF</a>.</li>
      </ul>
      <p>Everything above runs in your browser — your photograph, signature, and ID documents are never uploaded to any server, which is exactly how identity documents should be handled.</p>
    `,
    faqs: [
      {
        question: 'How do I resize a photo to exactly 20 KB?',
        answer: 'Use a compress-to-file-size mode: enter 20 KB as the target and the tool binary-searches the JPEG quality (lowering dimensions only if needed) until the file fits just under 20 KB. Entering exact kilobytes by hand-tuning a quality slider is guesswork; targeting does it in one step.'
      },
      {
        question: 'What size should a photo be for online exam forms?',
        answer: 'Around 200×230 pixels and 20–50 KB is the most common requirement, with signatures around 140×60 pixels and 10–20 KB — but portals differ, so always use the exact numbers printed on your form\'s instructions.'
      },
      {
        question: 'Why does the form accept .jpeg but reject my .jpg file?',
        answer: 'Some upload validators check the literal extension string rather than the file contents. JPG and JPEG are the same format with two spellings, so re-encoding the file with the demanded extension (for example with a JPG-to-JPEG tool) satisfies the check without changing the image.'
      },
      {
        question: 'My file is below the form\'s minimum size — how do I make it bigger?',
        answer: 'Increase the pixel dimensions rather than padding the file: a larger width and height stores more pixel data, which raises the file size legitimately. Doubling both dimensions roughly triples to quadruples a JPEG\'s size.'
      },
      {
        question: 'Is it safe to upload my photo and signature to a resizing website?',
        answer: 'Only if the site processes images locally. ConvertOcean\'s resizer runs entirely in your browser — the photo never reaches a server — which matters for signatures and ID photos that could otherwise sit in an unknown server\'s storage.'
      },
      {
        question: 'Which output format should I pick for a form, JPG or PNG?',
        answer: 'Choose JPG (or JPEG if the form insists on that exact extension) for photographs and scanned signatures: it is far smaller and hits KB targets easily. PNG is lossless and better only when the form explicitly asks for PNG or when the source is a sharp graphic; note that Compress to File Size automatically switches PNG to JPG because PNG cannot be aimed at a byte cap.'
      },
      {
        question: 'Why did my resized image become 600×400 when I asked for 200×230?',
        answer: 'The aspect-ratio lock was on, so changing one field recalculated the other to preserve the photo\'s proportions. Click the Form Photo 200×230 preset or switch Lock ratio off, then enter the exact width and height the portal requires.'
      }
    ]
  },
  {
    slug: 'xlsx-vs-xls-vs-csv',
    title: 'XLSX vs XLS vs CSV: Which Spreadsheet Format to Use | ConvertOcean',
    description: 'The practical differences between XLSX, XLS, and CSV — capability, compatibility, and size — plus when to convert between them and the traps to avoid.',
    h1: 'XLSX vs XLS vs CSV: Which Format Should You Use?',
    readTime: '6 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['xlsx-to-csv', 'csv-to-xlsx', 'xls-to-csv', 'xls-to-pdf', 'merge-excel', 'split-excel'],
    relatedGuides: ['excel-to-pdf', 'csv-to-json', 'why-is-my-excel-file-so-big'],
    intro: 'Three file extensions cover almost every spreadsheet on earth, and each one makes a different trade between capability, compatibility, and simplicity. Knowing which to use — and when to convert — prevents the classic data disasters: mangled dates, vanished leading zeros, and workbooks nobody can open.',
    contentHtml: `
      <h2>What Each Format Actually Is</h2>
      <ul>
        <li><strong>XLSX</strong> (2007–today) is a ZIP archive of XML files describing sheets, styles, formulas, and charts. It is the modern default: multiple tabs, a million rows per sheet, formatting, and formulas all travel inside one file.</li>
        <li><strong>XLS</strong> (1997–2003) is the legacy <em>binary</em> format XLSX replaced. It caps at 65,536 rows and 256 columns per sheet, and support in modern software shrinks every year. Files in old archives are usually XLS.</li>
        <li><strong>CSV</strong> is not really a spreadsheet at all — it is plain text with commas between values. One sheet, no formatting, no formulas, no types. That poverty is its superpower: every database, script, and system since the 1970s reads it.</li>
      </ul>

      <h2>The Decision in One Paragraph</h2>
      <p>Work and share in <strong>XLSX</strong>; exchange data with systems in <strong>CSV</strong>; keep nothing new in <strong>XLS</strong>. A spreadsheet a human will open gets XLSX (formulas, tabs, and formatting survive). Data headed into a database, CRM, or script goes as CSV (universal, but values only). XLS exists to be migrated away from — convert old files with <a href="/xls-to-csv/">XLS to CSV</a> for pipelines, or open-and-resave as XLSX for continued editing.</p>

      <h2>The Conversion Traps</h2>
      <ul>
        <li><strong>CSV loses everything but values.</strong> Converting XLSX to CSV keeps only the value Excel saved for each formula; styles, extra tabs, and charts are gone. Fine for data transfer, catastrophic for your only copy — keep the XLSX master.</li>
        <li><strong>Excel mangles raw CSVs on open.</strong> Double-clicking a CSV lets Excel guess types: leading zeros vanish from phone numbers, long IDs become scientific notation, and date-like strings get rewritten. Convert the file properly with <a href="/csv-to-xlsx/">CSV to XLSX</a> so values land in typed cells once, deliberately.</li>
        <li><strong>Only the first sheet exports.</strong> CSV is single-sheet by definition, so converting a multi-tab workbook exports one tab. Split the workbook first with <a href="/split-excel/">Split Excel</a> if you need every sheet as its own CSV.</li>
        <li><strong>Encoding matters.</strong> Accented names and non-Latin text survive as UTF-8; ancient tools exporting other encodings produce the familiar Ã© corruption. Modern converters read and write UTF-8 throughout.</li>
      </ul>

      <h2>Common Workflows, Mapped</h2>
      <ul>
        <li><strong>Consolidating exports:</strong> twelve monthly CSVs → one workbook via <a href="/merge-excel/">Merge Excel</a>, then analyze with tabs and formulas intact.</li>
        <li><strong>Feeding a database or script:</strong> XLSX → <a href="/xlsx-to-csv/">CSV</a>, spot-checking IDs and dates after import.</li>
        <li><strong>Archiving old records:</strong> XLS ledgers → <a href="/xls-to-pdf/">PDF</a> for fixed, future-proof reading copies.</li>
        <li><strong>Sending data to developers:</strong> often better as JSON — the <a href="/guides/csv-to-json/">CSV to JSON guide</a> covers that route.</li>
      </ul>
      <p>Every converter linked above runs client-side in your browser: payroll exports, customer lists, and financial workbooks never touch a server.</p>
    `,
    faqs: [
      {
        question: 'What is the difference between XLSX and XLS?',
        answer: 'XLSX (2007 onward) is a ZIP-compressed XML format with a million-row capacity per sheet; XLS (1997–2003) is the older binary format capped at 65,536 rows and 256 columns. XLSX is smaller, more robust, and universally supported by modern software — new files should always be XLSX.'
      },
      {
        question: 'When should I use CSV instead of XLSX?',
        answer: 'Use CSV when the destination is a system rather than a person: database imports, CRM uploads, scripts, and data pipelines almost all accept CSV. Use XLSX when a human will open the file, because formulas, formatting, and multiple tabs only survive there.'
      },
      {
        question: 'Why did my phone numbers lose their leading zeros in Excel?',
        answer: 'You opened a raw CSV directly, and Excel auto-detected the column as numbers, discarding leading zeros. Convert the CSV to XLSX with a proper converter (or use Excel\'s import wizard with the column set to Text) so values keep their original form.'
      },
      {
        question: 'Does converting XLSX to CSV keep my formulas?',
        answer: 'No — CSV stores only values, so only the result Excel saved for each formula is written out. That is usually what a data pipeline wants, but never convert your only copy: keep the XLSX master and export CSVs from it.'
      },
      {
        question: 'Can I still open old XLS files?',
        answer: 'Yes — current Excel and LibreOffice still read XLS, and client-side converters parse the binary format directly. But support keeps shrinking, so migrate archives you care about: resave as XLSX for editing, or export to CSV or PDF for data and reading copies.'
      }
    ]
  },
  {
    slug: 'json-vs-csv-vs-xml',
    title: 'JSON vs CSV vs XML: Choosing a Data Format | ConvertOcean',
    description: 'How JSON, CSV, and XML differ in shape, when each fits, and the rules for converting between them without surprises — a practical developer guide.',
    h1: 'JSON vs CSV vs XML: Choosing the Right Data Format.',
    readTime: '6 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['json-formatter', 'xml-to-json', 'xml-to-csv', 'xml-to-xlsx', 'json-to-xlsx', 'xlsx-to-json'],
    relatedGuides: ['csv-to-json', 'xlsx-vs-xls-vs-csv', 'json-syntax-errors'],
    intro: 'Every data exchange on the web travels in one of three shapes: JSON objects, CSV tables, or XML trees. They are not interchangeable — each encodes a different idea of what data is — and most conversion surprises come from ignoring that. This guide gives you the shape of each format, a decision rule, and the conversion caveats that matter.',
    contentHtml: `
      <h2>Three Formats, Three Shapes</h2>
      <ul>
        <li><strong>JSON</strong> is <em>hierarchical</em>: objects containing values, arrays, and other objects, nested arbitrarily deep. It is native to JavaScript and the default language of modern APIs.</li>
        <li><strong>CSV</strong> is <em>tabular</em>: rows and columns, nothing else. No nesting, no types, no metadata — and therefore readable by everything from Excel to a 1980s mainframe.</li>
        <li><strong>XML</strong> is a <em>document tree with attributes</em>: nested elements like JSON, plus attributes on tags, namespaces, and schema validation. It dominates enterprise integrations, SOAP APIs, feeds (RSS), and configuration from the 2000s.</li>
      </ul>

      <h2>The Decision Rule</h2>
      <p>Match the shape of the data to the shape of the format. <strong>Nested or irregular data → JSON.</strong> An order containing a customer object and an items array is naturally hierarchical; flattening it into CSV is lossy and awkward. <strong>Uniform records → CSV.</strong> Ten thousand rows with identical fields is a table; wrapping every row in braces adds bytes and nothing else — and analysts can open CSV in a spreadsheet. <strong>XML → usually whatever the other system demands.</strong> Few new systems choose XML, but countless existing ones speak it; your job is normally converting it toward JSON or a table.</p>

      <h2>Conversion Rules Worth Knowing</h2>
      <ul>
        <li><strong>XML → JSON:</strong> attributes need a convention (typically an <code>@</code>-prefixed key), repeated sibling elements become arrays, and self-closing tags map to nulls. Our <a href="/xml-to-json/">XML to JSON</a> converter applies these rules predictably — and validates well-formedness for free.</li>
        <li><strong>Hierarchy → table is lossy:</strong> converting JSON or XML to CSV/Excel flattens nesting into dot-notation columns; deep trees flatten badly. For analyst-ready output, <a href="/xml-to-csv/">XML to CSV</a> and <a href="/json-to-xlsx/">JSON to XLSX</a> handle list-shaped data well; genuinely tree-shaped data should stay hierarchical.</li>
        <li><strong>Tables convert upward cleanly:</strong> CSV or Excel rows become JSON object arrays losslessly — headers to keys, rows to objects — via <a href="/xlsx-to-json/">XLSX to JSON</a>.</li>
        <li><strong>CSV has no types:</strong> every value arrives as a string; cast numbers, booleans, and dates at import time.</li>
      </ul>

      <h2>Practical Habits</h2>
      <p>Validate before you convert: a stray trailing comma breaks JSON, an unclosed tag breaks XML, and both fail clearest when checked directly — the <a href="/json-formatter/">JSON Formatter</a> reports the exact line and column of a syntax error. Keep the original file until the converted output is verified in its destination. And remember the audience test: if a human in a spreadsheet is the consumer, deliver a table; if code is the consumer, deliver JSON; if a legacy system is the consumer, deliver exactly what its spec says.</p>
      <p>All the converters linked here parse entirely in your browser — API payloads full of tokens and customer records never leave your machine. For the spreadsheet side of this decision, see <a href="/guides/xlsx-vs-xls-vs-csv/">XLSX vs XLS vs CSV</a>, and for the mechanics of the most common conversion, the <a href="/guides/csv-to-json/">CSV to JSON developer guide</a>.</p>
    `,
    faqs: [
      {
        question: 'When should I use JSON instead of CSV?',
        answer: 'Use JSON when data is nested or irregular — objects containing arrays, optional fields, varying structures — and when the consumer is code. Use CSV when records are uniform rows with identical fields and when humans or spreadsheet tools are part of the workflow.'
      },
      {
        question: 'Is XML obsolete?',
        answer: 'No — new systems rarely choose it, but enormous amounts of enterprise integration, government data, SOAP APIs, and feed formats (like RSS and sitemaps) still run on XML. Modern work with XML is mostly converting it toward JSON or tables, which is why XML-to-JSON converters remain everyday tools.'
      },
      {
        question: 'How are XML attributes handled when converting to JSON?',
        answer: 'JSON has no concept of attributes, so converters map them to specially-prefixed keys (commonly @id-style names) to keep them distinct from child elements. Repeated sibling elements become JSON arrays, and empty or self-closing tags become nulls or empty objects.'
      },
      {
        question: 'Why did my nested JSON flatten into weird column names in Excel?',
        answer: 'Tables cannot represent nesting, so converters flatten paths into dot-notation column headers (user.address.city). That is expected for one or two levels; deeply nested structures flatten poorly and are better analyzed in their hierarchical form.'
      }
    ]
  },
  {
    slug: 'merge-split-word-powerpoint-text',
    title: 'How to Merge & Split Word, PowerPoint and TXT Files | ConvertOcean',
    description: 'Combine chapters into one Word document, build a team slide deck, split by headings or ranges, and merge logs — cleanly, locally, without copy-paste damage.',
    h1: 'How to Merge and Split Word, PowerPoint, and Text Files.',
    readTime: '6 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['merge-word', 'split-word', 'merge-pptx', 'split-pptx', 'merge-txt', 'split-txt', 'pptx-to-pdf'],
    relatedGuides: ['merge-multiple-pdf-files', 'pdf-to-word-without-losing-formatting'],
    intro: 'Every team eventually assembles documents from pieces — chapters from co-authors, slides from departments, logs from servers — and the usual method, marathon copy-paste, is exactly where formatting breaks and content goes missing. This guide covers the clean way to merge and split Word documents, PowerPoint decks, and text files, with the small preparation steps that prevent the big cleanup afterward.',
    contentHtml: `
      <h2>Word Documents: Assembly Without the Style Collisions</h2>
      <p>Copy-pasting between Word files invites chaos: numbering restarts, styles collide, images jump. Merging the files directly with <a href="/merge-word/">Merge Word</a> appends each document with its formatting carried in section-wise — tables, images, headers, and margins intact, in the order you arrange the files.</p>
      <p>The single best preparation: have contributors work from the <strong>same template</strong>. Documents sharing style definitions merge nearly seamlessly; clashing templates keep their own look per section, which is consistent but visibly stitched. Going the other direction, <a href="/split-word/">Split Word</a> cuts a manuscript at every Heading 1 (or the tier you choose) — one file per chapter in a single operation, ideal for sending an editor only the chapter under review.</p>

      <h2>PowerPoint: The Combined Deck Problem</h2>
      <p>Five presenters, five files, one deck due tomorrow. Merging with <a href="/merge-pptx/">Merge PPTX</a> joins the decks with layouts and master-slide references preserved — no silent restyling. Two checks first: <strong>aspect ratio</strong> (merge 16:9 with 16:9; a 4:3 deck in the mix distorts or letterboxes) and <strong>slide count sanity</strong> (merge each team's key slides, not their archives).</p>
      <p>The reverse workflow is the master-deck pattern: keep one canonical 80-slide deck, then extract tailored subsets — "1-5, 12, 30-34" — with <a href="/split-pptx/">Split PPTX</a> for each client or occasion. Extraction copies slides at original quality with speaker notes intact, and the master stays untouched.</p>

      <h2>Text Files: Logs, Chapters, and Context Packs</h2>
      <p>Text concatenation looks trivial but has real craft in the separators. <a href="/merge-txt/">Merge TXT</a> accepts .txt, .md, .log, .csv, .xml, and .json files up to 5 MB each, and can insert each file's name as a header line — essential provenance when combining a night of rotated server logs into one searchable file, or packing source files into a single block of context for an AI assistant. Choose single newline, double newline, no separator, or a custom marker between files; source-code files with other extensions need renaming to .txt first. A distinctive separator also makes the merge reversible: <a href="/split-txt/">Split TXT</a> cuts on a literal text marker (not a regular expression), so a combined log splits back into per-day files at every consistent date prefix or separator line, and a giant export breaks into chunks that editors and upload forms accept.</p>

      <h2>After Assembly: Freeze and Ship</h2>
      <p>Merged documents are working copies; what you distribute should be fixed. A finished manuscript or combined deck ships best as PDF — layout locked, accidental edits impossible — via <a href="/word-to-pdf/">Word to PDF</a> or <a href="/pptx-to-pdf/">PPTX to PDF</a>, and multi-file packages combine with the tools in our <a href="/guides/merge-multiple-pdf-files/">PDF merging guide</a>. If material comes back to you <em>as</em> PDF and needs editing again, the <a href="/guides/pdf-to-word-without-losing-formatting/">PDF to Word guide</a> covers that trip. All merge and split operations here run in your browser's memory — manuscripts, strategy decks, and production logs never upload anywhere.</p>
    `,
    faqs: [
      {
        question: 'How do I merge multiple Word documents without losing formatting?',
        answer: 'Use a document merger rather than copy-paste: it appends each DOCX with its styles, tables, images, and margins carried in section-wise. Results are cleanest when all source documents were created from the same template, since clashing style definitions otherwise keep their own look per section.'
      },
      {
        question: 'How do I split a Word document into separate files by chapter?',
        answer: 'Split at heading boundaries: choose the heading tier that marks your chapters (usually Heading 1) and the splitter cuts at every occurrence, producing one ordered file per chapter. A well-structured document needs no other preparation.'
      },
      {
        question: 'Can I merge PowerPoint presentations with different designs?',
        answer: 'Yes — slides keep their own layouts and master references, so each section retains its original design. Do match aspect ratios first (16:9 with 16:9), because mixing in a 4:3 deck produces distorted or letterboxed slides.'
      },
      {
        question: 'How do I combine many log files and split them back later?',
        answer: 'Merge with filename headers or a distinctive separator between files, which preserves provenance and gives you a marker to split on later. Split TXT matches its delimiter as literal text rather than a regular expression, so to cut one file per day, first make every day boundary carry the same exact prefix (for example "=== DAY: ") and split on that string.'
      },
      {
        question: 'Are my documents uploaded when merging or splitting them?',
        answer: 'Not with client-side tools: ConvertOcean parses DOCX, PPTX, and TXT files entirely in browser memory, so contracts, manuscripts, and internal decks never leave your device. The practical size limit is your device\'s RAM rather than an upload cap.'
      }
    ]
  },
  {
    slug: 'photos-to-pdf-scanning',
    title: 'How to Turn Photos and Scans into One PDF | ConvertOcean',
    description: 'Phone-scan paperwork properly: shoot pages that stay readable, combine images into a single ordered PDF, control the file size, and know when you need OCR.',
    h1: 'How to Turn Photos and Scans into One Clean PDF.',
    readTime: '5 min read',
    publishDate: 'July 18, 2026',
    relatedTools: ['image-to-pdf', 'merge-pdf', 'split-pdf', 'image-to-text', 'image-resizer', 'merge-images'],
    relatedGuides: ['merge-multiple-pdf-files', 'how-ocr-works', 'why-is-my-pdf-so-big'],
    intro: 'The phone camera has replaced the scanner, but portals and inboxes still expect documents — one PDF, pages in order, reasonable file size. This guide covers the full workflow: photographing pages so they stay readable, combining them into a single PDF, keeping the size sensible, and knowing when you need OCR instead.',
    contentHtml: `
      <h2>Step 1: Photograph Pages Like a Scanner Would</h2>
      <p>Every later step inherits the quality of the capture, so five seconds of care here beats any amount of processing: place the page on a contrasting flat surface, shoot from directly above (tilted shots turn rectangles into trapezoids), use daylight or even room light rather than flash (which blows out a glossy stripe), and fill the frame with the page. Photograph every page before you start converting, so you can add them in one pass.</p>

      <h2>Step 2: Combine Images into One PDF</h2>
      <p>Open <a href="/image-to-pdf/">Image to PDF</a>, and add the page photos in reading order — the PDF follows the order you choose them, one image per page, on A4 portrait pages scaled to fit the margins. There is no drag-to-reorder, so if a page lands out of place, remove it and add it again (it goes to the end); adding pages one at a time is the surest way to keep a long document in sequence. A wide whiteboard shot is scaled down to the page width rather than turned, so rotate it first if you want it to fill the page. Phone photos that display upright are placed upright — the rotation your camera records is applied. The result is a proper multi-page document that uploads, emails, and prints the way portals expect — instead of five loose photos arriving in whatever order an inbox chooses. (When the destination prefers a single tall image rather than pages — a chat thread, for instance — <a href="/merge-images/">Merge Images</a> stitches the photos instead.)</p>

      <h2>Step 3: Control the File Size</h2>
      <p>Page photos are big, and a ten-page scan can balloon past upload limits. Two levers: photograph in JPG rather than PNG (screenshots aside, photographic pages compress far smaller as JPG — convert first if needed), and pre-shrink very large camera images with the <a href="/image-resizer/">Image Resizer</a> before combining; 1500–2000 pixels on the long edge keeps text crisp at a fraction of the size. If the assembled PDF is still above a portal's limit, <a href="/compress-pdf/">Compress PDF</a> re-encodes the oversized page images inside it.</p>

      <h2>Step 4: Know What This PDF Is — and Is Not</h2>
      <p>An image-based PDF is <em>pictures of text</em>: perfect for records, applications, and expense claims, but not searchable and not copyable. If you need the words themselves — to quote, edit, or index — run the pages through <a href="/image-to-text/">Image to Text OCR</a> first and keep the extracted text alongside the visual PDF. (Curious how recognition works? See <a href="/guides/how-ocr-works/">how OCR reads images</a>.)</p>

      <h2>Managing the Result</h2>
      <p>Scan bundles grow: a new receipt joins the expense report, a missing page turns up. Combine an image-PDF with existing documents using <a href="/merge-pdf/">Merge PDF</a>, or extract a page back out with <a href="/split-pdf/">Split PDF</a> — the <a href="/guides/merge-multiple-pdf-files/">merging guide</a> covers assembling multi-document packages cleanly. And because receipts, IDs, and signed forms are exactly the files that should never sit on a stranger's server, every tool in this workflow runs in your browser — nothing is uploaded at any step. If you later need a page as an image — a signature pasted into a form, for instance — <a href="/pdf-to-jpg/">PDF to JPG</a> exports every page as a JPG.</p>
    `,
    faqs: [
      {
        question: 'How do I combine multiple photos into one PDF?',
        answer: 'Use an image-to-PDF tool: add the photos in reading order and download — each image becomes one page of a single PDF, scaled to fit the page. The pages follow the order you choose the files in, so add them in sequence (one at a time if the order matters).'
      },
      {
        question: 'Why is my scanned PDF so large, and how do I shrink it?',
        answer: 'Camera images are several megabytes each, and PDF page count multiplies that. Shoot or convert pages to JPG (not PNG), and resize very large images to around 1500–2000 pixels on the long edge before combining — text stays readable at a fraction of the file size.'
      },
      {
        question: 'Can I search or copy text from a photo-based PDF?',
        answer: 'No — the pages are images, so the text is pixels, not characters. Run the images through OCR first if you need searchable, copyable text, and keep the OCR output alongside the visual PDF.'
      },
      {
        question: 'What is the best way to photograph a document with a phone?',
        answer: 'Directly above the page (never tilted), in even natural light without flash, on a contrasting background, with the page filling the frame. Those four habits eliminate the skew, glare, and blur that make scans unreadable after compression.'
      }
    ]
  },
  {
    slug: 'us-sales-tax-by-state',
    title: `Sales Tax by State ${DATA_YEAR} (All 50 States) | ConvertOcean`,
    description: `Sales tax rates for all 50 states and DC as of ${AS_OF}: state rate, average local rate, and combined rate — plus how to find your exact local rate.`,
    h1: `Sales Tax by State: ${DATA_YEAR} Rates for All 50 States.`,
    readTime: '8 min read',
    publishDate: 'July 27, 2026',
    relatedTools: ['sales-tax-calculator', 'invoice-generator', 'receipt-generator', 'profit-margin-calculator', 'percentage-calculator'],
    relatedGuides: ['how-to-calculate-profit-margin', 'how-to-calculate-break-even-point'],
    intro: `There is no such thing as "the US sales tax rate." Forty-five states and the District of Columbia levy a statewide sales tax, thousands of cities, counties, and special districts stack their own rates on top, and the combination is what a customer actually pays. This page lists the current rate for every state as of ${AS_OF}, explains what the "average local" column can and cannot tell you, and shows how to get from a statewide average to the exact rate you are legally required to charge.`,
    contentHtml: `
      <h2>A US Sales Tax Rate Is Two Numbers Added Together</h2>
      <p>Every rate on this page is built from two parts. The <strong>state rate</strong> is set by the legislature and applies everywhere in the state. The <strong>local rate</strong> is levied by counties, cities, and special-purpose districts — transit authorities, stadium districts, tourism zones — and it varies from one side of a street to the other. What a shopper pays at the register is the sum of the two, which is why the same product can cost more in one suburb than in the town next door.</p>
      <p>That structure explains most of what looks strange in the table below. Colorado has one of the lowest state rates in the country at ${pct(CO.stateRate)}, yet its combined rate is ${pct(CO.combined)} — local governments there do nearly all the taxing. Louisiana's state rate is a middling ${pct(LA.stateRate)}, but its local rates average ${pct(LA.avgLocal)} on top, giving it the highest combined rate in the nation. Meanwhile, states like Connecticut, Kentucky, Maine, Maryland, Massachusetts, and Michigan allow no local sales tax at all, so their combined rate is simply the state rate and is the same at every address.</p>

      <h2>Sales Tax Rates by State (${AS_OF})</h2>
      <p>Rates below are from the ${SOURCE_NAME}'s <a href="${SOURCE_URL}" rel="nofollow noopener" target="_blank">${SOURCE_TITLE}</a>. "Avg. local" is a population-weighted average of the local rates in force across the state, and "Combined" is the state rate plus that average. Rank orders all 50 states by combined rate, 1 being the highest; D.C. is listed but not ranked among the states.</p>
      ${renderRateTableHtml()}
      <p>Nationally, the population-weighted average combined rate is <strong>${pct(US_AVERAGE_COMBINED)}</strong>. ${CHANGE_NOTE}</p>

      <h2>What the "Average Local" Column Does Not Tell You</h2>
      <p>This is the most important caveat on the page, and the one most rate tables leave out. The average local rate is a <em>statistical summary of an entire state</em>, weighted by population. It is the right number for comparing states, forecasting, or estimating a budget. It is the wrong number for an invoice.</p>
      <p>Nobody actually pays the average. A buyer in a Chicago collar county pays a different rate than a buyer in downstate Illinois, and both differ from the ${pct(rate('Illinois').combined)} Illinois average. If you are charging tax on a real transaction, you need the rate for that specific delivery address — not a state average, and not a ZIP-code lookup either. ZIP codes are postal routing shapes drawn by the USPS; they cross city, county, and district boundaries freely, so a single ZIP can contain two or three different tax rates. Rate services and state revenue departments resolve this with full street addresses and geocoding for exactly that reason.</p>
      <blockquote>
        <strong>Rule of thumb</strong>
        Use the combined average to estimate, compare, or model. Use an address-level lookup from the state's revenue department to bill, collect, or file.
      </blockquote>

      <h2>The Five States With No Statewide Sales Tax</h2>
      <p>Alaska, Delaware, Montana, New Hampshire, and Oregon levy no statewide sales tax. Four of them are genuinely tax-free at the register — but <strong>Alaska is not</strong>, and the distinction trips up sellers constantly. Alaska has no state-level tax while permitting its boroughs and municipalities to levy their own, which average ${pct(AK.avgLocal)} statewide and reach ${pct(AK.maxLocal)} in the highest-taxing localities. An Alaska shipment is not automatically exempt; it depends on the destination.</p>
      <p>Delaware, Montana, New Hampshire, and Oregon do have narrower excise or lodging taxes on specific goods and services, so "no sales tax" means no general sales tax on retail goods, not the complete absence of consumption taxes.</p>

      <h2>New Jersey's Negative Local Rate</h2>
      <p>New Jersey shows an average local rate of ${pct(rate('New Jersey').avgLocal)}, which looks like an error and is not. Qualifying sellers inside New Jersey's <strong>Urban Enterprise Zones</strong> collect sales tax at half the statewide rate — 3.3125% instead of 6.625% — a policy intended to help retailers near the border compete with sales-tax-free Delaware. Because those discounted zones pull the population-weighted statewide average slightly <em>below</em> the state rate, the local adjustment comes out negative. It is a real feature of the tax code showing up honestly in the arithmetic.</p>

      <h2>Which Rate Applies: Destination vs. Origin</h2>
      <p>Once you know rates vary by address, the next question is <em>whose</em> address. Most states use <strong>destination sourcing</strong>: the applicable rate is the one where the customer takes delivery. Ship a desk from Reno to Las Vegas and you charge the Las Vegas rate. A minority of states apply <strong>origin sourcing</strong> to sales that stay inside the state, charging the rate at the seller's location instead — Texas is the most commonly cited example — and a few use hybrid rules that treat in-state and interstate sales differently.</p>
      <p>For sales that cross state lines, destination sourcing is effectively the rule everywhere. Since the Supreme Court's 2018 decision in <em>South Dakota v. Wayfair</em>, a state may require an out-of-state seller to collect its tax once that seller crosses an <strong>economic nexus</strong> threshold — most commonly $100,000 of annual sales into the state. Many states originally paired that with a separate "200 or more transactions" test, but a growing number have repealed the transaction prong and now use the dollar threshold alone, so a small seller with many low-value orders may no longer be caught. Thresholds and effective dates genuinely differ state to state and keep changing; confirm the current rule with the state's department of revenue before registering or deregistering.</p>

      <h2>How to Find the Exact Rate for an Address</h2>
      <ul>
        <li><strong>Start with the state's revenue department.</strong> Most publish a free address-level rate lookup, and their figure is the authoritative one for filing. Search for "[state] department of revenue sales tax rate lookup."</li>
        <li><strong>Give it a full street address</strong>, not a ZIP code, for the boundary reasons described above.</li>
        <li><strong>Check what is taxable, not just the rate.</strong> Groceries, prescription drugs, clothing, and digital products are treated very differently across states — several exempt groceries entirely, some tax them at a reduced rate, and a handful tax them in full. A correct rate applied to a wrongly-taxed item is still a wrong invoice.</li>
        <li><strong>Watch effective dates.</strong> Local rates commonly change on January 1, April 1, July 1, and October 1. A rate that was right last quarter may not be right this one.</li>
        <li><strong>Re-check when you cross a threshold.</strong> Nexus obligations begin when you exceed a state's threshold, not when you notice.</li>
      </ul>

      <h2>Running the Numbers</h2>
      <p>Once you have a rate, the arithmetic is straightforward, and our <a href="/sales-tax-calculator/">Sales Tax Calculator</a> handles both directions of it. Its US state selector loads the combined average from the table above as a starting estimate, and any rate can be typed in directly once you have the exact one:</p>
      <ul>
        <li><strong>Adding tax to a price:</strong> Tax = Price × (Rate ÷ 100). A $250 order at 8.25% adds $20.63, for a $270.63 total.</li>
        <li><strong>Extracting tax from a total:</strong> Pre-tax = Total ÷ (1 + Rate ÷ 100). This is the one people get wrong — you cannot simply subtract 8.25% from a tax-inclusive total. A $270.63 gross at 8.25% is $250.00 pre-tax and $20.63 tax, not $248.30.</li>
      </ul>
      <p>That reverse calculation matters beyond bookkeeping: sales tax you collect was never your revenue, so it has to come out of gross receipts before you compute margins. Feeding a tax-inclusive figure into a margin calculation inflates the result — see <a href="/guides/how-to-calculate-profit-margin/">how to calculate profit margin</a> for why that number misleads, and the <a href="/guides/how-to-calculate-break-even-point/">break-even guide</a> for how per-unit margin drives the volume you need. When it is time to bill, our <a href="/invoice-generator/">Invoice Generator</a> and <a href="/receipt-generator/">Receipt Generator</a> produce itemized PDFs with tax lines, and the <a href="/percentage-calculator/">Percentage Calculator</a> covers the discount and markup math that usually sits alongside it.</p>
      <p>Every one of these tools runs entirely in your browser. Order values, customer totals, and tax figures are calculated on your own device and never uploaded — which is the point when the numbers you are checking are your actual books.</p>

      <h2>A Note on What This Page Is</h2>
      <p>This is a reference for estimating and comparing, compiled from the ${SOURCE_NAME}'s published dataset and dated so you can see how current it is. It is not tax advice, and it cannot account for product-level exemptions, sales-tax holidays, marketplace-facilitator rules, or the particulars of your registration. For anything you are going to file, the state's revenue department — or an accountant who works in that state — is the source that counts.</p>
    `,
    faqs: [
      {
        question: `Which state has the highest sales tax in ${DATA_YEAR}?`,
        answer: `${TOP_FIVE[0].state} has the highest average combined state and local sales tax rate at ${pct(TOP_FIVE[0].combined)}, followed by ${TOP_FIVE.slice(1, 4).map(r => `${r.state} (${pct(r.combined)})`).join(', ')}, and ${TOP_FIVE[4].state} (${pct(TOP_FIVE[4].combined)}). California has the highest statewide rate at ${pct(CA.stateRate)}, but its lower average local rates put its combined rate at ${pct(CA.combined)}.`
      },
      {
        question: 'Which states have no sales tax?',
        answer: `Alaska, Delaware, Montana, New Hampshire, and Oregon have no statewide sales tax. Alaska is the exception worth knowing: it allows local governments to levy their own sales taxes, which average ${pct(AK.avgLocal)} and reach ${pct(AK.maxLocal)} in some localities, so purchases there are not automatically tax-free.`
      },
      {
        question: 'What is the average sales tax rate in the US?',
        answer: `The population-weighted average combined state and local sales tax rate is ${pct(US_AVERAGE_COMBINED)} as of ${AS_OF}. That is a national average for comparison — it is not the rate at any particular address, and it should not be used to bill a customer.`
      },
      {
        question: 'Why is the sales tax rate different in two towns in the same state?',
        answer: `Because counties, cities, and special districts levy their own rates on top of the state rate. Colorado, for example, has a ${pct(CO.stateRate)} state rate but local rates that push the combined rate to ${pct(CO.combined)} on average and as high as ${pct(CO.stateRate + CO.maxLocal)} in some jurisdictions. Only states that prohibit local sales taxes have a single rate everywhere.`
      },
      {
        question: 'Can I use a ZIP code to look up a sales tax rate?',
        answer: 'Not reliably. ZIP codes are postal delivery routes, not tax jurisdictions, and a single ZIP can span multiple cities, counties, or special districts with different rates. Use a full street address in your state revenue department\'s rate lookup for any rate you intend to charge or file.'
      },
      {
        question: 'Do I charge sales tax based on my location or the customer\'s?',
        answer: 'Most states use destination sourcing, meaning you charge the rate where the customer takes delivery. A minority apply origin sourcing to sales that stay within the state, charging the rate at the seller\'s location — Texas is the most cited example. For sales across state lines, the destination rate applies once you have economic nexus in that state.'
      },
      {
        question: 'How do I calculate the pre-tax price from a total that includes tax?',
        answer: 'Divide, do not subtract: Pre-Tax Price = Total ÷ (1 + Rate ÷ 100). A $270.63 total at 8.25% is $250.00 before tax and $20.63 of tax. Subtracting 8.25% from the total instead gives $248.30, which is wrong by more than a dollar and compounds across a full ledger.'
      },
      {
        question: 'How current are these rates?',
        answer: `They reflect state and average local rates as of ${AS_OF}, from the ${SOURCE_NAME}'s “${SOURCE_TITLE}” report. Local rates commonly change on January 1, April 1, July 1, and October 1, so verify with the state revenue department before relying on a figure for a filing.`
      }
    ]
  },
  {
    slug: 'json-syntax-errors',
    title: 'JSON Syntax Errors: Common Causes and Fixes | ConvertOcean',
    description: 'Why JSON parsing fails and how to fix it: trailing commas, single quotes, "Unexpected token <", bad escapes — plus valid JSON that still corrupts data.',
    h1: 'JSON Syntax Errors: Why They Happen and How to Fix Them.',
    readTime: '8 min read',
    publishDate: 'July 29, 2026',
    relatedTools: ['json-formatter', 'csv-to-json', 'json-to-csv', 'xml-to-json', 'json-to-xlsx'],
    relatedGuides: ['csv-to-json', 'json-vs-csv-vs-xml'],
    intro: 'Almost every JSON error comes from the same root cause: JSON looks like JavaScript, so people write JavaScript. But JSON is a far stricter subset, and the parser rejects perfectly ordinary-looking code. This guide covers every common failure, what the error message is really telling you, and the harder category nobody warns you about — JSON that parses cleanly and is still wrong.',
    contentHtml: `
      <h2>JSON Is Stricter Than JavaScript. That Is the Whole Problem.</h2>
      <p>JSON was derived from JavaScript object syntax, which makes it feel familiar and makes the differences invisible. In a .js file, all of the following are legal: trailing commas, single-quoted strings, unquoted property names, comments, and the values <code>NaN</code> and <code>undefined</code>. In JSON, every single one is a syntax error.</p>
      <p>That is why the most common way to produce broken JSON is to copy an object literal out of application code and save it as a .json file. It looked right in the editor because the editor was thinking in JavaScript.</p>
      <p>The formal rules are short. A JSON document is exactly one value. Strings use double quotes only. Property names are strings, so they need double quotes too. Numbers follow a narrow grammar with no leading zeros, no leading plus, and no hexadecimal. There are exactly three bare words — <code>true</code>, <code>false</code>, <code>null</code> — all lowercase. And there are no comments at all.</p>

      <h2>How to Read the Error Message</h2>
      <p>Before fixing anything, it helps to know that the message you get depends on which engine parsed the file, and that one of the two common shapes tells you far less than the other. Chrome and Node.js both use V8, which reports failures two ways:</p>
      <div class="content-card">
        <p style="margin-top: 0;"><code>Expected ',' or '}' after property value in JSON at position 32 (line 5 column 1)</code></p>
        <p style="margin-bottom: 0;"><code>Unexpected token ']', "[1,2,]" is not valid JSON</code></p>
      </div>
      <p>The first names a position. The second does not — it quotes a fragment of your document instead. This matters more than it looks: the positionless form is what you get for a trailing comma inside an array and for a response that is not JSON at all, which are two of the most frequent failures there are. If your tooling extracts a line number by searching the message for a position, it silently gives you nothing on exactly those cases.</p>
      <p>Firefox and Safari word their messages differently again, so an error string from a Stack Overflow answer may not match yours even when the underlying mistake is identical. Match on the <em>cause</em> described below, not on the exact wording.</p>
      <p>This is also why our <a href="/json-formatter/">JSON Formatter and Validator</a> does not rely on the engine's message for the location. It validates with the browser's native parser — so a document that passes will parse in your application — but it finds the position with its own strict scan, and shows you the line, the column, and a caret under the offending character.</p>

      <h2>The Error Catalogue</h2>
      <h3>Trailing commas</h3>
      <p>The single most common JSON error. A comma separates items; it cannot follow the last one. Both <code>{"a": 1,}</code> and <code>[1, 2,]</code> are invalid. This bites hardest when you delete the last entry from a hand-maintained config file and leave the previous line's comma behind.</p>

      <h3>Single quotes and smart quotes</h3>
      <p>JSON strings are double-quoted, always. <code>{'name': 'test'}</code> is a syntax error even though it is valid Python and valid JavaScript. A subtler variant: text pasted from a word processor, chat app, or CMS often arrives with curly typographic quotes (&ldquo; &rdquo;) substituted for straight ones. They look almost identical in a proportional font and are not quotes as far as the parser is concerned.</p>

      <h3>Unquoted property names</h3>
      <p><code>{name: "test"}</code> is a valid JavaScript object and invalid JSON. Keys are strings and must be wrapped in double quotes.</p>

      <h3>Comments</h3>
      <p>JSON has no comment syntax — neither <code>//</code> nor block comments. This is the most-requested feature JSON does not have, and it is deliberate. If you need annotated configuration, either use a format that allows comments (JSON5, YAML, TOML) or add a real key such as <code>"_comment"</code> that your application ignores.</p>

      <h3>Values borrowed from another language</h3>
      <p>Python writes <code>True</code>, <code>False</code>, and <code>None</code>; JSON writes <code>true</code>, <code>false</code>, and <code>null</code>. SQL-flavoured exports sometimes emit <code>NULL</code> in capitals. JavaScript adds <code>NaN</code>, <code>Infinity</code>, and <code>undefined</code>, none of which JSON can represent — <code>JSON.stringify</code> quietly converts <code>NaN</code> and <code>Infinity</code> to <code>null</code> and drops <code>undefined</code> properties entirely, so a round trip through JSON is not always lossless.</p>

      <h3>Broken strings</h3>
      <p>Three distinct faults share the same symptom. A missing closing quote swallows the rest of the document. A literal line break inside a string is illegal — JSON strings cannot span lines, so a multi-line value has to use the <code>\\n</code> escape. And only a fixed set of escapes is valid: <code>\\"</code>, <code>\\\\</code>, <code>\\/</code>, <code>\\b</code>, <code>\\f</code>, <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, and <code>\\u</code> followed by exactly four hex digits. A Windows path pasted in raw, like <code>"C:\\Users\\test"</code> written with single backslashes, fails because <code>\\U</code> is not a valid escape.</p>

      <h3>Number formatting</h3>
      <p>JSON's number grammar is narrower than most languages'. No leading zeros (<code>01</code> is invalid, which matters because ZIP codes and IDs must therefore be strings). No leading plus sign. No bare decimal point, so write <code>0.5</code> rather than <code>.5</code>. No hexadecimal, octal, or underscore separators. And no quoted-number leniency in either direction — <code>"42"</code> is a string, <code>42</code> is a number, and they are not interchangeable.</p>

      <h3>Missing separators</h3>
      <p>A missing comma between properties, or a missing colon between a key and its value, usually reports at the point where the parser gave up rather than where you left the character out. If the reported position looks like a perfectly good token, check the end of the preceding line.</p>

      <h2>"Unexpected token &lt;" — When the Response Is Not JSON at All</h2>
      <p>If an error mentions an unexpected <code>&lt;</code>, stop debugging your JSON. You are almost certainly parsing an HTML page. A request that returned a 404, a 502, a login redirect, or a framework error page hands back HTML with a <code>&lt;!DOCTYPE html&gt;</code> or <code>&lt;html&gt;</code> opening tag, and the parser fails on the very first character.</p>
      <p>The fix is never in the JSON. Check the response status code and the <code>Content-Type</code> header before parsing, and log the first hundred characters of the body when parsing fails — that one habit turns this from a recurring mystery into a one-glance diagnosis. The same symptom with a different opening character can mean a proxy error page, a stray byte-order mark, or an empty body.</p>

      <h2>Valid JSON That Is Still Wrong</h2>
      <p>This is the category that causes production incidents, because there is no error to see. The document parses; the data is damaged.</p>
      <ul>
        <li><strong>Duplicate keys silently resolve to the last one.</strong> <code>{"a": 1, "a": 2}</code> is legal JSON. Parsers are not required to complain, and in practice the second value wins — parsing that document yields <code>{"a": 2}</code>. A generator that emits a key twice loses data with no warning anywhere.</li>
        <li><strong>Large integers lose precision.</strong> JSON has no integer type; JavaScript numbers are 64-bit floats, exact only up to 9007199254740991. Parse <code>{"id": 9007199254740993}</code> and you get back 9007199254740992 — off by one, silently. A 20-digit order ID fares far worse. Long identifiers, account numbers, and Twitter-style snowflake IDs must travel as strings.</li>
        <li><strong>Decimals are binary floats.</strong> The usual consequence is that money should not be a JSON number: store minor units as an integer, or a string, and never rely on <code>0.1 + 0.2</code> behaving.</li>
        <li><strong>A byte-order mark can precede the document.</strong> Files exported as "UTF-8 with BOM" begin with an invisible U+FEFF. Some parsers strip it, some reject it, and it renders as nothing at all in most editors — so the file looks perfect and fails anyway.</li>
      </ul>

      <h2>Fixing It Fast</h2>
      <div class="content-card">
        <h3 style="margin-top: 0;">Step 1: Paste it into a validator</h3>
        <p>Open the <a href="/json-formatter/">JSON Formatter and Validator</a> and paste the document. It reports the line and column of the first fault and prints the offending line with a caret under the exact character.</p>
        <h3>Step 2: Fix the first error only, then re-check</h3>
        <p>Parsers stop at the first problem, so a single missing brace can make everything after it look wrong. Resist the urge to rewrite the file. Fix one fault, validate again, repeat — the count usually collapses fast.</p>
        <h3>Step 3: Format it and read the structure</h3>
        <p>Once it parses, pretty-print it. Syntax highlighting and indentation make a misplaced nesting level obvious in a way that a single minified line never will, and the key count and depth readouts are a quick sanity check that you received what you expected.</p>
        <h3>Step 4: Check the data, not just the syntax</h3>
        <p>Spot-check identifier columns for the precision problem above, and confirm that values you expect to be numbers are not quoted strings.</p>
      </div>

      <h2>Preventing the Next One</h2>
      <p>Generate JSON with a serializer rather than string concatenation — <code>JSON.stringify</code>, Python's <code>json.dumps</code>, or your language's equivalent handle escaping and commas correctly by construction, and hand-built JSON is where escaping bugs come from. Validate configuration files in continuous integration so a broken commit fails the build instead of the deployment. And when a file is edited by people, consider a format designed for that: JSON's strictness is a virtue for machine interchange and a liability for hand-maintained config.</p>

      <h2>Debugging Payloads Without Sending Them Anywhere</h2>
      <p>The JSON you most need to debug is usually the JSON you least want to paste into an unknown website: API responses carrying access tokens, webhook payloads containing customer records, exported configuration holding connection strings. ConvertOcean's formatter runs entirely inside your browser — load the page, disconnect from the network, and it keeps working. Nothing is transmitted, logged, or stored. If the data started life in a spreadsheet, <a href="/csv-to-json/">CSV to JSON</a> and <a href="/xlsx-to-json/">XLSX to JSON</a> follow the same rule, and <a href="/json-to-csv/">JSON to CSV</a> takes it back the other way.</p>
    `,
    faqs: [
      {
        question: 'What does "Unexpected token < in JSON at position 0" mean?',
        answer: 'It means the response was not JSON — it was HTML. A 404 page, a 502 error, a login redirect, or a server error page all return HTML starting with a tag, and the parser fails on the first character. Check the HTTP status code and the Content-Type header of the response rather than looking for a mistake in your JSON, and log the first hundred characters of the body so the cause is visible next time.'
      },
      {
        question: 'Why is a trailing comma invalid in JSON when JavaScript allows it?',
        answer: 'JSON is a stricter subset of JavaScript object syntax, standardised separately and deliberately kept minimal so that parsers in every language agree. Trailing commas, comments, single quotes, and unquoted keys are all legal JavaScript and all invalid JSON. Copying an object literal out of application code into a .json file is the most common way to hit this.'
      },
      {
        question: 'Can JSON files contain comments?',
        answer: 'No. JSON has no comment syntax, and this is intentional rather than an oversight. If you need annotated configuration, use a format that supports comments such as JSON5, YAML, or TOML, or add a regular key like "_comment" that your application ignores. Some tools accept comments in their own config files, but that is a non-standard extension, not JSON.'
      },
      {
        question: 'My JSON is valid but the numbers are wrong. What happened?',
        answer: 'JSON has no integer type, and parsers typically read numbers as 64-bit floats, which are exact only up to 9007199254740991. A longer value is silently rounded — 9007199254740993 comes back as 9007199254740992. Long identifiers, account numbers, and order IDs should be sent as strings. The same limitation makes JSON numbers a poor choice for currency; store minor units as integers or use strings.'
      },
      {
        question: 'What happens if a JSON object has the same key twice?',
        answer: 'It is legal JSON and no error is raised. The specification does not require parsers to reject duplicates, and in practice the last occurrence wins, so parsing {"a": 1, "a": 2} gives you {"a": 2}. This makes duplicate keys a silent data-loss bug: check the generator that produced the file, since a validator will not flag it.'
      },
      {
        question: 'Why does my JSON file fail even though it looks completely correct?',
        answer: 'Look for characters that are invisible or that render almost identically to valid ones. A byte-order mark at the start of a "UTF-8 with BOM" export shows as nothing in most editors. Curly typographic quotes pasted from a word processor look nearly the same as straight double quotes. A raw line break inside a string is illegal but looks like ordinary formatting. Pasting the file into a validator that reports an exact column is the quickest way to find these.'
      },
      {
        question: 'Is it safe to paste an API response into an online JSON validator?',
        answer: 'It depends entirely on the tool. Many online validators send your input to a server to be processed. ConvertOcean validates in your browser using client-side JavaScript, so the payload is never transmitted, logged, or stored — you can verify this by loading the page, disconnecting from the network, and confirming the tool still works. That matters because the payloads worth debugging usually contain tokens or customer data.'
      }
    ]
  },
  {
    slug: 'convert-csv-to-json-in-code',
    title: 'CSV to JSON in Python, JavaScript & PowerShell | ConvertOcean',
    description: 'Working CSV-to-JSON recipes for Python (stdlib and pandas), Node.js, and PowerShell — plus the type-inference and quoting traps each one hides.',
    h1: 'How to Convert CSV to JSON in Python, JavaScript, and PowerShell.',
    readTime: '7 min read',
    publishDate: 'July 29, 2026',
    relatedTools: ['csv-to-json', 'json-to-csv', 'json-formatter', 'xlsx-to-json', 'csv-to-xlsx'],
    relatedGuides: ['csv-to-json', 'json-syntax-errors', 'json-vs-csv-vs-xml'],
    intro: 'When a conversion has to run inside a script, a build step, or a scheduled job, you need code rather than a converter page. These are working recipes for the four environments people reach for most — with the trap each one hides, because the default behaviour differs sharply between them and the differences are silent.',
    contentHtml: `
      <h2>Start With the Question Nobody Asks: What Should the Types Be?</h2>
      <p>CSV has no type system. Every value in the file is text, including <code>42</code>, <code>true</code>, and <code>2026-07-29</code>. JSON does have types. So every conversion has to decide, for every column, whether a value becomes a string, a number, or a boolean — and the environments below make that decision very differently.</p>
      <p>Python's standard library converts nothing: everything arrives as a string. pandas infers aggressively. PowerShell converts nothing. A hand-written JavaScript parser does whatever you tell it to. None of these is wrong, but picking one without knowing which you picked is how ZIP codes lose their leading zeros. Every example below uses the same three-row file:</p>
      <pre class="guide-code"><code>id,name,city,active
1,Asha,Mumbai,true
2,Leo,"Berlin, DE",false</code></pre>
      <p>Note the second data row: the city contains a comma, so the field is wrapped in double quotes. That single row is the reason you cannot convert CSV by splitting on commas, and it is the first thing to test any implementation against.</p>

      <h2>Python: the Standard Library</h2>
      <p>No dependencies, and correct quoting handling for free. <code>DictReader</code> uses the first row as keys.</p>
      <pre class="guide-code"><code>import csv, json

with open('people.csv', newline='', encoding='utf-8-sig') as f:
    rows = list(csv.DictReader(f))

with open('people.json', 'w', encoding='utf-8') as f:
    json.dump(rows, f, indent=2, ensure_ascii=False)</code></pre>
      <p>Two details in that snippet do real work. <code>newline=''</code> is required by the csv module so that line breaks inside quoted fields are handled correctly. And <code>encoding='utf-8-sig'</code> strips the byte-order mark that Excel writes when you choose "CSV UTF-8" — without it, your first key becomes something like <code>\\ufeffid</code> and every lookup for <code>id</code> fails for reasons invisible on screen.</p>
      <p>The output is all strings: <code>"id": "1"</code> and <code>"active": "true"</code>. If that is what you want, you are done. If it is not, convert explicitly rather than reaching for a library that guesses:</p>
      <pre class="guide-code"><code>import csv, json

def to_bool(v):
    return v.strip().lower() in ('true', '1', 'yes')

SCHEMA = {'id': int, 'active': to_bool}   # anything unlisted stays a string

with open('people.csv', newline='', encoding='utf-8-sig') as f:
    rows = [
        {k: SCHEMA.get(k, str)(v) for k, v in row.items()}
        for row in csv.DictReader(f)
    ]

print(json.dumps(rows, indent=2, ensure_ascii=False))</code></pre>
      <p>This is more typing than a one-liner and it is usually the right trade. An explicit per-column schema means a new column cannot silently change type when someone edits the spreadsheet upstream.</p>

      <h2>Python: pandas</h2>
      <p>If pandas is already a dependency, the conversion is two lines — but read the warning below before using it on identifiers.</p>
      <pre class="guide-code"><code>import pandas as pd

df = pd.read_csv('people.csv', dtype={'id': str})
df.to_json('people.json', orient='records', indent=2)</code></pre>
      <p><code>orient='records'</code> is the option that produces an array of objects; the default produces a column-oriented shape that is rarely what an API consumer expects.</p>
      <p>The <code>dtype</code> argument is not optional decoration. pandas infers types by default, and on a file containing a ZIP code column the result is unambiguous — a value of <code>02139</code> is read as the integer 2139, and the JSON output contains <code>{"zip": 2139}</code>. The leading zero is gone and nothing warns you. Force <code>str</code> on every column that is an identifier rather than a quantity: ZIP and postal codes, phone numbers, account and order numbers, product SKUs, anything with leading zeros, and anything longer than about 15 digits.</p>

      <h2>JavaScript and Node.js, Without Dependencies</h2>
      <p>Plenty of good CSV libraries exist, and for anything complicated you should use one. But a correct minimal parser is short, and worth reading once because it shows exactly what <code>split(',')</code> fails to do:</p>
      <pre class="guide-code"><code>const fs = require('fs');

function parseCsv(text) {
  const rows = [[]];
  let field = '';
  let inQuotes = false;
  text = text.replace(/^\\uFEFF/, '').replace(/\\r\\n/g, '\\n');

  for (let i = 0; i &lt; text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' &amp;&amp; text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { rows[rows.length - 1].push(field); field = ''; }
    else if (c === '\\n') { rows[rows.length - 1].push(field); field = ''; rows.push([]); }
    else field += c;
  }
  rows[rows.length - 1].push(field);
  return rows.filter(r =&gt; r.length &gt; 1 || r[0] !== '');
}

const [header, ...body] = parseCsv(fs.readFileSync('people.csv', 'utf8'));
const out = body.map(r =&gt; Object.fromEntries(header.map((h, i) =&gt; [h, r[i]])));
fs.writeFileSync('people.json', JSON.stringify(out, null, 2));</code></pre>
      <p>The <code>inQuotes</code> flag is the entire point. Inside a quoted field, a comma is data and a doubled quote (<code>""</code>) means one literal quote character — the RFC 4180 escaping rule. A naive split produces three fields for the Leo row instead of four, and every column after it shifts. Like the Python stdlib version, this yields strings throughout; cast deliberately if you need otherwise.</p>

      <h2>PowerShell: a One-Liner</h2>
      <p>On Windows this needs nothing installed at all:</p>
      <pre class="guide-code"><code>Import-Csv .\\people.csv | ConvertTo-Json | Set-Content people.json -Encoding utf8</code></pre>
      <p><code>Import-Csv</code> handles RFC 4180 quoting properly and, like the other no-dependency options, emits every value as a string. One caveat that catches people out: <code>ConvertTo-Json</code> defaults to a depth of 2, which is plenty for the flat rows a CSV produces but will silently truncate anything more nested — pass <code>-Depth 10</code> if you build a hierarchy before serialising.</p>

      <h2>Large Files</h2>
      <p>Every recipe above builds the whole document in memory, which is fine into the hundreds of thousands of rows and wrong for a multi-gigabyte export. Two approaches scale. Stream row by row and write JSON incrementally, so memory stays flat. Or switch format: <strong>newline-delimited JSON</strong> (one JSON object per line, no enclosing array) is the standard answer for large datasets, streams naturally, appends cheaply, and is what most data-warehouse loaders expect. It is not a JSON document — a parser reading the whole file at once will reject it — so it is a deliberate choice, not a drop-in substitute.</p>

      <h2>When Not to Write Code at All</h2>
      <p>Scripting is the right answer for a repeatable pipeline. For a file you need converted once, it is overhead — and if the CSV contains customer records, payroll, or a sales pipeline, uploading it to a cloud converter to save five minutes is a poor trade. Our <a href="/csv-to-json/">CSV to JSON converter</a> runs entirely in your browser: it auto-detects comma, semicolon, tab, and pipe delimiters, strips the Excel BOM, and never transmits the file. Check the result with the <a href="/json-formatter/">JSON Formatter and Validator</a>, which reports the exact line and column of any fault, and use <a href="/json-to-csv/">JSON to CSV</a> for the return trip. If the data is still in a workbook, <a href="/xlsx-to-json/">XLSX to JSON</a> skips the CSV step entirely — worth doing, since exporting to CSV is itself where Excel rewrites dates and strips leading zeros.</p>
      <p>For the conceptual side of this conversion — how nesting maps onto a flat grid, what dot notation buys you, and which pitfalls corrupt data quietly — see the <a href="/guides/csv-to-json/">CSV to JSON developer guide</a>. If your output will not parse, <a href="/guides/json-syntax-errors/">JSON syntax errors</a> covers every common cause.</p>
    `,
    faqs: [
      {
        question: 'How do I convert CSV to JSON in Python without installing anything?',
        answer: 'Use the standard library: csv.DictReader reads the header row as keys, and json.dump writes the result. Open the file with newline=\'\' so quoted fields containing line breaks parse correctly, and with encoding=\'utf-8-sig\' so the byte-order mark in Excel\'s "CSV UTF-8" export is stripped. Every value comes out as a string, because the csv module does no type inference at all.'
      },
      {
        question: 'Why does pandas turn my ZIP code 02139 into 2139?',
        answer: 'read_csv infers column types by default, and a column of digits is read as an integer, which cannot carry a leading zero. Pass dtype={\'zip\': str} to force it to stay text. Apply the same treatment to phone numbers, account and order numbers, SKUs, and any identifier longer than about 15 digits, where float precision starts rounding values silently.'
      },
      {
        question: 'Why can I not just split each CSV line on commas?',
        answer: 'Because a comma inside a quoted field is data, not a separator. A row such as 2,Leo,"Berlin, DE",false has four fields, but splitting on commas produces five and shifts every column after it. The CSV quoting rules also let a field contain line breaks and escaped double quotes (written as ""), so a correct parser has to track whether it is currently inside quotes.'
      },
      {
        question: 'Should CSV values become numbers and booleans in the JSON output?',
        answer: 'Only where you have decided they should. Type inference is convenient and lossy: it strips leading zeros from identifiers, rounds long numeric IDs, and turns the literal text "true" into a boolean. The safer pattern is an explicit per-column schema, so a spreadsheet edit upstream cannot silently change a column\'s type in your output.'
      },
      {
        question: 'What is the best way to convert a very large CSV file to JSON?',
        answer: 'Do not build the whole document in memory. Either stream the rows and write output incrementally, or use newline-delimited JSON — one object per line with no enclosing array — which streams naturally, appends cheaply, and is what most data-warehouse loaders expect. Note that NDJSON is not a valid JSON document, so a parser that reads the entire file at once will reject it.'
      },
      {
        question: 'Is an online converter safe for confidential CSV exports?',
        answer: 'It depends on whether the file leaves your device. Most online converters upload it to a server for processing. ConvertOcean parses the file in your browser with client-side JavaScript, so customer lists, payroll, and financial exports never get transmitted — load the page, disconnect from the network, and the converter still works.'
      }
    ]
  },
  {
    slug: 'what-your-photos-reveal',
    title: 'What Your Photos Reveal About You | ConvertOcean',
    description: 'Your photos carry hidden EXIF data — GPS coordinates, timestamps, and a serial number unique to your camera. Learn what each field gives away, and check yours.',
    h1: 'What Your Photos Reveal About You (And How to Check).',
    readTime: '7 min read',
    publishDate: 'August 2, 2026',
    relatedTools: ['exif-viewer', 'exif-remover', 'image-resizer', 'heic-to-jpg', 'png-to-jpg'],
    relatedGuides: ['png-vs-jpg', 'resize-photo-signature-for-online-forms'],
    intro: 'Every photo your phone or camera takes stores a second, invisible payload alongside the picture: where you were, when, which device, and sometimes who you are. This guide explains what each field actually records, which claims about it are overstated, and how to check a photo for yourself.',
    contentHtml: `
      <h2>Every Photo Carries a Second File</h2>
      <p>When a camera writes a JPEG, it writes two things. One is the compressed picture. The other is a structured block of information called EXIF — Exchangeable Image File Format — recorded at the instant of capture and stored beside the pixels rather than inside them. It never appears when you open the image. It travels with the file wherever the file goes.</p>
      <p>Most of it is mundane: shutter speed, aperture, ISO, focal length. Photographers rely on it. But the same block has room for the exact coordinates where you were standing, the second the shutter fired, and an identifier unique to the individual camera body in your hands. None of that is an accident or a bug — it is what the format is specified to hold.</p>

      <h2>The Fields That Identify You</h2>
      <p>Out of the dozens of tags in a typical file, a small number are about you rather than about the photograph. These are the ones worth knowing by name:</p>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Field</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">What it records</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">GPS Latitude / Longitude</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Coordinates, stored as degrees, minutes and seconds</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Resolves to a spot, not an area — see below</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Date Taken</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">The moment of capture, to the second</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Places you somewhere at a precise time</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Camera Make &amp; Model</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">The device class, e.g. a specific phone model</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Narrows who could have taken it</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Body Serial Number</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">The serial of one physical camera</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Links every photo that camera ever took</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline); font-weight: 600;">Camera Owner / Artist / Copyright</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Free-text name fields</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Often literally your name, if ever configured</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: 600;">Software</td>
              <td style="padding: 10px;">Firmware or editing app and version</td>
              <td style="padding: 10px;">A weak but real fingerprinting signal</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Why the Coordinates Are the Part That Matters</h2>
      <p>GPS tags are not stored as a rounded-off decimal. The specification holds latitude and longitude as three rational numbers each — degrees, minutes and seconds, every one of them a numerator and a denominator. Converted, that yields something like <code>37.808333, -122.419167</code>. A figure at that precision does not describe a neighbourhood or a postcode. It describes a spot you could walk to.</p>
      <p>The consequence is easy to picture. A photograph of something you are selling, taken on the kitchen table, carries the address of the kitchen. So does a picture sent to someone you have met only online, or a snapshot attached to a support ticket. Nothing warns you, because from the file's point of view nothing unusual has happened.</p>

      <h2>The Serial Number Nobody Thinks About</h2>
      <p>Dedicated cameras, and some phones, write a body serial number into the file. Its intended purpose is legitimate: photographers use it to prove which camera produced which frames, and it matters in forensics for the same reason. The side effect is that every photo a given camera has ever produced shares one value. Two pictures posted under two unrelated names, from what appear to be two unconnected people, can carry the same serial — which is a stronger link than most people realise they are publishing. This is worth understanding rather than panicking about: it only matters where a file is published untouched, which is a narrower set of situations than it first sounds.</p>

      <h2>Where Metadata Survives, and Where It Does Not</h2>
      <p>Claims on this subject are frequently overstated, so it helps to reason from the mechanism instead of memorising a list. <strong>Any service that re-compresses your photo for display discards the metadata as a side effect of re-encoding it.</strong> That is why an ordinary post to a major social platform is generally not where your exposure lies — the platform rebuilds the image for its own bandwidth reasons and the original block does not survive the rebuild.</p>
      <p>Exposure lives in every route that moves the file <em>as a file</em>:</p>
      <ul>
        <li><strong>Email attachments and cloud-drive links</strong>, which preserve the original bytes exactly.</li>
        <li><strong>Messaging apps sending "as a document" or "original quality"</strong> — these modes exist precisely to skip the re-compression that would otherwise have cleaned the file.</li>
        <li><strong>Marketplace and classified listings</strong>, where the photo was very likely taken at home.</li>
        <li><strong>Forums, dating profiles and job applications</strong> that accept a direct file upload.</li>
        <li><strong>Sites you publish yourself</strong>, where nothing sits in between to strip anything.</li>
      </ul>
      <p>Treat any published list of "safe" apps as a starting point rather than a guarantee. Sharing modes differ between apps, change between versions, and often differ between a feed post and a direct message within the same app. Checking one photo takes a few seconds and beats trusting a rule of thumb.</p>

      <h2>How to Check a Photo Yourself</h2>
      <p>You do not have to take anyone's word for this, including ours. Several routes give the same answer:</p>
      <ul>
        <li><strong>In your browser:</strong> the <a href="/exif-viewer/">EXIF Viewer</a> lists every tag it finds and flags the identifying ones. It reads the file on your own machine — worth caring about, because a metadata viewer that uploads your photo has taken the location you were trying to check.</li>
        <li><strong>On Windows:</strong> right-click the file, choose Properties, then the Details tab. It shows a subset, including GPS on many files.</li>
        <li><strong>On macOS:</strong> open in Preview, then Tools → Show Inspector, and look at the Exif and GPS tabs.</li>
        <li><strong>On the command line:</strong> <code>exiftool photo.jpg</code> prints everything, including vendor sections other readers skip.</li>
      </ul>
      <p>If two of those disagree, believe the more detailed one — most viewers show a curated subset rather than the full block.</p>

      <h2>Removing It Without Wrecking the Photo</h2>
      <p>There is a right and a wrong way to strip metadata, and the wrong way is unfortunately the common one. Many browser tools draw your photo onto a canvas and export it again. That does remove the metadata — by discarding the original compressed data and generating a brand-new lossy file. You lose a generation of image quality on every pass, for a task that requires no decoding at all.</p>
      <p>Metadata sits beside the compressed data, not inside it, so removing it properly is a copy operation that leaves the image data byte for byte identical. Two things are worth keeping while everything else goes:</p>
      <ul>
        <li><strong>The orientation flag.</strong> Rotation is stored in EXIF, so a blanket strip makes photos shot sideways display sideways. The flag says nothing about you, your camera, or where you were.</li>
        <li><strong>The colour profile.</strong> ICC data describes colour, not you, and dropping it can visibly shift the colours of a wide-gamut photo.</li>
      </ul>
      <p>The <a href="/exif-remover/">EXIF Remover</a> does exactly that, on your device. If your photos are iPhone HEIC files, convert them with <a href="/heic-to-jpg/">HEIC to JPG</a> first. And if the picture is also headed somewhere with size or dimension rules, the <a href="/image-resizer/">Image Resizer</a> handles that step — though note the order matters: resizing re-encodes the image anyway, so do it first and strip afterwards.</p>
    `,
    faqs: [
      { question: 'Does every photo contain EXIF data?', answer: 'Almost every photo straight from a camera or phone does. Screenshots usually do not, and neither do images exported by some editors or already processed by a service that re-compressed them. The only reliable way to know is to check the specific file rather than assume from its source.' },
      { question: 'Do photos always contain GPS coordinates?', answer: 'No — only if location services were enabled for the camera at the time. Coordinates are among the most common tags on phone photos and among the least common on photos from dedicated cameras without GPS hardware. A photo can carry a full camera and timestamp record with no location at all.' },
      { question: 'How precise are the coordinates in a photo?', answer: 'Precise enough to identify a spot rather than an area. The format stores latitude and longitude as degrees, minutes and seconds, which converts to a decimal figure well below the resolution of a street address. Treat any photo with GPS tags as carrying the place it was taken, not the general area.' },
      { question: 'Do social media platforms remove metadata for me?', answer: 'Usually for an ordinary feed post, because they re-compress the image and the metadata does not survive re-encoding. That is a side effect rather than a promise, and it does not extend to every sharing mode — direct file sends, "send as document" and original-quality options exist specifically to preserve the file untouched. Check rather than rely on it.' },
      { question: 'Does removing EXIF data reduce image quality?', answer: 'It should not, and with a tool that edits the container rather than the picture it does not at all — the compressed image data can be copied across byte for byte. Quality is only lost by tools that redraw the photo onto a canvas and re-export it, which produces a new lossy file every time.' },
      { question: 'Will my photo appear rotated after removing EXIF?', answer: 'It will if the tool strips the orientation flag, which is the usual cause of photos suddenly appearing sideways. Keeping that single field preserves correct display and gives nothing away, since it records how the camera was held rather than anything about you or where you were.' },
      { question: 'Can I see metadata without uploading my photo anywhere?', answer: 'Yes. A browser can read the file locally, and desktop tools like exiftool or your operating system\'s file properties never touch the network. This matters more than for most tasks: uploading a photo in order to discover whether it reveals your address means handing that address to whoever runs the server.' }
    ]
  },
  {
    slug: 'why-is-my-excel-file-so-big',
    title: 'Why Is My Excel File So Big? We Measured It | ConvertOcean',
    description: 'We rebuilt bloated workbooks and measured each fix. Empty but formatted cells were 97% of the size, and "maximum compression" made one file 46% bigger.',
    h1: 'Why Is My Excel File So Big? What We Measured.',
    readTime: '6 min read',
    publishDate: 'October 1, 2026',
    relatedTools: ['compress-excel', 'xlsx-to-csv', 'split-excel', 'excel-to-pdf'],
    relatedGuides: ['xlsx-vs-xls-vs-csv', 'excel-to-pdf', 'why-is-my-pdf-so-big'],
    intro: 'A workbook with a few hundred rows of data should be a few dozen kilobytes. When yours is several megabytes, something other than your data is taking up the space. We built the common kinds of bloated workbook, measured what each fix actually saves, and found one cause that dwarfs the rest, plus one popular fix that made a file bigger.',
    contentHtml: `
      <h2>The Short Answer: Cells You Never Typed In</h2>
      <p>Excel saves every cell it considers part of the sheet, and it decides that by the <strong>used range</strong>: the rectangle from A1 to the last cell that has ever held a value <em>or a format</em>. Select a whole column and add a border, a fill colour or a number format, and every one of its 1,048,576 rows can become "used". The cells are empty, but each one is still written into the file with its formatting attached.</p>
      <p>You can see your sheet's used range in two seconds. Click any cell and press <strong>Ctrl+End</strong>. Excel jumps to the last cell it thinks is in use. If your data ends at row 500 and Ctrl+End lands on row 40,000, you have found your problem.</p>

      <h2>What We Measured</h2>
      <p>Rather than repeat the usual list of tips, we built the kinds of workbook people actually complain about and measured every fix against each one. The files were generated by a script, so they are clean, repeatable archetypes rather than real customer files, and the exact numbers will differ on yours. The proportions are the point.</p>
      <div style="overflow-x: auto; margin: var(--spacing-lg) 0;">
        <table style="width: 100%; border-collapse: collapse; border: 1px solid var(--colors-hairline); font-size: 14px; text-align: left;">
          <thead>
            <tr style="background-color: var(--colors-canvas-soft-2);">
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Workbook</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">As saved</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Best fix</th>
              <th style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">After</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">500 rows of data, nothing unusual</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">20.7 KB</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">None needed</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">20.3 KB (2% off)</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">The same 500 rows, plus 40,000 empty rows with formatting</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">684.4 KB</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Remove the empty formatted rows</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);"><strong>20.3 KB (97% off)</strong></td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">20,000 rows of formulas</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">738.1 KB</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">Drop the calculation chain</td>
              <td style="padding: 10px; border-bottom: 1px solid var(--colors-hairline);">667.0 KB (10% off)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>The second row is the "my spreadsheet is huge and has hardly any data" file. Almost all of its size is cells nobody typed into, and once they are gone it is the same size as the ordinary workbook above it. Nothing else we tried came close.</p>

      <h2>The Fix That Made a File Bigger</h2>
      <p>A common suggestion is to re-save the file with "maximum compression". An .xlsx file is a ZIP archive of XML files, so that sounds reasonable. We tested it: re-compressing every part of the bloated workbook at the highest ZIP setting took it from 684.4 KB to <strong>996.1 KB, 46% larger</strong> than before.</p>
      <p>That is not a rule that maximum compression always loses. ZIP compression levels trade speed for size on typical data, and a higher level is simply not guaranteed to produce a smaller file for every kind of content. The lesson is narrower and more useful: a compression setting is not a fix until you have measured the result. And it would never have addressed the real problem anyway, because compressing 40,000 empty rows more tightly still leaves 40,000 empty rows in the file.</p>

      <h2>Cause Two: The Calculation Chain</h2>
      <p>Workbooks full of formulas carry a part called the calculation chain, Excel's record of the order it last calculated your cells in. On our 20,000-formula workbook it was worth about 10% of the file. Excel rebuilds it automatically the next time the workbook calculates, so removing it costs nothing except a moment's recalculation. It is worth having, but it is a tenth of the size of the used-range problem, not a replacement for fixing it.</p>

      <h2>Cause Three: Pictures, If There Are Any</h2>
      <p>Images pasted straight from a phone are often stored at far higher resolution than the cell they sit in. Shrinking those to the size they are displayed at saves real space, the same way it does in a <a href="/guides/why-is-my-pdf-so-big/">bloated PDF</a>. But it only helps a workbook that has pictures in it. On a sheet of plain data, image compression found nothing to do, which is why tools that only compress images report "no savings" on most oversized spreadsheets.</p>

      <h2>Other Causes We Did Not Measure</h2>
      <p>These are real and worth checking, but our test files did not include them, so we cannot put numbers on them:</p>
      <ul>
        <li><strong>Pivot table caches.</strong> A pivot table can keep its own copy of the source data inside the file. In PivotTable Options, on the Data tab, the setting is "Save source data with file".</li>
        <li><strong>Hidden or forgotten sheets</strong> that still hold an old import or a pasted export.</li>
        <li><strong>Thousands of unused cell styles</strong>, usually inherited by copying sheets between workbooks.</li>
      </ul>

      <h2>How to Fix It in Excel</h2>
      <ol>
        <li>Press Ctrl+End to find the last cell Excel thinks is in use.</li>
        <li>Select the first empty row below your data, press <strong>Ctrl+Shift+Down</strong> to extend the selection to the bottom of the sheet, then right-click and choose <strong>Delete</strong>. Do the same for empty columns to the right with Ctrl+Shift+Right.</li>
        <li>Save, close and reopen the file. Excel only recalculates the used range on reopening, so Ctrl+End will not move until you do.</li>
        <li>In Microsoft 365, <strong>Review → Check Performance</strong> finds cells that are empty but formatted and offers to clear them, sheet by sheet or all at once.</li>
      </ol>
      <p>Deleting the rows matters. Pressing Delete on the keyboard clears the contents but leaves the formatting, so the cells stay "used".</p>

      <h2>Or Do It in Your Browser</h2>
      <p>The <a href="/compress-excel/">Compress Excel</a> tool does all three fixes at once: it removes empty formatted rows and columns after your data, drops the calculation chain, and shrinks oversized pictures. On our test workbook that took 465.2 KB down to 48.1 KB with all 1,000 formulas intact. It only removes <em>trailing</em> emptiness: blank rows in the middle of your data and a cell holding a single space are kept, because those are content. One honest trade: a formatted empty row might be formatting you set up for data you have not entered yet, so the trim is a switch on the page and you can turn it off. The workbook never leaves your device.</p>
      <p>If you only need the data and not the formatting, <a href="/xlsx-to-csv/">XLSX to CSV</a> gives you the smallest possible file. And if one sheet is the heavy one, <a href="/split-excel/">Split Excel</a> separates it from the rest.</p>

      <h2>Check Our Numbers</h2>
      <p>The script that built these workbooks and measured each fix is public in the site's <a href="https://github.com/Kavyansh-55/ConvertOcean/blob/main/scripts/research/xlsx-bloat.mjs" rel="noopener">GitHub repository</a>. Run <code>node scripts/research/xlsx-bloat.mjs</code> and it rebuilds every file above and prints the same table.</p>
    `,
    faqs: [
      { question: 'Why is my Excel file so big when it has very little data?', answer: 'Usually because Excel is saving thousands of empty cells that carry formatting. Formatting a whole column, or pasting data that brought formatting with it, makes those cells part of the used range. Press Ctrl+End to see where Excel thinks your sheet ends. In our tests, removing empty formatted rows cut a 684 KB file to 20 KB.' },
      { question: 'What does Ctrl+End show in Excel?', answer: 'It jumps to the last cell in the used range: the bottom-right corner of everything Excel considers in use. If it lands far below or to the right of your real data, the cells in between are empty but formatted, and they are being saved in the file.' },
      { question: 'Does saving with maximum compression make an Excel file smaller?', answer: 'Not reliably. In our test, re-compressing a bloated workbook at the highest ZIP level made it 46% larger. Higher compression levels are not guaranteed to produce smaller output, and they do not remove the empty formatted cells that usually cause the size.' },
      { question: 'Is it safe to delete the calculation chain (calcChain.xml)?', answer: 'Yes. It only records the order Excel last calculated the cells in, and Excel rebuilds it the next time the workbook calculates. On a formula-heavy test workbook it was about 10% of the file size.' },
      { question: 'Does compressing an Excel file delete my data?', answer: 'It should not. The Compress Excel tool only removes empty rows and columns after your data, never blank rows inside it, and keeps every value and formula. The one thing it can remove is formatting on empty cells, and that step is a switch you can turn off.' }
    ]
  },
  {
    slug: 'why-is-my-pdf-so-big',
    title: 'Why Is My PDF So Big? And How to Shrink It | ConvertOcean',
    description: 'Most big PDFs hold images stored at far higher resolution than the page shows. The DPI math, how to check your file, and what compression must not do.',
    h1: 'Why Is My PDF So Big? It Is Usually One Number.',
    readTime: '6 min read',
    publishDate: 'October 1, 2026',
    relatedTools: ['compress-pdf', 'image-to-pdf', 'merge-pdf', 'split-pdf', 'image-resizer'],
    relatedGuides: ['photos-to-pdf-scanning', 'merge-multiple-pdf-files', 'why-is-my-excel-file-so-big'],
    intro: 'Text is tiny. A hundred pages of plain text fits comfortably in a few hundred kilobytes. When a PDF is several megabytes, the space is almost always going to images, and specifically to images stored with far more pixels than the page will ever display. Here is the arithmetic, how to check your own file, and what a good compressor should and should not do about it.',
    contentHtml: `
      <h2>The Number That Matters: Pixels per Inch on the Page</h2>
      <p>An image in a PDF has a fixed number of pixels, and the page draws it at a fixed size. Divide one by the other and you get its effective resolution in dots per inch (DPI). That number decides most of the file size.</p>
      <p>Take an ordinary 12-megapixel phone photo, 4,032 pixels wide, and place it across the width of an A4 page (8.27 inches). It is being stored at <strong>about 488 DPI</strong>. On US Letter (8.5 inches) it is about 474 DPI.</p>
      <p>Compare that with what the page actually needs:</p>
      <ul>
        <li><strong>Reading on a screen or sending by email:</strong> around 150 DPI looks sharp.</li>
        <li><strong>Office printing:</strong> 200 to 300 DPI.</li>
      </ul>
      <p>At 150 DPI, the same photo only needs about 1,240 pixels across instead of 4,032. Because an image has two dimensions, that is roughly <strong>9.5% of the pixels</strong>: about 90% of the photo's data is detail no screen will ever show. Put twenty such photos into a PDF and you have a very large file that looks exactly like a small one.</p>

      <h2>Scans Are the Same Problem, Page by Page</h2>
      <p>A scanner set to 300 DPI in colour turns every A4 page into an image of about 2,480 × 3,508 pixels, nearly 8.7 megapixels per page. A scanned PDF is nothing but those images, one per page, so a 20-page scan holds over 170 megapixels. For a document that will be read on screen, 150 to 200 DPI in greyscale is usually plenty, and it is far smaller.</p>
      <p>To tell whether your PDF is a scan, try to select a sentence. If you can highlight words, the text is real text. If the whole page selects as one block, or nothing selects at all, every page is a picture.</p>

      <h2>What Does Not Usually Make a PDF Big</h2>
      <ul>
        <li><strong>Text.</strong> Even long documents are small when the text is real text.</li>
        <li><strong>Simple graphics.</strong> Charts and diagrams with flat colours compress extremely well. In our tests, a flat-colour graphic stored at the same high resolution as a scan was already smaller than any re-encoding could make it, so the right move was to leave it alone.</li>
        <li><strong>Fonts</strong>, mostly. Embedded fonts add some weight, and fonts for Chinese, Japanese or Korean add a lot, but in ordinary documents they are rarely the main cause.</li>
      </ul>
      <p>This is why compressing a text-only PDF often does almost nothing. There is nothing oversized in it to shrink, and an honest compressor should say so rather than claim a saving.</p>

      <h2>What We Measured</h2>
      <p>Our <a href="/compress-pdf/">Compress PDF</a> tool is tested on purpose-built PDFs that contain each kind of content above. They are test files rather than real documents, so treat these as illustrations of the behaviour rather than a promise for your file:</p>
      <ul>
        <li>A scanned image stored at 245 DPI went from 557,199 bytes to 80,351 bytes, <strong>86% smaller</strong>, when brought down to screen resolution.</li>
        <li>A flat-colour graphic at the same resolution, and a one-bit mask, were left untouched, byte for byte, because re-encoding would have made them bigger or worse.</li>
        <li>On an image-heavy test PDF, the three strengths produced 285 KB (Light, 220 DPI), 165 KB (Recommended, 150 DPI) and 90 KB (Strong, 110 DPI).</li>
        <li>Asked to reach an impossible 8 KB, it reported that it could not and gave the smallest it reached, 53.7 KB, instead of producing a file that hits the number but cannot be read.</li>
      </ul>

      <h2>What a Compressor Must Not Do</h2>
      <p>The easiest way to make any PDF small is to turn every page into a single low-resolution picture. Some tools do exactly that, and the size they report looks impressive. The cost is that your text stops being text: you can no longer select it, search it or copy it, a screen reader cannot read it, and small print goes soft. After compressing a PDF anywhere, open the result and try to select a sentence. If you cannot, the compressor rasterised your document.</p>
      <p>A good compressor changes only the images that are stored larger than they are shown, leaves text, fonts, links and form fields exactly as they were, and never makes any part of the file bigger.</p>

      <h2>How to Shrink a PDF</h2>
      <ol>
        <li><strong>Fix it at the source if you can.</strong> In Word, File → Options → Advanced has an "Image Size and Quality" section where you can set the default resolution for pictures in that document before you export. When scanning, choose 150 to 200 DPI and greyscale for text documents.</li>
        <li><strong>Resize photos before they go in.</strong> If you are building a PDF from phone photos, the <a href="/image-resizer/">Image Resizer</a> brings them down to a sensible size first, and <a href="/image-to-pdf/">Image to PDF</a> assembles them.</li>
        <li><strong>Compress the finished file.</strong> <a href="/compress-pdf/">Compress PDF</a> brings oversized images down to the resolution you choose, or to a target size such as an email or form limit, and lists every image it left alone with the reason. It runs in your browser, so the document never leaves your device.</li>
        <li><strong>Send less.</strong> If only some pages are needed, <a href="/split-pdf/">Split PDF</a> extracts them.</li>
      </ol>
    `,
    faqs: [
      { question: 'Why is my PDF so large when it is only a few pages?', answer: 'Almost always because it contains images stored at far higher resolution than the page displays them. A 12-megapixel phone photo across an A4 page is stored at about 488 DPI, while 150 DPI looks sharp on screen. Scanned pages are images too, so a scanned PDF is large for the same reason.' },
      { question: 'What DPI should a PDF be for email?', answer: 'Around 150 DPI is a good default for reading on screen and sending by email. Use 200 to 300 DPI if the document will be printed. Higher than that adds file size without visible benefit.' },
      { question: 'Will compressing a PDF make the text blurry?', answer: 'It should not. Text in a normal PDF is stored as text, not as an image, and a good compressor leaves it untouched. If text becomes blurry or stops being selectable after compression, the tool turned your pages into pictures.' },
      { question: 'Why did compressing my PDF not make it smaller?', answer: 'Usually because there is nothing oversized in it. Text-only PDFs and documents whose images are already at a sensible resolution have little to remove. A compressor that still reports a big saving on such a file may have degraded it.' },
      { question: 'How can I tell if my PDF is a scan?', answer: 'Try to select a sentence. If individual words highlight, the text is real text. If the whole page selects as one block or nothing selects, each page is an image, and the file size comes from those images.' }
    ]
  },
  {
    slug: 'combine-pdf-and-jpg',
    title: 'How to Combine PDF and JPG Files Into One PDF | ConvertOcean',
    description: 'Put a PDF and photos (JPG, PNG) into one PDF in two steps: turn the photos into a PDF, then merge. With real file sizes and how to get under an upload limit.',
    h1: 'How to Combine PDF and JPG Files Into One PDF.',
    readTime: '6 min read',
    publishOn: '2026-10-06',
    relatedTools: ['image-to-pdf', 'merge-pdf', 'compress-pdf'],
    relatedGuides: ['merge-multiple-pdf-files', 'why-is-my-pdf-so-big', 'photos-to-pdf-scanning'],
    intro: 'An application form asks for one file, and you have a PDF and a couple of photos — a cover letter, a certificate photographed on a phone, a picture of a receipt. A PDF merger only joins PDFs, and an image converter only makes new ones, so no single button does this. Two steps do, and both run in your browser, so the documents never leave your device.',
    contentHtml: `
      <h2>Step 1: turn the photos into one PDF</h2>
      <p>Open <a href="/image-to-pdf/">Image to PDF</a> and choose the photos. JPG, PNG and WebP all work, and you can pick several at once. Each photo goes on its own A4 page, centred and scaled to fit — a small image is never stretched up, and a phone photo taken sideways comes out the right way round.</p>
      <figure class="g-figure">
        <img src="/guides/img/combine-pdf-jpg-1.webp" alt="Image to PDF with two page images added, certificate.jpg and photo-attachment.jpg, each about 3,000 KB, and the Convert and Download PDF button" width="576" height="326" loading="lazy" decoding="async" />
        <figcaption>Two page images at phone-camera resolution, about 3 MB each, ready to become one PDF. The ✕ removes a photo you picked by mistake.</figcaption>
      </figure>
      <p>The pages follow the order of the list. There is no drag-to-reorder, so if the order matters, add the photos one at a time in the order you want them; to fix a mistake, remove it with ✕ and add it again. Press <strong>Convert &amp; Download PDF</strong> and you get <code class="g-code">images-to-pdf.pdf</code>.</p>

      <h2>Step 2: merge it with your other PDF</h2>
      <p>Open <a href="/merge-pdf/">Merge PDF</a>. Add the PDF that should come first — the letter, the form — and then the PDF you just made. The files join in the order you add them, and each row shows its page count, which is a quick way to check that nothing went missing.</p>
      <figure class="g-figure">
        <img src="/guides/img/combine-pdf-jpg-2.webp" alt="Merge PDF with cover-letter.pdf (1 page) listed above images-to-pdf.pdf (2 pages)" width="512" height="590" loading="lazy" decoding="async" />
        <figcaption>The one-page letter first, then the two photo pages. The merged file is saved as merged_document.pdf unless you rename it.</figcaption>
      </figure>
      <p>Change the output name if the form expects one (for example <code class="g-code">surname-application.pdf</code>), then press <strong>Merge &amp; Download</strong>.</p>
      <p>Photos can also go in the middle — between page 1 and page 2 of a document, say. <a href="/split-pdf/">Split PDF</a> can save every page as its own PDF (they arrive in a ZIP); add those pages and the photo PDF to Merge PDF in the order you want them.</p>

      <h2>Why the file is so big, and how to get it under a limit</h2>
      <p>We ran exactly these steps with a one-page letter and two test images made to resemble phone photos of documents — A4 at 300 DPI, about 3 MB each as JPG, the size a phone camera produces:</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>File</th><th>Size</th></tr></thead>
        <tbody>
          <tr><td>Letter (1 page, text)</td><td class="num">3 KB</td></tr>
          <tr><td>Two photos, as JPG</td><td class="num">3,009 KB + 3,005 KB</td></tr>
          <tr><td>Photos as PDF (step 1)</td><td class="num">6,018 KB</td></tr>
          <tr><td>Merged PDF (step 2)</td><td class="num">6,016 KB</td></tr>
        </tbody>
      </table></div>
      <p>The photos are placed in the PDF as they are — byte for byte, apart from a sideways phone photo, which is redrawn upright — so the PDF is as big as the photos: here, 6 MB for three pages. That keeps them sharp, but most upload forms cap files at 1 or 2 MB, and some at 500 KB.</p>
      <p>The fix is the last step, not the first: compress the finished PDF with <a href="/compress-pdf/">Compress PDF</a> and its <strong>Fit a size</strong> option, which looks for the gentlest setting that still fits under the number you give it. Shrinking each photo beforehand also works, but it is slower and you have to guess at the settings.</p>
      <p>How far a scanned document can go depends on how much detail it has. On a 9 MB, three-page test document built the same way, Fit a size reached 1 MB at about 200 DPI, 500 KB at about 150 DPI and 200 KB at 90 DPI, where small print is still readable but visibly softer. It could not reach 100 KB — the tool said so and stopped at 137 KB rather than handing back an unreadable file.</p>

      <h2>Other ways to do it</h2>
      <ul>
        <li><strong>Microsoft Word.</strong> Insert the photos into a document (Insert → Pictures), then File → Save As → PDF. That turns the photos into a PDF — the equivalent of step 1 — and Word may lower the picture resolution as it saves, depending on its settings. Your existing PDF still has to be merged separately.</li>
        <li><strong>Windows print to PDF.</strong> Select the photos in File Explorer, right-click → Print (on Windows 11 it is under Show more options), and choose Microsoft Print to PDF. It makes one PDF of the photos — the equivalent of step 1. Step 2 is still a merge.</li>
        <li><strong>Upload sites.</strong> Most online "PDF and JPG merger" services send your files to their server to do the work. For a certificate, an ID or a payslip, keeping the files on your own device is the safer default.</li>
      </ul>

      <h2>Before you submit</h2>
      <p>Open the merged PDF and scroll through it once. Check that every page is there in the right order, that no photo came out sideways, and that the size is under the form's limit. If a photo is too dark or blurry to read, no PDF step will rescue it — retake it in daylight, flat, and filling the frame. The <a href="/guides/photos-to-pdf-scanning/">phone scanning guide</a> covers how.</p>
    `,
    faqs: [
      { question: 'Can I merge a PDF and a JPG directly?', answer: 'Not in one step with most tools, because a PDF merger only accepts PDFs. Convert the photos to a PDF with Image to PDF first, then merge that PDF with your other one.' },
      { question: 'How do I control the order of pages?', answer: 'Both tools keep the order in which files are added. Add them one at a time in the order you want; remove a misplaced file with ✕ and add it again.' },
      { question: 'Why is my merged PDF so large?', answer: 'Photos are placed in the PDF without recompression, so the PDF is as big as the photos. Compress the finished PDF with the Fit a size option to get under an upload limit.' },
      { question: 'Will the photos lose quality?', answer: 'Not when they are converted and merged: they are embedded as they are, and only a sideways phone photo is redrawn upright, at high JPEG quality. Quality changes if you compress the PDF afterwards, and Fit a size uses the lightest setting that meets your limit.' },
      { question: 'Are my files uploaded anywhere?', answer: 'No. Image to PDF, Merge PDF and Compress PDF all run in your browser, so the files stay on your device.' }
    ]
  },
  {
    slug: 'how-to-calculate-percentage-in-excel',
    title: 'How to Calculate Percentage in Excel (With Formulas) | ConvertOcean',
    description: 'The Excel formulas for a percentage of a total, percentage change, and adding or removing a percentage — and why a cell shows 0.15 or 1500% instead of 15%.',
    h1: 'How to Calculate Percentage in Excel.',
    readTime: '7 min read',
    publishOn: '2026-10-10',
    relatedTools: ['percentage-calculator', 'profit-margin-calculator', 'sales-tax-calculator'],
    relatedGuides: ['how-to-calculate-profit-margin', 'us-sales-tax-by-state'],
    intro: 'Excel has no percentage function, and it does not need one. A percentage in a spreadsheet is an ordinary number — 15% is stored as 0.15 — so almost every percentage question comes down to one of four short formulas. The part that trips people up is the formatting, so that comes first.',
    contentHtml: `
      <h2>The one rule: 15% is stored as 0.15</h2>
      <p>Percent formatting does not change a number; it changes how the number is shown, multiplying it by 100 and adding a % sign. A cell holding 0.15 displays as 15%. That gives you exactly one way to go wrong: doing the multiplication yourself <em>and</em> applying the format.</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>What you did</th><th>Cell holds</th><th>Shows as</th></tr></thead>
        <tbody>
          <tr><td>Typed <code class="g-code">15%</code></td><td class="num">0.15</td><td class="num">15%</td></tr>
          <tr><td><code class="g-code">=30/200</code>, then Percent Style</td><td class="num">0.15</td><td class="num">15%</td></tr>
          <tr><td><code class="g-code">=30/200*100</code>, then Percent Style</td><td class="num">15</td><td class="num">1500%</td></tr>
          <tr><td>Typed <code class="g-code">15</code> in a General cell, then Percent Style</td><td class="num">15</td><td class="num">1500%</td></tr>
        </tbody>
      </table></div>
      <p>So: either divide and format, or multiply by 100 and leave the cell as a plain number. Never both. With Excel's default settings, typing 15 into a cell that is <em>already</em> formatted as a percentage gives you 15% — it is formatting afterwards that inflates it.</p>
      <p>Percent Style is the <strong>%</strong> button on the Home tab, or <strong>Ctrl+Shift+%</strong> on Windows.</p>

      <h2>Percentage of a total</h2>
      <p>Divide the part by the whole. With regional sales in column B and the total in B6:</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th></th><th>A</th><th>B</th><th>C (formula)</th><th>C (shows)</th></tr></thead>
        <tbody>
          <tr><td>2</td><td>North</td><td class="num">12,400</td><td><code class="g-code">=B2/$B$6</code></td><td class="num">29.5%</td></tr>
          <tr><td>3</td><td>South</td><td class="num">9,300</td><td><code class="g-code">=B3/$B$6</code></td><td class="num">22.1%</td></tr>
          <tr><td>4</td><td>East</td><td class="num">15,500</td><td><code class="g-code">=B4/$B$6</code></td><td class="num">36.9%</td></tr>
          <tr><td>5</td><td>West</td><td class="num">4,800</td><td><code class="g-code">=B5/$B$6</code></td><td class="num">11.4%</td></tr>
          <tr><td>6</td><td>Total</td><td class="num">42,000</td><td><code class="g-code">=SUM(C2:C5)</code></td><td class="num">100.0%</td></tr>
        </tbody>
      </table></div>
      <p>The dollar signs in <code class="g-code">$B$6</code> lock the total, so you can write the formula once and drag it down. Without them, the row below would divide by B7, which is empty, and you would see <code class="g-code">#DIV/0!</code>.</p>
      <p>Notice something in that table: the four percentages as displayed — 29.5, 22.1, 36.9 and 11.4 — add up to 99.9, yet the total row says 100.0%. Both are right. The cells hold the full values (0.295238…), and the display rounds each one separately. If a report has to add up on paper, round the stored value rather than the display:</p>
      <span class="g-formula">=ROUND(B2/$B$6, 3)</span>
      <p>The digits argument counts decimal places of the <em>fraction</em>, not of the percentage. For one decimal place in the percentage you need 3 — <code class="g-code">=ROUND(0.295238, 1)</code> gives 0.3, which displays as 30%.</p>

      <h2>Percentage change: increase or decrease</h2>
      <p>New minus old, divided by old:</p>
      <span class="g-formula">=(C2-B2)/B2</span>
      <p>The old value goes underneath. Swap them and you answer a different question. That is also why changes are not symmetrical: 80 rising to 100 is <strong>+25%</strong>, but 100 falling back to 80 is <strong>−20%</strong>, because each is measured against its own starting point. A negative result is a decrease; Excel shows it with a minus sign, which you can colour red with conditional formatting.</p>
      <p>If the old value can be zero, wrap the formula so the sheet stays readable: <code class="g-code">=IF(B2=0, "", (C2-B2)/B2)</code>. There is no meaningful percentage change from nothing.</p>

      <h2>Add or remove a percentage</h2>
      <p>To raise a price by 15%, multiply by 1 plus the rate; to take 15% off, multiply by 1 minus it. With the price in B2 and the rate (typed as 15%) in C2:</p>
      <span class="g-formula">Add:      =B2*(1+C2)     40 → 46
Remove:   =B2*(1-C2)     40 → 34</span>
      <p>Working backwards is where most mistakes happen. If 54 is a price that <em>already includes</em> 8% tax, the price before tax is not 54 minus 8% of 54 — that gives 49.68. Divide instead:</p>
      <span class="g-formula">=B2/(1+C2)     54 → 50</span>
      <p>The same applies to a discount: an item selling at 34 after 15% off was <code class="g-code">=34/(1-15%)</code>, which is 40.</p>

      <h2>A percentage of a number</h2>
      <p>To find 15% of 240, multiply: <code class="g-code">=240*15%</code> or <code class="g-code">=A2*B2</code> with the rate in B2. The answer is 36. Leave this cell as an ordinary number — it is an amount, not a percentage, and Percent Style would show 3600%.</p>

      <h2>If Excel rejects the comma in a formula</h2>
      <p>Formulas like <code class="g-code">=ROUND(B2, 3)</code> separate their arguments with a comma only where the comma is not the decimal mark. On Windows, Excel takes the separator from the Region settings, and in much of the world it is a semicolon. These are the values Windows itself ships for each region:</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>Region</th><th>Decimal mark</th><th>Write the formula as</th></tr></thead>
        <tbody>
          <tr><td>US, UK, India, Australia, Canada, Mexico</td><td class="num">.</td><td><code class="g-code">=ROUND(B2/C2, 3)</code></td></tr>
          <tr><td>Brazil, Portugal, Indonesia, Germany, France, Spain, Italy, Netherlands</td><td class="num">,</td><td><code class="g-code">=ROUND(B2/C2; 3)</code></td></tr>
        </tbody>
      </table></div>
      <p>Simple formulas that only use <code class="g-code">/ * + -</code> work everywhere, because they have no arguments to separate. In Brazilian and Portuguese Excel the function names are translated too — <code class="g-code">ROUND</code> is <code class="g-code">ARRED</code> and <code class="g-code">SUM</code> is <code class="g-code">SOMA</code>.</p>

      <h2>Google Sheets</h2>
      <p>Every formula above works unchanged in Google Sheets. The percent format is under Format → Number → Percent, and the argument separator follows the spreadsheet's locale (File → Settings), not your computer's.</p>

      <h2>Checking a result</h2>
      <p>When a number looks wrong, check it against one you can do in your head: 10% of 200 is 20, and 50 rising to 100 is +100%, not +50%. Or put the same figures into the <a href="/percentage-calculator/">percentage calculator</a>, which shows the formula it used for each answer. For prices and costs, the difference between margin and markup is its own trap — the <a href="/guides/how-to-calculate-profit-margin/">profit margin guide</a> covers it.</p>
    `,
    faqs: [
      { question: 'How do I calculate a percentage of a total in Excel?', answer: 'Divide the part by the total and apply Percent Style: =B2/$B$6. The dollar signs lock the total so the formula can be filled down a column.' },
      { question: 'What is the Excel formula for percentage increase?', answer: '=(new-old)/old, for example =(C2-B2)/B2. The old value goes underneath. A negative result is a decrease.' },
      { question: 'Why does Excel show 1500% instead of 15%?', answer: 'The cell holds 15, not 0.15. Percent Style multiplies the display by 100, so either remove the *100 from your formula or leave the cell as a plain number.' },
      { question: 'How do I add 10% to a price in Excel?', answer: 'Multiply by 1 plus the rate: =B2*(1+10%). To take 10% off, use =B2*(1-10%).' },
      { question: 'How do I find the price before tax was added?', answer: 'Divide by 1 plus the rate: =B2/(1+8%). Subtracting 8% of the taxed price gives the wrong answer, because the tax was calculated on the smaller, untaxed price.' }
    ]
  },
  {
    slug: 'combine-word-powerpoint-and-pdf',
    title: 'How to Combine Word, PowerPoint and PDF Into One PDF | ConvertOcean',
    description: 'Put a Word document, a PowerPoint deck and an existing PDF into one PDF: convert each to PDF, then merge. What happens to page sizes, fonts and slides.',
    h1: 'How to Combine Word, PowerPoint and PDF Into One PDF.',
    readTime: '6 min read',
    publishOn: '2026-10-20',
    relatedTools: ['word-to-pdf', 'pptx-to-pdf', 'merge-pdf'],
    relatedGuides: ['combine-pdf-and-jpg', 'merge-multiple-pdf-files'],
    intro: 'A submission portal wants one file: the report in Word, the slides in PowerPoint and a signed form that is already a PDF. A PDF merger only takes PDFs, so the job is two steps — turn the Office files into PDFs, then merge all three. Here is what each step does, measured on real files, including the part most guides skip: the pages keep their own sizes.',
    contentHtml: `
      <h2>Step 1: turn the Word and PowerPoint files into PDFs</h2>
      <p>Convert the <code class="g-code">.docx</code> with <a href="/word-to-pdf/">Word to PDF</a> and the <code class="g-code">.pptx</code> with <a href="/pptx-to-pdf/">PowerPoint to PDF</a>. Both run in your browser, so the files stay on your device.</p>
      <ul>
        <li><strong>Word to PDF</strong> builds a real text PDF: text stays selectable and searchable, and headings, bold, italic, lists and tables carry over. Exact Word fonts and complex page layouts — columns, headers and footers — may be simplified, so look through the result before you send it.</li>
        <li><strong>PowerPoint to PDF</strong> makes one page per slide, in the deck's own proportions. Anything that moves is frozen: transitions, build animations, embedded video and audio.</li>
        <li><strong>An old <code class="g-code">.ppt</code> or <code class="g-code">.doc</code></strong> is a different, older format that browser tools cannot open. Open it in PowerPoint, Word or the free LibreOffice and save it as <code class="g-code">.pptx</code> or <code class="g-code">.docx</code> first.</li>
      </ul>
      <p>If you have Office installed, File → Save As → PDF in Word and PowerPoint gives you the same PDFs with the exact fonts — use whichever you have. Step 2 is the same either way.</p>

      <h2>Step 2: merge the three PDFs</h2>
      <p>Open <a href="/merge-pdf/">Merge PDF</a> and add the files in the order you want them in the final document. They join in the order you add them, and each row shows its page count, so you can check nothing went missing before you merge.</p>
      <figure class="g-figure">
        <img src="/guides/img/combine-office-queue.webp" alt="Merge PDF queue: report.pdf (4 pages), slides.pdf (3 pages), signed-form.pdf (2 pages)" width="518" height="234" loading="lazy" decoding="async" />
        <figcaption>The report, the slides and the signed form, in that order: nine pages in total.</figcaption>
      </figure>
      <p>There is no drag-to-reorder. If a file lands in the wrong place, remove it with ✕ and add it again at the right moment.</p>

      <h2>What happens to the page sizes</h2>
      <p>This is the part that surprises people. Merging does not resize anything — each page keeps the size and orientation it had. We measured every page of the merged file from the run above:</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>Pages</th><th>From</th><th>Size (points)</th><th>What that is</th></tr></thead>
        <tbody>
          <tr><td>1–3</td><td>Word document</td><td class="num">595 × 842</td><td>A4, portrait</td></tr>
          <tr><td>4</td><td>Word document</td><td class="num">842 × 595</td><td>A4, landscape (a landscape section in the .docx)</td></tr>
          <tr><td>5–7</td><td>PowerPoint deck</td><td class="num">842 × 473</td><td>16:9 widescreen slides</td></tr>
          <tr><td>8–9</td><td>The existing PDF</td><td class="num">612 × 792</td><td>US Letter, portrait</td></tr>
        </tbody>
      </table></div>
      <p>On screen this is fine — every PDF viewer shows each page at its own size. It matters in two places:</p>
      <ul>
        <li><strong>Printing.</strong> Choose "Fit to page" (or "Fit to printable area") in the print dialog, so wide slides and Letter pages scale onto your paper instead of being cropped.</li>
        <li><strong>Portals that check the format.</strong> A few submission systems expect every page to be A4. If yours does, set the PowerPoint slide size to A4 before converting (Design → Slide Size), or print the slides to PDF on A4 instead.</li>
      </ul>

      <h2>File size</h2>
      <p>Office files with mostly text stay small. In our run the Word document became a 46 KB PDF, the three slides 136 KB, and the merged nine pages 177 KB — the merge adds almost nothing. Large results nearly always come from photos inside the document or the deck. If the portal has a limit, compress the finished PDF with <a href="/compress-pdf/">Compress PDF</a> and its Fit a size option; the <a href="/guides/combine-pdf-and-jpg/">PDF and JPG guide</a> has measured numbers for photo-heavy files.</p>

      <h2>Before you submit</h2>
      <p>Scroll through the merged file once: the page count should equal the sum shown in the queue, the order should be right, and the Word pages should look the way you meant. If a converted page lost its layout — a two-column page that became one column, say — export that document from Word itself and merge again.</p>
    `,
    faqs: [
      { question: 'Can I merge a Word file and a PDF directly?', answer: 'Not with a PDF merger, which accepts only PDFs. Convert the Word file to PDF first, then merge the two PDFs.' },
      { question: 'Will the slides be resized to A4 when I merge?', answer: 'No. Merging keeps every page at its original size, so 16:9 slides stay widescreen next to A4 document pages. Use Fit to page when printing.' },
      { question: 'Do PowerPoint animations survive in the PDF?', answer: 'No. A PDF page is static: transitions, animations, video and audio are frozen at the slide\'s final state.' },
      { question: 'Can I convert an old .ppt or .doc file?', answer: 'Not in a browser tool. Open it in PowerPoint, Word or LibreOffice and save it as .pptx or .docx first.' },
      { question: 'Are my files uploaded?', answer: 'No. Word to PDF, PowerPoint to PDF and Merge PDF all run in your browser, so the files stay on your device.' }
    ]
  },
  {
    slug: 'jpg-to-png-transparent-background',
    title: 'JPG to PNG Transparent Background: What Actually Works | ConvertOcean',
    description: 'Converting a JPG to PNG keeps its background. Why that happens, and the built-in tools on Windows, Mac, iPhone and Office that really remove it.',
    h1: 'JPG to PNG With a Transparent Background.',
    readTime: '6 min read',
    publishOn: '2026-10-24',
    relatedTools: ['jpg-to-png', 'png-to-jpg', 'image-resizer'],
    relatedGuides: ['png-vs-jpg', 'resize-photo-signature-for-online-forms'],
    intro: 'The most common surprise with image converters: you turn a JPG into a PNG because PNG "supports transparency", and the white background is still there. Nothing went wrong. A converter changes the file format, not the picture — and removing a background is a different job, which your computer or phone can probably already do without uploading anything.',
    contentHtml: `
      <h2>Why the background stays</h2>
      <p>A JPG cannot store transparency at all. Every pixel in it has a colour, including the white or grey behind your logo or signature. When you convert it to PNG, the converter copies every one of those pixels faithfully — that is its job — so the background arrives in the PNG as solid colour.</p>
      <p>PNG <em>can</em> hold transparent pixels, but something has to decide which pixels are background and make them transparent. That is background removal, and a format converter, ours included, does not do it. <a href="/jpg-to-png/">JPG to PNG</a> is still the right tool when you need a PNG for its sharp edges or because a form asks for one; it just will not cut anything out.</p>

      <h2>Built-in tools that remove a background</h2>
      <p>These all run on your own device, which matters for signatures, ID photos and documents.</p>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>Where</th><th>How</th><th>Best for</th></tr></thead>
        <tbody>
          <tr><td>Word or PowerPoint (Windows and Mac)</td><td>Insert the picture → Picture Format → <strong>Remove Background</strong>; or Color → <strong>Set Transparent Color</strong> and click the background. Then right-click → <strong>Save as Picture</strong> → PNG.</td><td>Signatures and logos on a plain background</td></tr>
          <tr><td>Paint on Windows 11</td><td>Open the image → <strong>Remove background</strong> in the Image group → save as PNG.</td><td>People and objects in photos</td></tr>
          <tr><td>Mac</td><td>In Finder, right-click the image → Quick Actions → <strong>Remove Background</strong> (macOS 13 and later). Or in Preview, the <strong>Instant Alpha</strong> tool.</td><td>Photos; Instant Alpha for flat backgrounds</td></tr>
          <tr><td>iPhone and iPad</td><td>In Photos, touch and hold the subject until it lifts, then Share or Copy (iOS 16 and later).</td><td>People, pets, products</td></tr>
        </tbody>
      </table></div>
      <p>Menu names shift between versions, but every one of these has been part of the system for several releases. Online background removers work too, but most of them upload your image to their servers to do it.</p>

      <h2>Signatures: the case most people actually have</h2>
      <p>A signature photographed on white paper is the easiest case, because the background is one flat colour. Two tips make the result clean:</p>
      <ol>
        <li><strong>Photograph it well.</strong> Daylight, no shadow of your phone across the paper, the page filling most of the frame, dark ink. A grey, unevenly lit background is what makes background removal leave a halo.</li>
        <li><strong>Use Set Transparent Color</strong> in Word or PowerPoint rather than Remove Background — on a flat white page it removes exactly the white and keeps every ink stroke. Save as Picture → PNG.</li>
      </ol>
      <p>If a form then asks for the signature in a size limit, resize the PNG with the <a href="/image-resizer/">image resizer</a>; the <a href="/guides/resize-photo-signature-for-online-forms/">signature and photo guide</a> covers typical dimensions.</p>

      <h2>How to check the PNG really is transparent</h2>
      <p>Many viewers draw transparent areas as white, so a transparent PNG and a white-background PNG can look identical. Two quick checks: open it in an editor that shows transparency as a grey-and-white checkerboard (Paint, Preview, Photoshop, GIMP), or drop it onto a coloured slide or document — if the background is gone, the colour shows through.</p>

      <h2>Keep it a PNG</h2>
      <p>Once the background is transparent, keep the file as PNG (or WebP). Converting it back to JPG — even by accident, through an app that only saves JPG — fills the transparent area with a solid colour again, usually white or black, because JPG has nowhere to store the transparency.</p>
    `,
    faqs: [
      { question: 'Why does my PNG still have a white background?', answer: 'Because the JPG it came from had one. A JPG cannot store transparency, and converting to PNG copies every pixel, background included. Removing the background is a separate step.' },
      { question: 'How do I make a JPG background transparent for free?', answer: 'Use a tool already on your device: Remove Background or Set Transparent Color in Word or PowerPoint, Remove background in Paint on Windows 11, the Remove Background quick action on a Mac, or touch-and-hold in iPhone Photos. Save the result as PNG.' },
      { question: 'What is the best way to make a signature transparent?', answer: 'Photograph it on white paper in good light, then use Set Transparent Color in Word or PowerPoint and save it as a PNG. It removes the flat white exactly and keeps the ink.' },
      { question: 'How can I tell if a PNG is transparent?', answer: 'Open it in an editor that shows a checkerboard behind transparent areas, or place it on a coloured background. If the colour shows through, it is transparent.' },
      { question: 'Will converting the PNG to JPG keep the transparency?', answer: 'No. JPG cannot store transparency, so the transparent areas are filled with a solid colour, usually white or black.' }
    ]
  },
  {
    slug: 'resize-image-in-cm',
    title: 'How to Resize an Image in cm: Centimetres to Pixels | ConvertOcean',
    description: 'An image has no size in centimetres until you choose a DPI. The formula, a ready table for 2x3, 3x4, 4x6, 10x15 cm and A4, and how to crop and resize.',
    h1: 'How to Resize an Image in Centimetres.',
    readTime: '5 min read',
    publishOn: '2026-11-02',
    relatedTools: ['image-resizer', 'image-to-pdf'],
    relatedGuides: ['resize-photo-signature-for-online-forms', 'png-vs-jpg'],
    intro: 'Forms and print shops ask for photos in centimetres — 3 × 4 cm, 4 × 6 cm, 10 × 15 cm — but an image file is measured in pixels. The two are linked by one number, the resolution in DPI (dots per inch). Once you know it, converting is a one-line sum, and the table below has already done it for the common sizes.',
    contentHtml: `
      <h2>The formula</h2>
      <p>One inch is exactly 2.54 cm, and DPI is pixels per inch. So:</p>
      <span class="g-formula">pixels = centimetres ÷ 2.54 × DPI</span>
      <p>A 3 cm side at 300 DPI is 3 ÷ 2.54 × 300 = 354.3, so 354 pixels. Round to the nearest whole pixel.</p>
      <p>Which DPI? <strong>300 DPI</strong> is the standard for printing photos and documents — sharp at reading distance. <strong>150 DPI</strong> is enough for something that will only be seen on a screen, or when a form caps the file size. If a form asks for a size in centimetres and nothing else, 300 DPI is the safe assumption.</p>

      <h2>Common sizes, already converted</h2>
      <div class="g-table-wrap"><table class="g-table">
        <thead><tr><th>Size (cm)</th><th>At 300 DPI (print)</th><th>At 150 DPI (screen)</th></tr></thead>
        <tbody>
          <tr><td>2 × 3</td><td class="num">236 × 354 px</td><td class="num">118 × 177 px</td></tr>
          <tr><td>3 × 4</td><td class="num">354 × 472 px</td><td class="num">177 × 236 px</td></tr>
          <tr><td>4 × 6</td><td class="num">472 × 709 px</td><td class="num">236 × 354 px</td></tr>
          <tr><td>5 × 7</td><td class="num">591 × 827 px</td><td class="num">295 × 413 px</td></tr>
          <tr><td>10 × 15</td><td class="num">1181 × 1772 px</td><td class="num">591 × 886 px</td></tr>
          <tr><td>A4 (21 × 29.7)</td><td class="num">2480 × 3508 px</td><td class="num">1240 × 1754 px</td></tr>
        </tbody>
      </table></div>

      <h2>Step 1: crop to the right shape</h2>
      <p>A 3 × 4 cm photo has a 3:4 shape; a phone photo is usually 3:4 or 9:16, and a landscape shot is the other way round. Resizing alone cannot change the shape without stretching the picture. Crop first: every phone's photo editor has a crop tool with ratio presets, and so do Windows Photos and Mac Preview. Pick the ratio for your size:</p>
      <ul>
        <li>3 × 4 cm → crop to <strong>3:4</strong></li>
        <li>2 × 3 cm and 4 × 6 cm → crop to <strong>2:3</strong></li>
        <li>10 × 15 cm → crop to <strong>2:3</strong></li>
        <li>5 × 7 cm → crop to <strong>5:7</strong> (or use a free crop and check the numbers)</li>
      </ul>

      <h2>Step 2: resize to the pixels</h2>
      <p>Open the <a href="/image-resizer/">image resizer</a>, type the width and height from the table, and download. Because the photo is already the right shape, the picture is not distorted. If the shape is slightly off, turn on <strong>Lock ratio</strong> so the picture keeps its proportions — one side will then come out a few pixels different from the table, which is fine for printing.</p>
      <p>The resizer works in your browser, so an ID photo or a signature never leaves your device.</p>

      <h2>Why changing the DPI number alone does nothing</h2>
      <p>Image files carry a DPI tag, and some apps let you change it without touching the pixels. That only changes what an app <em>claims</em> the print size is; the picture has exactly the same detail. A 600 × 800 photo tagged as 300 DPI prints at 5.1 × 6.8 cm; tagged as 72 DPI, the same file claims to be 21 × 28 cm and would print soft. What decides print quality is the number of pixels, which is why the table above is in pixels.</p>

      <h2>When a form also limits the file size</h2>
      <p>Many forms ask for both a size and a maximum file size, such as 3 × 4 cm and under 200 KB. Resize first, then compress to the limit — the <a href="/guides/resize-photo-signature-for-online-forms/">photo and signature guide</a> covers how to get under a KB limit without making the face blurry.</p>
    `,
    faqs: [
      { question: 'How many pixels is 3x4 cm?', answer: '354 × 472 pixels at 300 DPI, the usual print resolution. At 150 DPI, for screen use, it is 177 × 236 pixels.' },
      { question: 'How do I convert centimetres to pixels?', answer: 'Divide the centimetres by 2.54 to get inches, then multiply by the DPI: pixels = cm ÷ 2.54 × DPI. At 300 DPI, 1 cm is about 118 pixels.' },
      { question: 'What DPI should I use?', answer: '300 DPI for anything printed, including ID photos. 150 DPI is enough for images only shown on screen.' },
      { question: 'Why does my resized photo look stretched?', answer: 'Its shape did not match the target. Crop to the right ratio first (3:4 for a 3 × 4 cm photo), then resize, or turn on Lock ratio.' },
      { question: 'Does changing the DPI make a photo sharper?', answer: 'No. Changing only the DPI tag changes the claimed print size, not the detail. Sharpness depends on the number of pixels.' }
    ]
  },
  {
    slug: 'excel-csv-leading-zeros-long-numbers',
    title: 'Excel Removes Leading Zeros in CSV: How to Stop It | ConvertOcean',
    description: 'Why Excel turns 00123 into 123 and a 16-digit number into 1.23E+15, how to open a CSV without losing data, and the setting that stops it.',
    h1: 'Why Excel Drops Leading Zeros and Long Numbers in a CSV.',
    readTime: '6 min read',
    publishOn: '2026-11-09',
    relatedTools: ['csv-to-xlsx', 'xlsx-to-csv', 'csv-to-json'],
    relatedGuides: ['xlsx-vs-xls-vs-csv', 'how-to-calculate-percentage-in-excel'],
    intro: 'You open a CSV and the ZIP codes have lost their leading zeros, the phone numbers start with 9 instead of 09, and a column of 16-digit account numbers reads 1.23457E+15. Worse, if you save the file now, the damage is permanent. Here is what Excel is doing, how to open the file safely, and the one setting that stops it for good.',
    contentHtml: `
      <h2>What Excel is doing</h2>
      <p>A CSV is plain text; it does not say which columns are numbers. When you double-click one, Excel guesses, and anything made only of digits becomes a number. Two kinds of data do not survive that:</p>
      <ul>
        <li><strong>Codes with a leading zero.</strong> As a number, <code class="g-code">00123</code> is just 123, so the zeros are dropped. ZIP and postal codes, phone numbers, product SKUs and employee IDs are hit.</li>
        <li><strong>Numbers longer than 15 digits.</strong> Excel stores numbers to 15 significant digits. A 16-digit card or account number such as <code class="g-code">4111111111111234</code> is shown as <code class="g-code">4.11111E+15</code>, and its 16th digit is replaced by a zero — <code class="g-code">4111111111111230</code>. That is not a display issue; the digit is gone from the cell.</li>
      </ul>
      <p><strong>Do not save over the CSV.</strong> Saving writes the damaged values back to the file. If you already did, go back to the original export; the lost zeros and digits cannot be rebuilt from the saved copy.</p>

      <h2>Open the CSV without losing anything</h2>
      <p>Instead of double-clicking, import it and tell Excel which columns are text:</p>
      <ol>
        <li>Open a blank workbook and go to <strong>Data → From Text/CSV</strong>, then pick the file.</li>
        <li>In the preview, click <strong>Transform Data</strong>.</li>
        <li>Select each code or ID column, set its data type to <strong>Text</strong>, and choose <strong>Replace current</strong> if asked.</li>
        <li><strong>Close &amp; Load.</strong> The zeros and every digit stay as they were.</li>
      </ol>
      <p>Prefer the older wizard? Turn it on under File → Options → Data → <em>Show legacy data import wizards</em>, then use Data → Get Data → Legacy Wizards → From Text, and mark those columns as <strong>Text</strong> in step 3.</p>

      <h2>Stop it permanently (Microsoft 365 and Excel 2024)</h2>
      <p>Recent versions of Excel have a switch for exactly this, under <strong>File → Options → Data → Automatic data conversion</strong>. Turn off the options to remove leading zeros and to keep only the first 15 digits of long numbers, and double-clicked CSVs keep them as text from then on. One trade-off: values kept as text cannot be used in calculations until you convert them, which is what you want for IDs anyway. Older versions of Excel do not have this setting; use the import method above.</p>

      <h2>Convert the CSV to Excel first</h2>
      <p>Another way round it: turn the CSV into an .xlsx before Excel ever guesses. Our <a href="/csv-to-xlsx/">CSV to XLSX converter</a> treats a value as a number only when nothing is lost by doing so — anything with a leading zero, or more than 15 significant digits, is stored as text, while ordinary quantities stay numbers you can add up. It runs in your browser, so a customer list or payroll export never leaves your device.</p>

      <h2>Typing or pasting codes by hand</h2>
      <ul>
        <li>Format the column as <strong>Text</strong> (Home → Number format → Text) <em>before</em> typing or pasting. Formatting afterwards does not bring the zeros back.</li>
        <li>For a single cell, start with an apostrophe: <code class="g-code">'00123</code>. The apostrophe is not shown or exported.</li>
        <li>If you only need the look of a fixed length — always five digits, say — a custom number format such as <code class="g-code">00000</code> displays 123 as 00123. The cell still holds 123, so this is for display, not for IDs you will export.</li>
      </ul>

      <h2>Google Sheets does it too</h2>
      <p>Sheets also turns digit strings into numbers. When importing, untick <strong>Convert text to numbers, dates, and formulas</strong>, or format the column as <strong>Format → Number → Plain text</strong> before pasting.</p>
    `,
    faqs: [
      { question: 'Why does Excel remove the leading zeros in my CSV?', answer: 'A CSV does not mark columns as text, so Excel reads digit-only values as numbers, and as a number 00123 is 123. Import the file with Data → From Text/CSV and set those columns to Text.' },
      { question: 'Why is my 16-digit number showing as 1.23E+15?', answer: 'Excel stores numbers to 15 significant digits. A longer value is shown in scientific notation and the digits after the 15th are replaced with zeros. Keep such columns as text when importing.' },
      { question: 'Can I get the lost digits back?', answer: 'Not from a file that was saved after Excel converted it. Go back to the original CSV or export and open it with the import method instead.' },
      { question: 'How do I stop Excel converting numbers permanently?', answer: 'In Microsoft 365 and Excel 2024, go to File → Options → Data → Automatic data conversion and turn off removing leading zeros and keeping only the first 15 digits.' },
      { question: 'How do I keep a leading zero when typing?', answer: 'Format the column as Text before typing, or start the entry with an apostrophe, such as \'00123.' }
    ]
  }
];

/** Every guide with both dates filled in, scheduled ones included. Tests and tooling. */
export const allGuidesWithDates: GuideData[] = allGuides.map((g) => {
  const publishOn = g.publishOn ?? isoFromEnglishDate(g.publishDate!);
  return { ...g, publishOn, publishDate: g.publishDate ?? displayDate(publishOn, 'en') };
});

/** The guides this build publishes. Everything on the site lists these. */
export const guides: GuideData[] = allGuidesWithDates.filter(isPublished);

