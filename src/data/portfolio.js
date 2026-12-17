// Portfolio content. Each project is a widget on /portfolio.
// To publish a project's detail page: set `status: 'live'` and fill in `detail`.
// The page then appears at /portfolio/<slug>.

// Palette pulled from the "funky ice cream pints" reference image.
// Each widget pairs two colors that sit opposite on the color wheel.
// tags/blurb show under the thumbnail; featured projects also appear on the home page.
export const palette = {
  green: '#2a9d6b',
  purple: '#8f5ab8',
  orange: '#ee902a',
  blue: '#3b98ce',
  yellow: '#e9ce42',
  violet: '#6d4fb0',
  pink: '#dd66ad',
  leaf: '#338d54',
  red: '#a3303a',
  teal: '#4ac2c9',
  cream: '#fdd6bd',
  ink: '#20303a',
}

export const projects = [
  {
    slug: 'sewing-patterns',
    title: 'Database Design and Data Modeling',
    status: 'live',
    colors: { bg: palette.green, fg: palette.purple },
    text: '#fff', // title color on the thumbnail
    tags: ['PostgreSQL', 'Supabase', 'Data Modeling', 'Claude Code', 'Colab'],
    blurb: 'A filterable library of my digital sewing patterns, from domain model to live app to analysis.',
    featured: true, // shown on the home page
    detail: {
      title: 'Database Design and Data Modeling',
      summary:
        'My sewing patterns sit in laptop folders, named only by pattern, so finding the right one means ' +
        'opening PDF after PDF. This database turns them into a library I can filter by designer, fabric, ' +
        'style details, size range and finished measurements.',
      link: { label: 'Open the live app', href: 'https://jackiefleming.github.io/sewing-pattern-library/#/' },
      overview: [
        {
          label: 'My role',
          value:
            'I designed the database to meet the desired use case, implemented it using PostgreSQL in Supabase, ' +
            'built a user-friendly app for the database using Claude Code, ran analyses on the data in Google ' +
            'Colab, and summarized the process for my portfolio.',
        },
        { label: 'Tools', value: 'PostgreSQL · Supabase · Claude · Claude Code · Google Colab' },
      ],
      // Shown under the live-app button.
      overviewBlocks: [
        {
          type: 'table',
          title: 'Logins to try',
          columns: ['Role', 'Email', 'Password'],
          mono: [1, 2],
          rows: [
            ['Owner', 'owner@sewing-test.dev', '1234owner'],
            ['Viewer', 'viewer@sewing-test.dev', '1234viewer'],
          ],
        },
      ],
      // Block types: p (paragraph), h4 (minor heading), kv (label/value rows), list (bullets, optional title),
      // table (columns + rows; framed: bordered like a screenshot, with caption; compact: smaller text, nowrap: column indexes kept on one line), figure (image slot; full: section starts a new PDF page, tall: figure gets its own PDF page,
      // wide: full width in PDF,
      // zoom: click to open full size),
      // download (file link, or a placeholder until href is set), todo (placeholder note),
      // sub (subheading + its own blocks).
      sections: [
        {
          heading: 'The Problem',
          blocks: [
            {
              type: 'kv',
              rows: [
                { label: 'Domain', value: 'Indie sewing patterns' },
                { label: 'Users', value: 'Home sewists, initially me' },
                {
                  label: 'Pain point',
                  value:
                    'Owning a myriad of digital sewing patterns but not being able to access them in an ' +
                    'efficient, visual, and creative way.',
                },
              ],
            },
            { type: 'h4', text: 'How my patterns are currently stored' },
            {
              type: 'figure',
              src: '/portfolio/sewing-patterns/current-pattern-folders.png',
              alt: 'Finder list of pattern folders named only by pattern, such as anderson_knit_dress and annie_dress.',
              caption:
                'One folder per pattern, named only by pattern. Nothing shows what the garment looks like, ' +
                'its size range or the fabric it needs.',
            },
            {
              type: 'figure',
              src: '/portfolio/sewing-patterns/current-pattern-folder-contents.png',
              alt: 'Inside the belle_woven_dress folder: three PDF files of the same pattern in different print formats.',
              caption:
                'Inside one pattern’s folder: the same pattern in three print formats, with the file name as ' +
                'the only description.',
            },
          ],
        },
        {
          heading: 'Analysis & Design',
          blocks: [
            {
              type: 'sub',
              heading: 'Domain class diagram',
              blocks: [
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/domain-class-diagram.png',
                  alt:
                    'UML domain class diagram with Pattern at the center, linked to Category, Format, Size, View, ' +
                    'PatternSizeView, FabricRequirement, PatternNote and their supporting classes.',
                  caption: 'Domain class diagram',
                  full: true,
                  zoom: true,
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Domain description',
              blocks: [
                {
                  type: 'p',
                  text:
                    'This database turns a folder of digital sewing patterns into a library I can filter. I can ' +
                    'search by designer, category, print format, recommended fabric, fabric quantity, style details ' +
                    '(pant cut, sleeve type, neckline, closure) and finished measurements such as rise and inseam.',
                },
                {
                  type: 'p',
                  text:
                    'Today each pattern lives in a folder on my laptop, named only by pattern. To see what a pattern ' +
                    'looks like, I have to open its instruction PDF. I have no way to see which patterns are size ' +
                    'inclusive, which suit a given fabric structure, or which have the details I want for my next project.',
                },
                { type: 'h4', text: 'Users and core tasks' },
                {
                  type: 'p',
                  text:
                    'I am the first user. Later the goal is for any sewist to load their own pattern library. Users ' +
                    'mostly browse: they choose filters, scroll the results and open a pattern to see its sizes, ' +
                    'views, fabric needs and images.',
                },
                {
                  type: 'p',
                  text:
                    'The main report is a summary of the library: how many patterns I have, broken down by designer ' +
                    'and category, with size range, fabric requirements and yardage for each pattern.',
                },
                { type: 'h4', text: 'Business rules' },
                { type: 'p', text: 'These rules set the cardinality shown in the domain class diagram.' },
                {
                  type: 'list',
                  title: 'Pattern and its catalog details',
                  items: [
                    'Each pattern has exactly one category. A category has zero or many patterns.',
                    'A pattern is available in zero or many print formats, and a format applies to zero or many patterns.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Sizes, views and finished measurements',
                  items: [
                    'Each size belongs to exactly one pattern. A pattern has one or many sizes.',
                    'Each view belongs to exactly one pattern. A pattern has one or many views.',
                    'Size and view names must include the pattern name.',
                    'A size is offered in one or many views, and a view comes in one or many sizes. Each size/view ' +
                      'pairing (PatternSizeView) holds the finished garment measurements for that combination.',
                    'Each view has one or many images. Each image belongs to exactly one view.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Fabric',
                  items: [
                    'A pattern has zero or many fabric requirements (main fabric, lining, interfacing and so on). ' +
                      'Each fabric requirement belongs to exactly one pattern.',
                    'Each fabric requirement has exactly one fabric structure (woven, knit, stretch woven, nonwoven). ' +
                      'A structure applies to zero or many requirements.',
                    'A fabric requirement suggests zero or many recommended fabrics. Each recommended fabric belongs ' +
                      'to exactly one fabric requirement.',
                    'A recommended fabric may name one fiber (cotton, linen, silk…) and may name one fabric type ' +
                      '(challis, twill, ponte…). Either can be blank.',
                    'Each fabric type belongs to exactly one fabric structure. A structure has zero or many fabric types.',
                    'A size/view pairing has zero or many fabric quantities. Each fabric quantity is for exactly one ' +
                      'size/view pairing and exactly one fabric requirement, at a given fabric width.',
                  ],
                },
                {
                  type: 'list',
                  title: 'Notes',
                  items: [
                    'A pattern has zero or many notes. Each note belongs to exactly one pattern.',
                    'A note can be tagged to zero or one view of the same pattern. A view has zero or many notes.',
                    'A note has zero or many images. Each note image belongs to exactly one note.',
                  ],
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Key design decisions',
              blocks: [
                {
                  type: 'p',
                  text:
                    'The model follows how pattern instructions are actually written. Different designers publish ' +
                    'different sizes, measurements and fabric guidance, so the model doesn’t force them into one standard.',
                },
                {
                  type: 'table',
                  columns: ['Decision', 'Why'],
                  rows: [
                    [
                      'Sizes and views belong to one pattern, and their names include the pattern name',
                      'Sizing isn’t standard across designers. A Size 12 or View A in one pattern means nothing in another.',
                    ],
                    [
                      'Body measurements live on Size; finished measurements live on PatternSizeView',
                      'Body measurements depend on size alone. Finished measurements change with the view, such as ' +
                        'jeans with a straight or flare leg.',
                    ],
                    [
                      'Most finished measurement fields are optional',
                      'Each designer publishes a different set. Jeans list rise and inseam, a robe lists one combined ' +
                        'circumference, and a blank field means the pattern didn’t publish it.',
                    ],
                    [
                      'Fabric requirements are split by role, and each has exactly one structure',
                      'One pattern can need a stretch knit for the body and a nonwoven interfacing. Structure of the ' +
                        'main body fabric is the first thing a sewist filters on.',
                    ],
                    [
                      'Fiber and fabric type are optional on a recommended fabric',
                      'Instructions name fabrics both ways: “rayon” is a fiber, “challis” is a type, and “rayon ' +
                        'challis” is both.',
                    ],
                    [
                      'Yardage is stored per size/view, fabric requirement and fabric width, in yards and meters as published',
                      'Amounts depend on all three. Designers round their metric figures themselves, so converting ' +
                        'would not match the instructions.',
                    ],
                    [
                      'The original fabric requirements text is kept on Pattern',
                      'The structured fields are my reading of the instructions. The raw text keeps the source ' +
                        'available for checking.',
                    ],
                    [
                      'Category, format, structure, fabric type and fiber are lookup tables',
                      'Fixed values keep filters consistent, so “Rayon/viscose” is never split across spellings.',
                    ],
                    [
                      'Images are stored as file paths, not in the database',
                      'Image files live in Supabase Storage. The database only tracks which view or note each image ' +
                        'belongs to and the order to show them in.',
                    ],
                    [
                      'Notes can be tagged to one view of their own pattern and marked private',
                      'Most notes are about a single view. The constraint stops a note from pointing at another ' +
                        'pattern’s view.',
                    ],
                  ],
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Out of scope',
              blocks: [
                {
                  type: 'p',
                  text:
                    'The database catalogs patterns so they can be filtered. Anything about using a pattern, or about ' +
                    'the person using it, is left out of this version.',
                },
                {
                  type: 'table',
                  columns: ['Out of scope', 'Why'],
                  rows: [
                    [
                      'User accounts and multiple libraries',
                      'I am the only user for now. Sharing with other sewists is a later goal, and the private flag ' +
                        'on notes leaves room for it.',
                    ],
                    [
                      'Personal projects (each garment made, the size cut, fabric used, alterations)',
                      'This is the five-year plan, not the base layer. Notes cover light planning until then.',
                    ],
                    [
                      'My own body measurements and fit adjustments',
                      'Filtering by size works by comparing my numbers to each pattern’s size chart, so the database ' +
                        'doesn’t need to store them.',
                    ],
                    [
                      'Fabric stash, purchases, and prices',
                      'While potentially informative, these classes are not being tracked at the moment. They would ' +
                        'need their own entities and upkeep.',
                    ],
                    [
                      'Notions (buttons, zippers, elastic, thread)',
                      'None of the planned filters use them, and every pattern lists them differently. They stay in ' +
                        'the raw text.',
                    ],
                    [
                      'The pattern files themselves (PDF pages, layers, cutting layouts, construction steps)',
                      'The files stay on my personal laptop. The database describes and finds patterns; it doesn’t ' +
                        'replace the instructions and the digital pattern file.',
                    ],
                    [
                      'Designer details (website, contact, sizing standard)',
                      'The only need is to filter by designer, so a name on Pattern is enough.',
                    ],
                    ['Pattern purchase and license details', 'They don’t help choose a pattern for a project.'],
                  ],
                },
                {
                  type: 'download',
                  label: 'Download the detailed domain description (PDF)',
                  href: '/portfolio/sewing-patterns/sewing-pattern-library-domain-description.pdf',
                },
              ],
            },
          ],
        },
        {
          heading: 'The Solution',
          blocks: [
            {
              type: 'sub',
              heading: 'The database',
              blocks: [
                {
                  type: 'p',
                  text:
                    'The library runs on 16 PostgreSQL tables in Supabase. Pattern sits at the center, and every ' +
                    'other table describes one of its sizes, views, fabric needs or notes.',
                },
                {
                  type: 'table',
                  columns: ['Area', 'Tables', 'What they hold'],
                  mono: [1],
                  rows: [
                    [
                      'Catalog',
                      'pattern, category, format, pattern_format',
                      'Each pattern’s name, designer, difficulty, garment type and original fabric text, its ' +
                        'category, and the print formats it comes in.',
                    ],
                    [
                      'Sizes and views',
                      'size, view, pattern_size_view, view_image',
                      'Body measurements per size, style details per view (cut, sleeve, neckline, closure, pockets), ' +
                        'finished measurements for each size/view pairing, and the view’s images.',
                    ],
                    [
                      'Fabric',
                      'fabric_requirement, fabric_structure, fabric_type, fiber, recommended_fabric, fabric_qty_needed',
                      'What each pattern needs by role (main, lining, interfacing), the structure it must be, ' +
                        'suggested fabrics, and yardage per size/view at each fabric width.',
                    ],
                    [
                      'Notes',
                      'pattern_note, note_image',
                      'My notes on a pattern or one of its views, with photos and a private flag.',
                    ],
                  ],
                },
                {
                  type: 'p',
                  text:
                    'Three tables do the connecting work. pattern_format links patterns and formats, which are ' +
                    'many-to-many. pattern_size_view pairs each size with each view and stores the finished ' +
                    'measurements for that pairing. fabric_qty_needed ties a size/view pairing to one fabric ' +
                    'requirement, so yardage can be looked up for exactly the garment being made.',
                },
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/database-schema.png',
                  tall: true,
                  zoom: true,
                  alt:
                    'Supabase schema of 16 tables: pattern at the center, linked to category, pattern_format, size, ' +
                    'view, fabric_requirement and pattern_note, with their supporting tables.',
                  caption: 'Database schema, exported from the Supabase schema visualizer',
                },
                { type: 'h4', text: 'The reporting view: pattern_catalog' },
                {
                  type: 'p',
                  text:
                    'pattern_catalog is a SQL view that turns the 16 tables into one row per pattern, ready for ' +
                    'reporting and analysis. Each summary is calculated separately and then joined to the pattern, ' +
                    'so sizes and fabric rows never multiply each other and inflate the counts.',
                },
                {
                  type: 'table',
                  columns: ['Column group', 'What it reports'],
                  rows: [
                    ['Pattern basics', 'Name, designer, category, garment type and difficulty'],
                    ['Formats', 'Every print format the pattern comes in, as one list'],
                    ['Views', 'How many views the pattern has, and their names'],
                    ['Size range', 'Number of sizes, smallest to largest size, and the body hip range they cover'],
                    ['Main fabric', 'Fabric structure, whether stretch is required, and recommended fabrics'],
                    ['Yardage', 'Minimum and maximum yards of main fabric across sizes and views'],
                  ],
                },
                {
                  type: 'table',
                  framed: true,
                  caption: 'Results of SELECT * FROM pattern_catalog: one row per pattern (selected columns)',
                  columns: ['Pattern', 'Designer', 'Category', 'Views', 'Sizes', 'Body hip', 'Main fabric', 'Yards'],
                  compact: true,
                  nowrap: [2, 3, 4, 5, 6, 7],
                  rows: [
                    ["June Shorts & Pants", "Helen's Closet", "Bottoms", "3", "18", "33–62″", "Woven", "1.1–3.5"],
                    ['Mave Skirt', 'True Bias', 'Bottoms', '3', '10', '34–46.5″', 'Woven', '1.6–2.5'],
                    ['Peppermint Wrap Skirt', 'In the Folds (Peppermint Magazine)', 'Bottoms', '1', '10', '33–54.75″', 'Woven', '1.9–3'],
                    ['Worship Jeans', 'Daughter Judy', 'Bottoms', '2', '21', '35.5–66.5″', 'Woven', '1.5–4.75'],
                    ['Belle Woven Dress', 'Style Arc', 'Dresses', '1', '7', '32.625–44.5″', 'Woven', '3.5'],
                    ['Reggie Wrap Dress', 'Seamwork', 'Dresses', '1', '14', '35–57″', 'Woven', '3.375–4.375'],
                    ['Jasika Blazer', 'Closet Core Patterns', 'Outerwear', '2', '11', '33–48″', 'Woven', '1.75–3'],
                    ['Quince Day Robe', 'Seamwork', 'Outerwear', '2', '14', '35–58″', 'Woven', '2.125–4.25'],
                    ['West End Jacket', 'Cami Made Patterns (Peppermint Magazine)', 'Outerwear', '1', '13', '34.25–59.75″', 'Woven', '1.875–3.625'],
                    ["Wildwood Jacket & Vest", "Helen's Closet", "Outerwear", "6", "18", "33–62″", "Woven", "0.9–3.8"],
                    ['Genra Shirt', 'Daughter Judy', 'Tops', '2', '11', '35.5–64″', 'Woven', '2–5.25'],
                    ['Mile End Sweatshirt', 'Closet Core Patterns', 'Tops', '3', '21', '33–63″', 'Knit (stretch)', '1.5–2.75'],
                  ],
                },
              ],
            },
            {
              type: 'sub',
              heading: 'The full collection view',
              blocks: [
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/full-collection-view.png',
                  wide: true,
                  alt:
                    'The Pattern Library app: filters for body measurements, fabric on hand, category and fabric ' +
                    'structure on the left, and a grid of pattern views with line drawings, difficulty and yardage.',
                  caption:
                    'Every pattern view in one visual grid. A sewist enters their bust, waist and hip, the fabric ' +
                    'they have, and the category or fabric structure they want, and the grid narrows to views that ' +
                    'fit, each with its line drawing, difficulty and main-fabric yardage.',
                },
              ],
            },
            {
              type: 'sub',
              heading: 'One pattern view',
              blocks: [
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/one-pattern-view.png',
                  tall: true,
                  zoom: true,
                  alt:
                    'The Belle Woven Dress, View A, in the app: line drawing and style details, fabric requirements, ' +
                    'yardage by size, finished measurements and the body size chart.',
                  caption:
                    'Everything about one view on a single page. Once a sewist picks a view from the collection, ' +
                    'they see its line drawing and style details, the fabric it needs, yardage for every size, the ' +
                    'finished garment measurements and the designer’s body size chart, so they can choose a size ' +
                    'and buy fabric without opening the pattern PDF.',
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Note collection form',
              blocks: [
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/note-collection-form.png',
                  wide: true,
                  alt:
                    'The Add a note form over the Notes page: pattern, title, note text, which view it is about, ' +
                    'a private checkbox and photo upload.',
                  caption:
                    'The owner keeps a sewing notebook here: fabric plans, fit changes and tips for next time. Each ' +
                    'note belongs to one pattern, can be tagged to a single view, can hold photos of the finished ' +
                    'garment, and can be marked private so viewers can’t see it.',
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Personal pattern collection stats (dashboard)',
              blocks: [
                {
                  type: 'figure',
                  src: '/portfolio/sewing-patterns/library-dashboard.png',
                  wide: true,
                  alt:
                    'Owner-only library dashboard: totals for patterns, views, sizes, designers and notes, and bar ' +
                    'charts of patterns by category, main-fabric structure, designer and difficulty.',
                  caption:
                    'An owner-only summary of the whole library: 12 patterns, 27 views, ' +
                    '168 sizes, 8 designers and 8 notes, plus patterns by category, main-fabric structure, designer ' +
                    'and difficulty. It shows the owner where the collection is thin, such as only one knit pattern, ' +
                    'before buying the next one.',
                },
              ],
            },
          ],
        },
        {
          heading: 'Insights',
          blocks: [
            {
              type: 'p',
              text:
                'Ease is the extra room a garment has over the body: the finished measurement minus the body ' +
                'measurement for the same size. Using Google Colab, I compared bust and hip ease across garment ' +
                'categories, with one dot per size.',
            },
            {
              type: 'figure',
              src: '/portfolio/sewing-patterns/ease-by-category.png',
              wide: true,
              zoom: true,
              alt:
                'Two box plots. Bust ease by category: dresses mostly 3 to 9.5 inches, outerwear 4 to 18, tops about ' +
                '9 to 16.5. Hip ease by category: bottoms mostly under 3 inches, outerwear 3 to 6, dresses about 20 to 22.',
              caption: 'Bust and hip ease by garment category, in inches (finished minus body)',
            },
            {
              type: 'list',
              title: 'What the chart shows',
              items: [
                'Tops are the roomiest through the bust, with a median of about 10 inches of ease. Dresses sit ' +
                  'closest to the body, with a median of about 4 inches.',
                'Outerwear has the widest spread, from about 4 inches to 18. Coats and jackets range from fitted to ' +
                  'deliberately oversized, so ease is a design choice there, not a fixed rule.',
                'At the hip the order flips. Bottoms are close-fitting, mostly under 3 inches of ease, while dresses ' +
                  'have about 20 to 22 inches because their skirts flare away from the body.',
                'Within a single pattern, ease stays fairly steady across sizes. The dots cluster in tight rows, which ' +
                  'shows designers grade the garment along with the body.',
              ],
            },
            {
              type: 'p',
              text:
                'For a sewist, this means the same body measurement can call for different sizes depending on the ' +
                'garment type and the designer. Comparing finished measurements, not just the size chart, is the more reliable way to choose a size.',
            },
          ],
        },
        {
          heading: 'Reflection',
          blocks: [
            {
              type: 'sub',
              heading: 'What I learned',
              blocks: [
                {
                  type: 'p',
                  text:
                    'I expected filtering and sorting to be plug-and-play because of how ubiquitous it is. Building a ' +
                    'database for just 12 patterns showed me that every filter depends on carefully structured tables ' +
                    'and relationships. I now see retailer and pattern-company websites with a lot more appreciation ' +
                    'for what’s underneath.',
                },
              ],
            },
            {
              type: 'sub',
              heading: 'What was hard',
              blocks: [
                {
                  type: 'p',
                  text:
                    'The two features I cared about most, filtering by available fabric and by body measurements, ' +
                    'were also the ones that made the database large and complex. This is only 12 of my 51 garment patterns.',
                },
              ],
            },
            {
              type: 'sub',
              heading: 'Next step',
              blocks: [
                {
                  type: 'p',
                  text:
                    'Put the mockup in front of other home sewists. I built it around my own needs, so the key ' +
                    'question is whether it’s intuitive and valuable for others, and which filters they’d actually use.',
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'financial-statements-analytics',
    title: 'Financial Statements Data Analytics',
    status: 'soon',
    colors: { bg: palette.blue, fg: palette.orange },
    text: '#111', // title color on the thumbnail
    tags: ['Financial Statement Analysis', 'Python'],
    featured: true, // shown on the home page
  },
  {
    slug: 'ai-video',
    title: 'AI Generated Video Content',
    status: 'soon',
    colors: { bg: palette.purple, fg: palette.yellow },
    text: '#fff', // title color on the thumbnail
    tags: ['Generative AI', 'Video'],
    featured: true, // shown on the home page
  },
  {
    slug: 'ai-ad-images',
    title: 'AI Generated Images for Ad Campaign',
    status: 'soon',
    colors: { bg: palette.orange, fg: palette.blue },
    text: '#111', // title color on the thumbnail
    tags: ['Generative AI', 'Image Generation', 'Advertising'],
  },
  {
    slug: 'notebooklm',
    title: 'NotebookLM Content Generation',
    status: 'soon',
    colors: { bg: palette.pink, fg: palette.leaf },
    text: '#111', // title color on the thumbnail
    tags: ['NotebookLM', 'Content Generation'],
  },
  {
    slug: 'n8n-docker',
    title: 'n8n Workflow & Docker',
    status: 'soon',
    colors: { bg: palette.teal, fg: palette.red },
    text: '#111', // title color on the thumbnail
    tags: ['Automation', 'n8n', 'Docker'],
    featured: true, // shown on the home page
  },
  {
    slug: 'claude-skills',
    title: 'Claude Skills',
    status: 'soon',
    colors: { bg: palette.yellow, fg: palette.violet },
    text: '#111', // title color on the thumbnail
    tags: ['Claude', 'Skills', 'Automation'],
  },
  {
    slug: 'local-llm',
    title: 'Local LLM Training',
    status: 'soon',
    colors: { bg: palette.red, fg: palette.teal },
    text: '#fff', // title color on the thumbnail
    tags: ['Local LLMs', 'Model Training'],
  },
]
